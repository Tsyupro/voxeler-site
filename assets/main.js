(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sticky header ---------- */
  const header = $(".site-header");
  const syncHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  /* ---------- year ---------- */
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const t = (key, fallback) => {
    const val = window.VoxelI18n?.t(key);
    return typeof val === "string" ? val : fallback;
  };

  /* ---------- mobile menu ---------- */
  const menuToggle = $(".menu-toggle");
  const mobileNav = $("#mobile-nav");

  const syncMenuLabel = () => {
    if (!menuToggle) return;
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", isOpen ? t("common.menuClose", "Закрити меню") : t("common.menuOpen", "Відкрити меню"));
  };

  const closeMenu = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    syncMenuLabel();
    mobileNav.hidden = true;
    document.body.classList.remove("menu-open");
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
        return;
      }
      menuToggle.setAttribute("aria-expanded", "true");
      syncMenuLabel();
      mobileNav.hidden = false;
      document.body.classList.add("menu-open");
    });

    $$("a", mobileNav).forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 840) closeMenu();
    }, { passive: true });
  }

  /* ---------- scroll reveal ---------- */
  const revealNodes = $$("[data-reveal]");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealNodes.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- interface tabs ---------- */
  const tabsRoot = $("[data-tabs]");
  if (tabsRoot) {
    const tabButtons = $$("[role='tab']", tabsRoot);
    const tabPanels = $$("[data-panel]", tabsRoot);

    const activateTab = (name, shouldFocus = false) => {
      tabButtons.forEach((button) => {
        const active = button.dataset.tab === name;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
        button.tabIndex = active ? 0 : -1;
        if (active && shouldFocus) button.focus();
      });
      tabPanels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== name;
      });
    };

    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => activateTab(button.dataset.tab));

      button.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = (index + 1) % tabButtons.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabButtons.length - 1;
        }
        if (nextIndex === null) return;
        event.preventDefault();
        activateTab(tabButtons[nextIndex].dataset.tab, true);
      });
    });
  }

  /* ---------- active navigation item ---------- */
  const navLinks = $$("[data-nav]");
  if (navLinks.length && "IntersectionObserver" in window) {
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.nav))
      .filter(Boolean);

    const setActiveNav = (id) => {
      navLinks.forEach((link) => {
        if (link.dataset.nav === id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveNav(visible.target.id);
    }, { rootMargin: "-32% 0px -56% 0px", threshold: [0, 0.2, 0.5] });

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- download data ---------- */
  const FALLBACK = {
    version: "1.2.0",
    releaseDate: "19.11.2026",
    releaseUrl: "https://github.com/Flareghn/voxeler-launcher/releases/latest",
    installer: { url: "", size: "", sha256: "" },
    portable: { url: "", size: "", sha256: "" }
  };

  const clean = (value) => (typeof value === "string" ? value.trim() : "");
  const setText = (el, value) => {
    if (el) el.textContent = value;
  };

  let latestDownloadData = FALLBACK;

  const renderDownloadMeta = () => {
    const data = latestDownloadData;
    const version = clean(data.version) || FALLBACK.version;
    const releaseUrl = clean(data.releaseUrl) || FALLBACK.releaseUrl;
    const versionLabel = `v${version.replace(/^v/i, "")}`;

    $$("[data-version]").forEach((el) => setText(el, versionLabel));
    $$("[data-release-date]").forEach((el) => setText(el, clean(data.releaseDate)));
    $$("[data-release-link]").forEach((link) => {
      link.href = releaseUrl;
    });

    for (const key of ["installer", "portable"]) {
      const file = data[key] || {};
      const directUrl = clean(file.url);
      const target = directUrl || releaseUrl;

      $$(`[data-file='${key}']`).forEach((link) => {
        link.href = target;
        if (directUrl) link.setAttribute("rel", "noopener noreferrer");
        else link.removeAttribute("rel");
      });

      const sizeEl = $(`[data-file-size='${key}']`);
      const size = clean(file.size);
      if (sizeEl) {
        sizeEl.textContent = size;
        sizeEl.hidden = !size;
      }

      const noteEl = $(`[data-file-note='${key}']`);
      if (noteEl) {
        setText(
          noteEl,
          directUrl
            ? t("download.noteDirect", "Пряме завантаження з GitHub Releases")
            : t("download.noteReleases", "Відкриється сторінка GitHub Releases")
        );
      }

      const sha = clean(file.sha256);
      const checksumEl = $(`[data-checksum='${key}']`);
      if (checksumEl) checksumEl.hidden = !sha;

      const shaEl = $(`[data-file-sha='${key}']`);
      if (shaEl) shaEl.textContent = sha;
    }

    const sizes = ["installer", "portable"]
      .map((key) => clean(data[key]?.size))
      .filter(Boolean);
    const sizeNote = $("[data-size-note]");
    if (sizeNote) {
      if (sizes.length) {
        setText(sizeNote, sizes.join(" · "));
      } else {
        setText(sizeNote, t("hero.sizeNoteFallback", "Інсталятор і portable"));
      }
    }
  };

  const initDownloads = async () => {
    let data = FALLBACK;

    try {
      const response = await fetch("downloads.json", { cache: "no-cache" });
      if (response.ok) {
        const remote = await response.json();
        data = {
          ...FALLBACK,
          ...remote,
          installer: { ...FALLBACK.installer, ...(remote.installer || {}) },
          portable: { ...FALLBACK.portable, ...(remote.portable || {}) }
        };
      }
    } catch {
      // Локальний файл або офлайн: залишаємо безпечний фолбек.
    }

    latestDownloadData = data;
    renderDownloadMeta();
  };

  document.addEventListener("voxel:langchange", () => {
    syncMenuLabel();
    renderDownloadMeta();
  });

  void initDownloads();

  /* ---------- copy SHA-256 ---------- */
  document.addEventListener("click", async (event) => {
    const button = event.target instanceof Element
      ? event.target.closest("[data-copy]")
      : null;
    if (!button) return;

    const key = button.dataset.copy;
    const codeEl = $(`[data-file-sha='${key}']`);
    const value = codeEl ? codeEl.textContent.trim() : "";
    if (!value) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }

      button.classList.add("is-copied");
      const ariaKey = button.getAttribute("data-i18n-aria");
      const previousLabel = button.getAttribute("aria-label");
      button.setAttribute("aria-label", t("download.copiedLabel", "Скопійовано"));
      window.setTimeout(() => {
        button.classList.remove("is-copied");
        const restored = ariaKey ? t(ariaKey, previousLabel || "") : previousLabel;
        if (restored) button.setAttribute("aria-label", restored);
      }, 1600);
    } catch {
      // Буфер обміну недоступний — нічого не ламаємо.
    }
  });
})();
