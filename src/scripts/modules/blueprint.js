/**
 * Interactive Product Proof Workbench (#blueprint-card)
 * Showcases 3 real engineering artifacts from WORKBENCH_DATA:
 *   01 PaySplit — live double-entry integer journal (Equal / Shares / Exact -> DR - CR = 0.00)
 *   02 Litho    — split Markdown source -> tactile white LaTeX proof paper (UET thesis / IEEE paper)
 *   03 Humify   — AsyncLocalStorage tenant-01 RBAC & Tax Year 2027 payroll trace
 */

import { WORKBENCH_DATA } from "../data/projects.js";
import {
  escapeHtml,
  formatMinorUnits,
  ICONS,
  isSafeUrl,
  safeUrl,
  trimTrailingPeriod
} from "./dom-utils.js";

const ORDER = ["paysplit", "litho", "humify"];

let activeTabId = "paysplit";
let activeSplitMode = "equal";
let activeTemplateId = "uet-thesis";
let activeActionId = "payroll:signoff";
let initialized = false;

function getArtifacts() {
  if (!WORKBENCH_DATA || typeof WORKBENCH_DATA !== "object") return [];
  return ORDER.map((key) => WORKBENCH_DATA[key]).filter(Boolean);
}

function renderTabs(tabsEl, artifacts) {
  tabsEl.innerHTML = artifacts
    .map((item) => {
      const selected = item.id === activeTabId;
      return `
        <button
          type="button"
          class="bp-tab ${selected ? "is-active" : ""}"
          role="tab"
          id="bp-tab-${escapeHtml(item.id)}"
          aria-selected="${selected}"
          aria-controls="blueprint-stage"
          tabindex="${selected ? "0" : "-1"}"
          data-wb-tab="${escapeHtml(item.id)}"
        >
          <span class="tab-idx">${escapeHtml(item.indexLabel)}</span>
          <span>${escapeHtml(item.tabLabel)}</span>
        </button>
      `;
    })
    .join("");
}

function renderPaySplitStage(stageEl, data) {
  const modes = Array.isArray(data.modes) ? data.modes : [];
  const mode = modes.find((m) => m.id === activeSplitMode) || modes[0];
  if (!mode) return;

  const entries = Array.isArray(mode.entries) ? mode.entries : [];
  const totalDr = entries.reduce((sum, row) => sum + (Number(row.drMinor) || 0), 0);
  const totalCr = entries.reduce((sum, row) => sum + (Number(row.crMinor) || 0), 0);
  const delta = totalDr - totalCr;
  const balanced = delta === 0;

  stageEl.innerHTML = `
    <div class="wb-toolbar">
      <div class="wb-meta-label">
        <span>${escapeHtml(data.journalId)}</span>
        <span>·</span>
        <span>${escapeHtml(data.currency)} ${escapeHtml(formatMinorUnits(data.totalMinor))}</span>
        <span>·</span>
        <span>${escapeHtml(mode.rule)}</span>
      </div>
      <div class="wb-mode-group" role="group" aria-label="Split allocation mode">
        ${modes
          .map(
            (m) => `
              <button
                type="button"
                class="wb-mode-btn ${m.id === mode.id ? "is-active" : ""}"
                data-wb-mode="${escapeHtml(m.id)}"
                aria-pressed="${m.id === mode.id}"
              >
                ${escapeHtml(m.label)}
              </button>
            `
          )
          .join("")}
      </div>
    </div>

    <div class="wb-ledger-wrap">
      <table class="wb-ledger-table">
        <thead>
          <tr>
            <th scope="col">Account</th>
            <th scope="col" class="wb-col-entry">Entry</th>
            <th scope="col" class="num">DR (${escapeHtml(data.currency)})</th>
            <th scope="col" class="num">CR (${escapeHtml(data.currency)})</th>
          </tr>
        </thead>
        <tbody>
          ${entries
            .map(
              (row) => `
                <tr>
                  <td>${escapeHtml(row.account)}</td>
                  <td class="wb-meta-label wb-col-entry">${escapeHtml(row.memo)}</td>
                  <td class="num dr">${row.drMinor ? escapeHtml(formatMinorUnits(row.drMinor)) : "—"}</td>
                  <td class="num cr">${row.crMinor ? escapeHtml(formatMinorUnits(row.crMinor)) : "—"}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
        <tfoot>
          <tr class="wb-total-row ${balanced ? "is-balanced" : ""}">
            <td class="wb-total-label">Balance check (DR − CR = ${escapeHtml(formatMinorUnits(delta))})</td>
            <td class="wb-col-entry"></td>
            <td class="num">${escapeHtml(formatMinorUnits(totalDr))}</td>
            <td class="num">${escapeHtml(formatMinorUnits(totalCr))}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  `;

  stageEl.querySelectorAll("[data-wb-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSplitMode = btn.getAttribute("data-wb-mode");
      renderPaySplitStage(stageEl, data);
    });
  });
}

function renderLithoStage(stageEl, data) {
  const templates = Array.isArray(data.templates) ? data.templates : [];
  const tpl = templates.find((t) => t.id === activeTemplateId) || templates[0];
  if (!tpl) return;
  const p = tpl.paper || {};

  stageEl.innerHTML = `
    <div class="wb-toolbar">
      <div class="wb-meta-label">
        <span>${escapeHtml(tpl.filename)}</span>
        <span>·</span>
        <span>${escapeHtml(p.templateId || tpl.id)}</span>
      </div>
      <div class="wb-toggle-group" role="group" aria-label="LaTeX output template">
        ${templates
          .map(
            (t) => `
              <button
                type="button"
                class="wb-mode-btn ${t.id === tpl.id ? "is-active" : ""}"
                data-wb-tpl="${escapeHtml(t.id)}"
                aria-pressed="${t.id === tpl.id}"
              >
                ${escapeHtml(t.label)}
              </button>
            `
          )
          .join("")}
      </div>
    </div>

    <div class="wb-litho-split">
      <div class="wb-code-pane">
        <div class="wb-code-head">
          <span>${escapeHtml(tpl.filename)}</span>
          <span>Markdown</span>
        </div>
        <pre class="wb-code-pre">${escapeHtml(tpl.markdown)}</pre>
      </div>

      <article class="litho-paper-sheet" aria-label="Compiled proof paper preview">
        <div class="paper-meta">
          <span class="paper-venue">${escapeHtml(p.kind || "")}</span>
          <span>${escapeHtml(p.templateId || "")}</span>
        </div>
        <div class="paper-author">${escapeHtml(p.institution || "")}</div>
        <h3 class="paper-title">${escapeHtml(trimTrailingPeriod(p.title || ""))}</h3>
        <div class="paper-rule" aria-hidden="true"></div>
        <div class="paper-heading">${escapeHtml(trimTrailingPeriod(p.sectionHeading || ""))}</div>
        <p class="paper-body">${escapeHtml(p.body || "")}</p>
        ${p.equation ? `<div class="paper-eq">${escapeHtml(p.equation)}</div>` : ""}
        <div class="paper-foot">
          <span>${escapeHtml(trimTrailingPeriod(p.footnote || ""))}</span>
          <span>${escapeHtml(p.xmpTag || "")}</span>
        </div>
      </article>
    </div>
  `;

  stageEl.querySelectorAll("[data-wb-tpl]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTemplateId = btn.getAttribute("data-wb-tpl");
      renderLithoStage(stageEl, data);
    });
  });
}

function renderHumifyStage(stageEl, data) {
  const actions = Array.isArray(data.actions) ? data.actions : [];
  const act = actions.find((a) => a.id === activeActionId) || actions[0];
  if (!act) return;

  const allowed = Number(act.httpStatus) >= 200 && Number(act.httpStatus) < 300;
  const trace = Array.isArray(act.trace) ? act.trace : [];
  const lines = Array.isArray(act.lines) ? act.lines : [];

  stageEl.innerHTML = `
    <div class="wb-toolbar">
      <div class="wb-meta-label">
        <span>${escapeHtml(data.tenantId)}</span>
        <span>·</span>
        <span>${escapeHtml(data.scopeMechanism)}</span>
      </div>
      <div class="wb-action-group" role="group" aria-label="RBAC action checks">
        ${actions
          .map(
            (a) => `
              <button
                type="button"
                class="wb-action-btn ${a.id === act.id ? "is-active" : ""}"
                data-wb-action="${escapeHtml(a.id)}"
                aria-pressed="${a.id === act.id}"
              >
                ${escapeHtml(a.label)}
              </button>
            `
          )
          .join("")}
      </div>
    </div>

    <div class="wb-rbac-trace">
      <div class="wb-trace-row">
        <span class="wb-trace-key">${escapeHtml(act.method)} ${escapeHtml(act.route)}</span>
        <span class="wb-trace-val ${allowed ? "wb-status-ok" : "wb-status-deny"}" data-http="${escapeHtml(act.httpStatus)}">
          ${escapeHtml(act.httpStatus)} ${escapeHtml(act.outcome)}
        </span>
      </div>
      <div class="wb-trace-row">
        <span class="wb-trace-key">Caller / required role</span>
        <span class="wb-trace-val">${escapeHtml(act.callerRole)} / ${escapeHtml(act.requiredRole)}</span>
      </div>
      ${trace
        .map(
          (step, idx) => `
            <div class="wb-trace-row">
              <span class="wb-trace-key">0${idx + 1}</span>
              <span class="wb-trace-val">${escapeHtml(step)}</span>
            </div>
          `
        )
        .join("")}
    </div>

    ${
      lines.length > 0
        ? `<table class="wb-payroll-table">
            <tbody>
              ${lines
                .map(
                  (line) => `
                    <tr>
                      <td>${escapeHtml(line.label)}</td>
                      <td class="num">${escapeHtml(line.amount)}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>`
        : ""
    }
  `;

  stageEl.querySelectorAll("[data-wb-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeActionId = btn.getAttribute("data-wb-action");
      renderHumifyStage(stageEl, data);
    });
  });
}

function renderInvariants(el, data) {
  if (!el) return;
  el.innerHTML = `
    <div class="wb-invariants">
      <div class="wb-meta-label">${escapeHtml(trimTrailingPeriod(data.invariant || ""))}</div>
      ${data.fixtureNote ? `<div class="wb-meta-label">${escapeHtml(trimTrailingPeriod(data.fixtureNote))}</div>` : ""}
    </div>
  `;
}

function renderActions(el, data) {
  if (!el) return;
  const liveLabel = data.id === "litho" ? "Open live site" : "Open demo";
  const liveBtn = isSafeUrl(data.liveUrl)
    ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(safeUrl(data.liveUrl))}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(liveLabel)}</span>${ICONS.external}</a>`
    : "";
  const marketBtn = isSafeUrl(data.marketplaceUrl)
    ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(data.marketplaceUrl))}" target="_blank" rel="noopener noreferrer"><span>Marketplace</span>${ICONS.external}</a>`
    : "";
  const githubBtn = data.repoPrivate
    ? `<a class="btn btn-ghost btn-sm" href="#contact" title="Private repository — request code walkthrough">${ICONS.lock}<span>Request code</span></a>`
    : isSafeUrl(data.githubUrl)
      ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(data.githubUrl))}" target="_blank" rel="noopener noreferrer"><span>GitHub</span>${ICONS.external}</a>`
      : "";
  const specBtn = data.projectId
    ? `<button type="button" class="btn btn-ghost btn-sm" data-wb-spec="${escapeHtml(data.projectId)}"><span>Inspect spec</span>${ICONS.arrowRight}</button>`
    : "";

  el.innerHTML = `<div class="wb-actions">${liveBtn}${marketBtn}${githubBtn}${specBtn}</div>`;
  const specEl = el.querySelector("[data-wb-spec]");
  if (specEl) {
    specEl.addEventListener("click", () => {
      if (typeof window.openProjectModal === "function") {
        window.openProjectModal(data.projectId);
      }
    });
  }
}

export function selectBlueprint(id) {
  const artifacts = getArtifacts();
  if (artifacts.length === 0) return;

  const target = artifacts.find((a) => a.id === id) || artifacts[0];
  activeTabId = target.id;

  const tabsEl = document.getElementById("blueprint-tabs");
  const stageEl = document.getElementById("blueprint-stage");
  const metaEl = document.getElementById("blueprint-meta");
  const invariantsEl = document.getElementById("blueprint-invariants");
  const actionsEl = document.getElementById("blueprint-actions");

  if (tabsEl) renderTabs(tabsEl, artifacts);
  if (metaEl) metaEl.innerHTML = "";

  if (stageEl) {
    stageEl.setAttribute("aria-labelledby", `bp-tab-${target.id}`);
    if (target.id === "paysplit") {
      if (!activeSplitMode) activeSplitMode = target.defaultMode || "equal";
      renderPaySplitStage(stageEl, target);
    } else if (target.id === "litho") {
      if (!activeTemplateId) activeTemplateId = target.defaultTemplate || "uet-thesis";
      renderLithoStage(stageEl, target);
    } else if (target.id === "humify") {
      if (!activeActionId) activeActionId = target.defaultAction || "payroll:signoff";
      renderHumifyStage(stageEl, target);
    }
  }

  renderInvariants(invariantsEl, target);
  renderActions(actionsEl, target);
}

export function initBlueprint() {
  if (initialized) return;
  const artifacts = getArtifacts();
  const tabsEl = document.getElementById("blueprint-tabs");
  const stageEl = document.getElementById("blueprint-stage");
  if (!tabsEl || !stageEl || artifacts.length === 0) return;
  initialized = true;

  tabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest(".bp-tab");
    if (!tab) return;
    selectBlueprint(tab.getAttribute("data-wb-tab"));
  });

  tabsEl.addEventListener("keydown", (e) => {
    const tabs = Array.from(tabsEl.querySelectorAll(".bp-tab"));
    const currentIdx = tabs.findIndex((el) => el.getAttribute("data-wb-tab") === activeTabId);
    if (currentIdx === -1) return;

    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      const nextId = tabs[nextIdx].getAttribute("data-wb-tab");
      selectBlueprint(nextId);
      const nextTab = tabsEl.querySelector(`[data-wb-tab="${CSS.escape(nextId)}"]`);
      if (nextTab instanceof HTMLElement) nextTab.focus();
    }
  });

  selectBlueprint(artifacts[0].id);
}
