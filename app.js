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
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    const page = document.body.dataset.page || "home";
    const title = translate(`meta.${page}Title`);
    if (title) document.title = title;
    updateGearButton();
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
  setupExternalLinks();
})();
