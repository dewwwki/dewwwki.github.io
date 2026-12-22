/* ==========================================================================
   media.js
   Small shared tools for the Creative and Engineering pages: reading a YouTube
   address, and showing a video as a picture until the visitor presses play.
   ========================================================================== */
(function () {
  "use strict";

  var Site = window.Site;
  if (!Site) return;

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    for (var key in attrs || {}) node.setAttribute(key, attrs[key]);
    return node;
  }

  /* A link that opens in a new tab, with a hidden "(new tab)" note for screen readers */
  function externalLink(className, url, labelKey) {
    var a = el("a", className, { href: url, target: "_blank", rel: "noopener" });
    var label = el("span", "", { "data-i18n": labelKey });
    var hint = el("span", "sr-only", { "data-i18n": "link.newTab" });
    a.appendChild(label);
    a.appendChild(document.createTextNode(" "));
    a.appendChild(hint);
    Site.translate(a);
    Site.onLanguage(function () { Site.translate(a); });
    return a;
  }

  /* Accepts a video ID or any usual YouTube address (watch, youtu.be, shorts, embed, live) */
  function videoId(value) {
    var v = Site.clean(value);
    if (/^[\w-]{11}$/.test(v)) return v;
    var match = v.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
    return match ? match[1] : "";
  }

  /* options: title() returns the current title; thumbnail is an optional picture address */
  function youtube(id, options) {
    var watchUrl = "https://www.youtube.com/watch?v=" + id;
    var frame = el("div", "video__frame");
    var play = el("button", "video__play", { type: "button" });
    var picture = el("img", "video__thumb", { alt: "", width: "1280", height: "720", decoding: "async" });
    var tries = [options.thumbnail || "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg",
      "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"];
    var attempt = 0;
    var next = function () {
      attempt += 1;
      if (attempt < tries.length) picture.src = tries[attempt];
      else picture.remove();
    };
    picture.onerror = next;
    picture.onload = function () {
      /* YouTube answers with a tiny grey picture when a size does not exist */
      if (picture.naturalWidth <= 120) next();
      else picture.classList.add("is-loaded");
    };
    picture.src = tries[0];

    var icon = el("span", "video__icon", { "aria-hidden": "true" });
    icon.innerHTML = '<svg viewBox="0 0 24 24" focusable="false"><path d="M8 5.5v13l11-6.5z"/></svg>';
    var label = el("span", "sr-only");
    play.appendChild(picture);
    play.appendChild(icon);
    play.appendChild(label);
    frame.appendChild(play);

    var update = function () { label.textContent = Site.t("creative.video.play", { title: options.title() }); };
    update();
    Site.onLanguage(update);

    play.addEventListener("click", function () {
      /* YouTube refuses to play inside a page opened straight from your computer (file://): open it there instead */
      if (window.location.protocol === "file:") {
        window.open(watchUrl, "_blank", "noopener");
        return;
      }
      var player = el("iframe", "video__player", {
        src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0",
        title: options.title(),
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
        referrerpolicy: "strict-origin-when-cross-origin",
        allowfullscreen: ""
      });
      player.addEventListener("load", function () {
        player.classList.add("is-loaded");
        window.setTimeout(function () { play.hidden = true; }, 600);
      });
      play.setAttribute("tabindex", "-1");
      frame.appendChild(player);
      player.focus({ preventScroll: true });
    });

    return { frame: frame, watchUrl: watchUrl };
  }

  window.Media = { el: el, externalLink: externalLink, videoId: videoId, youtube: youtube };
})();
