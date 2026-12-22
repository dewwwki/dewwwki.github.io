/* ==========================================================================
   site.js
   What every page shares: your information from site-config.js, the FR / EN
   switch, the highlighted menu entry, the footer links and the animation switch.
   You normally never need to edit this file.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var config = window.SITE_CONFIG || {};
  var dict = window.SITE_TRANSLATIONS || { fr: {}, en: {} };
  var LANGS = ["fr", "en"];
  var LANG_KEY = "portfolio-lang";
  var MOTION_KEY = "portfolio-motion";
  var listeners = [];
  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  function load(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* private browsing */ } }

  /* Empty text or "YOUR_..." means "not filled in yet" */
  function clean(value) {
    if (typeof value !== "string") return "";
    var v = value.trim();
    return /^YOUR_/i.test(v) ? "" : v;
  }

  /* 1. a ?lang= in the address  2. the visitor's last choice  3. the browser's languages  4. French */
  function detect() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(fromUrl) > -1) { save(LANG_KEY, fromUrl); return fromUrl; }
    var saved = load(LANG_KEY);
    if (LANGS.indexOf(saved) > -1) return saved;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i] || "").toLowerCase().split("-")[0];
      if (LANGS.indexOf(base) > -1) return base;
    }
    return LANGS.indexOf(config.fallbackLanguage) > -1 ? config.fallbackLanguage : "fr";
  }

  var lang = detect();

  function displayName() {
    return clean(config.name) || clean(config.username) || "YOUR_NAME";
  }

  /* A sentence from content/translations.js, with {name}, {year} and {n} filled in */
  function t(key, vars) {
    var text = dict[lang] && dict[lang][key];
    if (text === undefined) text = dict.fr && dict.fr[key];
    if (text === undefined) return key;
    var values = { name: displayName(), year: new Date().getFullYear() };
    for (var k in vars || {}) values[k] = vars[k];
    return text.replace(/\{(\w+)\}/g, function (all, name) { return name in values ? values[name] : all; });
  }

  /* A bilingual value {fr: "...", en: "..."} from your content files; falls back to the other language */
  function pick(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      var other = lang === "fr" ? "en" : "fr";
      return pick(value[lang]) || pick(value[other]);
    }
    if (Array.isArray(value)) return value.map(pick).filter(Boolean).join("\n\n");
    return clean(value);
  }

  /* Only the current language: used for your tagline and introduction, so a missing
     translation shows the default sentence instead of the other language */
  function own(value) {
    return value && typeof value === "object" ? clean(value[lang]) : clean(value);
  }

  function each(selector, fn, scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll(selector), fn);
  }

  function translate(scope) {
    each("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); }, scope);
    each("[data-i18n-attr]", function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    }, scope);
  }

  function identity() {
    var name = displayName();
    var user = clean(config.username);
    var values = {
      name: name,
      initial: name === "YOUR_NAME" ? "" : name.charAt(0).toUpperCase(),
      username: user && clean(config.name) && user !== name ? "@" + user : "",
      tagline: own(config.tagline) || t("home.defaultTagline"),
      intro: own(config.intro) || t("home.defaultIntro")
    };
    each("[data-identity]", function (el) {
      var key = el.getAttribute("data-identity");
      el.textContent = values[key] || "";
      el.hidden = !values[key];
    });
    each(".avatar__img", function (img) { img.alt = t("home.avatarAlt"); });
  }

  function meta() {
    var page = document.body.getAttribute("data-page");
    if (page === "project") return; /* js/projects.js writes the title of each project */
    if (!(dict[lang] && dict[lang]["meta." + page + ".title"])) return;
    document.title = t("meta." + page + ".title");
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("meta." + page + ".description"));
  }

  function controls() {
    var box = document.querySelector(".lang");
    if (box) box.setAttribute("data-active", lang);
    each("[data-lang]", function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    var off = root.classList.contains("motion-off");
    each("[data-motion-toggle]", function (b) {
      b.textContent = t(off ? "motion.resume" : "motion.pause");
      b.hidden = !!reduceQuery.matches;
    });
  }

  function apply() {
    root.lang = lang;
    translate();
    identity();
    meta();
    controls();
    listeners.forEach(function (fn) { fn(lang); });
  }

  function setLanguage(next) {
    if (next === lang || LANGS.indexOf(next) < 0) return;
    lang = next;
    save(LANG_KEY, lang);
    var url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      try { window.history.replaceState(null, "", url.href); } catch (e) { /* file:// */ }
    }
    if (document.startViewTransition && !reduceQuery.matches && !root.classList.contains("motion-off")) {
      root.classList.add("is-switching");
      var done = function () { root.classList.remove("is-switching"); };
      document.startViewTransition(apply).finished.then(done, done);
    } else {
      apply();
    }
  }

  /* ---------- Menu: a glass thumb slides to the current page, and follows the mouse ---------- */
  function navigation() {
    var nav = document.querySelector(".nav");
    var thumb = nav && nav.querySelector(".nav__thumb");
    if (!thumb) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var current = -1;
    links.forEach(function (a, i) { if (a.hasAttribute("aria-current")) current = i; });
    if (current < 0) { thumb.hidden = true; return; }
    var move = function (i) { thumb.style.setProperty("--i", i); };

    var previous = null;
    try { previous = window.sessionStorage.getItem("portfolio-nav"); } catch (e) { /* ignore */ }
    thumb.classList.add("is-instant");
    move(previous === null ? current : Number(previous));
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        thumb.classList.remove("is-instant");
        move(current);
      });
    });
    try { window.sessionStorage.setItem("portfolio-nav", String(current)); } catch (e) { /* ignore */ }

    links.forEach(function (a, i) {
      a.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") move(i); });
      a.addEventListener("focus", function () { move(i); });
      a.addEventListener("blur", function () { move(current); });
    });
    nav.addEventListener("pointerleave", function () { move(current); });
  }

  /* ---------- Elements that fade in when they reach the screen ---------- */
  var observer = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.05 }) : null;

  function reveal(el) {
    if (observer) observer.observe(el);
    else el.classList.add("is-in");
  }

  /* ---------- Profile picture ---------- */
  function avatar() {
    var holder = document.querySelector("[data-avatar] .avatar__inner");
    var source = clean(config.profileImage);
    if (!holder || !source) return;
    var img = new Image();
    img.className = "avatar__img";
    img.width = 264;
    img.height = 264;
    img.decoding = "async";
    img.setAttribute("fetchpriority", "high");
    img.alt = t("home.avatarAlt");
    img.onload = function () { img.classList.add("is-loaded"); };
    img.onerror = function () { img.remove(); };
    img.src = source;
    holder.appendChild(img);
  }

  /* ---------- Footer links: YouTube, Spotify and your own extra links ---------- */
  function footerLinks() {
    var list = document.querySelector("[data-links]");
    if (!list) return;
    var items = [];
    var youtube = config.youtube && clean(config.youtube.channelUrl);
    var spotify = config.spotify && clean(config.spotify.playlistUrl);
    if (youtube) items.push({ url: youtube, label: "YouTube" });
    if (spotify) items.push({ url: spotify, label: "Spotify" });
    (config.links || []).forEach(function (link) {
      if (link && clean(link.url) && pick(link.label)) items.push({ url: clean(link.url), label: link.label });
    });
    items.forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener";
      var name = document.createElement("span");
      name.setAttribute("translate", "no");
      var hint = document.createElement("span");
      hint.className = "sr-only";
      a.appendChild(name);
      a.appendChild(hint);
      li.appendChild(a);
      list.appendChild(li);
      var update = function () {
        name.textContent = typeof item.label === "string" ? item.label : pick(item.label);
        hint.textContent = " " + t("link.newTab");
      };
      update();
      listeners.push(update);
    });
  }

  /* On a computer, a mouse click on a drawing of the home page opens its page (the button below does
     the same for keyboards, screen readers and touch screens, where the finger plays with the drawing) */
  function drawings() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    each(".well[data-href]", function (well) {
      well.classList.add("is-link");
      well.addEventListener("click", function (e) {
        if (e.pointerType === "touch" || e.pointerType === "pen") return;
        var href = well.getAttribute("data-href");
        if (e.ctrlKey || e.metaKey) window.open(href, "_blank", "noopener");
        else window.location.assign(href);
      });
    });
  }

  /* A typo in one of your files (a missing comma or quote) stops it from loading: say which one */
  function typos() {
    var broken = [];
    if (!window.SITE_CONFIG) broken.push("site-config.js");
    if (!window.SITE_TRANSLATIONS) broken.push("content/translations.js");
    if (document.querySelector("[data-projects], [data-project]") && !window.PROJECTS) broken.push("content/projects.js");
    var main = document.getElementById("main");
    if (!broken.length || !main) return;
    var box = document.createElement("p");
    box.className = "alert";
    box.setAttribute("role", "alert");
    box.textContent = "Erreur dans " + broken.join(", ") + " : il manque sans doute une virgule ou un guillemet. " +
      "/ Error in " + broken.join(", ") + ": a comma or a quote is probably missing.";
    main.insertBefore(box, main.firstChild);
  }

  window.Site = {
    config: config,
    clean: clean,
    t: t,
    pick: pick,
    reveal: reveal,
    translate: translate,
    language: function () { return lang; },
    onLanguage: function (fn) { listeners.push(fn); },
    motionAllowed: function () { return !reduceQuery.matches && !root.classList.contains("motion-off"); }
  };

  root.classList.toggle("motion-off", load(MOTION_KEY) === "off");
  apply();
  avatar();
  footerLinks();
  navigation();
  drawings();
  typos();
  each("[data-reveal]", reveal);
  each("[data-lang]", function (b) {
    b.addEventListener("click", function () { setLanguage(b.getAttribute("data-lang")); });
  });
  each("[data-motion-toggle]", function (b) {
    b.addEventListener("click", function () {
      var off = !root.classList.contains("motion-off");
      root.classList.toggle("motion-off", off);
      save(MOTION_KEY, off ? "off" : "on");
      controls();
    });
  });
  root.classList.add("is-ready");
})();
