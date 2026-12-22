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

/* 1. Render Connected Websites Bento Grid (buttons only, no SVG mockup boxes) */
let activeProjectFilter = "all";
let projectSearchQuery = "";

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const countEl = document.getElementById("connectedCount");
  if (!grid) return;

  if (countEl) {
    countEl.textContent = String(CONNECTED_WEBSITES.length);
  }

  const query = projectSearchQuery.trim().toLowerCase();
  const filteredProjects = CONNECTED_WEBSITES.filter((project) => {
    const matchesCategory =
      activeProjectFilter === "all" || project.category === activeProjectFilter;
    const searchable = [
      project.title,
      project.subtitle,
      project.domain,
      project.summary,
      ...(project.tags || [])
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    return matchesCategory && matchesQuery;
  });

  if (!filteredProjects.length) {
    grid.innerHTML = `<div class="bento-card empty-state-card">No projects match "<strong>${escapeHtml(projectSearchQuery)}</strong>". Try clearing the filter.</div>`;
    return;
  }

  grid.innerHTML = filteredProjects
    .map((project) => {
      const tintClass = project.accent === "cyan" ? "tint-sky" : "tint-mint";
      const btnClass = project.accent === "cyan" ? "btn-pastel-sky" : "btn-pastel-mint";
      const pillClass = project.accent === "cyan" ? "pill-sky" : "pill-mint";
      const tagsHtml = project.tags
        .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
        .join("");
      const highlightsHtml = project.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");

      return `
        <article class="bento-card span-6 project-card ${tintClass}">
          <div>
            <div class="project-meta-top">
              <span class="pill-tag ${pillClass}">${escapeHtml(project.categoryLabel)}</span>
              <span class="project-domain-pill">${escapeHtml(project.domain)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
          </div>

          <p class="project-summary">${escapeHtml(project.summary)}</p>

          <ul class="project-highlights">${highlightsHtml}</ul>

          <div class="tag-row">${tagsHtml}</div>

          <div class="project-actions">
            <button type="button" class="btn ${btnClass}" data-preview-id="${escapeHtml(project.id)}">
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
        </article>
      `;
    })
    .join("");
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
let activeExpTab = "work";
let expSearchQuery = "";

function updateExperienceCounts() {
  const workEl = document.getElementById("workCount");
  const orgEl = document.getElementById("orgCount");
  const eduEl = document.getElementById("eduCount");
  if (workEl) workEl.textContent = String(EXPERIENCE_DATA.work.length);
  if (orgEl) orgEl.textContent = String(EXPERIENCE_DATA.organization.length);
  if (eduEl) eduEl.textContent = String(EXPERIENCE_DATA.education.length);
}

function renderExperience(tabKey = activeExpTab) {
  activeExpTab = tabKey;
  const list = document.getElementById("experienceList");
  if (!list) return;

  const q = expSearchQuery.trim().toLowerCase();
  const entries = (EXPERIENCE_DATA[tabKey] || []).filter((item) => {
    if (!q) return true;
    return [item.role, item.org, item.period, ...item.points]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  if (!entries.length) {
    list.innerHTML = `<div class="timeline-item"><p class="timeline-org" style="margin:0;">No matching entries found.</p></div>`;
    return;
  }

  list.innerHTML = entries
    .map(
      (item, idx) => `
      <div class="timeline-item ${idx === 0 ? "is-selected" : ""}" tabindex="0" role="button" aria-expanded="true">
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

/* 4. Render Interactive Skills Explorer */
let activeSkillFilter = "all";
let selectedSkillName = "";

function renderSkills(filter = activeSkillFilter) {
  activeSkillFilter = filter;
  const cloud = document.getElementById("skillsCloud");
  if (!cloud) return;

  const filtered =
    filter === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  cloud.innerHTML = filtered
    .map((skill) => {
      const activeClass = skill.name === selectedSkillName ? "active" : "";
      return `<button type="button" class="skill-pill ${activeClass}" data-skill-name="${escapeHtml(skill.name)}">${escapeHtml(skill.name)}</button>`;
    })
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
  const previewHintEl = document.getElementById("modalPreviewHint");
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

    if (previewHintEl) {
      previewHintEl.innerHTML = project.embedNote
        ? escapeHtml(project.embedNote)
        : `Click inside the frame to interact, or use <strong>Open Live Site ↗</strong> for full-screen view.`;
    }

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
    }, 5500);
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
    }, 5500);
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

  return { openModal };
}

/* 6. Photo Lightbox Modal */
function setupPhotoLightbox() {
  const trigger = document.getElementById("photoPreviewTrigger");
  const modal = document.getElementById("photoModal");
  const closeBtn = document.getElementById("closePhotoModalBtn");
  if (!trigger || !modal) return;

  function openPhoto() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closePhoto() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  trigger.addEventListener("click", openPhoto);
  closeBtn?.addEventListener("click", closePhoto);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePhoto();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closePhoto();
  });
}

/* 7. Command Palette (Ctrl+K Quick Launcher) */
function setupCommandPalette({ openPreview, copyEmail, toggleTheme }) {
  const modal = document.getElementById("commandModal");
  const input = document.getElementById("commandInput");
  const listEl = document.getElementById("commandList");
  const openBtn = document.getElementById("openCommandBtn");
  if (!modal || !input || !listEl) return;

  const actions = [
    ...CONNECTED_WEBSITES.map((site) => ({
      title: `Preview ${site.title}`,
      sub: site.domain,
      run: () => openPreview(site.id)
    })),
    ...CONNECTED_WEBSITES.map((site) => ({
      title: `Open ${site.title} in New Tab`,
      sub: site.url,
      run: () => window.open(site.url, "_blank", "noopener,noreferrer")
    })),
    { title: "Jump to Projects", sub: "#projects", run: () => location.assign("#projects") },
    { title: "Jump to About", sub: "#about", run: () => location.assign("#about") },
    { title: "Jump to Experience", sub: "#experience", run: () => location.assign("#experience") },
    { title: "Jump to Skills", sub: "#skills", run: () => location.assign("#skills") },
    { title: "Jump to Contact", sub: "#contact", run: () => location.assign("#contact") },
    { title: "Switch Light / Dark Pastel", sub: "Theme", run: toggleTheme },
    { title: "Copy Email Address", sub: PROFILE.email, run: copyEmail }
  ];

  let filtered = actions;
  let activeIndex = 0;

  function renderList() {
    const q = input.value.trim().toLowerCase();
    filtered = actions.filter((item) =>
      `${item.title} ${item.sub}`.toLowerCase().includes(q)
    );
    activeIndex = 0;
    listEl.innerHTML = filtered.length
      ? filtered
          .map(
            (item, idx) => `
          <button type="button" class="command-item ${idx === 0 ? "active" : ""}" data-cmd-idx="${idx}">
            <span class="command-item-title">${escapeHtml(item.title)}</span>
            <span class="command-item-sub">${escapeHtml(item.sub)}</span>
          </button>
        `
          )
          .join("")
      : `<div class="command-item"><span class="command-item-sub">No matching actions found.</span></div>`;
  }

  function openCmd() {
    modal.hidden = false;
    input.value = "";
    renderList();
    setTimeout(() => input.focus(), 20);
  }

  function closeCmd() {
    modal.hidden = true;
  }

  openBtn?.addEventListener("click", openCmd);
  input.addEventListener("input", renderList);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCmd();
    const btn = e.target.closest("[data-cmd-idx]");
    if (btn) {
      const action = filtered[Number(btn.dataset.cmdIdx)];
      closeCmd();
      action?.run();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.hidden) openCmd();
      else closeCmd();
      return;
    }

    if (modal.hidden) return;

    if (e.key === "Escape") {
      closeCmd();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!filtered.length) return;
      activeIndex =
        e.key === "ArrowDown"
          ? (activeIndex + 1) % filtered.length
          : (activeIndex - 1 + filtered.length) % filtered.length;
      listEl.querySelectorAll(".command-item").forEach((el, idx) => {
        el.classList.toggle("active", idx === activeIndex);
      });
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      const action = filtered[activeIndex];
      closeCmd();
      action.run();
    }
  });
}

/* 8. Scroll Progress & Scroll-Spy */
function setupScrollSpy() {
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener(
    "scroll",
    () => {
      if (!progressBar) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  const navLinks = document.querySelectorAll("[data-nav-section]");
  if ("IntersectionObserver" in window && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.navSection === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((sec) => observer.observe(sec));
  }
}

/* 9. Main Interactions */
function setupInteractions(modalApi) {
  const savedTheme = localStorage.getItem("portfolio-theme-v2");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme-v2", next);
    showToast(`Switched to ${next} pastel theme`);
  }

  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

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

  // Web Hub search & filter
  document.getElementById("projectSearchInput")?.addEventListener("input", (e) => {
    projectSearchQuery = e.target.value;
    renderProjects();
  });

  const projectFilters = document.querySelectorAll("[data-project-filter]");
  projectFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      projectFilters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeProjectFilter = btn.dataset.projectFilter;
      renderProjects();
    });
  });

  // Experience Tabs & Search & Click-to-Toggle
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

  document.getElementById("expSearchInput")?.addEventListener("input", (e) => {
    expSearchQuery = e.target.value;
    renderExperience(activeExpTab);
  });

  document.getElementById("experienceList")?.addEventListener("click", (e) => {
    const item = e.target.closest(".timeline-item");
    if (!item) return;
    item.classList.toggle("is-collapsed");
    item.classList.toggle("is-selected");
    const expanded = !item.classList.contains("is-collapsed");
    item.setAttribute("aria-expanded", String(expanded));
  });

  // Skill Filters & Explorer
  const skillFilters = document.querySelectorAll("[data-skill-filter]");
  skillFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      skillFilters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSkills(btn.dataset.skillFilter);
    });
  });

  document.getElementById("skillsCloud")?.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-skill-name]");
    if (!pill) return;
    const name = pill.dataset.skillName;
    selectedSkillName = selectedSkillName === name ? "" : name;
    renderSkills(activeSkillFilter);
    const contextText = document.getElementById("skillContextText");
    if (!contextText) return;
    const skillObj = SKILLS.find((s) => s.name === selectedSkillName);
    contextText.innerHTML = skillObj
      ? `<strong>${escapeHtml(skillObj.name)}:</strong> ${escapeHtml(skillObj.context)}`
      : "Click any skill above to see where I applied it.";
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

  setupCommandPalette({
    openPreview: (id) => modalApi?.openModal(id),
    copyEmail,
    toggleTheme
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderFocusAreas();
  updateExperienceCounts();
  renderExperience("work");
  renderSkills("all");
  const modalApi = setupPreviewModal();
  setupPhotoLightbox();
  setupScrollSpy();
  setupInteractions(modalApi);
});
})();
