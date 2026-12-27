/**
 * Data-Driven Sections Renderer
 * Renders hero proof strip, role lens bar, flagship case studies, FYP grids,
 * experience timeline, verified credentials vault, resume tracks, and skills matrix
 * directly from src/scripts/data/projects.js.
 */

import {
  PROFILE_INFO,
  PROOF_METRICS,
  ROLE_TRACKS,
  RESUMES_DATA,
  FYP_DATA,
  INTERNSHIPS_DATA,
  CERTIFICATIONS_DATA,
  PROJECTS_DATA
} from "../data/projects.js";
import { escapeHtml, formatCategoryLabel, formatDateShort, isSafeUrl, safeUrl } from "./dom-utils.js";
import { setCatalogCategory, setCatalogRoleMatch } from "./catalog.js";

let activeRoleTrackId = "all";
let initialized = false;

function renderHeroMetrics() {
  const container = document.getElementById("hero-metrics-strip");
  if (!container || !Array.isArray(PROOF_METRICS)) return;

  container.innerHTML = PROOF_METRICS.map(
    (m) => `
      <div class="proof-metric-card">
        <div class="proof-metric-val">${escapeHtml(m.value)}</div>
        <div class="proof-metric-label">${escapeHtml(m.label)}</div>
        ${m.detail ? `<div class="proof-metric-detail">${escapeHtml(m.detail)}</div>` : ""}
      </div>
    `
  ).join("");
}

function getRoleMatchIds(track) {
  if (!track || track.id === "all") return new Set();
  if (Array.isArray(track.highlightIds) && track.highlightIds.length > 0) {
    return new Set(track.highlightIds);
  }
  return new Set(
    PROJECTS_DATA.filter((p) => {
      if (Array.isArray(p.roleTracks) && p.roleTracks.includes(track.id)) return true;
      if (track.catalogCategory === "ai-systems") {
        return p.category === "ai" || p.category === "systems";
      }
      return p.category === track.catalogCategory;
    }).map((p) => p.id)
  );
}

function updateRoleResumeCta(track) {
  const cta = document.getElementById("role-lens-resume-cta");
  if (!cta || !track) return;

  const resumeTrackId = track.resumeTrack || "fullstack";
  const resume = RESUMES_DATA.find((r) => r.id === resumeTrackId) || RESUMES_DATA[0];
  const label = resume ? `View ${resume.shortLabel || resume.label} CV` : "Inspect Tailored CV";
  cta.textContent = `${label} →`;
  cta.dataset.resumeTrack = resumeTrackId;
  cta.setAttribute("aria-label", `Preview ${resume ? resume.label : "tailored"} resume PDF`);
}

function applyFlagshipHighlights(matchIds) {
  const grid = document.getElementById("flagship-grid");
  if (!grid) return;
  grid.querySelectorAll(".flagship-card").forEach((card) => {
    const id = card.getAttribute("data-project-id");
    card.classList.toggle("is-role-match", matchIds.size > 0 && matchIds.has(id));
  });
}

export function selectRoleTrack(trackId, options = {}) {
  const tracks = Array.isArray(ROLE_TRACKS) ? ROLE_TRACKS : [];
  if (tracks.length === 0) return;

  const track = tracks.find((t) => t.id === trackId) || tracks[0];
  activeRoleTrackId = track.id;

  const bar = document.getElementById("role-lens-bar");
  if (bar) {
    bar.querySelectorAll(".role-pill").forEach((btn) => {
      const active = btn.getAttribute("data-role-id") === track.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  const matchIds = getRoleMatchIds(track);
  applyFlagshipHighlights(matchIds);
  setCatalogRoleMatch(matchIds);

  if (options.syncCatalog !== false) {
    setCatalogCategory(track.catalogCategory || "all");
  }

  updateRoleResumeCta(track);

  if (options.scroll && track.id !== "all") {
    const firstMatch = document.querySelector("#flagship-grid .flagship-card.is-role-match");
    if (firstMatch) {
      firstMatch.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
}

function renderRoleLens() {
  const bar = document.getElementById("role-lens-bar");
  const cta = document.getElementById("role-lens-resume-cta");
  if (!bar || !Array.isArray(ROLE_TRACKS)) return;

  bar.innerHTML = ROLE_TRACKS.map((track) => {
    const active = track.id === activeRoleTrackId;
    return `
      <button
        type="button"
        class="role-pill ${active ? "is-active" : ""}"
        data-role-id="${escapeHtml(track.id)}"
        aria-pressed="${active}"
        title="${escapeHtml(track.summary || track.label)}"
      >
        ${escapeHtml(track.label)}
      </button>
    `;
  }).join("");

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".role-pill");
    if (!btn) return;
    selectRoleTrack(btn.getAttribute("data-role-id"), { syncCatalog: true, scroll: true });
  });

  if (cta) {
    cta.addEventListener("click", () => {
      const trackId = cta.dataset.resumeTrack || "fullstack";
      if (typeof window.openResumeModal === "function") {
        window.openResumeModal(trackId);
      }
    });
  }

  selectRoleTrack(activeRoleTrackId, { syncCatalog: false, scroll: false });
}

function renderFlagships() {
  const grid = document.getElementById("flagship-grid");
  if (!grid || !Array.isArray(PROJECTS_DATA)) return;

  const flagships = PROJECTS_DATA.filter((p) => p.featured);
  grid.innerHTML = flagships
    .map((p) => {
      const isWide = p.flagshipSpan === "wide";
      const isLive = isSafeUrl(p.liveUrl);
      const hasSecondaryLive = isSafeUrl(p.secondaryLiveUrl);
      const hasGithub = isSafeUrl(p.githubUrl);
      const hasSecondaryGithub = isSafeUrl(p.secondaryGithubUrl);
      const tags = Array.isArray(p.tags) ? p.tags.slice(0, 6) : [];

      return `
        <article class="flagship-card ${isWide ? "flagship-card--wide" : ""}" data-project-id="${escapeHtml(p.id)}">
          <div class="flagship-top">
            <div class="flagship-badges">
              ${isLive ? `<span class="badge badge-live">${escapeHtml(p.status || "LIVE")}</span>` : `<span class="badge badge-cat">${escapeHtml(p.status || "VERIFIED")}</span>`}
              ${p.testCount && !/\btests?\b/i.test(p.status || "") ? `<span class="badge badge-proof">${escapeHtml(p.testCount)}</span>` : ""}
              <span class="badge badge-cat">${escapeHtml(formatCategoryLabel(p.category))}</span>
            </div>
            <span class="flagship-date">${escapeHtml(formatDateShort(p.updated))}</span>
          </div>

          <div class="flagship-head">
            <h3 class="flagship-title">${escapeHtml(p.name)}</h3>
            <p class="flagship-sub">${escapeHtml(p.subtitle || p.kind || "")}</p>
          </div>

          <div class="flagship-rows">
            ${
              p.problem
                ? `<div class="flagship-row">
                    <span class="flagship-row-label">Problem</span>
                    <p class="flagship-row-val">${escapeHtml(p.problem)}</p>
                  </div>`
                : ""
            }
            ${
              p.architectureSummary
                ? `<div class="flagship-row">
                    <span class="flagship-row-label">Architecture</span>
                    <p class="flagship-row-val">${escapeHtml(p.architectureSummary)}</p>
                  </div>`
                : ""
            }
            ${
              p.impact
                ? `<div class="flagship-row">
                    <span class="flagship-row-label">Verified Impact</span>
                    <p class="flagship-row-val">${escapeHtml(p.impact)}</p>
                  </div>`
                : ""
            }
          </div>

          <div class="flagship-foot">
            <div class="flagship-tags">
              ${tags.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="flagship-actions">
              ${isLive ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(safeUrl(p.liveUrl))}" target="_blank" rel="noopener noreferrer">Live <span aria-hidden="true">↗</span></a>` : ""}
              ${hasSecondaryLive ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(p.secondaryLiveUrl))}" target="_blank" rel="noopener noreferrer">Marketplace <span aria-hidden="true">↗</span></a>` : ""}
              ${
                p.repoPrivate
                  ? `<a class="btn btn-ghost btn-sm" href="#contact" title="Private repository — request code walkthrough">Request Code</a>`
                  : hasGithub
                    ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(p.githubUrl))}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>`
                    : ""
              }
              ${!p.repoPrivate && hasSecondaryGithub ? `<a class="btn btn-ghost btn-sm" href="${escapeHtml(safeUrl(p.secondaryGithubUrl))}" target="_blank" rel="noopener noreferrer">Web Repo <span aria-hidden="true">↗</span></a>` : ""}
              <button type="button" class="btn btn-ghost btn-sm" data-open-project="${escapeHtml(p.id)}">Inspect Spec <span aria-hidden="true">→</span></button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (!trigger) return;
    if (typeof window.openProjectModal === "function") {
      window.openProjectModal(trigger.getAttribute("data-open-project"));
    }
  });
}

function renderFyp() {
  const ownershipGrid = document.getElementById("fyp-ownership-grid");
  const teamGrid = document.getElementById("fyp-team-grid");
  if (!FYP_DATA) return;

  if (ownershipGrid && Array.isArray(FYP_DATA.abaidullahOwnership)) {
    ownershipGrid.innerHTML = FYP_DATA.abaidullahOwnership
      .map(
        (item, idx) => `
          <article class="fyp-card">
            <span class="badge badge-cat">OWNED 0${idx + 1}</span>
            <h4>${escapeHtml(item.feature)}</h4>
            <p>${escapeHtml(item.detail)}</p>
          </article>
        `
      )
      .join("");
  }

  if (teamGrid && Array.isArray(FYP_DATA.team)) {
    teamGrid.innerHTML = FYP_DATA.team
      .map((member, idx) => {
        const isLead = idx === 0 || /abaid/i.test(member.name || "");
        return `
          <article class="team-card ${isLead ? "is-role-match" : ""}">
            <div class="team-card-top">
              <strong>${escapeHtml(member.name)}</strong>
              <span class="team-roll">${escapeHtml(member.roll)}</span>
            </div>
            <p>${escapeHtml(member.role)}</p>
          </article>
        `;
      })
      .join("");
  }
}

function renderExperience() {
  const timeline = document.getElementById("experience-timeline");
  if (!timeline || !Array.isArray(INTERNSHIPS_DATA)) return;

  timeline.innerHTML = INTERNSHIPS_DATA.map((item, idx) => {
    const proofUrl = item.letterUrl || item.certificateUrl || "";
    const proofLabel = item.letterUrl ? "View Experience Letter" : "View Certificate";
    const hasProof = isSafeUrl(proofUrl);
    const badgeText = item.type === "leadership" ? "LEADERSHIP" : "EXPERIENCE";
    const points = Array.isArray(item.points) ? item.points : [];

    return `
      <article class="timeline-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="timeline-head">
            <div>
              <span class="badge ${item.type === "leadership" ? "badge-cat" : "badge-proof"}">${badgeText}</span>
              <h3>${escapeHtml(item.role)}</h3>
              <p class="timeline-org">${escapeHtml(item.organization)}${item.location ? ` · ${escapeHtml(item.location)}` : ""}</p>
            </div>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          ${
            points.length > 0
              ? `<ul class="timeline-points">${points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>`
              : ""
          }
          ${
            hasProof
              ? `<div class="timeline-actions">
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    data-proof-idx="${idx}"
                  >
                    ${escapeHtml(proofLabel)} <span aria-hidden="true">↗</span>
                  </button>
                </div>`
              : ""
          }
        </div>
      </article>
    `;
  }).join("");

  timeline.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-proof-idx]");
    if (!btn) return;
    const item = INTERNSHIPS_DATA[Number(btn.getAttribute("data-proof-idx"))];
    if (!item) return;
    const url = item.letterUrl || item.certificateUrl;
    if (typeof window.openCredentialModal === "function" && isSafeUrl(url)) {
      window.openCredentialModal(
        safeUrl(url),
        `${item.role} — ${item.organization}`,
        `${item.organization} · ${item.period}`,
        isSafeUrl(item.githubUrl) ? safeUrl(item.githubUrl) : ""
      );
    }
  });
}

function renderCredentials() {
  const grid = document.getElementById("verified-credentials-grid");
  if (!grid || !Array.isArray(CERTIFICATIONS_DATA)) return;

  grid.innerHTML = CERTIFICATIONS_DATA.map((cert, idx) => {
    const hasImg = isSafeUrl(cert.image);
    const skills = Array.isArray(cert.skills) ? cert.skills.slice(0, 4) : [];

    if (hasImg) {
      return `
        <article class="credential-card">
          <button
            type="button"
            class="credential-thumb-btn"
            data-cred-idx="${idx}"
            aria-label="Inspect verified credential: ${escapeHtml(cert.title)}"
          >
            <span class="credential-thumb">
              <img
                src="${escapeHtml(safeUrl(cert.image))}"
                alt="${escapeHtml(cert.title)} issued by ${escapeHtml(cert.issuer)}"
                loading="lazy"
                width="480"
                height="300"
              />
            </span>
          </button>
          <div class="credential-body">
            <div class="credential-meta">
              <span class="badge badge-proof">VERIFIED</span>
              <span class="credential-period">${escapeHtml(cert.period)}</span>
            </div>
            <h4>${escapeHtml(cert.title)}</h4>
            <p class="credential-issuer">${escapeHtml(cert.issuer)}</p>
            ${cert.credentialId ? `<p class="credential-id">ID: ${escapeHtml(cert.credentialId)}</p>` : ""}
            <div class="credential-foot">
              <button type="button" class="btn btn-secondary btn-sm" data-cred-idx="${idx}">
                Inspect Proof <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }

    return `
      <article class="credential-card credential-card--compact">
        <div class="credential-body">
          <div class="credential-meta">
            <span class="badge badge-cat">COURSEWORK</span>
            <span class="credential-period">${escapeHtml(cert.period)}</span>
          </div>
          <h4>${escapeHtml(cert.title)}</h4>
          <p class="credential-issuer">${escapeHtml(cert.issuer)}</p>
          ${cert.description ? `<p class="credential-desc">${escapeHtml(cert.description)}</p>` : ""}
          ${skills.length > 0 ? `<div class="flagship-tags">${skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("")}</div>` : ""}
        </div>
      </article>
    `;
  }).join("");

  grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-cred-idx]");
    if (!trigger) return;
    const cert = CERTIFICATIONS_DATA[Number(trigger.getAttribute("data-cred-idx"))];
    if (!cert || !isSafeUrl(cert.image)) return;
    if (typeof window.openCredentialModal === "function") {
      window.openCredentialModal(
        safeUrl(cert.image),
        cert.title,
        `${cert.issuer} · ${cert.period}${cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}`,
        isSafeUrl(cert.githubUrl) ? safeUrl(cert.githubUrl) : ""
      );
    }
  });
}

function renderResumeTracks() {
  const grid = document.getElementById("resume-tracks-grid");
  if (!grid || !Array.isArray(RESUMES_DATA)) return;

  grid.innerHTML = RESUMES_DATA.map((track, idx) => {
    const highlights = Array.isArray(track.highlights) ? track.highlights : [];
    const safePdf = safeUrl(track.pdfUrl, "/Abaid_Ullah_Resume.pdf");

    return `
      <article class="resume-card ${idx === 0 ? "is-role-match" : ""}">
        <div class="resume-card-top">
          <span class="badge badge-cat">TRACK 0${idx + 1}</span>
          <span class="resume-filename">${escapeHtml(track.filename || "")}</span>
        </div>
        <h3>${escapeHtml(track.label)}</h3>
        ${track.bestFor ? `<p class="resume-best-for">${escapeHtml(track.bestFor)}</p>` : ""}
        <ul class="resume-highlights">
          ${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="resume-card-actions">
          <button type="button" class="btn btn-primary btn-sm" data-open-resume-track="${escapeHtml(track.id)}">
            Preview PDF <span aria-hidden="true">→</span>
          </button>
          <a class="btn btn-secondary btn-sm" href="${escapeHtml(safePdf)}" download="${escapeHtml(track.filename || "Abaid_Ullah_Resume.pdf")}">
            Download <span aria-hidden="true">↓</span>
          </a>
        </div>
      </article>
    `;
  }).join("");

  grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-resume-track]");
    if (!trigger) return;
    if (typeof window.openResumeModal === "function") {
      window.openResumeModal(trigger.getAttribute("data-open-resume-track"));
    }
  });
}

function renderSkillsMatrix() {
  const grid = document.getElementById("skills-matrix-grid");
  if (!grid || !PROFILE_INFO || !PROFILE_INFO.skills) return;

  const labelMap = {
    languages: "Languages",
    frontend: "Frontend & Web UI",
    backend: "Backend & Distributed APIs",
    databases: "Databases & Persistence",
    systems: "Systems, Compilers & Infra",
    ai: "AI, LLM & Retrieval",
    mobile: "Flutter & Mobile",
    testing: "Testing, CI & Tooling"
  };

  grid.innerHTML = Object.entries(PROFILE_INFO.skills)
    .filter(([, list]) => Array.isArray(list) && list.length > 0)
    .map(
      ([key, list]) => `
        <article class="skill-group">
          <h3>${escapeHtml(labelMap[key] || key)}</h3>
          <div class="skill-chips">
            ${list.map((skill) => `<span class="skill-chip">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

export function initSections() {
  if (initialized) return;
  initialized = true;

  renderHeroMetrics();
  renderFlagships();
  renderFyp();
  renderExperience();
  renderCredentials();
  renderResumeTracks();
  renderSkillsMatrix();
  renderRoleLens();
}
