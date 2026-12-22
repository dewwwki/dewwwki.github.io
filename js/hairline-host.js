/* ==========================================================================
   hairline-host.js
   Puts the Hairline figures (js/figures/*.js) on the page.

   How it works, in plain words:
   - each figure file calls hairline({...}) when it loads; we keep them in a list;
   - mountAll() then fills every element that has  data-figure="console"  or
     data-figure="gears"  with the matching drawing.
   Nothing here needs editing.
   ========================================================================== */
(function () {
  "use strict";

  var registry = {};
  var mounted = [];

  window.hairline = function (figure) {
    registry[figure.name] = figure;
  };

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /** Draws one figure into one element. Returns a handle, or null when the figure is unknown. */
  function mount(host) {
    var figure = registry[host.getAttribute("data-figure")];
    if (!figure || host.__hairline || typeof HL === "undefined") return null;

    HL.inject(document);
    host.setAttribute("data-hairline", figure.name);
    host.setAttribute("role", "img");
    var svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true", focusable: "false" }, host);

    // The figure names what is under the pointer ("rest", "gear 10"...). We keep it in data-read, never on screen.
    var text = null;
    var read = {
      get textContent() { return text; },
      set textContent(value) {
        text = value == null ? "" : String(value);
        host.setAttribute("data-read", text);
      }
    };

    var handle = figure.mount({ stage: host, svg: svg, read: read }, figure.range[1]);
    if (text === null) read.textContent = "rest";

    var entry = { host: host, handle: handle, lap: null, observer: null };

    // One idle lap, the first time the figure is really seen: an unseen pointer shows what it does.
    // It gives way to a real hand at once, never repeats, and does not run for visitors who asked for less motion.
    var calm = prefersReducedMotion() || document.documentElement.classList.contains("motion-off");
    if (figure.tour && !calm && "IntersectionObserver" in window) {
      entry.observer = new IntersectionObserver(function (items) {
        if (!items[0].isIntersecting) return;
        entry.observer.disconnect();
        entry.observer = null;
        entry.lap = HL.tour(host, figure.tour, function (i) {
          if (figure.tour[i] === null) setTimeout(function () { if (entry.lap) { entry.lap.stop(); entry.lap = null; } }, 0);
        });
      }, { threshold: 0.6 });
      entry.observer.observe(host);
    }

    host.__hairline = entry;
    mounted.push(entry);
    return entry;
  }

  function mountAll(root) {
    var hosts = (root || document).querySelectorAll("[data-figure]");
    for (var i = 0; i < hosts.length; i++) mount(hosts[i]);
    return mounted.length;
  }

  function destroyAll() {
    mounted.forEach(function (e) {
      if (e.observer) e.observer.disconnect();
      if (e.lap) e.lap.stop();
      e.handle.destroy();
      delete e.host.__hairline;
    });
    mounted = [];
  }

  window.HairlineHost = { mountAll: mountAll, destroyAll: destroyAll, names: function () { return Object.keys(registry); } };

  // The figure files load right after this one: draw once they have all arrived.
  document.addEventListener("DOMContentLoaded", function () { mountAll(); }, { once: true });
})();
