/* Hairline figure: console. Drawn with the Hairline engine (js/hairline-kernel.js, MIT).
   Wrapped in a function so two figures can share one page. Nothing to edit here. */
(function () {
"use strict";
/**
 * Console: a five-channel mixing desk. Each channel is a strip with a fader,
 * a knob and level dots. The pointer drags the fader under it along its slot
 * and raises its strip; the channels beside it follow, the farther the later
 * and the less. The slider is how much of the move the neighbours copy.
 *
 * The pattern: scrub and pick. A spring per fader and a tween per strip's
 * lift. The hit test reads the one plane at the caps' height, which never moves.
 */
const {
  Cam, circ, clamp, disposer, facing, fit, flatDot, lerp, mk, place, pointer, poly, prism, proj, put, rad,
  reflect, register, ringAt, rings, rrect, seg, solid, spring, stepS, tdone, tset, tval, tween, unproj,
} = HL;

const N = 5, XS = (i) => 22 + 26 * i, X0 = 0, X1 = 148, Y0 = 0, Y1 = 112;
const ZB = 11, ZP = 13, ZC = 18, ZK = 15.5, S0 = 38, S1 = 98, KY = 17, DOTS = 6, LIFT = 5;
const REST = [0.34, 0.66, 0.48, 0.84, 0.58], TOP = REST.indexOf(Math.max(...REST));
const at = (ring, du, dv) => ring.map((q) => ({ ...q, u: q.u + du, v: q.v + dv }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let follow = value, act = -1, last = null;

  // The camera is fitted to the desk, a raised strip and the reflection, so no pose leaves the frame.
  const C = Cam(45, 0.5, 1.62);
  fit(C, [[X0, Y0, ZC + LIFT], [X1, Y1, -22], [X1, Y0, ZC + LIFT], [X0, Y1, -22]], 200, 166);
  const P = proj(C), front = facing(C);
  const [outer, inner] = rings(X0, Y0, X1, Y1, 10, 1.6);

  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, outer, 0, 22);
  put(solid(g), prism(P, front, outer, inner, 0, ZB));

  // One strip per channel, left to right. The knob stays on the desk; the rest rides the strip when it lifts.
  const ch = REST.map((rest, i) => {
    const x = XS(i), grp = mk("g", {}, g);
    const knob = solid(grp), tick = mk("path", { class: "nf" }, grp);
    put(knob, prism(P, front, at(circ(6.2, 28), x, KY), at(circ(5.2, 28), x, KY), ZB, ZK));
    const [ring, ri] = rings(x - 11.5, S0 - 9, x + 11.5, S1 + 9, 4, 1.2);
    const pad = solid(grp), slot = mk("path", { class: "nf lo" }, grp);
    const dots = Array.from({ length: DOTS }, () => flatDot(grp, C, 1.5, "dot off"));
    return {
      x, ring, ri, pad, slot, dots, knob, tick, cap: solid(grp), grip: mk("path", { class: "nf lo" }, grp),
      sp: spring(rest, { eps: 0.002 }), lift: tween(0), slotRing: rrect(x - 2.4, S0 - 4, x + 2.4, S1 + 4, 2.4, 4),
      key: "", n: -1, hot: null, picked: null,
    };
  });

  function draw(i, now) {
    const c = ch[i], L = c.sp.x, h = tval(c.lift, now), hot = i === (act < 0 ? TOP : act), picked = i === act;
    const key = L + "|" + h + "|" + hot + picked;
    if (key === c.key) return;
    c.key = key;
    const y = lerp(S1, S0, L), a = rad(lerp(-215, 35, L)), n = Math.round(L * DOTS);
    put(c.pad, prism(P, front, c.ring, c.ri, ZB + h, ZP + h));
    c.slot.setAttribute("d", poly(ringAt(P, c.slotRing, ZP + h)));
    c.dots.forEach((d, m) => place(d, P(c.x + 9.4, S1 - (m + 0.5) * (S1 - S0) / DOTS, ZP + h)));
    const [r, ri] = rings(c.x - 6.4, y - 4.5, c.x + 6.4, y + 4.5, 2.6, 1);
    put(c.cap, prism(P, front, r, ri, ZP + h, ZC + h));
    c.grip.setAttribute("d", seg(P(c.x - 4.2, y, ZC + h), P(c.x + 4.2, y, ZC + h)));
    c.tick.setAttribute("d", seg(P(c.x, KY, ZK), P(c.x + 4.4 * Math.cos(a), KY + 4.4 * Math.sin(a), ZK)));
    // the chosen strip is bright; at rest the strongest one is. Its lit dots are bright, the others' medium.
    if (n !== c.n || hot !== c.hot || picked !== c.picked) {
      c.dots.forEach((d, m) => d.setAttribute("class", m < n ? (hot ? "dot" : "dot m") : "dot off"));
      c.cap.sil.classList.toggle("hi", hot);
      c.pad.sil.setAttribute("class", picked ? "hi" : "");
      c.n = n; c.hot = hot; c.picked = picked;
    }
  }

  const B = register(stage, (dt, now) => {
    let moving = false;
    ch.forEach((c, i) => { if (stepS(c.sp, dt) || !tdone(c.lift, now)) moving = true; draw(i, now); });
    return moving;
  });
  bag.add(B.unregister);

  /** The strip and level under the pointer, read on the plane at the caps' height; null outside the desk's working area. */
  function hit(p) {
    const [wx, wy] = unproj(C, p[0], p[1], ZC);
    if (wx < X0 - 8 || wx > X1 + 8 || wy < S0 - 20 || wy > S1 + 16) return null;
    return { i: clamp(Math.round((wx - 22) / 26), 0, N - 1), L: clamp((S1 - wy) / (S1 - S0), 0.04, 0.97) };
  }

  /** Sends every fader and strip to its target: the one chosen to the pointer, the rest part of the way, the farther ones later. */
  function aim(h) {
    const now = performance.now(), from = h ? h.i : Math.max(act, 0);
    last = h;
    act = h ? h.i : -1;
    ch.forEach((c, j) => {
      const d = h ? Math.abs(j - h.i) : 0, f = Math.pow(follow, d);
      c.sp.t = h ? lerp(REST[j], h.L, f) : REST[j];
      c.sp.k = 100 / (1 + 0.5 * d);
      c.sp.c = 1.84 * Math.sqrt(c.sp.k);
      tset(c.lift, h ? LIFT * f : 0, now, Math.abs(j - from) * 45);
    });
    read.textContent = h ? "ch " + (h.i + 1) : "rest";
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => aim(hit(p)), leave: () => aim(null) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { follow = v; aim(last); }, destroy: bag.dispose };
}

hairline({
  name: "console",
  means: "A five-channel mixing desk: the fader under the pointer follows it along its slot and the others copy it in turn.",
  rules: [1, 2, 3, 8],
  range: [0.3, 0.55, 0.8],
  tour: [[152, 106], [163, 160], [264, 169], null],
  mount,
});
})();
