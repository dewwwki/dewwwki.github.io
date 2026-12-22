/* ==========================================================================
   creative.js  (the Creative page)
   Shows your YouTube channel, one featured video and your Spotify playlist.
   Video data comes from data/youtube.json (written by the automatic GitHub task),
   otherwise from the "featuredVideo" you type in site-config.js.
   Nothing plays until the visitor presses a button.
   ========================================================================== */
(function () {
  "use strict";

  var Site = window.Site;
  var Media = window.Media;
  if (!Site || !Media) return;
  var el = Media.el;
  var youtube = Site.config.youtube || {};
  var spotify = Site.config.spotify || {};

  var channelBox = document.querySelector("[data-channel]");
  var videoBox = document.querySelector("[data-video]");
  var musicBox = document.querySelector("[data-spotify]");

  function handleFrom(url) {
    var match = String(url || "").match(/youtube\.com\/(@[^\/?#]+)/);
    return match ? decodeURIComponent(match[1]) : "";
  }

  function spotifyItem(value) {
    var match = Site.clean(value).match(/(playlist|album|track)[\/:]([A-Za-z0-9]{10,})/);
    return match ? { type: match[1], id: match[2] } : null;
  }

  /* "1 view" / "12 k views", following the visitor's language */
  function count(key, value) {
    var lang = Site.language();
    var rule = new Intl.PluralRules(lang).select(value);
    var number = new Intl.NumberFormat(lang, { notation: value >= 10000 ? "compact" : "standard", maximumFractionDigits: 1 }).format(value);
    return Site.t(key + (rule === "one" ? ".one" : ".other"), { n: number });
  }

  /* A friendly message when something is not set up yet */
  function empty(box, titleKey, textKey, url) {
    var wrap = el("div", "empty");
    wrap.appendChild(el("h3", "empty__title", { "data-i18n": titleKey }));
    wrap.appendChild(el("p", "empty__text", { "data-i18n": textKey }));
    if (url) wrap.appendChild(Media.externalLink("button", url, "creative.openChannel"));
    box.appendChild(wrap);
    Site.translate(wrap);
    Site.onLanguage(function () { Site.translate(wrap); });
  }

  /* ---------- Channel card ---------- */

  function channel(data) {
    if (!channelBox) return;
    var info = (data && data.channel) || {};
    var url = info.url || Site.clean(youtube.channelUrl);
    var title = info.title || Site.clean(youtube.channelName) || "YouTube";
    var picture = info.thumbnail || Site.clean(youtube.channelLogo);
    channelBox.textContent = "";

    var logo = el("div", "channel__logo", { "aria-hidden": "true" });
    logo.textContent = title.charAt(0).toUpperCase();
    if (picture) {
      var img = el("img", "", { alt: "", width: "88", height: "88", decoding: "async", referrerpolicy: "no-referrer" });
      img.onload = function () { img.classList.add("is-loaded"); };
      img.onerror = function () { img.remove(); };
      img.src = picture;
      logo.appendChild(img);
    }

    var text = el("div", "channel__text");
    var name = el("h2", "channel__name", { translate: "no" });
    name.textContent = title;
    var meta = el("p", "channel__meta");
    text.appendChild(name);
    text.appendChild(meta);
    channelBox.appendChild(logo);
    channelBox.appendChild(text);
    if (url) channelBox.appendChild(Media.externalLink("button channel__button", url, "creative.openChannel"));

    var update = function () {
      var parts = [];
      var handle = info.handle || handleFrom(url);
      if (handle) parts.push(handle);
      if (typeof info.subscribers === "number") parts.push(count("creative.subscribers", info.subscribers));
      meta.textContent = parts.join(", ");
    };
    update();
    Site.onLanguage(update);
  }

  /* ---------- Featured video ---------- */

  function featured(data) {
    if (!videoBox) return;
    var fromData = data && data.video && Media.videoId(data.video.id);
    var id = fromData || Media.videoId(youtube.featuredVideo);
    var info = fromData ? data.video : null;
    videoBox.textContent = "";

    if (!id) {
      empty(videoBox, "creative.noVideo.title", "creative.noVideo.text", Site.clean(youtube.channelUrl));
      return;
    }

    var currentTitle = function () {
      return (info && info.title) || Site.pick(youtube.featuredVideoTitle) || Site.t("creative.video.fallbackTitle");
    };
    var player = Media.youtube(id, { title: currentTitle, thumbnail: info && info.thumbnail });

    var body = el("div", "video__body");
    var title = el("h3", "video__title");
    var stats = el("p", "video__stats");
    body.appendChild(title);
    body.appendChild(stats);
    body.appendChild(Media.externalLink("button button--ghost", player.watchUrl, "creative.video.watch"));
    videoBox.appendChild(player.frame);
    videoBox.appendChild(body);

    var update = function () {
      title.textContent = currentTitle();
      var parts = [];
      if (info && typeof info.views === "number") parts.push(count("creative.views", info.views));
      if (info && typeof info.likes === "number") parts.push(count("creative.likes", info.likes));
      if (info && info.publishedAt) {
        parts.push(new Intl.DateTimeFormat(Site.language(), { dateStyle: "medium" }).format(new Date(info.publishedAt)));
      }
      stats.textContent = "";
      parts.forEach(function (part) {
        var item = el("span");
        item.textContent = part;
        stats.appendChild(item);
      });
      stats.hidden = !parts.length;
    };
    update();
    Site.onLanguage(update);
  }

  /* ---------- Spotify: the official player; the visitor presses play ---------- */

  function music() {
    if (!musicBox) return;
    var item = spotifyItem(spotify.playlistUrl);
    if (!item) {
      empty(musicBox, "creative.noPlaylist.title", "creative.noPlaylist.text", "");
      return;
    }
    var frame = el("div", "spotify__frame");
    var waiting = el("p", "spotify__wait", { "data-i18n": "creative.music.loading" });
    var player = el("iframe", "spotify__player", {
      src: "https://open.spotify.com/embed/" + item.type + "/" + item.id + "?utm_source=generator&theme=0",
      width: "100%",
      height: "352",
      loading: "lazy",
      allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    });
    player.addEventListener("load", function () { player.classList.add("is-loaded"); });
    frame.appendChild(waiting);
    frame.appendChild(player);
    musicBox.appendChild(frame);
    musicBox.appendChild(Media.externalLink("button button--ghost", "https://open.spotify.com/" + item.type + "/" + item.id, "creative.music.open"));
    var update = function () {
      player.title = Site.t("creative.music.title");
      Site.translate(frame);
    };
    update();
    Site.onLanguage(update);
  }

  /* data/youtube.json may be absent (or unreadable when the page is opened from your computer): that is fine */
  function loadData() {
    if (window.location.protocol === "file:") return Promise.resolve(null);
    return fetch("data/youtube.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  /* Draw at once from your own settings, then refine if the automatic data file has something */
  channel(null);
  featured(null);
  music();
  loadData().then(function (data) {
    if (data && data.channel) channel(data);
    if (data && data.video && Media.videoId(data.video.id)) featured(data);
  });
})();
