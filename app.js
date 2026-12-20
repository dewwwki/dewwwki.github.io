(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const identity = config.identity || {};
  const social = config.social || {};
  const creative = config.creative || {};
  const engineering = config.engineering || {};
  const currentYear = new Date().getFullYear();

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const safeURL = (value = "") => {
    const raw = String(value).trim();
    // Relative local assets are safe and keep working on GitHub Pages and local previews.
    if (/^(\.\/)?assets\/[a-zA-Z0-9_./-]+$/.test(raw)) return raw.replace(/^\.\//, "");
    try {
      const parsed = new URL(raw, window.location.href);
      if (["https:", "http:"].includes(parsed.protocol)) return parsed.href;
      return "";
    } catch {
      return "";
    }
  };

  const youtubeEmbedURL = (id) => {
    const clean = String(id || "").trim();
    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(clean)) return "";
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(clean)}?rel=0`;
  };

  function applyIdentity() {
    document.querySelectorAll("[data-identity]").forEach((element) => {
      const key = element.dataset.identity;
      if (typeof identity[key] === "string" && identity[key].trim()) {
        element.textContent = identity[key];
      }
    });
    document.querySelectorAll("[data-current-year]").forEach((element) => {
      element.textContent = String(currentYear);
    });
    const name = identity.name || "YOUR NAME";
    document.title = document.title.replace("Personal Portfolio", name);
  }

  const socialDefinitions = [
    { key: "youtube", label: "YouTube", descriptor: "Videos & uploads", mark: "▶" },
    { key: "twitch", label: "Twitch", descriptor: "Live streams", mark: "▣" },
    { key: "tiktok", label: "TikTok", descriptor: "Short-form creations", mark: "♪" },
    { key: "github", label: "GitHub", descriptor: "Code & experiments", mark: "⌘" }
  ];

  function renderSocialLinks() {
    const configured = socialDefinitions.filter((item) => safeURL(social[item.key]));
    document.querySelectorAll("[data-social-links]").forEach((container) => {
      container.innerHTML = configured.map((item) =>
        `<a href="${escapeHTML(safeURL(social[item.key]))}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
      ).join("");
    });

    const channelList = document.querySelector("[data-channel-list]");
    if (!channelList) return;

    if (!configured.length) {
      channelList.innerHTML = `
        <div class="social-empty">
          <span class="social-empty-mark" aria-hidden="true">＋</span>
          <span><strong>Your channels will appear here.</strong><br>Add your YouTube, Twitch and TikTok URLs in <code>site-config.js</code>. Empty links stay hidden until you add them.</span>
        </div>`;
      return;
    }

    channelList.innerHTML = configured.map((item) => `
      <a class="social-card" href="${escapeHTML(safeURL(social[item.key]))}" target="_blank" rel="noopener noreferrer">
        <span class="social-icon" aria-hidden="true">${item.mark}</span>
        <span class="social-meta"><strong>${item.label}</strong><span>${item.descriptor}</span></span>
        <span class="social-arrow" aria-hidden="true">↗</span>
      </a>`).join("");
  }

  function setupMusicPlayer() {
    const section = document.querySelector("[data-music-section]");
    if (!section) return;
    const music = creative.music || {};
    const source = safeURL(music.src || "");
    if (!source) return;

    const audio = section.querySelector("[data-music-audio]");
    const toggle = section.querySelector("[data-music-toggle]");
    const volume = section.querySelector("[data-music-volume]");
    const progress = section.querySelector("[data-music-progress]");
    const player = section.querySelector(".music-player");
    section.hidden = false;
    audio.src = source;
    section.querySelector("[data-music-title]").textContent = music.title || "Background music";
    section.querySelector("[data-music-artist]").textContent = music.artist || "";
    audio.volume = Number(volume.value);

    const updateButton = () => {
      const playing = !audio.paused;
      toggle.textContent = playing ? "Ⅱ" : "▶";
      toggle.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
      player.classList.toggle("is-playing", playing);
    };

    toggle.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
        } catch {
          toggle.setAttribute("aria-label", "Playback unavailable. Check the audio file path.");
        }
      } else {
        audio.pause();
      }
      updateButton();
    });
    volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
    audio.addEventListener("play", updateButton);
    audio.addEventListener("pause", updateButton);
    audio.addEventListener("ended", updateButton);
    audio.addEventListener("timeupdate", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
      }
    });
  }

  function renderCreativeItems() {
    const grid = document.querySelector("[data-creative-grid]");
    if (!grid) return;
    const items = Array.isArray(creative.items) ? creative.items : [];
    if (!items.length) {
      grid.innerHTML = `
        <div class="content-empty">
          <span class="empty-icon" aria-hidden="true">✳</span>
          <h3>The first upload is waiting.</h3>
          <p>When you have something to share, add it to <code>creative.items</code> in <code>site-config.js</code>. You can use a YouTube video ID, a thumbnail image, or a link to an external project.</p>
        </div>`;
      return;
    }

    grid.innerHTML = items.map((item, index) => {
      const thumb = safeURL(item.thumbnail || "");
      const title = escapeHTML(item.title || "Untitled creation");
      const description = escapeHTML(item.description || "A creative project.");
      const type = escapeHTML(item.type || "Creation");
      const image = thumb ? `<img src="${escapeHTML(thumb)}" alt="${title}" loading="lazy">` : `<span class="thumb-orbit" aria-hidden="true"></span>`;
      const actionLabel = item.youtubeId || item.thumbnail || item.url ? "OPEN PREVIEW ↗" : "ADD MEDIA IN CONFIG";
      return `
        <article class="content-card">
          <div class="content-thumb">${image}<span class="thumb-play" aria-hidden="true">▶</span></div>
          <div class="content-card-body">
            <span class="content-type">${type}</span>
            <h3>${title}</h3>
            <p>${description}</p>
            <button class="content-open" type="button" data-open-media="${index}">${actionLabel}</button>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-open-media]").forEach((button) => {
      button.addEventListener("click", () => openCreativeMedia(items[Number(button.dataset.openMedia)]));
    });
  }

  function openCreativeMedia(item) {
    if (!item) return;
    const dialog = document.querySelector("[data-media-dialog]");
    const content = document.querySelector("[data-dialog-content]");
    if (!dialog || !content) return;

    const videoSrc = youtubeEmbedURL(item.youtubeId);
    const imageSrc = safeURL(item.thumbnail || "");
    const externalURL = safeURL(item.url || "");
    let media = "";
    if (videoSrc) {
      media = `<iframe class="dialog-media" src="${escapeHTML(videoSrc)}" title="${escapeHTML(item.title || "Video preview")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    } else if (imageSrc) {
      media = `<img class="dialog-image" src="${escapeHTML(imageSrc)}" alt="${escapeHTML(item.title || "Creative project")}">`;
    } else if (externalURL) {
      media = `<a class="button button-primary" href="${escapeHTML(externalURL)}" target="_blank" rel="noopener noreferrer">Open this creation ↗</a>`;
    } else {
      media = `<p>Add a <code>youtubeId</code>, <code>thumbnail</code> or <code>url</code> to this item in <code>site-config.js</code> to enable its preview.</p>`;
    }
    content.innerHTML = `${media}<h2>${escapeHTML(item.title || "Untitled creation")}</h2><p>${escapeHTML(item.description || "")}</p>`;
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  function setupMediaDialog() {
    const dialog = document.querySelector("[data-media-dialog]");
    if (!dialog) return;
    dialog.querySelector("[data-dialog-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      dialog.querySelector("[data-dialog-content]").innerHTML = "";
    });
  }

  function renderEngineeringProjects() {
    const grid = document.querySelector("[data-engineering-grid]");
    if (!grid) return;
    const projects = Array.isArray(engineering.projects) ? engineering.projects : [];
    const filters = document.querySelector("[data-project-filters]");

    const render = (filter) => {
      const visible = projects.filter((project) => filter === "all" || String(project.category || "").toLowerCase() === filter);
      if (!projects.length) {
        grid.innerHTML = `
          <div class="project-empty">
            <span class="empty-icon" aria-hidden="true">⌘</span>
            <h3>The workshop is ready.</h3>
            <p>Your projects will appear here. Add your first entry to <code>engineering.projects</code> in <code>site-config.js</code>. Each project automatically gets a detailed case-study page for its objective, process, challenges, results, images and video.</p>
          </div>`;
        return;
      }
      if (!visible.length) {
        grid.innerHTML = `<div class="project-empty"><h3>No projects in this category yet.</h3><p>Try another filter to see the rest of the archive.</p></div>`;
        return;
      }
      grid.innerHTML = visible.map((project) => {
        const cover = safeURL(project.cover || "");
        const visual = cover ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(project.title || "Project")}" loading="lazy">` : `<span class="project-visual-art" aria-hidden="true"></span>`;
        const id = encodeURIComponent(String(project.id || ""));
        return `
          <article class="project-card">
            <div class="project-visual">${visual}</div>
            <div class="project-card-body">
              <div class="project-card-meta"><span>${escapeHTML(project.category || "Project")}</span><span class="project-status">${escapeHTML(project.status || "In progress")}</span></div>
              <h3>${escapeHTML(project.title || "Untitled project")}</h3>
              <p>${escapeHTML(project.excerpt || project.overview || "Project notes and development details.")}</p>
              <a class="project-card-link" href="project.html?id=${id}">VIEW PROJECT <span aria-hidden="true">↗</span></a>
            </div>
          </article>`;
      }).join("");
    };

    render("all");
    if (filters) {
      filters.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
          filters.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("is-selected", item === button));
          render(button.dataset.filter);
        });
      });
    }
  }

  function renderProjectDetail() {
    const root = document.querySelector("[data-project-detail]");
    if (!root) return;
    const projectId = new URLSearchParams(window.location.search).get("id");
    const projects = Array.isArray(engineering.projects) ? engineering.projects : [];
    const project = projects.find((item) => String(item.id) === String(projectId));
    if (!project) return;

    const notFound = root.querySelector("[data-project-not-found]");
    const content = root.querySelector("[data-project-content]");
    notFound.hidden = true;
    content.hidden = false;
    document.title = `${project.title || "Project"} — ${identity.name || "Engineering Lab"}`;

    const cover = safeURL(project.cover || "");
    const tags = Array.isArray(project.tags) ? project.tags : [];
    const gallery = Array.isArray(project.gallery) ? project.gallery.map(safeURL).filter(Boolean) : [];
    const videoSrc = youtubeEmbedURL(project.videoId);
    const sections = [
      ["Overview", project.overview],
      ["The objective", project.goal],
      ["Process & design decisions", project.process],
      ["Challenges & solutions", project.challenges],
      ["Results & what I learned", project.results]
    ].filter(([, text]) => String(text || "").trim());

    content.innerHTML = `
      <div class="detail-header">
        <p class="eyebrow"><span class="eyebrow-dot"></span> PROJECT CASE STUDY · ${escapeHTML(project.category || "ENGINEERING")}</p>
        <h1>${escapeHTML(project.title || "Untitled project")}</h1>
        <p class="page-lede">${escapeHTML(project.excerpt || project.overview || "")}</p>
        <div class="detail-tags">${tags.map((tag) => `<span class="detail-tag">${escapeHTML(tag)}</span>`).join("")}</div>
      </div>
      <div class="detail-cover">${cover ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(project.title || "Project cover")}">` : `<span class="detail-cover-art" aria-hidden="true"></span>`}</div>
      <div class="detail-body">
        <div>
          <div class="detail-sections">${sections.map(([heading, text]) => `<section class="detail-block"><h2>${heading}</h2><p>${escapeHTML(text)}</p></section>`).join("") || `<section class="detail-block"><h2>Project notes</h2><p>This case study is ready for your notes. Add the overview, objective, process, challenges and results fields to this project in site-config.js.</p></section>`}</div>
          ${videoSrc ? `<div class="detail-video"><iframe src="${escapeHTML(videoSrc)}" title="${escapeHTML(project.title || "Project video")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : ""}
          ${gallery.length ? `<div class="detail-gallery">${gallery.map((src, index) => `<img src="${escapeHTML(src)}" alt="${escapeHTML(project.title || "Project")}, image ${index + 1}" loading="lazy">`).join("")}</div>` : ""}
        </div>
        <aside class="detail-sidebar"><h3>PROJECT DETAILS</h3>
          <div class="detail-fact"><span>Category</span><strong>${escapeHTML(project.category || "Engineering")}</strong></div>
          <div class="detail-fact"><span>Year</span><strong>${escapeHTML(project.year || "—")}</strong></div>
          <div class="detail-fact"><span>Status</span><strong>${escapeHTML(project.status || "In progress")}</strong></div>
          <div class="detail-fact"><span>Tools & skills</span><strong>${escapeHTML(tags.join(" · ") || "Add tags in site-config.js")}</strong></div>
        </aside>
      </div>`;
  }

  function setupRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
  }

  function setupCardLighting() {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--pointer-x", `${x}%`);
        card.style.setProperty("--pointer-y", `${y}%`);
        card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(178,204,255,.105), transparent 43%), linear-gradient(145deg, rgba(255,255,255,.083), rgba(255,255,255,.025) 50%, rgba(125,149,215,.035))`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.background = "";
      });
    });
  }

  applyIdentity();
  renderSocialLinks();
  setupMusicPlayer();
  renderCreativeItems();
  setupMediaDialog();
  renderEngineeringProjects();
  renderProjectDetail();
  setupRevealAnimations();
  setupCardLighting();
})();
