(() => {
const {
  PROFILE,
  CONNECTED_WEBSITES,
  CORE_FOCUS_AREAS,
  EXPERIENCE_DATA,
  SKILLS
} = window.PORTFOLIO_DATA || {};

const ICON_SVG = {
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  diagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="6" height="6" rx="1"></rect><rect x="15" y="3" width="6" height="6" rx="1"></rect><rect x="9" y="15" width="6" height="6" rx="1"></rect><path d="M6 9v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9M12 14v1"></path></svg>`
};

const VISUAL_STAGE_SVG = {
  game: `<svg class="game-stage-svg" viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="8" y="8" width="264" height="144" rx="14" fill="#0B1220" stroke="rgba(16,185,129,0.45)" stroke-width="1.5"/>
    <rect x="22" y="120" width="90" height="10" rx="5" fill="#10B981" fill-opacity="0.85"/>
    <rect x="148" y="96" width="84" height="10" rx="5" fill="#06B6D4" fill-opacity="0.85"/>
    <rect x="52" y="84" width="24" height="24" rx="6" fill="#34D399"/>
    <circle cx="60" cy="93" r="2.2" fill="#06281E"/>
    <circle cx="68" cy="93" r="2.2" fill="#06281E"/>
    <circle cx="190" cy="74" r="10" fill="#FBBF24"/>
    <path d="M190 67v14M183 74h14" stroke="#78350F" stroke-width="2" stroke-linecap="round"/>
    <rect x="22" y="22" width="68" height="14" rx="7" fill="rgba(148,163,184,0.16)"/>
    <circle cx="32" cy="29" r="3" fill="#10B981"/>
    <rect x="40" y="27" width="38" height="4" rx="2" fill="#CBD5E1"/>
  </svg>`,
  portfolio: `<svg class="game-stage-svg" viewBox="0 0 280 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="8" y="8" width="264" height="144" rx="14" fill="#0B1220" stroke="rgba(6,182,212,0.45)" stroke-width="1.5"/>
    <rect x="22" y="22" width="236" height="16" rx="6" fill="rgba(148,163,184,0.12)"/>
    <circle cx="33" cy="30" r="3.5" fill="#06B6D4"/>
    <rect x="44" y="28" width="46" height="4" rx="2" fill="#CBD5E1"/>
    <rect x="198" y="27" width="48" height="6" rx="3" fill="rgba(16,185,129,0.55)"/>
    <rect x="22" y="48" width="144" height="54" rx="10" fill="rgba(6,182,212,0.14)" stroke="rgba(6,182,212,0.35)"/>
    <rect x="34" y="60" width="84" height="8" rx="4" fill="#E2E8F0"/>
    <rect x="34" y="74" width="114" height="5" rx="2.5" fill="#94A3B8"/>
    <rect x="34" y="84" width="90" height="5" rx="2.5" fill="#64748B"/>
    <rect x="176" y="48" width="82" height="54" rx="10" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.35)"/>
    <circle cx="217" cy="68" r="10" fill="#10B981" fill-opacity="0.85"/>
    <rect x="194" y="84" width="46" height="5" rx="2.5" fill="#CBD5E1"/>
    <rect x="22" y="112" width="72" height="28" rx="8" fill="rgba(148,163,184,0.12)"/>
    <rect x="104" y="112" width="72" height="28" rx="8" fill="rgba(148,163,184,0.12)"/>
    <rect x="186" y="112" width="72" height="28" rx="8" fill="rgba(148,163,184,0.12)"/>
  </svg>`
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

/* 1. Render Connected Websites Bento Grid */
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const countEl = document.getElementById("connectedCount");
  if (!grid) return;

  if (countEl) {
    countEl.textContent = String(CONNECTED_WEBSITES.length);
  }

  const projectCards = CONNECTED_WEBSITES.map((project, index) => {
    const isFeatured = project.featured || index === 0;
    const spanClass = isFeatured ? "span-12" : "span-7";
    const tagsHtml = project.tags
      .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
      .join("");
    const highlightsHtml = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    if (isFeatured) {
      return `
        <article class="bento-card ${spanClass} project-card featured">
          <div class="project-content">
            <div>
              <div class="project-meta-top">
                <span class="status-pill compact">
                  <span class="pulse-dot"></span>
                  <span>${escapeHtml(project.status)}</span>
                </span>
                <span class="mono-tag">${escapeHtml(project.categoryLabel)}</span>
              </div>
              <h3 class="project-title" style="margin-top: 12px;">${escapeHtml(project.title)}</h3>
              <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            </div>

            <p class="project-summary">${escapeHtml(project.summary)}</p>

            <ul class="project-highlights">${highlightsHtml}</ul>

            <div class="tag-row">${tagsHtml}</div>

            <div class="project-actions">
              <button type="button" class="btn btn-primary" data-preview-id="${escapeHtml(project.id)}">
                <span>Interactive Preview</span>
              </button>
              <a
                href="${escapeHtml(project.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary"
              >
                <span>Open ${escapeHtml(project.domain)} ↗</span>
              </a>
            </div>
          </div>

          <div
            class="project-visual"
            role="button"
            tabindex="0"
            data-preview-id="${escapeHtml(project.id)}"
            aria-label="Open interactive preview for ${escapeHtml(project.title)}"
          >
            <div class="mini-browser-bar">
              <div class="browser-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <span>${escapeHtml(project.domain)}</span>
            </div>
            <div class="visual-canvas-stage">
              ${VISUAL_STAGE_SVG[project.visualType] || VISUAL_STAGE_SVG.portfolio}
              <span class="visual-cta-pill">Click to Launch Live Preview</span>
            </div>
          </div>
        </article>
      `;
    }

    return `
      <article class="bento-card ${spanClass} project-card">
        <div class="project-content">
          <div>
            <div class="project-meta-top">
              <span class="status-pill compact">
                <span class="pulse-dot"></span>
                <span>${escapeHtml(project.status)}</span>
              </span>
              <span class="mono-tag">${escapeHtml(project.categoryLabel)}</span>
            </div>
            <h3 class="project-title" style="margin-top: 12px;">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
          </div>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <ul class="project-highlights">${highlightsHtml}</ul>
          <div class="tag-row">${tagsHtml}</div>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm" data-preview-id="${escapeHtml(project.id)}">
              <span>Interactive Preview</span>
            </button>
            <a
              href="${escapeHtml(project.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary btn-sm"
            >
              <span>Open ${escapeHtml(project.domain)} ↗</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  const hubExtensionCard = `
    <aside class="bento-card span-12 hub-slot-card hub-slot-wide">
      <div>
        <span class="section-eyebrow">Expandable Hub</span>
        <h3>Connect Your Next Web App</h3>
        <p>
          This portfolio acts as a central directory. Add any future Vercel, Netlify, or GitHub Pages URL inside <code>data/ecosystem.js</code> and it automatically renders here with modal preview support.
        </p>
      </div>

      <pre class="code-snippet-box">{
  title: "Next Web App",
  url: "https://your-app.vercel.app/",
  status: "Live",
  embeddable: true
}</pre>

      <div class="project-actions">
        <a
          href="${escapeHtml(PROFILE.githubUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-secondary btn-sm"
        >
          <span>Explore GitHub Repos ↗</span>
        </a>
      </div>
    </aside>
  `;

  grid.innerHTML = projectCards + hubExtensionCard;
}

/* 2. Render Core Focus Areas */
function renderFocusAreas() {
  const container = document.getElementById("focusGrid");
  if (!container) return;

  container.innerHTML = CORE_FOCUS_AREAS.map(
    (area) => `
      <article class="bento-card focus-card">
        <div class="focus-icon">${ICON_SVG[area.icon] || ICON_SVG.code}</div>
        <span class="focus-context">${escapeHtml(area.context)}</span>
        <h3>${escapeHtml(area.title)}</h3>
        <p>${escapeHtml(area.description)}</p>
      </article>
    `
  ).join("");
}

/* 3. Render Experience & Leadership Timeline */
function renderExperience(tabKey = "work") {
  const list = document.getElementById("experienceList");
  if (!list) return;

  const entries = EXPERIENCE_DATA[tabKey] || [];
  list.innerHTML = entries
    .map(
      (item) => `
      <div class="timeline-item">
        <div class="timeline-head">
          <div>
            <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
            <p class="timeline-org">${escapeHtml(item.org)} · ${escapeHtml(item.location)}</p>
          </div>
          <span class="timeline-period">${escapeHtml(item.period)}</span>
        </div>
        <ul class="timeline-points">
          ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");
}

/* 4. Render Skills Cloud */
function renderSkills(filter = "all") {
  const cloud = document.getElementById("skillsCloud");
  if (!cloud) return;

  const filtered =
    filter === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  cloud.innerHTML = filtered
    .map((skill) => `<span class="skill-pill">${escapeHtml(skill.name)}</span>`)
    .join("");
}

/* 5. Interactive Modal Preview Controller */
function setupPreviewModal() {
  const modal = document.getElementById("previewModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const reloadBtn = document.getElementById("reloadPreviewBtn");
  const iframe = document.getElementById("previewIframe");
  const stage = document.getElementById("iframeStage");
  const loadingOverlay = document.getElementById("iframeLoading");
  const loadingDomain = document.getElementById("loadingDomain");
  const titleEl = document.getElementById("modalTitle");
  const urlTextEl = document.getElementById("modalUrlText");
  const addressEl = document.getElementById("browserAddressBar");
  const openExtEl = document.getElementById("modalOpenExternal");
  const statusEl = document.getElementById("modalStatus");
  const categoryEl = document.getElementById("modalCategory");
  const subtitleEl = document.getElementById("modalSubtitle");
  const summaryEl = document.getElementById("modalSummary");
  const highlightsEl = document.getElementById("modalHighlights");
  const tagsEl = document.getElementById("modalTags");
  const vpButtons = document.querySelectorAll(".vp-btn");

  if (!modal || !iframe) return;

  let activeProject = null;
  let loadTimeoutId = null;

  function openModal(projectId) {
    const project = CONNECTED_WEBSITES.find((p) => p.id === projectId);
    if (!project) return;
    activeProject = project;

    titleEl.textContent = project.title;
    urlTextEl.textContent = project.url;
    addressEl.textContent = project.url;
    openExtEl.href = project.url;
    statusEl.textContent = project.status;
    categoryEl.textContent = project.categoryLabel;
    subtitleEl.textContent = project.subtitle;
    summaryEl.textContent = project.summary;
    loadingDomain.textContent = project.domain;

    highlightsEl.innerHTML = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    tagsEl.innerHTML = project.tags
      .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
      .join("");

    loadingOverlay.hidden = false;
    clearTimeout(loadTimeoutId);
    loadTimeoutId = setTimeout(() => {
      loadingOverlay.hidden = true;
    }, 6000);
    iframe.src = project.url;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    clearTimeout(loadTimeoutId);
    modal.hidden = true;
    iframe.src = "about:blank";
    document.body.style.overflow = "";
    activeProject = null;
  }

  iframe.addEventListener("load", () => {
    if (iframe.src && iframe.src !== "about:blank") {
      clearTimeout(loadTimeoutId);
      loadingOverlay.hidden = true;
    }
  });

  reloadBtn?.addEventListener("click", () => {
    if (!activeProject) return;
    loadingOverlay.hidden = false;
    clearTimeout(loadTimeoutId);
    loadTimeoutId = setTimeout(() => {
      loadingOverlay.hidden = true;
    }, 6000);
    iframe.src = activeProject.url;
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  vpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      vpButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const vp = btn.dataset.viewport;
      stage.classList.toggle("viewport-mobile", vp === "mobile");
      stage.classList.toggle("viewport-desktop", vp !== "mobile");
    });
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-preview-id]");
    if (!trigger) return;
    openModal(trigger.dataset.previewId);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const trigger = event.target.closest("[data-preview-id]");
    if (!trigger || trigger.tagName === "BUTTON") return;
    event.preventDefault();
    openModal(trigger.dataset.previewId);
  });
}

/* 6. Theme, Tabs, Filters, Mobile Nav & Copy Email */
function setupInteractions() {
  // Theme toggle
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // Mobile Menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  menuBtn?.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    menuBtn.setAttribute("aria-expanded", String(isHidden));
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Experience Tabs
  const expTabs = document.querySelectorAll("[data-exp-tab]");
  expTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      expTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderExperience(tab.dataset.expTab);
    });
  });

  // Skill Filters
  const skillFilters = document.querySelectorAll("[data-skill-filter]");
  skillFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      skillFilters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSkills(btn.dataset.skillFilter);
    });
  });

  // Copy Email buttons
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email} to clipboard`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  }

  document.getElementById("copyEmailBtn")?.addEventListener("click", copyEmail);
  document.getElementById("copyEmailHero")?.addEventListener("click", copyEmail);

  // Current year in footer
  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderFocusAreas();
  renderExperience("work");
  renderSkills("all");
  setupPreviewModal();
  setupInteractions();
});
})();
