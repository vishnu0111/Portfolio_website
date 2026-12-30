/**
 * Modern Developer Portfolio — Interactive Logic
 * Reads all editable content from window.PORTFOLIO_DATA (data.js).
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    activeCategory: "All",
    viewMode: "grid",
    activeConsoleTab: Object.keys(DATA.consoleTabs)[0],
    activeProjectId: null,
    paletteOpen: false,
    paletteIndex: 0,
    filteredPaletteItems: [],
    lastFocusedElement: null,
  };

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = $("#toast");
    const msg = $("#toast-message");
    if (!toast || !msg) return;
    msg.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      temp.setAttribute("readonly", "");
      temp.style.position = "absolute";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(`Copied ${email}`);
    }
  }

  /* ------------------------------------------------------------------------
     Profile & Static Content Hydration
     ------------------------------------------------------------------------ */

  function hydrateProfile() {
    const p = DATA.profile;
    document.title = `${p.name} — ${p.role}`;
    $("#brand-monogram").textContent = p.monogram;
    $("#brand-name").textContent = p.name;
    $("#availability-text").textContent = p.availability;
    $("#hero-summary").textContent = p.summary;
    $("#hero-email-label").textContent = p.email;
    $("#about-portrait").src = p.portrait;
    $("#about-caption").textContent = p.portraitCaption;

    // Split headline accent nicely if present
    const heroTitle = $("#hero-title");
    if (p.headlineAccent && p.headline.includes(p.headlineAccent)) {
      const lead = p.headline.replace(p.headlineAccent, "");
      heroTitle.innerHTML = `${escapeHtml(lead)}<span class="accent-text">${escapeHtml(p.headlineAccent)}</span>`;
    } else {
      heroTitle.textContent = p.headline;
    }

    const emailLink = $("#contact-email-link");
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;

    const year = new Date().getFullYear();
    $("#footer-copy").textContent = `© ${year} ${p.name}. Built with semantic HTML, CSS & vanilla JS.`;

    // Metrics
    const metricsStrip = $("#metrics-strip");
    metricsStrip.innerHTML = DATA.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <span class="metric-value">${escapeHtml(m.value)}</span>
          <span class="metric-label">${escapeHtml(m.label)}</span>
        </div>`
      )
      .join("");

    // Principles
    $("#principles-list").innerHTML = DATA.principles
      .map(
        (item) => `
        <div class="principle-item">
          <span class="principle-num">${escapeHtml(item.num)}</span>
          <div>
            <h3 class="principle-title">${escapeHtml(item.title)}</h3>
            <p class="principle-body">${escapeHtml(item.body)}</p>
          </div>
        </div>`
      )
      .join("");

    // Experience
    $("#experience-list").innerHTML = DATA.experience
      .map(
        (exp) => `
        <article class="exp-item reveal">
          <div class="exp-period">${escapeHtml(exp.period)}</div>
          <div>
            <div class="exp-header">
              <h3 class="exp-role">${escapeHtml(exp.role)} · <span class="exp-company">${escapeHtml(exp.company)}</span></h3>
              <span class="exp-location">${escapeHtml(exp.location)}</span>
            </div>
            <p class="exp-summary">${escapeHtml(exp.summary)}</p>
            <div class="project-tags">
              ${exp.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    // Stack
    $("#stack-grid").innerHTML = DATA.stack
      .map(
        (group) => `
        <article class="stack-card reveal">
          <h3 class="stack-category">${escapeHtml(group.category)}</h3>
          <p class="stack-desc">${escapeHtml(group.description)}</p>
          <div class="stack-items">
            ${group.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    // Writing
    $("#writing-list").innerHTML = DATA.writing
      .map(
        (post) => `
        <a class="writing-row reveal" href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer">
          <span class="writing-date">${escapeHtml(post.date)}</span>
          <h3 class="writing-title">${escapeHtml(post.title)}</h3>
          <span class="writing-meta">
            <span class="tag">${escapeHtml(post.tag)}</span>
            <span>${escapeHtml(post.readTime)}</span>
            <span class="writing-arrow" aria-hidden="true">↗</span>
          </span>
        </a>`
      )
      .join("");

    // Social Links
    const socials = [
      { label: "GitHub", url: p.github },
      { label: "LinkedIn", url: p.linkedin },
      { label: "X / Twitter", url: p.x },
    ];
    $("#social-links").innerHTML = socials
      .filter((s) => s.url)
      .map(
        (s) =>
          `<a class="social-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Interactive Hero Console Tabs
     ------------------------------------------------------------------------ */

  function renderConsoleTabs() {
    const tabBar = $("#console-tabs");
    const keys = Object.keys(DATA.consoleTabs);

    tabBar.innerHTML = keys
      .map((key) => {
        const active = key === state.activeConsoleTab;
        return `<button type="button" role="tab" aria-selected="${active}" class="terminal-tab ${active ? "active" : ""}" data-tab="${escapeHtml(key)}">${escapeHtml(key)}</button>`;
      })
      .join("");

    const tabData = DATA.consoleTabs[state.activeConsoleTab];
    $("#console-lang").textContent = tabData.language;
    $("#console-body").innerHTML = tabData.lines
      .map(
        (line, idx) => `
        <div class="code-line">
          <span class="line-num">${idx + 1}</span>
          <span><span>${escapeHtml(line.k)}</span><span class="${escapeHtml(line.cls)}">${escapeHtml(line.v)}</span></span>
        </div>`
      )
      .join("");

    $$(".terminal-tab", tabBar).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeConsoleTab = btn.dataset.tab;
        renderConsoleTabs();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Projects Filtering, View Toggle & Card Spotlight
     ------------------------------------------------------------------------ */

  function renderFilters() {
    const categories = ["All", ...new Set(DATA.projects.map((p) => p.category))];
    const container = $("#project-filters");

    container.innerHTML = categories
      .map((cat) => {
        const active = cat === state.activeCategory;
        return `<button type="button" class="filter-btn ${active ? "active" : ""}" data-category="${escapeHtml(cat)}" aria-pressed="${active}">${escapeHtml(cat)}</button>`;
      })
      .join("");

    $$(".filter-btn", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.category;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.className = `projects-container ${state.viewMode}-view`;

    const visible =
      state.activeCategory === "All"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === state.activeCategory);

    grid.innerHTML = visible
      .map(
        (project) => `
        <article
          class="project-card"
          tabindex="0"
          role="button"
          aria-label="Open case study for ${escapeHtml(project.title)}"
          data-project-id="${escapeHtml(project.id)}"
        >
          <div class="project-media">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" loading="lazy" />
            <span class="project-badge">${escapeHtml(project.badge)}</span>
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${escapeHtml(project.index)} / ${escapeHtml(project.category)}</span>
              <span>${escapeHtml(project.year)}</span>
            </div>
            <h3 class="project-title">
              <span>${escapeHtml(project.title)}</span>
              <span class="project-arrow" aria-hidden="true">↗</span>
            </h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="project-tags">
              ${project.stack.slice(0, 4).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    $$(".project-card", grid).forEach((card) => {
      card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(card.dataset.projectId);
        }
      });
      // Subtle cursor-tracking radial highlight
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initViewToggle() {
    $$(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.dataset.view;
        $$(".view-btn").forEach((b) => {
          const active = b.dataset.view === state.viewMode;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderProjects();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Case Study Modal
     ------------------------------------------------------------------------ */

  function openProjectModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    state.lastFocusedElement = document.activeElement;
    state.activeProjectId = projectId;

    $("#modal-index").textContent = `${project.index} / ${project.category} · ${project.year}`;
    $("#modal-body").innerHTML = `
      <img class="case-hero-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} showcase" />
      <div class="case-header">
        <div>
          <h2 class="case-title" id="modal-title">${escapeHtml(project.title)}</h2>
          <p class="case-summary">${escapeHtml(project.summary)}</p>
        </div>
        <div class="case-links">
          <a href="${escapeHtml(project.liveUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
          <a href="${escapeHtml(project.repoUrl)}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Source</a>
        </div>
      </div>

      <dl class="case-meta-grid">
        <div class="case-meta-item">
          <dt>Role</dt>
          <dd>${escapeHtml(project.role)}</dd>
        </div>
        <div class="case-meta-item">
          <dt>Timeline</dt>
          <dd>${escapeHtml(project.timeline)}</dd>
        </div>
        <div class="case-meta-item">
          <dt>Highlight</dt>
          <dd>${escapeHtml(project.badge)}</dd>
        </div>
        <div class="case-meta-item">
          <dt>Year</dt>
          <dd>${escapeHtml(project.year)}</dd>
        </div>
      </dl>

      <div class="case-columns">
        <div class="case-block">
          <h3>The problem</h3>
          <p>${escapeHtml(project.problem)}</p>
        </div>
        <div class="case-block">
          <h3>Architecture &amp; approach</h3>
          <p>${escapeHtml(project.solution)}</p>
        </div>
      </div>

      <div class="case-block">
        <h3>Key outcomes</h3>
        <ul class="case-impact">
          ${project.impact.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>

      <div class="project-tags">
        ${project.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
    `;

    const modal = $("#project-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-body").scrollTop = 0;
    const closeBtn = $("[data-close-modal]:not(.modal-backdrop)", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    state.activeProjectId = null;
    document.body.style.overflow = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function cycleProjectModal(delta) {
    if (!state.activeProjectId) return;
    const idx = DATA.projects.findIndex((p) => p.id === state.activeProjectId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + DATA.projects.length) % DATA.projects.length;
    openProjectModal(DATA.projects[nextIdx].id);
  }

  function initProjectModal() {
    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeProjectModal));
    $("#modal-prev").addEventListener("click", () => cycleProjectModal(-1));
    $("#modal-next").addEventListener("click", () => cycleProjectModal(1));
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */

  function toggleTheme(announce = true) {
    const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
    if (announce) {
      showToast(`Switched to ${next} theme`);
    }
  }

  /* ------------------------------------------------------------------------
     Command Palette (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */

  function buildPaletteItems() {
    return [
      { group: "Navigation", label: "Selected Work", hint: "#work", action: () => jumpTo("#work") },
      { group: "Navigation", label: "About & Principles", hint: "#about", action: () => jumpTo("#about") },
      { group: "Navigation", label: "Experience Timeline", hint: "#experience", action: () => jumpTo("#experience") },
      { group: "Navigation", label: "Technical Stack", hint: "#stack", action: () => jumpTo("#stack") },
      { group: "Navigation", label: "Writing & Essays", hint: "#writing", action: () => jumpTo("#writing") },
      { group: "Navigation", label: "Contact", hint: "#contact", action: () => jumpTo("#contact") },
      ...DATA.projects.map((p) => ({
        group: "Projects",
        label: p.title,
        hint: p.category,
        action: () => openProjectModal(p.id),
      })),
      { group: "Actions", label: "Toggle Dark / Light Theme", hint: "Theme", action: () => toggleTheme(true) },
      { group: "Actions", label: `Copy Email (${DATA.profile.email})`, hint: "Clipboard", action: () => copyEmail() },
      {
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "External ↗",
        action: () => window.open(DATA.profile.github, "_blank", "noopener,noreferrer"),
      },
    ];
  }

  function jumpTo(selector) {
    const target = $(selector);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function openPalette() {
    state.lastFocusedElement = document.activeElement;
    state.paletteOpen = true;
    state.paletteIndex = 0;
    const palette = $("#command-palette");
    const input = $("#palette-input");
    palette.hidden = false;
    input.value = "";
    document.body.style.overflow = "hidden";
    renderPaletteResults("");
    setTimeout(() => input.focus(), 10);
  }

  function closePalette() {
    if (!state.paletteOpen) return;
    state.paletteOpen = false;
    $("#command-palette").hidden = true;
    document.body.style.overflow = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function renderPaletteResults(query) {
    const q = query.trim().toLowerCase();
    const all = buildPaletteItems();
    const filtered = q
      ? all.filter((item) =>
          `${item.label} ${item.group} ${item.hint}`.toLowerCase().includes(q)
        )
      : all;

    state.filteredPaletteItems = filtered;
    if (state.paletteIndex >= filtered.length) state.paletteIndex = 0;

    const results = $("#palette-results");
    if (!filtered.length) {
      results.innerHTML = `<div class="palette-empty">No matching commands for “${escapeHtml(query)}”</div>`;
      return;
    }

    let html = "";
    let lastGroup = "";
    filtered.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        html += `<div class="palette-group-label">${escapeHtml(lastGroup)}</div>`;
      }
      const selected = idx === state.paletteIndex;
      html += `
        <button type="button" role="option" aria-selected="${selected}" class="palette-item ${selected ? "selected" : ""}" data-idx="${idx}">
          <span>${escapeHtml(item.label)}</span>
          <span class="palette-item-hint">${escapeHtml(item.hint)}</span>
        </button>`;
    });

    results.innerHTML = html;

    $$(".palette-item", results).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const item = state.filteredPaletteItems[idx];
        closePalette();
        if (item) item.action();
      });
    });

    const activeEl = $(".palette-item.selected", results);
    if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
  }

  function initCommandPalette() {
    $("#cmd-trigger").addEventListener("click", openPalette);
    $("#footer-cmd-btn").addEventListener("click", openPalette);
    $$("[data-close-palette]").forEach((el) => el.addEventListener("click", closePalette));

    const input = $("#palette-input");
    input.addEventListener("input", () => {
      state.paletteIndex = 0;
      renderPaletteResults(input.value);
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (state.paletteOpen) {
          closePalette();
        } else {
          closeProjectModal();
          openPalette();
        }
        return;
      }

      if (e.key === "Escape") {
        if (state.paletteOpen) closePalette();
        else if (state.activeProjectId) closeProjectModal();
        else closeMobileMenu();
        return;
      }

      if (state.activeProjectId && !state.paletteOpen) {
        if (e.key === "ArrowRight") cycleProjectModal(1);
        if (e.key === "ArrowLeft") cycleProjectModal(-1);
        return;
      }

      if (state.paletteOpen) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (state.filteredPaletteItems.length) {
            state.paletteIndex = (state.paletteIndex + 1) % state.filteredPaletteItems.length;
            renderPaletteResults(input.value);
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (state.filteredPaletteItems.length) {
            state.paletteIndex =
              (state.paletteIndex - 1 + state.filteredPaletteItems.length) %
              state.filteredPaletteItems.length;
            renderPaletteResults(input.value);
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          const item = state.filteredPaletteItems[state.paletteIndex];
          closePalette();
          if (item) item.action();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Menu, Scroll Spy & Reveal Animations
     ------------------------------------------------------------------------ */

  function closeMobileMenu() {
    const btn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");
    if (!btn || !drawer) return;
    btn.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  }

  function initNavigation() {
    const header = $("#site-header");
    const menuBtn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");

    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("scrolled", window.scrollY > 18);
      },
      { passive: true }
    );

    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.hidden = expanded;
    });

    $$(".mobile-nav-link", drawer).forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Scroll spy
    const sections = ["work", "about", "experience", "stack", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navLinks = $$(".nav-link");
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => spy.observe(section));
  }

  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealAboveViewport = () => {
      els.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96) {
            el.classList.add("is-visible");
          }
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    // Also reveal any bypassed sections after anchor jumps or fast scrolling
    revealAboveViewport();
    window.addEventListener("scroll", revealAboveViewport, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealAboveViewport, 120));
  }

  /* ------------------------------------------------------------------------
     Local Clock & Contact Form
     ------------------------------------------------------------------------ */

  function initClock() {
    const el = $("#local-time");
    if (!el) return;
    const tz = DATA.profile.timezone || "America/Los_Angeles";

    function update() {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZoneName: "short",
        }).format(now);
        el.textContent = `${formatted} · ${DATA.profile.location}`;
      } catch {
        el.textContent = DATA.profile.location;
      }
    }

    update();
    setInterval(update, 1000);
  }

  function initContactForm() {
    const form = $("#contact-form");
    const err = $("#form-error");
    const submitBtn = $("#form-submit");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      err.hidden = true;

      const name = $("#sender-name").value.trim();
      const email = $("#sender-email").value.trim();
      const message = $("#sender-message").value.trim();

      if (!name || !email || !message) {
        err.textContent = "Please fill in your name, email, and message.";
        err.hidden = false;
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = "Please enter a valid email address.";
        err.hidden = false;
        return;
      }

      // Demo mode confirmation — replace with fetch() to Formspree / Web3Forms / your API
      submitBtn.disabled = true;
      const original = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span>Sending...</span>`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = original;
        form.reset();
        showToast(`Thanks, ${name}! Your message was received (demo mode).`);
      }, 650);
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function init() {
    hydrateProfile();
    renderConsoleTabs();
    renderFilters();
    renderProjects();
    initViewToggle();
    initProjectModal();
    initCommandPalette();
    initNavigation();
    initClock();
    initContactForm();
    initReveal();

    $("#theme-toggle").addEventListener("click", () => toggleTheme(true));
    $("#copy-email-hero").addEventListener("click", copyEmail);
    $("#copy-email-contact").addEventListener("click", copyEmail);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
