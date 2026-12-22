/* ==========================================================================
   projects.js  (the Engineering page and each project page)
   Reads your projects from content/projects.js and builds:
   - engineering.html : one card per project, with category filters
   - project.html?id=... : the full page of one project, with its pictures
   You normally never need to edit this file: add projects in content/projects.js.
   ========================================================================== */
(function () {
  "use strict";

  var Site = window.Site;
  var Media = window.Media;
  if (!Site || !Media) return;
  var el = Media.el;

  var projects = (window.PROJECTS || []).filter(function (p) { return p && p.id && !p.hidden; });
  var page = document.body.getAttribute("data-page");

  /* "photo.jpg" lives in assets/projects/<id>/ ; a path with "/" or "http" is used as written */
  function path(project, file) {
    var f = String(file || "");
    return /^(https?:)?\/\//.test(f) || f.indexOf("/") > -1 ? f : "assets/projects/" + project.id + "/" + f;
  }

  function kind(item) {
    if (item.youtube) return "youtube";
    if (/\.(mp4|webm|mov)$/i.test(item.file)) return "video";
    if (/\.gif$/i.test(item.file)) return "gif";
    return "image";
  }

  function projectUrl(project) { return "project.html?id=" + encodeURIComponent(project.id); }

  /* Text that changes with the language: register once, refresh on FR/EN */
  function live(update) {
    update();
    Site.onLanguage(update);
  }

  function text(tag, className, value) {
    var node = el(tag, className);
    live(function () { node.textContent = value(); });
    return node;
  }

  function monthYear(value) {
    var m = /^(\d{4})-(\d{2})/.exec(value || "");
    if (!m) return "";
    return new Intl.DateTimeFormat(Site.language(), { month: "long", year: "numeric" }).format(new Date(+m[1], +m[2] - 1, 1));
  }

  function badges(project) {
    var list = el("ul", "badges");
    var add = function (className, value) {
      var li = el("li", "chip " + className);
      live(function () {
        li.textContent = value();
        li.hidden = !li.textContent;
      });
      list.appendChild(li);
    };
    if (project.example) add("chip--example", function () { return Site.t("project.example"); });
    add("chip--category", function () { return Site.pick(project.category); });
    add("chip--status", function () { return project.status ? Site.t("project.status." + project.status) : ""; });
    return list;
  }

  /* The project's cover, or a plain drawn placeholder when it has none */
  function cover(project, eager) {
    var box = el("div", "cover");
    box.style.viewTransitionName = "cover-" + String(project.id).replace(/[^\w-]/g, "-");
    if (project.cover) {
      var img = el("img", "", { width: "1600", height: "900", decoding: "async" });
      if (eager) img.setAttribute("fetchpriority", "high");
      else img.setAttribute("loading", "lazy");
      live(function () { img.alt = Site.pick(project.coverAlt) || Site.t("project.coverAlt", { title: Site.pick(project.title) }); });
      img.onerror = function () { img.remove(); box.classList.add("cover--empty"); };
      img.src = path(project, project.cover);
      box.appendChild(img);
    } else {
      box.classList.add("cover--empty");
    }
    return box;
  }

  /* ====================================================================== */
  /* Engineering page: the cards                                             */
  /* ====================================================================== */

  function card(project, index) {
    var article = el("article", "card glass", { "data-category": Site.clean(project.category && project.category.fr) });
    article.style.setProperty("--i", String(index % 3));
    article.setAttribute("data-reveal", "");
    var body = el("div", "card__body");
    var title = el("h3", "card__title");
    var link = text("a", "card__link", function () { return Site.pick(project.title); });
    link.href = projectUrl(project);
    title.appendChild(link);
    body.appendChild(badges(project));
    body.appendChild(title);
    body.appendChild(text("p", "card__summary", function () { return Site.pick(project.summary); }));
    var more = text("span", "button button--ghost card__more", function () { return Site.t("project.open"); });
    more.setAttribute("aria-hidden", "true");
    body.appendChild(more);
    article.appendChild(cover(project, index === 0));
    article.appendChild(body);
    return article;
  }

  function filters(grid, cards) {
    var bar = document.querySelector("[data-filters]");
    if (!bar) return;
    var categories = [];
    projects.forEach(function (p) {
      var key = Site.clean(p.category && p.category.fr);
      if (key && !categories.some(function (c) { return c.key === key; })) categories.push({ key: key, label: p.category });
    });
    if (categories.length < 2) return;
    bar.hidden = false;
    var buttons = [{ key: "", label: null }].concat(categories).map(function (c) {
      var b = text("button", "chip chip--filter", function () { return c.label ? Site.pick(c.label) : Site.t("engineering.all"); });
      b.type = "button";
      bar.appendChild(b);
      b.addEventListener("click", function () { choose(c.key, true); });
      return { key: c.key, node: b };
    });

    function choose(key, remember) {
      if (!buttons.some(function (b) { return b.key === key; })) key = "";
      buttons.forEach(function (b) { b.node.setAttribute("aria-pressed", String(b.key === key)); });
      cards.forEach(function (card) { card.hidden = !!key && card.getAttribute("data-category") !== key; });
      if (remember) {
        var url = new URL(window.location.href);
        if (key) url.searchParams.set("cat", key);
        else url.searchParams.delete("cat");
        try { window.history.replaceState(null, "", url.href); } catch (e) { /* file:// */ }
      }
    }
    choose(new URLSearchParams(window.location.search).get("cat") || "", false);
  }

  function list() {
    var grid = document.querySelector("[data-projects]");
    if (!grid) return;
    if (!projects.length) {
      var none = el("div", "empty glass");
      none.appendChild(text("h3", "empty__title", function () { return Site.t("engineering.empty.title"); }));
      none.appendChild(text("p", "empty__text", function () { return Site.t("engineering.empty.text"); }));
      grid.appendChild(none);
      return;
    }
    var cards = projects.map(function (p, i) {
      var c = card(p, i);
      grid.appendChild(c);
      Site.reveal(c);
      return c;
    });
    filters(grid, cards);
  }

  /* ====================================================================== */
  /* Project page                                                            */
  /* ====================================================================== */

  /* Paragraphs, and lines starting with "- " become a bulleted list */
  function prose(value) {
    var box = el("div", "prose");
    live(function () {
      var v = value && typeof value === "object" && !Array.isArray(value)
        ? value[Site.language()] || value.fr || value.en
        : value;
      var lines = Array.isArray(v) ? v : String(v || "").split(/\n\s*\n|\n(?=- )/);
      box.textContent = "";
      var ul = null;
      lines.forEach(function (raw) {
        var line = Site.clean(raw);
        if (!line) return;
        if (line.indexOf("- ") === 0) {
          if (!ul) { ul = el("ul"); box.appendChild(ul); }
          var li = el("li");
          li.textContent = line.slice(2);
          ul.appendChild(li);
        } else {
          ul = null;
          var p = el("p");
          p.textContent = line;
          box.appendChild(p);
        }
      });
    });
    return box;
  }

  var pictures = [];

  function media(project, item) {
    var figure = el("figure", "media media--" + kind(item));
    var alt = function () { return Site.pick(item.alt) || Site.pick(item.caption) || Site.pick(project.title); };

    if (kind(item) === "youtube") {
      var id = Media.videoId(item.youtube);
      if (!id) return null;
      figure.appendChild(Media.youtube(id, { title: alt }).frame);
    } else if (kind(item) === "video") {
      var video = el("video", "media__video", { controls: "", playsinline: "", preload: "metadata" });
      if (item.poster) video.poster = path(project, item.poster);
      var source = el("source", "", { src: path(project, item.file), type: /\.webm$/i.test(item.file) ? "video/webm" : "video/mp4" });
      video.appendChild(source);
      var download = el("a", "", { href: path(project, item.file) });
      live(function () { download.textContent = Site.t("project.video.download"); video.setAttribute("aria-label", alt()); });
      video.appendChild(download);
      figure.appendChild(video);
    } else {
      var src = path(project, item.file);
      var button = el("button", "media__open", { type: "button" });
      var img = el("img", "", { width: "800", height: "600", loading: "lazy", decoding: "async" });
      img.src = src;
      var label = el("span", "sr-only");
      live(function () {
        img.alt = alt();
        label.textContent = " " + Site.t("project.enlarge");
      });
      button.appendChild(img);
      button.appendChild(label);
      figure.appendChild(button);
      var entry = { src: src, alt: alt, caption: function () { return Site.pick(item.caption); }, opener: button };
      pictures.push(entry);
      button.addEventListener("click", function () { openViewer(pictures.indexOf(entry)); });
      if (kind(item) === "gif") gif(figure, img);
    }

    var caption = text("figcaption", "media__caption", function () { return Site.pick(item.caption); });
    live(function () { caption.hidden = !Site.pick(item.caption); });
    figure.appendChild(caption);
    return figure;
  }

  /* A GIF can be paused (it starts paused for visitors who asked for less motion) */
  function gif(figure, img) {
    var canvas = el("canvas", "media__still", { "aria-hidden": "true" });
    var toggle = el("button", "chip chip--filter media__pause", { type: "button" });
    var paused = !Site.motionAllowed();
    var draw = function () {
      if (!img.naturalWidth) return;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext("2d").drawImage(img, 0, 0);
    };
    var sync = function () {
      figure.classList.toggle("is-paused", paused);
      toggle.textContent = Site.t(paused ? "project.gif.play" : "project.gif.pause");
      if (paused) draw();
    };
    img.addEventListener("load", sync);
    toggle.addEventListener("click", function () { paused = !paused; sync(); });
    figure.querySelector(".media__open").appendChild(canvas);
    figure.appendChild(toggle);
    live(sync);
  }

  /* ---------- Full-screen picture viewer ---------- */
  var viewer = null;
  var current = 0;

  function buildViewer() {
    var dialog = el("dialog", "viewer");
    dialog.innerHTML =
      '<div class="viewer__panel">' +
      '<div class="viewer__stage"><img class="viewer__img" alt=""><img class="viewer__img" alt=""></div>' +
      '<p class="viewer__caption" aria-live="polite"></p>' +
      '<div class="viewer__bar">' +
      '<button type="button" class="viewer__btn" data-step="-1"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<span class="viewer__count"></span>' +
      '<button type="button" class="viewer__btn" data-step="1"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<button type="button" class="viewer__btn viewer__close"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      "</div></div>";
    document.body.appendChild(dialog);
    var layers = dialog.querySelectorAll(".viewer__img");
    viewer = {
      dialog: dialog,
      layers: layers,
      front: 0,
      caption: dialog.querySelector(".viewer__caption"),
      count: dialog.querySelector(".viewer__count"),
      prev: dialog.querySelector('[data-step="-1"]'),
      next: dialog.querySelector('[data-step="1"]'),
      close: dialog.querySelector(".viewer__close")
    };
    viewer.prev.addEventListener("click", function () { show(current - 1); });
    viewer.next.addEventListener("click", function () { show(current + 1); });
    viewer.close.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
    var startX = null;
    dialog.addEventListener("pointerdown", function (e) { startX = e.pointerType === "mouse" ? null : e.clientX; });
    dialog.addEventListener("pointerup", function (e) {
      if (startX !== null && Math.abs(e.clientX - startX) > 50) show(current + (e.clientX < startX ? 1 : -1));
      startX = null;
    });
    dialog.addEventListener("close", function () { document.documentElement.classList.remove("viewer-open"); });
    Site.onLanguage(labels);
    labels();
  }

  function labels() {
    if (!viewer) return;
    viewer.dialog.setAttribute("aria-label", Site.t("viewer.title"));
    viewer.prev.setAttribute("aria-label", Site.t("viewer.previous"));
    viewer.next.setAttribute("aria-label", Site.t("viewer.next"));
    viewer.close.setAttribute("aria-label", Site.t("viewer.close"));
  }

  /* Crossfade: the new picture loads in the hidden layer, then fades over the old one */
  function show(index) {
    var item = pictures[(index + pictures.length) % pictures.length];
    current = pictures.indexOf(item);
    var back = viewer.layers[1 - viewer.front];
    var done = false;
    var ready = function () {
      if (done) return; /* a cached picture can report "loaded" twice */
      done = true;
      viewer.layers[viewer.front].classList.remove("is-shown");
      back.classList.add("is-shown");
      viewer.layers[viewer.front].setAttribute("aria-hidden", "true");
      back.removeAttribute("aria-hidden");
      viewer.front = 1 - viewer.front;
    };
    back.onload = ready;
    back.alt = item.alt();
    back.src = item.src;
    if (back.complete && back.naturalWidth) ready();
    viewer.caption.textContent = item.caption();
    viewer.count.textContent = (current + 1) + " / " + pictures.length;
    viewer.prev.hidden = viewer.next.hidden = viewer.count.hidden = pictures.length < 2;
  }

  function openViewer(index) {
    if (!viewer) buildViewer();
    if (typeof viewer.dialog.showModal !== "function") {
      window.open(pictures[index].src, "_blank", "noopener");
      return;
    }
    document.documentElement.classList.add("viewer-open");
    viewer.dialog.showModal();
    show(index);
  }

  function missing(root) {
    var box = el("div", "empty glass");
    box.appendChild(text("h1", "empty__title", function () { return Site.t("project.missing.title"); }));
    box.appendChild(text("p", "empty__text", function () { return Site.t("project.missing.text"); }));
    var back = text("a", "button", function () { return Site.t("project.back"); });
    back.href = "engineering.html";
    box.appendChild(back);
    root.appendChild(box);
  }

  function detail() {
    var root = document.querySelector("[data-project]");
    if (!root) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var index = -1;
    projects.forEach(function (p, i) { if (p.id === id) index = i; });
    if (index < 0) {
      live(function () { document.title = Site.t("project.missing.title"); });
      missing(root);
      return;
    }
    var project = projects[index];

    live(function () {
      var title = Site.pick(project.title);
      document.title = Site.t("meta.project.title", { title: title });
      var description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute("content", Site.pick(project.summary));
    });

    var back = text("a", "back", function () { return Site.t("project.back"); });
    back.href = "engineering.html";
    root.appendChild(back);

    var head = el("header", "project__head rise");
    head.appendChild(badges(project));
    head.appendChild(text("h1", "project__title", function () { return Site.pick(project.title); }));
    head.appendChild(text("p", "project__summary", function () { return Site.pick(project.summary); }));
    var date = text("p", "project__date", function () { return monthYear(project.date); });
    live(function () { date.hidden = !monthYear(project.date); });
    head.appendChild(date);
    root.appendChild(head);

    var figure = cover(project, true);
    figure.classList.add("project__cover", "glass");
    root.appendChild(figure);

    (project.sections || []).forEach(function (section) {
      var block = el("section", "block glass");
      block.setAttribute("data-reveal", "");
      block.appendChild(text("h2", "block__title", function () { return Site.pick(section.title); }));
      block.appendChild(prose(section.text));
      var items = (section.media || []).map(function (m) { return media(project, m); }).filter(Boolean);
      if (items.length) {
        var strip = el("div", "block__media");
        items.forEach(function (m) { strip.appendChild(m); });
        block.appendChild(strip);
      }
      root.appendChild(block);
      Site.reveal(block);
    });

    var gallery = (project.gallery || []).map(function (m) { return media(project, m); }).filter(Boolean);
    if (gallery.length) {
      var section = el("section", "gallery");
      section.appendChild(text("h2", "gallery__title", function () { return Site.t("project.gallery"); }));
      var grid = el("div", "gallery__grid");
      gallery.forEach(function (m) {
        m.setAttribute("data-reveal", "");
        grid.appendChild(m);
        Site.reveal(m);
      });
      section.appendChild(grid);
      root.appendChild(section);
    }

    if (projects.length > 1) {
      var nav = el("nav", "pager");
      live(function () { nav.setAttribute("aria-label", Site.t("project.others")); });
      [[index - 1, "project.previous"], [index + 1, "project.next"]].forEach(function (step) {
        var other = projects[step[0]];
        if (!other) return;
        var link = el("a", "pager__link glass");
        link.href = projectUrl(other);
        link.appendChild(text("span", "pager__label", function () { return Site.t(step[1]); }));
        link.appendChild(text("span", "pager__name", function () { return Site.pick(other.title); }));
        nav.appendChild(link);
      });
      root.appendChild(nav);
    }
  }

  if (page === "engineering") list();
  if (page === "project") detail();
})();
