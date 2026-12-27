/**
 * Verified Systems Registry (16-Project Catalog)
 * Supports Cards Grid and keyboard-navigable Split Master-Detail views,
 * search, sorting, category filtering, and virtual "ai-systems" Role Lens filter.
 */

import { PROJECTS_DATA } from "../data/projects.js";
import { escapeHtml, formatCategoryLabel, formatDateShort, isSafeUrl, safeUrl } from "./dom-utils.js";

const CATEGORIES = [
  { id: "all", label: "All Systems" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "backend", label: "Backend & APIs" },
  { id: "systems", label: "Systems & Compilers" },
  { id: "ai", label: "AI & ML" },
  { id: "mobile", label: "Flutter & Mobile" }
];

let currentCategory = "all";
let searchQuery = "";
let currentSort = "featured";
let currentView = "cards";
let activeSplitIndex = 0;
let roleMatchIds = new Set();
let initialized = false;

function matchesCategory(project, category) {
  if (!category || category === "all") return true;
  if (category === "ai-systems") {
    return project.category === "ai" || project.category === "systems";
  }
  return project.category === category;
}

function getFilteredProjects() {
  let list = [...PROJECTS_DATA];

  if (currentCategory !== "all") {
    list = list.filter((p) => matchesCategory(p, currentCategory));
  }

  const q = searchQuery.toLowerCase().trim();
  if (q) {
    list = list.filter((p) => {
      const hay = [
        p.name,
        p.subtitle,
        p.description,
        p.kind,
        p.category,
        p.status,
        p.problem,
        p.architectureSummary,
        ...(Array.isArray(p.tags) ? p.tags : [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  list.sort((a, b) => {
    if (currentSort === "featured") {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return (b.metrics?.productionReadiness || 0) - (a.metrics?.productionReadiness || 0);
    }
    if (currentSort === "updated") {
      return String(b.updated || "").localeCompare(String(a.updated || ""));
    }
    if (currentSort === "name") {
      return String(a.name || "").localeCompare(String(b.name || ""));
    }
    if (currentSort === "complexity") {
      const sumA =
        (a.metrics?.backendComplexity || 0) +
        (a.metrics?.databaseArchitecture || 0) +
        (a.metrics?.systemsLogic || 0);
      const sumB =
        (b.metrics?.backendComplexity || 0) +
        (b.metrics?.databaseArchitecture || 0) +
        (b.metrics?.systemsLogic || 0);
      return sumB - sumA;
    }
    return 0;
  });

  return list;
}

function syncCategoryPills() {
  const pillsContainer = document.getElementById("category-pills");
  if (!pillsContainer) return;

  pillsContainer.querySelectorAll(".cat-pill").forEach((pill) => {
    const cat = pill.getAttribute("data-cat");
    const isActive =
      currentCategory === "ai-systems"
        ? cat === "ai" || cat === "systems"
        : cat === currentCategory;
    pill.classList.toggle("is-active", isActive);
    pill.setAttribute("aria-pressed", String(isActive));
  });
}

function buildMetricBarsHtml(metrics) {
  const m = metrics || {
    backendComplexity: 80,
    databaseArchitecture: 78,
    testCoverage: 75,
    systemsLogic: 80,
    productionReadiness: 85
  };

  const rows = [
    ["Backend & API", m.backendComplexity],
    ["Database & Storage", m.databaseArchitecture],
    ["Testing & QA", m.testCoverage],
    ["Systems Logic", m.systemsLogic],
    ["Production Readiness", m.productionReadiness]
  ].filter(([, val]) => Number.isFinite(val));

  return `
    <div class="metric-bars">
      ${rows
        .map(
          ([label, val]) => `
            <div class="metric-bar-row">
              <div class="metric-bar-head">
                <span>${escapeHtml(label)}</span>
                <strong>${Math.max(0, Math.min(100, Math.round(val)))}%</strong>
              </div>
              <div class="metric-bar-track">
                <div class="metric-bar-fill" style="width: ${Math.max(0, Math.min(100, Math.round(val)))}%;"></div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderCards(projects) {
  const grid = document.getElementById("plugin-grid");
  if (!grid) return;

  if (projects.length === 0) {
    grid.innerHTML = `
      <div class="catalog-empty">
        <h3>No matching systems found</h3>
        <p>Try a different keyword, stack tag, or clear the active category filter.</p>
        <button type="button" class="btn btn-primary btn-sm" id="catalog-empty-reset">Reset Filters</button>
      </div>
    `;
    const resetBtn = document.getElementById("catalog-empty-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetFilters);
    }
    return;
  }

  grid.innerHTML = projects
    .map((p) => {
      const isLive = isSafeUrl(p.liveUrl);
      const hasGithub = isSafeUrl(p.githubUrl);
      const isRoleMatch = roleMatchIds.size > 0 && roleMatchIds.has(p.id);
      const tags = Array.isArray(p.tags) ? p.tags.slice(0, 5) : [];

      return `
        <article class="project-card ${isRoleMatch ? "is-role-match" : ""}" data-project-id="${escapeHtml(p.id)}">
          <div class="project-card-top">
            <div class="flagship-badges">
              ${isLive ? `<span class="badge badge-live">LIVE</span>` : `<span class="badge badge-cat">${escapeHtml(formatCategoryLabel(p.category))}</span>`}
              ${p.testCount ? `<span class="badge badge-proof">${escapeHtml(p.testCount)}</span>` : ""}
            </div>
            <span class="project-date">${escapeHtml(formatDateShort(p.updated))}</span>
          </div>

          <h3 class="project-title">${escapeHtml(p.name)}</h3>
          <p class="project-sub">${escapeHtml(p.subtitle || p.kind || "")}</p>
          <p class="project-desc">${escapeHtml(p.description)}</p>

          <div class="flagship-tags">
            ${tags.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
          </div>

          <div class="project-card-actions">
            <div class="project-links">
              ${isLive ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(safeUrl(p.liveUrl))}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : ""}
              ${
                p.repoPrivate
                  ? `<a class="btn btn-ghost btn-sm" href="#contact" title="Private repository — request code walkthrough">Request Code</a>`
                  : hasGithub
                    ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(p.githubUrl))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
                    : ""
              }
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-open-project="${escapeHtml(p.id)}">Inspect →</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSplit(projects) {
  const splitList = document.getElementById("split-list");
  const splitDetail = document.getElementById("split-detail");
  if (!splitList || !splitDetail) return;

  if (projects.length === 0) {
    splitList.innerHTML = `<div class="catalog-empty"><p>No matching projects.</p></div>`;
    splitDetail.innerHTML = "";
    return;
  }

  if (activeSplitIndex >= projects.length) {
    activeSplitIndex = 0;
  }

  const activeProject = projects[activeSplitIndex];

  splitList.innerHTML = projects
    .map((p, idx) => {
      const isActive = idx === activeSplitIndex;
      const isLive = isSafeUrl(p.liveUrl);
      const isMatch = roleMatchIds.size > 0 && roleMatchIds.has(p.id);
      return `
        <button
          type="button"
          class="split-item ${isActive ? "is-active" : ""} ${isMatch ? "is-role-match" : ""}"
          data-idx="${idx}"
          data-project-id="${escapeHtml(p.id)}"
          role="option"
          aria-selected="${isActive}"
        >
          <div class="split-item-main">
            <strong>${escapeHtml(p.name)}</strong>
            <span>${escapeHtml((p.tags || []).slice(0, 3).join(" · "))}</span>
          </div>
          <div class="split-item-meta">
            <span class="${isLive ? "term-ok" : "term-muted"}">${isLive ? "LIVE" : escapeHtml(formatCategoryLabel(p.category))}</span>
            <small>${escapeHtml(formatDateShort(p.updated))}</small>
          </div>
        </button>
      `;
    })
    .join("");

  const isLive = isSafeUrl(activeProject.liveUrl);
  const hasSecondaryLive = isSafeUrl(activeProject.secondaryLiveUrl);
  const hasGithub = isSafeUrl(activeProject.githubUrl);
  const archEntries = activeProject.architecture ? Object.entries(activeProject.architecture) : [];

  splitDetail.innerHTML = `
    <div class="split-detail-top">
      <div class="flagship-badges">
        ${isLive ? `<span class="badge badge-live">${escapeHtml(activeProject.status || "LIVE")}</span>` : `<span class="badge badge-cat">${escapeHtml(activeProject.status || "VERIFIED")}</span>`}
        ${activeProject.testCount && !/\btests?\b/i.test(activeProject.status || "") ? `<span class="badge badge-proof">${escapeHtml(activeProject.testCount)}</span>` : ""}
      </div>
      <span class="project-date">${escapeHtml(activeProject.kind || formatCategoryLabel(activeProject.category))}</span>
    </div>

    <h3 class="split-detail-title">${escapeHtml(activeProject.name)}</h3>
    <p class="split-detail-sub">${escapeHtml(activeProject.subtitle || "")}</p>
    <p class="split-detail-desc">${escapeHtml(activeProject.description)}</p>

    <div class="flagship-tags">
      ${(activeProject.tags || []).map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
    </div>

    ${
      archEntries.length > 0
        ? `<div class="split-arch-box">
            <h4>Architecture Specifications</h4>
            <dl class="modal-arch-dl">
              ${archEntries
                .map(
                  ([k, v]) => `
                    <dt>${escapeHtml(k)}</dt>
                    <dd>${escapeHtml(v)}</dd>
                  `
                )
                .join("")}
            </dl>
          </div>`
        : ""
    }

    <div class="split-metrics-box">
      <h4>Engineering Rubric Breakdown</h4>
      ${buildMetricBarsHtml(activeProject.metrics)}
    </div>

    <div class="flagship-actions">
      ${isLive ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(safeUrl(activeProject.liveUrl))}" target="_blank" rel="noopener noreferrer">Live App ↗</a>` : ""}
      ${hasSecondaryLive ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(activeProject.secondaryLiveUrl))}" target="_blank" rel="noopener noreferrer">Marketplace ↗</a>` : ""}
      ${
        activeProject.repoPrivate
          ? `<a class="btn btn-ghost btn-sm" href="#contact" title="Private repository — request code walkthrough">Request Code</a>`
          : hasGithub
            ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(activeProject.githubUrl))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
            : ""
      }
      <button type="button" class="btn btn-ghost btn-sm" data-open-project="${escapeHtml(activeProject.id)}">Full Deep-Dive →</button>
    </div>
  `;
}

function updateViewVisibility() {
  const grid = document.getElementById("plugin-grid");
  const split = document.getElementById("catalog-split");
  const viewCardsBtn = document.getElementById("view-cards-btn");
  const viewSplitBtn = document.getElementById("view-split-btn");

  const isSplit = currentView === "split";
  if (viewCardsBtn) {
    viewCardsBtn.classList.toggle("is-active", !isSplit);
    viewCardsBtn.setAttribute("aria-pressed", String(!isSplit));
  }
  if (viewSplitBtn) {
    viewSplitBtn.classList.toggle("is-active", isSplit);
    viewSplitBtn.setAttribute("aria-pressed", String(isSplit));
  }

  if (grid) grid.hidden = isSplit;
  if (split) split.hidden = !isSplit;
}

function renderCatalog() {
  const projects = getFilteredProjects();
  const countEl = document.getElementById("catalog-count");
  if (countEl) {
    countEl.textContent =
      projects.length === PROJECTS_DATA.length
        ? `${projects.length}`
        : `${projects.length} of ${PROJECTS_DATA.length}`;
  }

  syncCategoryPills();
  renderCards(projects);
  renderSplit(projects);
}

function resetFilters() {
  currentCategory = "all";
  searchQuery = "";
  activeSplitIndex = 0;

  const searchInput = document.getElementById("catalog-search");
  if (searchInput) searchInput.value = "";
  renderCatalog();
}

export function setCatalogCategory(cat) {
  currentCategory = cat || "all";
  activeSplitIndex = 0;
  renderCatalog();
}

export function setCatalogRoleMatch(ids) {
  roleMatchIds = ids instanceof Set ? ids : new Set(Array.isArray(ids) ? ids : []);
  renderCatalog();
}

export function focusCatalogSearch() {
  const searchInput = document.getElementById("catalog-search");
  if (!searchInput) return;
  searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
  searchInput.focus();
}

export function initCatalog() {
  if (initialized) return;
  initialized = true;

  const pillsContainer = document.getElementById("category-pills");
  const searchInput = document.getElementById("catalog-search");
  const sortSelect = document.getElementById("catalog-sort");
  const viewCardsBtn = document.getElementById("view-cards-btn");
  const viewSplitBtn = document.getElementById("view-split-btn");
  const grid = document.getElementById("plugin-grid");
  const splitList = document.getElementById("split-list");
  const splitDetail = document.getElementById("split-detail");

  if (pillsContainer) {
    pillsContainer.innerHTML = CATEGORIES.map(
      (c) => `
        <button
          type="button"
          class="cat-pill ${c.id === "all" ? "is-active" : ""}"
          data-cat="${escapeHtml(c.id)}"
          aria-pressed="${c.id === "all"}"
        >
          ${escapeHtml(c.label)}
        </button>
      `
    ).join("");

    pillsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-pill");
      if (!btn) return;
      setCatalogCategory(btn.getAttribute("data-cat"));
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      activeSplitIndex = 0;
      renderCatalog();
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchInput.value) {
        e.stopPropagation();
        searchQuery = "";
        searchInput.value = "";
        activeSplitIndex = 0;
        renderCatalog();
      }
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value || "featured";
      activeSplitIndex = 0;
      renderCatalog();
    });
  }

  if (viewCardsBtn) {
    viewCardsBtn.addEventListener("click", () => {
      currentView = "cards";
      updateViewVisibility();
    });
  }

  if (viewSplitBtn) {
    viewSplitBtn.addEventListener("click", () => {
      currentView = "split";
      updateViewVisibility();
    });
  }

  const delegateProjectOpen = (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (!trigger) return;
    if (typeof window.openProjectModal === "function") {
      window.openProjectModal(trigger.getAttribute("data-open-project"));
    }
  };

  if (grid) grid.addEventListener("click", delegateProjectOpen);
  if (splitDetail) splitDetail.addEventListener("click", delegateProjectOpen);

  if (splitList) {
    splitList.setAttribute("role", "listbox");
    splitList.addEventListener("click", (e) => {
      const item = e.target.closest(".split-item");
      if (!item) return;
      activeSplitIndex = Number(item.getAttribute("data-idx")) || 0;
      renderSplit(getFilteredProjects());
    });

    splitList.addEventListener("keydown", (e) => {
      const projects = getFilteredProjects();
      if (projects.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeSplitIndex = Math.min(projects.length - 1, activeSplitIndex + 1);
        renderSplit(projects);
        const focused = splitList.querySelector(`.split-item[data-idx="${activeSplitIndex}"]`);
        if (focused instanceof HTMLElement) focused.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeSplitIndex = Math.max(0, activeSplitIndex - 1);
        renderSplit(projects);
        const focused = splitList.querySelector(`.split-item[data-idx="${activeSplitIndex}"]`);
        if (focused instanceof HTMLElement) focused.focus();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const project = projects[activeSplitIndex];
        if (project && typeof window.openProjectModal === "function") {
          window.openProjectModal(project.id);
        }
      }
    });
  }

  updateViewVisibility();
  renderCatalog();
}
