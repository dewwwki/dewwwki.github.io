/* ==========================================================================
   fx.js
   Mouse effects, only on computers with a real mouse: a highlight that follows the
   pointer across the glass, a soft light under it, and a slight depth shift of the
   background. Switched off for visitors who ask for less motion.
   ========================================================================== */
(function () {
  "use strict";

  if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var layer = document.querySelector(".scene__layer");
  var light = document.createElement("div");
  light.className = "cursor-light";
  light.setAttribute("aria-hidden", "true");
  document.body.appendChild(light);

  var event = null;
  var target = null;
  var point = null;
  var glass = null;
  var frame = 0;

  function allowed() {
    return !reduce.matches && !root.classList.contains("motion-off");
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(draw);
  }

  function release() {
    if (glass) glass.style.setProperty("--spot", "0");
    glass = null;
  }

  function draw() {
    frame = 0;
    if (event) {
      var el = event.target && event.target.closest ? event.target.closest(".glass") : null;
      if (el !== glass) release();
      if (el) {
        var box = el.getBoundingClientRect();
        el.style.setProperty("--mx", (event.x - box.left).toFixed(0) + "px");
        el.style.setProperty("--my", (event.y - box.top).toFixed(0) + "px");
        el.style.setProperty("--spot", "1");
        glass = el;
      }
      target = { x: event.x, y: event.y };
      event = null;
    }
    if (!target) return;
    if (!point) point = { x: target.x, y: target.y };
    point.x += (target.x - point.x) * 0.14;
    point.y += (target.y - point.y) * 0.14;
    light.style.setProperty("--cx", point.x.toFixed(1) + "px");
    light.style.setProperty("--cy", point.y.toFixed(1) + "px");
    if (layer) {
      layer.style.setProperty("--px", (-(point.x / window.innerWidth - 0.5) * 24).toFixed(1) + "px");
      layer.style.setProperty("--py", (-(point.y / window.innerHeight - 0.5) * 18).toFixed(1) + "px");
    }
    if (Math.abs(target.x - point.x) > 0.5 || Math.abs(target.y - point.y) > 0.5) schedule();
  }

  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || !allowed()) return;
    event = { x: e.clientX, y: e.clientY, target: e.target };
    light.classList.add("is-on");
    schedule();
  }, { passive: true });

  root.addEventListener("pointerleave", function () {
    light.classList.remove("is-on");
    release();
  });
})();
