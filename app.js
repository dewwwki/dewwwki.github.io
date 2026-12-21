(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const identity = config.identity || {};
  const translations = window.SITE_TRANSLATIONS || {};
  const fallbackLanguage = "fr";
  const supportedLanguages = ["fr", "en"];
  const storageKey = "portfolio-language";
  const profileFallback = "assets/images/profile-placeholder.svg";
  let language = detectLanguage();
  let gearManuallyPaused = false;
  let featuredVideoRecord = null;

  document.documentElement.classList.add("js");

  function detectLanguage() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (supportedLanguages.includes(saved)) return saved;
    } catch (error) {
      // localStorage can be unavailable in private or restricted contexts.
    }
    const browserLanguage = String(navigator.language || "fr").toLowerCase();
    return browserLanguage.startsWith("en") ? "en" : fallbackLanguage;
  }

  function lookup(object, path) {
    return String(path || "").split(".").reduce((value, key) => {
      if (value && Object.prototype.hasOwnProperty.call(value, key)) return value[key];
      return undefined;
    }, object);
  }

  function translate(key) {
    const current = lookup(translations[language], key);
    if (typeof current === "string") return current;
    const fallback = lookup(translations[fallbackLanguage], key);
    return typeof fallback === "string" ? fallback : key;
  }

  function localizedValue(value) {
    if (typeof value === "string") return value;
    if (value && typeof value === "object") {
      const selected = value[language] || value[fallbackLanguage] || value.en;
      return typeof selected === "string" ? selected : "";
    }
    return "";
  }

  function safeLocalImagePath(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    if (/^(https?:\/\/)/i.test(raw)) return raw;
    if (!/^assets\/images\/[a-zA-Z0-9_./-]+$/.test(raw) || raw.includes("..")) return "";
    return raw;
  }

  function applyIdentity() {
    document.querySelectorAll("[data-identity]").forEach((element) => {
      const key = element.dataset.identity;
      const value = identity[key];
      if (typeof value === "string" && value.trim()) element.textContent = value;
      if (element.hasAttribute("data-hide-if-empty")) element.hidden = !(typeof value === "string" && value.trim());
    });

    const configuredName = typeof identity.name === "string" ? identity.name : "";
    const shortName = typeof identity.shortName === "string" && identity.shortName.trim()
      ? identity.shortName
      : configuredName;
    document.querySelectorAll('[data-identity="shortName"]').forEach((element) => {
      element.textContent = shortName || "YOUR NAME";
    });

    document.querySelectorAll("[data-config-text]").forEach((element) => {
      const key = element.dataset.configText;
      const value = localizedValue(identity[key]);
      if (value) element.textContent = value;
    });

    document.querySelectorAll("[data-identity-image]").forEach((image) => {
      const source = safeLocalImagePath(identity[image.dataset.identityImage]) || profileFallback;
      image.src = source;
      image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied === "true") return;
        image.dataset.fallbackApplied = "true";
        image.src = profileFallback;
      }, { once: true });
    });
  }

  function applyTranslations() {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translate(element.dataset.i18n);
      if (value) element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      element.setAttribute("content", translate(element.dataset.i18nContent));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.setAttribute("alt", translate(element.dataset.i18nAlt));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      element.setAttribute("title", translate(element.dataset.i18nTitle));
    });
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    const page = document.body.dataset.page || "home";
    const title = translate(`meta.${page}Title`);
    if (title) document.title = title;
    updateGearButton();
    renderFeaturedVideo();
  }

  function setLanguage(nextLanguage) {
    if (!supportedLanguages.includes(nextLanguage) || nextLanguage === language) return;
    language = nextLanguage;
    try {
      window.localStorage.setItem(storageKey, language);
    } catch (error) {
      // The selected language still changes for this page view if storage is blocked.
    }
    applyIdentity();
    applyTranslations();
  }

  function setupLanguageSwitch() {
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.language));
    });
  }

  function setupCurrentYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach((element) => {
      element.textContent = year;
    });
  }

  function setupMixer() {
    const faders = Array.from(document.querySelectorAll("[data-fader]"));
    if (!faders.length) return;
    const channels = faders.map((input) => input.closest(".mixer-channel")).filter(Boolean);

    function updateFader(input, reactToNeighbours) {
      const channel = input.closest(".mixer-channel");
      if (!channel) return;
      const value = Math.max(0, Math.min(100, Number(input.value) || 0));
      channel.style.setProperty("--level", `${value}%`);
      input.setAttribute("aria-valuetext", `${value}%`);
      if (!reactToNeighbours) return;

      const index = channels.indexOf(channel);
      [channels[index - 1], channels[index + 1]].filter(Boolean).forEach((neighbour) => {
        neighbour.classList.add("is-reacting");
        window.setTimeout(() => neighbour.classList.remove("is-reacting"), 360);
      });
      channel.classList.add("is-reacting");
      window.setTimeout(() => channel.classList.remove("is-reacting"), 360);
    }

    faders.forEach((input) => {
      updateFader(input, false);
      input.addEventListener("input", () => updateFader(input, true));
      input.addEventListener("change", () => updateFader(input, true));
    });
  }

  function makeGearPath(teeth, rootRadius, tipRadius) {
    const points = [];
    const step = (Math.PI * 2) / teeth;
    const profile = [
      [0.04, rootRadius],
      [0.18, rootRadius],
      [0.23, tipRadius],
      [0.77, tipRadius],
      [0.82, rootRadius],
      [0.96, rootRadius]
    ];
    for (let tooth = 0; tooth < teeth; tooth += 1) {
      profile.forEach(([fraction, radius]) => {
        const angle = tooth * step + fraction * step - Math.PI / 2;
        points.push([Math.cos(angle) * radius, Math.sin(angle) * radius]);
      });
    }
    return points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + " Z";
  }

  function updateGearButton() {
    const button = document.querySelector("[data-gear-toggle]");
    const svg = document.querySelector("[data-gear-svg]");
    const speedControl = document.querySelector("[data-gear-speed]");
    if (!button || !svg || !speedControl) return;

    const stoppedBySpeed = Number(speedControl.value) === 0;
    const paused = gearManuallyPaused || stoppedBySpeed;
    svg.classList.toggle("is-paused", paused);
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute("aria-label", paused ? translate("home.gears.resume") : translate("home.gears.pause"));
    const label = button.querySelector("[data-gear-toggle-text]");
    const icon = button.querySelector("span:last-child");
    if (label) label.textContent = translate(paused ? "home.gears.resume" : "home.gears.pause");
    if (icon) icon.textContent = paused ? "▶" : "Ⅱ";
  }

  function setupGears() {
    const svg = document.querySelector("[data-gear-svg]");
    const speedControl = document.querySelector("[data-gear-speed]");
    const toggle = document.querySelector("[data-gear-toggle]");
    if (!svg || !speedControl || !toggle) return;

    const path = makeGearPath(12, 44, 56);
    svg.querySelectorAll("[data-gear-path]").forEach((gearPath) => {
      gearPath.setAttribute("d", path);
    });

    const updateSpeed = () => {
      const speed = Math.max(0, Math.min(100, Number(speedControl.value) || 0));
      const duration = 32 - (speed / 100) * 28;
      svg.style.setProperty("--gear-duration", `${duration.toFixed(2)}s`);
      speedControl.setAttribute("aria-valuetext", `${speed}%`);
      updateGearButton();
    };

    speedControl.addEventListener("input", updateSpeed);
    toggle.addEventListener("click", () => {
      if (Number(speedControl.value) === 0) {
        speedControl.value = "42";
        gearManuallyPaused = false;
        updateSpeed();
        return;
      }
      gearManuallyPaused = !gearManuallyPaused;
      updateGearButton();
    });
    updateSpeed();
  }

  function setupRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    elements.forEach((element) => observer.observe(element));
  }

  function setupCardLighting() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        card.style.setProperty("--pointer-x", `${x}%`);
        card.style.setProperty("--pointer-y", `${y}%`);
      });
    });
  }

  function setSafeExternalLink(selector, rawUrl, allowedHost) {
    const link = document.querySelector(selector);
    if (!link) return null;

    try {
      const url = new URL(String(rawUrl || ""));
      if (url.protocol !== "https:" || !allowedHost(url.hostname)) throw new Error("Untrusted URL");
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.hidden = false;
      return url;
    } catch (error) {
      link.hidden = true;
      return null;
    }
  }

  function isYoutubeHost(hostname) {
    return hostname === "youtube.com" || hostname.endsWith(".youtube.com");
  }

  function renderFeaturedVideo() {
    const emptyState = document.querySelector("[data-featured-video-empty]");
    const readyState = document.querySelector("[data-featured-video-ready]");
    const player = document.querySelector("[data-youtube-player]");
    if (!emptyState || !readyState || !player) return;

    const youtubeConfig = config.creative?.youtube || {};
    const video = featuredVideoRecord?.video || null;
    const configuredFallbackId = String(youtubeConfig.featuredVideoId || "").trim();
    const videoId = String(video?.videoId || configuredFallbackId).trim();

    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
      emptyState.hidden = false;
      readyState.hidden = true;
      player.removeAttribute("src");
      player.dataset.videoId = "";
      return;
    }

    emptyState.hidden = true;
    readyState.hidden = false;
    player.hidden = false;
    if (player.dataset.videoId !== videoId) {
      player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0`;
      player.dataset.videoId = videoId;
    }
    player.title = `${translate("creative.videoFrameTitle")}: ${video?.title || translate("creative.manualVideoTitle")}`;

    const title = document.querySelector("[data-video-title]");
    if (title) title.textContent = video?.title || translate("creative.manualVideoTitle");

    const views = document.querySelector("[data-video-views]");
    if (views) {
      const hasViews = video && video.viewCount !== undefined && video.viewCount !== null && video.viewCount !== "";
      views.hidden = !hasViews;
      if (hasViews) {
        const formattedViews = new Intl.NumberFormat(language).format(Number(video.viewCount) || 0);
        views.textContent = `${formattedViews} ${translate("creative.views")}`;
      }
    }

    const published = document.querySelector("[data-video-date]");
    if (published) {
      const parsedDate = video?.publishedAt ? new Date(video.publishedAt) : null;
      const validDate = parsedDate && !Number.isNaN(parsedDate.getTime());
      published.hidden = !validDate;
      if (validDate) {
        const formattedDate = new Intl.DateTimeFormat(language, {dateStyle: "medium"}).format(parsedDate);
        published.textContent = `${translate("creative.published")} ${formattedDate}`;
      }
    }

    const watchLink = document.querySelector("[data-video-watch-link]");
    if (watchLink) {
      watchLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
      watchLink.target = "_blank";
      watchLink.rel = "noopener noreferrer";
      watchLink.hidden = false;
    }
  }

  async function setupCreativePage() {
    if (document.body.dataset.page !== "creative") return;

    const creativeConfig = config.creative || {};
    const youtubeConfig = creativeConfig.youtube || {};
    const spotifyConfig = creativeConfig.spotify || {};

    setSafeExternalLink("[data-youtube-channel-link]", youtubeConfig.channelUrl, isYoutubeHost);
    setSafeExternalLink("[data-youtube-posts-link]", youtubeConfig.postsUrl, isYoutubeHost);

    const initialChannelName = String(youtubeConfig.channelName || "").trim();
    const channelNameElement = document.querySelector("[data-youtube-channel-name]");
    if (channelNameElement && initialChannelName) channelNameElement.textContent = initialChannelName;

    const spotifyUrl = setSafeExternalLink(
      "[data-spotify-open-link]",
      spotifyConfig.playlistUrl,
      (hostname) => hostname === "open.spotify.com"
    );
    const spotifyFrame = document.querySelector("[data-spotify-frame]");
    const spotifyFallback = document.querySelector("[data-spotify-fallback]");
    if (spotifyFrame && spotifyUrl) {
      const playlistMatch = spotifyUrl.pathname.match(/(?:^|\/)playlist\/([A-Za-z0-9]+)(?:\/|$)/);
      if (playlistMatch) {
        spotifyFrame.src = `https://open.spotify.com/embed/playlist/${encodeURIComponent(playlistMatch[1])}?utm_source=generator&theme=0`;
        spotifyFrame.hidden = false;
        if (spotifyFallback) spotifyFallback.hidden = true;
      } else {
        spotifyFrame.hidden = true;
        if (spotifyFallback) spotifyFallback.hidden = false;
      }
    } else {
      if (spotifyFrame) spotifyFrame.hidden = true;
      if (spotifyFallback) spotifyFallback.hidden = false;
    }

    try {
      const response = await fetch("data/featured-video.json", {cache: "no-store"});
      if (response.ok) {
        const data = await response.json();
        if (data && typeof data === "object") {
          featuredVideoRecord = data;
          const apiChannelName = String(data.channel?.title || "").trim();
          if (channelNameElement && apiChannelName) channelNameElement.textContent = apiChannelName;
        }
      }
    } catch (error) {
      // A file:// preview or a temporarily unavailable data file should not break the page.
    }

    renderFeaturedVideo();
  }

  function setupExternalLinks() {
    document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach((link) => {
      if (link.hostname !== window.location.hostname) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    });
  }

  applyIdentity();
  setupCurrentYear();
  setupLanguageSwitch();
  applyTranslations();
  setupMixer();
  setupGears();
  setupRevealAnimations();
  setupCardLighting();
  void setupCreativePage();
  setupExternalLinks();
})();
