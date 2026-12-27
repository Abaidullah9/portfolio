/**
 * Unified Modal Controller
 * Manages Project Deep-Dive Modal, Multi-Track Resume Modal (fullstack/ai/flutter),
 * and Credential Proof Lightbox Modal with focus restoration and scroll lock.
 */

import { PROJECTS_DATA, RESUMES_DATA } from "../data/projects.js";
import {
  escapeHtml,
  formatCategoryLabel,
  formatDateShort,
  ICONS,
  isSafeUrl,
  safeUrl,
  setBodyScrollLock,
  trimTrailingPeriod
} from "./dom-utils.js";

let initialized = false;
let activeResumeTrack = "fullstack";
const restoreFocusMap = new Map();

function buildMetricsMarkup(metrics) {
  if (!metrics) return "";
  const rows = [
    ["Backend and API architecture", metrics.backendComplexity],
    ["Database and persistence", metrics.databaseArchitecture],
    ["Automated test coverage", metrics.testCoverage],
    ["Systems logic and algorithms", metrics.systemsLogic],
    ["Production readiness", metrics.productionReadiness]
  ].filter(([, val]) => Number.isFinite(val));

  if (rows.length === 0) return "";
  return `
    <div class="modal-section">
      <h4 class="modal-section-title">Engineering rubric breakdown</h4>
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
    </div>
  `;
}

function openOverlay(overlayEl, dialogEl, lockKey, focusTarget) {
  if (!overlayEl) return;
  if (!overlayEl.classList.contains("open")) {
    restoreFocusMap.set(
      lockKey,
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    );
  }
  overlayEl.hidden = false;
  overlayEl.classList.add("open");
  overlayEl.setAttribute("aria-hidden", "false");
  if (dialogEl) dialogEl.classList.add("open");
  setBodyScrollLock(lockKey, true);

  if (focusTarget instanceof HTMLElement) {
    window.requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
  }
}

function closeOverlay(overlayEl, dialogEl, lockKey) {
  if (!overlayEl || !overlayEl.classList.contains("open")) return;
  overlayEl.classList.remove("open");
  overlayEl.setAttribute("aria-hidden", "true");
  overlayEl.hidden = true;
  if (dialogEl) dialogEl.classList.remove("open");
  setBodyScrollLock(lockKey, false);

  const previous = restoreFocusMap.get(lockKey);
  restoreFocusMap.delete(lockKey);
  if (previous && previous.isConnected) {
    previous.focus({ preventScroll: true });
  }
}

export function initProjectModal() {
  if (initialized) return;
  initialized = true;

  const projectOverlay = document.getElementById("project-modal-overlay");
  const projectDialog = document.getElementById("project-modal");
  const projectCloseBtn = document.getElementById("project-modal-close");
  const projectBody = document.getElementById("project-modal-body");

  const resumeOverlay = document.getElementById("resume-modal-overlay");
  const resumeDialog = document.getElementById("resume-modal");
  const resumeCloseBtn = document.getElementById("resume-modal-close");
  const resumeTabsEl = document.getElementById("resume-modal-tabs");
  const resumeFrame = document.getElementById("resume-pdf-frame");
  const resumeDownload = document.getElementById("resume-modal-download");
  const resumeOpenTab = document.getElementById("resume-modal-open-tab");

  const credOverlay = document.getElementById("credential-modal-overlay");
  const credDialog = document.getElementById("credential-modal");
  const credCloseBtn = document.getElementById("credential-modal-close");
  const credImg = document.getElementById("credential-modal-img");
  const credTitle = document.getElementById("credential-modal-title");
  const credIssuer = document.getElementById("credential-modal-issuer");
  const credGithub = document.getElementById("credential-modal-github");

  function closeProjectModal() {
    closeOverlay(projectOverlay, projectDialog, "project-modal");
  }

  function closeResumeModal() {
    closeOverlay(resumeOverlay, resumeDialog, "resume-modal");
  }

  function closeCredentialModal() {
    closeOverlay(credOverlay, credDialog, "credential-modal");
  }

  function selectResumeTrack(trackId) {
    const tracks = Array.isArray(RESUMES_DATA) ? RESUMES_DATA : [];
    if (tracks.length === 0) return;

    const track = tracks.find((t) => t.id === trackId) || tracks[0];
    activeResumeTrack = track.id;
    const pdfHref = safeUrl(track.pdfUrl, "/Abaid_Ullah_Resume.pdf");

    if (resumeTabsEl) {
      resumeTabsEl.querySelectorAll(".resume-tab").forEach((btn) => {
        const selected = btn.getAttribute("data-track-id") === track.id;
        btn.classList.toggle("is-active", selected);
        btn.setAttribute("aria-selected", String(selected));
        btn.setAttribute("tabindex", selected ? "0" : "-1");
      });
    }

    if (resumeFrame && resumeFrame.getAttribute("src") !== pdfHref) {
      resumeFrame.setAttribute("src", pdfHref);
      resumeFrame.setAttribute("title", `${track.label} resume PDF`);
    }

    if (resumeDownload) {
      resumeDownload.setAttribute("href", pdfHref);
      resumeDownload.setAttribute("download", track.filename || "Abaid_Ullah_Resume.pdf");
    }

    if (resumeOpenTab) {
      resumeOpenTab.setAttribute("href", pdfHref);
    }
  }

  function renderResumeTabs() {
    if (!resumeTabsEl || !Array.isArray(RESUMES_DATA)) return;
    resumeTabsEl.setAttribute("role", "tablist");
    resumeTabsEl.innerHTML = RESUMES_DATA.map((track) => {
      const selected = track.id === activeResumeTrack;
      return `
        <button
          type="button"
          class="resume-tab ${selected ? "is-active" : ""}"
          role="tab"
          aria-selected="${selected}"
          tabindex="${selected ? "0" : "-1"}"
          data-track-id="${escapeHtml(track.id)}"
        >
          ${escapeHtml(trimTrailingPeriod(track.shortLabel || track.label))}
        </button>
      `;
    }).join("");

    resumeTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".resume-tab");
      if (!btn) return;
      selectResumeTrack(btn.getAttribute("data-track-id"));
    });

    resumeTabsEl.addEventListener("keydown", (e) => {
      const tabs = Array.from(resumeTabsEl.querySelectorAll(".resume-tab"));
      const idx = tabs.findIndex((el) => el.getAttribute("data-track-id") === activeResumeTrack);
      if (idx === -1) return;

      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      if (nextIdx !== -1) {
        e.preventDefault();
        const nextId = tabs[nextIdx].getAttribute("data-track-id");
        selectResumeTrack(nextId);
        tabs[nextIdx].focus();
      }
    });
  }

  function openProjectModal(projectId) {
    if (!projectOverlay || !projectBody) return;
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    const modalTitleEl = document.getElementById("project-modal-title");
    const modalSubEl = document.getElementById("project-modal-subtitle");
    if (modalTitleEl) {
      modalTitleEl.textContent = trimTrailingPeriod(project.name);
    }
    if (modalSubEl) {
      modalSubEl.textContent = trimTrailingPeriod(project.subtitle || project.kind || "");
    }

    const isLive = isSafeUrl(project.liveUrl);
    const hasSecondaryLive = isSafeUrl(project.secondaryLiveUrl);
    const hasGithub = isSafeUrl(project.githubUrl);
    const hasSecondaryGithub = isSafeUrl(project.secondaryGithubUrl);
    const archEntries = project.architecture ? Object.entries(project.architecture) : [];
    const highlights = Array.isArray(project.highlights) ? project.highlights : [];
    const tags = Array.isArray(project.tags) ? project.tags : [];
    const showTestBadge = project.testCount && !/\btests?\b/i.test(project.status || "");

    projectBody.innerHTML = `
      <div class="modal-project-header">
        <div class="flagship-badges">
          ${isLive ? `<span class="badge badge-live">${escapeHtml(trimTrailingPeriod(project.status || "Live"))}</span>` : `<span class="badge badge-cat">${escapeHtml(trimTrailingPeriod(project.status || formatCategoryLabel(project.category)))}</span>`}
          ${showTestBadge ? `<span class="badge badge-proof">${escapeHtml(trimTrailingPeriod(project.testCount))}</span>` : ""}
          <span class="badge badge-cat">${escapeHtml(formatDateShort(project.updated))}</span>
        </div>
        ${!modalTitleEl ? `<h3 class="modal-project-title">${escapeHtml(trimTrailingPeriod(project.name))}</h3>` : ""}
        ${!modalSubEl ? `<p class="modal-project-sub">${escapeHtml(trimTrailingPeriod(project.subtitle || project.kind || ""))}</p>` : ""}
        <p class="modal-project-desc">${escapeHtml(project.description)}</p>
      </div>

      ${
        project.problem || project.architectureSummary || project.impact
          ? `<div class="flagship-rows modal-section">
              ${project.problem ? `<div class="flagship-row"><span class="flagship-row-label">Problem</span><p class="flagship-row-val">${escapeHtml(project.problem)}</p></div>` : ""}
              ${project.architectureSummary ? `<div class="flagship-row"><span class="flagship-row-label">Architecture</span><p class="flagship-row-val">${escapeHtml(project.architectureSummary)}</p></div>` : ""}
              ${project.impact ? `<div class="flagship-row"><span class="flagship-row-label">Verified impact</span><p class="flagship-row-val">${escapeHtml(project.impact)}</p></div>` : ""}
            </div>`
          : ""
      }

      ${
        highlights.length > 0
          ? `<div class="modal-section">
              <h4 class="modal-section-title">Key architectural highlights</h4>
              <ul class="timeline-points">
                ${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
            </div>`
          : ""
      }

      ${
        archEntries.length > 0
          ? `<div class="modal-section split-arch-box">
              <h4 class="modal-section-title">System and stack specification</h4>
              <dl class="modal-arch-dl">
                ${archEntries.map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd>`).join("")}
              </dl>
            </div>`
          : ""
      }

      ${buildMetricsMarkup(project.metrics)}

      ${
        tags.length > 0
          ? `<div class="modal-section">
              <h4 class="modal-section-title">Technologies and tooling</h4>
              <div class="flagship-tags">
                ${tags.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>`
          : ""
      }

      <div class="flagship-actions modal-footer-actions">
        ${isLive ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(safeUrl(project.liveUrl))}" target="_blank" rel="noopener noreferrer"><span>Live app</span>${ICONS.external}</a>` : ""}
        ${hasSecondaryLive ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(project.secondaryLiveUrl))}" target="_blank" rel="noopener noreferrer"><span>Marketplace</span>${ICONS.external}</a>` : ""}
        ${
          project.repoPrivate
            ? `<a class="btn btn-ghost btn-sm" href="#contact" data-close-project-modal title="Private repository — request code walkthrough">${ICONS.lock}<span>Private repo · Request access</span></a>`
            : hasGithub
              ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(project.githubUrl))}" target="_blank" rel="noopener noreferrer"><span>GitHub repo</span>${ICONS.external}</a>`
              : ""
        }
        ${!project.repoPrivate && hasSecondaryGithub ? `<a class="btn btn-ghost btn-sm" href="${escapeHtml(safeUrl(project.secondaryGithubUrl))}" target="_blank" rel="noopener noreferrer"><span>Web repo</span>${ICONS.external}</a>` : ""}
        <button type="button" class="btn btn-ghost btn-sm" data-close-project-modal>Close</button>
      </div>
    `;

    projectBody.querySelectorAll("[data-close-project-modal]").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });

    openOverlay(projectOverlay, projectDialog, "project-modal", projectCloseBtn);
  }

  function openResumeModal(trackId = "fullstack") {
    if (!resumeOverlay) return;
    selectResumeTrack(trackId);
    openOverlay(resumeOverlay, resumeDialog, "resume-modal", resumeCloseBtn);
  }

  function openCredentialModal(imageUrl, title, issuer, githubUrl) {
    if (!credOverlay) return;
    if (credTitle) credTitle.textContent = trimTrailingPeriod(title || "Verified credential");
    if (credIssuer) credIssuer.textContent = trimTrailingPeriod(issuer || "");
    if (credImg) {
      credImg.setAttribute("src", safeUrl(imageUrl, ""));
      credImg.setAttribute("alt", title || "Verified credential proof");
    }
    if (credGithub) {
      if (isSafeUrl(githubUrl)) {
        credGithub.setAttribute("href", safeUrl(githubUrl));
        credGithub.hidden = false;
      } else {
        credGithub.removeAttribute("href");
        credGithub.hidden = true;
      }
    }
    openOverlay(credOverlay, credDialog, "credential-modal", credCloseBtn);
  }

  renderResumeTabs();

  if (projectCloseBtn) projectCloseBtn.addEventListener("click", closeProjectModal);
  if (resumeCloseBtn) resumeCloseBtn.addEventListener("click", closeResumeModal);
  if (credCloseBtn) credCloseBtn.addEventListener("click", closeCredentialModal);

  if (projectOverlay) {
    projectOverlay.addEventListener("click", (e) => {
      if (e.target === projectOverlay) closeProjectModal();
    });
  }
  if (resumeOverlay) {
    resumeOverlay.addEventListener("click", (e) => {
      if (e.target === resumeOverlay) closeResumeModal();
    });
  }
  if (credOverlay) {
    credOverlay.addEventListener("click", (e) => {
      if (e.target === credOverlay) closeCredentialModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (credOverlay && credOverlay.classList.contains("open")) {
      e.preventDefault();
      closeCredentialModal();
    } else if (resumeOverlay && resumeOverlay.classList.contains("open")) {
      e.preventDefault();
      closeResumeModal();
    } else if (projectOverlay && projectOverlay.classList.contains("open")) {
      e.preventDefault();
      closeProjectModal();
    }
  });

  window.openProjectModal = openProjectModal;
  window.closeProjectModal = closeProjectModal;
  window.openResumeModal = openResumeModal;
  window.closeResumeModal = closeResumeModal;
  window.openCredentialModal = openCredentialModal;
  window.closeCredentialModal = closeCredentialModal;
}
