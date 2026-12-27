/**
 * Interactive Live System Blueprint Inspector (#blueprint-card)
 * Renders switchable SVG architecture diagrams for PaySplit, Litho, and Humify.
 * Clicking, hovering, or focusing any node inspects its layer, invariant, and stack.
 */

import { ARCHITECTURE_BLUEPRINTS } from "../data/projects.js";
import { escapeHtml, isSafeUrl, safeUrl } from "./dom-utils.js";

const DEFAULT_WIDTH = 560;
const DEFAULT_HEIGHT = 280;
const NODE_WIDTH = 112;
const NODE_HEIGHT = 58;

let activeBlueprintId = null;
let activeNodeId = null;
let initialized = false;

function getBlueprints() {
  return Array.isArray(ARCHITECTURE_BLUEPRINTS) ? ARCHITECTURE_BLUEPRINTS : [];
}

function getToneVar(tone) {
  if (tone === "proof" || tone === "emerald" || tone === "green") return "var(--proof)";
  if (tone === "accent-2" || tone === "accent2" || tone === "cobalt") return "var(--accent-2)";
  if (tone === "warning" || tone === "amber") return "var(--warning, #F59E0B)";
  return "var(--accent)";
}

/**
 * Normalize node coordinates into the 560x280 SVG coordinate space.
 * Supports center-point coords, 0..1 normalized coords, or falls back to a clean grid.
 */
function normalizeNodes(nodes) {
  if (!Array.isArray(nodes) || nodes.length === 0) return [];

  const hasCoords = nodes.every((n) => Number.isFinite(n.x) && Number.isFinite(n.y));
  if (!hasCoords) {
    const step = DEFAULT_WIDTH / (nodes.length + 1);
    return nodes.map((n, idx) => ({
      ...n,
      _cx: Math.round(step * (idx + 1)),
      _cy: Math.round(DEFAULT_HEIGHT / 2),
      _w: Math.min(NODE_WIDTH, Math.round(step - 16)),
      _h: NODE_HEIGHT
    }));
  }

  const xs = nodes.map((n) => n.x);
  const ys = nodes.map((n) => n.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const looksNormalized = maxX <= 1 && maxY <= 1;

  return nodes.map((n) => {
    let cx = n.x;
    let cy = n.y;

    if (looksNormalized) {
      cx = 76 + n.x * (DEFAULT_WIDTH - 152);
      cy = 62 + n.y * (DEFAULT_HEIGHT - 124);
    } else {
      if (maxX > DEFAULT_WIDTH - 64 || minX < 64) {
        const spanX = Math.max(1, maxX - minX);
        cx = 74 + ((n.x - minX) / spanX) * (DEFAULT_WIDTH - 148);
      }
      if (maxY > DEFAULT_HEIGHT - 44 || minY < 44) {
        const spanY = Math.max(1, maxY - minY);
        cy = 62 + ((n.y - minY) / spanY) * (DEFAULT_HEIGHT - 124);
      }
    }

    return {
      ...n,
      _cx: Math.round(cx),
      _cy: Math.round(cy),
      _w: Number.isFinite(n.w) ? n.w : NODE_WIDTH,
      _h: Number.isFinite(n.h) ? n.h : NODE_HEIGHT
    };
  });
}

function truncateText(text, maxChars) {
  const str = String(text || "");
  if (str.length <= maxChars) return str;
  return `${str.slice(0, maxChars - 1)}…`;
}

function computeEdgePoints(fromNode, toNode) {
  const dx = toNode._cx - fromNode._cx;
  const dy = toNode._cy - fromNode._cy;

  if (Math.abs(dx) >= Math.abs(dy)) {
    const dirX = dx >= 0 ? 1 : -1;
    const x1 = fromNode._cx + dirX * (fromNode._w / 2);
    const y1 = fromNode._cy;
    const x2 = toNode._cx - dirX * (toNode._w / 2);
    const y2 = toNode._cy;
    const gap = Math.abs(x2 - x1);
    const cpx = (x1 + x2) / 2;
    return {
      path: `M ${x1} ${y1} C ${cpx} ${y1}, ${cpx} ${y2}, ${x2} ${y2}`,
      labelX: Math.round((x1 + x2) / 2),
      labelY: Math.round((y1 + y2) / 2 - 10),
      labelAnchor: "middle",
      showLabel: gap >= 60
    };
  }

  const dirY = dy >= 0 ? 1 : -1;
  const x1 = fromNode._cx;
  const y1 = fromNode._cy + dirY * (fromNode._h / 2);
  const x2 = toNode._cx;
  const y2 = toNode._cy - dirY * (toNode._h / 2);
  const cpy = (y1 + y2) / 2;
  return {
    path: `M ${x1} ${y1} C ${x1} ${cpy}, ${x2} ${cpy}, ${x2} ${y2}`,
    labelX: Math.round((x1 + x2) / 2 + 10),
    labelY: Math.round((y1 + y2) / 2 + 4),
    labelAnchor: "start",
    showLabel: true
  };
}

function renderTabs(tabsEl, blueprints) {
  tabsEl.innerHTML = blueprints
    .map((bp, idx) => {
      const selected = bp.id === activeBlueprintId;
      const prefix = bp.indexLabel ? `${bp.indexLabel}` : `0${idx + 1}`;
      const label = bp.tabLabel || bp.title;
      return `
        <button
          type="button"
          class="bp-tab ${selected ? "is-active" : ""}"
          role="tab"
          id="bp-tab-${escapeHtml(bp.id)}"
          aria-selected="${selected}"
          aria-controls="blueprint-stage"
          tabindex="${selected ? "0" : "-1"}"
          data-bp-id="${escapeHtml(bp.id)}"
        >
          <span>${escapeHtml(prefix)}</span> ${escapeHtml(label)}
        </button>
      `;
    })
    .join("");
}

function renderInvariant(invariantsEl, bp, node) {
  if (!invariantsEl || !node) return;
  const techList = Array.isArray(node.tech) ? node.tech : [];
  const layer = node.layer || bp.statusBadge || "System Layer";
  const toneVar = getToneVar(node.tone);

  invariantsEl.innerHTML = `
    <div class="bp-inv-top">
      <span class="bp-inv-layer" style="--bp-node-tone: ${toneVar};">${escapeHtml(layer)}</span>
      <span class="bp-inv-hint">Hover, focus, or click node</span>
    </div>
    <div class="bp-inv-title">
      ${escapeHtml(node.label)}${node.sublabel ? ` <span>· ${escapeHtml(node.sublabel)}</span>` : ""}
    </div>
    ${node.invariant ? `<div class="bp-inv-rule"><strong>Invariant:</strong> ${escapeHtml(node.invariant)}</div>` : ""}
    ${node.detail ? `<p class="bp-inv-detail">${escapeHtml(node.detail)}</p>` : ""}
    ${
      techList.length > 0
        ? `<div class="bp-inv-stack">${techList.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}</div>`
        : ""
    }
  `;
}

function renderStage(stageEl, invariantsEl, bp) {
  const nodes = normalizeNodes(bp.nodes);
  if (nodes.length === 0) {
    stageEl.innerHTML = `<p class="bp-inv-detail">Architecture blueprint unavailable.</p>`;
    return;
  }

  if (!nodes.some((n) => n.id === activeNodeId)) {
    activeNodeId = nodes[0].id;
  }

  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const markerId = `bp-arrow-${String(bp.id).replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const edges = Array.isArray(bp.edges) ? bp.edges : [];

  const edgesMarkup = edges
    .map((edge) => {
      const fromNode = nodeById.get(edge.from);
      const toNode = nodeById.get(edge.to);
      if (!fromNode || !toNode) return "";
      const { path, labelX, labelY, labelAnchor, showLabel } = computeEdgePoints(fromNode, toNode);
      const animated = edge.animated !== false;
      const isHighlighted = edge.from === activeNodeId || edge.to === activeNodeId;

      return `
        <g class="bp-edge-group ${isHighlighted ? "is-highlighted" : ""}" data-from="${escapeHtml(edge.from)}" data-to="${escapeHtml(edge.to)}">
          <path class="bp-edge" d="${path}" marker-end="url(#${markerId})" />
          ${animated ? `<path class="bp-edge-flow" d="${path}" />` : ""}
          ${
            showLabel && edge.label
              ? `<text class="bp-edge-label" x="${labelX}" y="${labelY}" text-anchor="${labelAnchor}">${escapeHtml(truncateText(edge.label, 18))}</text>`
              : ""
          }
        </g>
      `;
    })
    .join("");

  const nodesMarkup = nodes
    .map((n) => {
      const x = Math.round(n._cx - n._w / 2);
      const y = Math.round(n._cy - n._h / 2);
      const isActive = n.id === activeNodeId;
      const toneVar = getToneVar(n.tone);

      return `
        <g
          class="bp-node ${isActive ? "is-active" : ""}"
          data-node-id="${escapeHtml(n.id)}"
          role="button"
          tabindex="0"
          aria-pressed="${isActive}"
          aria-label="${escapeHtml(`${n.layer || "Layer"}: ${n.label}${n.sublabel ? ` (${n.sublabel})` : ""}`)}"
          style="--bp-node-tone: ${toneVar};"
        >
          <rect class="bp-node-bg" x="${x}" y="${y}" width="${n._w}" height="${n._h}" rx="10" ry="10" />
          <line class="bp-node-rule" x1="${x + 12}" y1="${y + 1}" x2="${x + n._w - 12}" y2="${y + 1}" stroke="${toneVar}" />
          <text class="bp-node-layer" x="${n._cx}" y="${y + 16}" text-anchor="middle">${escapeHtml(truncateText(String(n.layer || "").toUpperCase(), 16))}</text>
          <text class="bp-node-title" x="${n._cx}" y="${y + 33}" text-anchor="middle">${escapeHtml(truncateText(n.label, 15))}</text>
          <text class="bp-node-sub" x="${n._cx}" y="${y + 47}" text-anchor="middle">${escapeHtml(truncateText(n.sublabel || "", 19))}</text>
        </g>
      `;
    })
    .join("");

  stageEl.innerHTML = `
    <svg
      class="bp-svg"
      viewBox="0 0 ${DEFAULT_WIDTH} ${DEFAULT_HEIGHT}"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="${escapeHtml(bp.title)} architecture diagram"
    >
      <defs>
        <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor" class="bp-arrow-head" />
        </marker>
      </defs>
      <g class="bp-edges">${edgesMarkup}</g>
      <g class="bp-nodes">${nodesMarkup}</g>
    </svg>
  `;

  stageEl.setAttribute("aria-labelledby", `bp-tab-${bp.id}`);

  const activeNode = nodeById.get(activeNodeId) || nodes[0];
  renderInvariant(invariantsEl, bp, activeNode);

  function activateNode(nodeId) {
    if (!nodeId || nodeId === activeNodeId) return;
    const nextNode = nodeById.get(nodeId);
    if (!nextNode) return;
    activeNodeId = nodeId;

    stageEl.querySelectorAll(".bp-node").forEach((el) => {
      const selected = el.getAttribute("data-node-id") === activeNodeId;
      el.classList.toggle("is-active", selected);
      el.setAttribute("aria-pressed", String(selected));
    });

    stageEl.querySelectorAll(".bp-edge-group").forEach((el) => {
      const from = el.getAttribute("data-from");
      const to = el.getAttribute("data-to");
      el.classList.toggle("is-highlighted", from === activeNodeId || to === activeNodeId);
    });

    renderInvariant(invariantsEl, bp, nextNode);
  }

  stageEl.querySelectorAll(".bp-node").forEach((nodeEl) => {
    const id = nodeEl.getAttribute("data-node-id");
    nodeEl.addEventListener("click", () => activateNode(id));
    nodeEl.addEventListener("pointerenter", () => activateNode(id));
    nodeEl.addEventListener("focus", () => activateNode(id));
    nodeEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateNode(id);
      }
    });
  });
}

function renderMeta(metaEl, bp) {
  if (!metaEl) return;
  const telemetry = Array.isArray(bp.telemetry) ? bp.telemetry : [];
  metaEl.innerHTML = telemetry
    .map(
      (item) => `
        <span class="bp-pill">
          <strong>${escapeHtml(item.value)}</strong> ${escapeHtml(item.label)}
        </span>
      `
    )
    .join("");
}

function renderActions(actionsEl, bp) {
  if (!actionsEl) return;
  const liveBtn = isSafeUrl(bp.liveUrl)
    ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(safeUrl(bp.liveUrl))}" target="_blank" rel="noopener noreferrer">Live Demo <span aria-hidden="true">↗</span></a>`
    : "";
  const githubBtn = bp.repoPrivate
    ? `<a class="btn btn-ghost btn-sm" href="#contact" title="Private repository — request code walkthrough">Request Code</a>`
    : isSafeUrl(bp.githubUrl)
      ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(safeUrl(bp.githubUrl))}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>`
      : "";
  const specBtn = bp.projectId
    ? `<button type="button" class="btn btn-ghost btn-sm" data-bp-spec="${escapeHtml(bp.projectId)}">Deep-Dive Spec <span aria-hidden="true">→</span></button>`
    : "";

  actionsEl.innerHTML = `${liveBtn}${githubBtn}${specBtn}`;
  const trigger = actionsEl.querySelector("[data-bp-spec]");
  if (trigger) {
    trigger.addEventListener("click", () => {
      if (typeof window.openProjectModal === "function") {
        window.openProjectModal(bp.projectId);
      }
    });
  }
}

export function selectBlueprint(id) {
  const blueprints = getBlueprints();
  if (blueprints.length === 0) return;

  const target = blueprints.find((bp) => bp.id === id) || blueprints[0];
  activeBlueprintId = target.id;
  activeNodeId = Array.isArray(target.nodes) && target.nodes[0] ? target.nodes[0].id : null;

  const tabsEl = document.getElementById("blueprint-tabs");
  const stageEl = document.getElementById("blueprint-stage");
  const metaEl = document.getElementById("blueprint-meta");
  const invariantsEl = document.getElementById("blueprint-invariants");
  const actionsEl = document.getElementById("blueprint-actions");

  if (tabsEl) renderTabs(tabsEl, blueprints);
  if (stageEl) renderStage(stageEl, invariantsEl, target);
  if (metaEl) renderMeta(metaEl, target);
  if (actionsEl) renderActions(actionsEl, target);
}

export function initBlueprint() {
  if (initialized) return;
  const blueprints = getBlueprints();
  const tabsEl = document.getElementById("blueprint-tabs");
  const stageEl = document.getElementById("blueprint-stage");
  if (!tabsEl || !stageEl || blueprints.length === 0) return;
  initialized = true;

  tabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest(".bp-tab");
    if (!tab) return;
    selectBlueprint(tab.getAttribute("data-bp-id"));
  });

  tabsEl.addEventListener("keydown", (e) => {
    const tabs = Array.from(tabsEl.querySelectorAll(".bp-tab"));
    const currentIdx = tabs.findIndex((el) => el.getAttribute("data-bp-id") === activeBlueprintId);
    if (currentIdx === -1) return;

    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      const nextId = tabs[nextIdx].getAttribute("data-bp-id");
      selectBlueprint(nextId);
      const nextTab = tabsEl.querySelector(`[data-bp-id="${CSS.escape(nextId)}"]`);
      if (nextTab instanceof HTMLElement) {
        nextTab.focus();
      }
    }
  });

  selectBlueprint(blueprints[0].id);
}
