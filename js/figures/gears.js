/* Hairline figure: gears. Drawn with the Hairline engine (js/hairline-kernel.js, MIT).
   Wrapped in a function so two figures can share one page. Nothing to edit here. */
(function () {
"use strict";
/**
 * Gears: three spur gears meshed on a drawing plate, with their dashed CAD centre lines. The pointer's
 * place along the plate winds the train: one spring turns the first gear and the other two follow by
 * the meshing law, so their teeth never collide. The gear under the pointer lifts off the plate, and
 * its neighbours follow in turn. The slider is how many turns the train makes across the plate.
 *
 * The pattern: scrub and pick. One spring for where, a tween per gear for which, and a hit test on
 * the one plane at the gears' resting height, which never moves.
 */
const {
  Cam, circ, clamp, disposer, facing, fillet, fit, mk, poly, pointer, prism, proj, put, reflect, register,
  rings, seg, solid, spring, stepS, tdone, tset, tval, tween, unproj,
} = HL;

const X0 = -12, X1 = 128, Y0 = -8, Y1 = 112, ZP = 6, ZG = 10, LIFT = 5, TAU = Math.PI * 2;
const GEARS = [{ n: 16, x: 40, y: 46, nh: 5 }, { n: 10, x: 92, y: 46, nh: 4 }, { n: 8, x: 92, y: 82, nh: 3 }];
const at = (ring, du, dv) => ring.map((q) => ({ ...q, u: q.u + du, v: q.v + dv }));

/** Gear 2's angle when gear 1 (n1 teeth, angle t1) drives it along the centre line at angle al: a tooth meets a gap. */
const mesh = (t1, n1, n2, al) => al + Math.PI + (Math.PI - n1 * (t1 - al)) / n2;
/** The whole train from the first gear's angle: gear 2 sits along +x of gear 1, gear 3 along +y of gear 2. */
const train = (w) => { const b = mesh(w, 16, 10, 0); return [w, b, mesh(b, 10, 8, Math.PI / 2)]; };

/** One gear's outline at angle 0 about its centre: module 4, straight flanks, every corner rounded. */
function profile(n) {
  const R = n * 2, tip = R + 3, root = R - 3.8, step = TAU / n, pts = [];
  for (let k = 0; k < n; k++) {
    for (const [r, w] of [[root, -0.27], [tip, -0.12], [tip, 0.12], [root, 0.27]]) pts.push([r * Math.cos((k + w) * step), r * Math.sin((k + w) * step)]);
  }
  return fillet(pts, pts.map((_, i) => (i % 4 === 1 || i % 4 === 2 ? 1 : 1.6)), 2);
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let turns = value, act = -2, last = null, front0 = -1;

  // The camera is fitted to the plate with a gear lifted and the reflection, so no pose leaves the frame.
  const C = Cam(45, 0.5, 1.65);
  fit(C, [[X0, Y0, ZG + LIFT + 4], [X1, Y1, -20], [X1, Y0, ZG + LIFT + 4], [X0, Y1, -20]], 200, 166);
  const P = proj(C), front = facing(C);
  const [outer, inner] = rings(X0, Y0, X1, Y1, 8, 1.6);

  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, outer, 0, 20);
  const plate = solid(g);
  put(plate, prism(P, front, outer, inner, 0, ZP));
  // the centre lines lie on the plate, past the outer circles, and sit under every gear
  const lines = [[-8, 46, 124, 46], [40, -2, 40, 94], [92, 10, 92, 108], [60, 82, 124, 82]];
  mk("path", { class: "nf dash", d: lines.map(([a, b, c, d]) => seg(P(a, b, ZP), P(c, d, ZP))).join("") }, g);

  const gears = GEARS.map((s) => {
    const grp = mk("g", {}, g), R = s.n * 2;
    return {
      ...s, R, grp, shape: profile(s.n), key: "", hub: "", lift: tween(0),
      low: mk("path", { class: "sil" }, grp), top: mk("path", { class: "sil" }, grp), holes: mk("path", { class: "nf lo" }, grp),
      solid: solid(grp), ring: at(circ(3.4, 20), s.x, s.y), ringIn: at(circ(2.4, 20), s.x, s.y),
    };
  });
  const W = spring(0, { eps: 0.0005 });

  function draw(i, th, h, hot) {
    const q = gears[i], key = th + "|" + h + "|" + hot;
    if (key === q.key) return;
    q.key = key;
    const cs = Math.cos(th), sn = Math.sin(th);
    const out = (z) => poly(q.shape.map(([x, y]) => P(q.x + x * cs - y * sn, q.y + x * sn + y * cs, z)));
    q.low.setAttribute("d", out(ZP + h));
    q.top.setAttribute("d", out(ZG + h));
    q.top.classList.toggle("hi", hot);
    // lightening holes ride the web: a ring of small circles turning with the gear
    let d = "";
    for (let j = 0; j < q.nh; j++) {
      const a = th + (j + 0.5) * TAU / q.nh, cx = q.x + (q.R - 4) * 0.58 * Math.cos(a), cy = q.y + (q.R - 4) * 0.58 * Math.sin(a);
      d += poly(Array.from({ length: 10 }, (_, m) => P(cx + (q.R - 4) * 0.2 * Math.cos(m * TAU / 10), cy + (q.R - 4) * 0.2 * Math.sin(m * TAU / 10), ZG + h)));
    }
    q.holes.setAttribute("d", d);
    if (q.hub !== String(h)) { q.hub = String(h); put(q.solid, prism(P, front, q.ring, q.ringIn, ZG + h, ZG + h + 4)); }
  }

  let plateHot = false;
  const B = register(stage, (dt, now) => {
    let moving = stepS(W, dt);
    const th = train(W.x), hs = gears.map((q) => tval(q.lift, now));
    const hot = last ? last.i : 0;
    // the gear that stands highest is painted last, so a lifted gear covers its neighbour's teeth, never the other way round
    const hi = hs.indexOf(Math.max(...hs)), want = hs[hi] > 0.05 ? hi : -1;
    if (want !== front0) { front0 = want; gears.forEach((q, i) => { if (i !== want) g.appendChild(q.grp); }); if (want >= 0) g.appendChild(gears[want].grp); }
    gears.forEach((q, i) => { if (!tdone(q.lift, now)) moving = true; draw(i, th[i], hs[i], i === hot && !plateHot); });
    return moving;
  });
  bag.add(B.unregister);

  /** The gear under the pointer (-1 on the bare plate), and how far across the plate it is; null off the plate. */
  function hit(p) {
    const [wx, wy] = unproj(C, p[0], p[1], ZG);
    if (wx < X0 - 8 || wx > X1 + 8 || wy < Y0 - 8 || wy > Y1 + 8) return null;
    let i = -1, best = 9;
    gears.forEach((q, j) => { const d = Math.hypot(wx - q.x, wy - q.y); if (d < q.R + 12 && d / q.R < best) { best = d / q.R; i = j; } });
    return { i, s: clamp((wx - (X0 + 10)) / (X1 - X0 - 20), 0, 1) };
  }

  /** Winds the train to the pointer and lifts the gear under it; the lift spreads out from the one chosen, or the one let go. */
  function aim(h) {
    const now = performance.now(), from = h && h.i >= 0 ? h.i : Math.max(act, 0);
    last = h;
    act = h ? h.i : -2;
    plateHot = !!h && h.i < 0;
    W.t = h ? (h.s - 0.5) * TAU * turns : 0;
    gears.forEach((q, i) => tset(q.lift, h && h.i === i ? LIFT : 0, now, Math.abs(i - from) * 60));
    plate.sil.classList.toggle("hi", plateHot);
    read.textContent = !h ? "rest" : h.i < 0 ? "plate" : "gear " + gears[h.i].n;
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => aim(hit(p)), leave: () => aim(null) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { turns = v; aim(last); }, destroy: bag.dispose };
}

hairline({
  name: "gears",
  means: "Three meshed gears on a plate: the pointer winds the train and lifts the gear under it, and the others turn with it.",
  rules: [1, 2, 3, 8],
  range: [0.4, 0.8, 1.4],
  tour: [[186, 137], [247, 167], [205, 188], null],
  mount,
});
})();
