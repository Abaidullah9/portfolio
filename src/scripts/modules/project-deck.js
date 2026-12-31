/**
 * Curved 3D Interactive Project Dossier Shelf (#showcase)
 *
 * Adapted from MotionSites Shelf Hero (CSS 3D perspective arc, spring physics,
 * 90-degree center cover reveal, pointer-fine cover tilt, mask-slide captions,
 * and WAAPI clip-path full-screen dossier sheet expansion).
 *
 * Zero dependencies. Strictly preserves vertical page scroll (touch-action: pan-y;
 * wheel captures horizontal swipes only).
 */

import { PROJECTS_DATA } from "../data/projects.js";
import {
  escapeHtml,
  formatCategoryLabel,
  ICONS,
  isSafeUrl,
  safeUrl,
  setBodyScrollLock,
  trimTrailingPeriod
} from "./dom-utils.js";

const CURATED_IDS = [
  "paysplit-ledger",
  "litho-ecosystem",
  "humify-hr",
  "shop-co",
  "locallead-ai",
  "homeledger-mobile",
  "realtime-socket-kafka",
  "taskflow-kafka-api",
  "distributed-matrix-grpc",
  "mini-compiler-cpp"
];

const COPIES = 3;
const PERSPECTIVE = 1400;

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0 || 1e-6)));
  return t * t * (3 - 2 * t);
}

function getCuratedProjects() {
  const byId = new Map(PROJECTS_DATA.map((p) => [p.id, p]));
  const picked = CURATED_IDS.map((id) => byId.get(id)).filter(Boolean);
  return picked.length >= 4 ? picked : PROJECTS_DATA.slice(0, 10);
}

function getCoverProofLabel(project) {
  if (project.testCount) return project.testCount;
  if (project.liveUrl) return "Live deploy";
  if (project.repoPrivate) return "Private repo";
  return trimTrailingPeriod(project.status || formatCategoryLabel(project.category));
}

function getCoverAccentVariant(category) {
  if (category === "systems") return "gold";
  if (category === "backend") return "copper";
  if (category === "ai") return "brass";
  if (category === "mobile") return "ivory";
  return "gold";
}

function buildMetricsBars(metrics) {
  if (!metrics) return "";
  const rows = [
    ["Backend and API architecture", metrics.backendComplexity],
    ["Database and persistence", metrics.databaseArchitecture],
    ["Automated test coverage", metrics.testCoverage],
    ["Systems logic and algorithms", metrics.systemsLogic],
    ["Production readiness", metrics.productionReadiness]
  ].filter(([, val]) => Number.isFinite(val));

  if (!rows.length) return "";
  return `
    <div class="deck-sheet-metrics">
      ${rows
        .map(
          ([label, val]) => `
            <div class="metric-bar-row">
              <div class="metric-bar-head">
                <span>${escapeHtml(label)}</span>
                <strong>${Math.max(0, Math.min(100, Math.round(val)))}%</strong>
              </div>
              <div class="metric-bar-track">
                <div class="metric-bar-fill" style="width:${Math.max(0, Math.min(100, Math.round(val)))}%;"></div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

export function initProjectDeck() {
  const section = document.getElementById("showcase");
  const shelf = document.getElementById("deck-shelf");
  const stage = document.getElementById("deck-stage");
  const probe = document.getElementById("deck-size-probe");
  const captionTitle = document.getElementById("deck-caption-title");
  const captionSub = document.getElementById("deck-caption-sub");
  const captionMeta = document.getElementById("deck-caption-meta");
  const captionAction = document.getElementById("deck-caption-action");
  const prevBtn = document.getElementById("deck-prev-btn");
  const nextBtn = document.getElementById("deck-next-btn");
  const ruler = document.getElementById("deck-ruler");
  const rulerDot = document.getElementById("deck-ruler-dot");
  const sheet = document.getElementById("deck-sheet");
  const sheetClose = document.getElementById("deck-sheet-close");
  const sheetBody = document.getElementById("deck-sheet-body");
  const sheetIndexEl = document.getElementById("deck-sheet-index");

  if (!section || !shelf || !stage || !probe) return;

  const projects = getCuratedProjects();
  const N = projects.length;
  const TOTAL = N * COPIES;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = () => window.matchMedia("(pointer: fine)").matches;

  // Build 3x virtual loop of architectural dossier items
  stage.innerHTML = "";
  const items = [];
  for (let v = 0; v < TOTAL; v++) {
    const pIdx = v % N;
    const p = projects[pIdx];
    const num = String(pIdx + 1).padStart(2, "0");
    const proof = getCoverProofLabel(p);
    const variant = getCoverAccentVariant(p.category);
    const tags = Array.isArray(p.tags) ? p.tags.slice(0, 3) : [];
    const subtitle = trimTrailingPeriod(p.subtitle || p.kind || formatCategoryLabel(p.category));

    const el = document.createElement("div");
    el.className = `deck-item deck-variant-${variant}`;
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "-1");
    el.setAttribute("data-v", String(v));
    el.setAttribute("data-index", String(pIdx));
    el.setAttribute("aria-label", `${trimTrailingPeriod(p.name)} — ${subtitle}`);

    el.innerHTML = `
      <div class="deck-face deck-spine">
        <span class="deck-spine-num">${escapeHtml(num)}</span>
        <span class="deck-spine-title">${escapeHtml(trimTrailingPeriod(p.name))}</span>
        <span class="deck-spine-cat">${escapeHtml(formatCategoryLabel(p.category))}</span>
      </div>
      <div class="deck-face deck-cover">
        <div class="deck-cover-top">
          <span class="deck-cover-num">${escapeHtml(num)}</span>
          <span class="deck-cover-badge">${escapeHtml(proof)}</span>
        </div>
        <div class="deck-cover-mid">
          <span class="deck-cover-cat">${escapeHtml(formatCategoryLabel(p.category))}</span>
          <h3 class="deck-cover-title">${escapeHtml(trimTrailingPeriod(p.name))}</h3>
          <p class="deck-cover-sub">${escapeHtml(subtitle)}</p>
        </div>
        <div class="deck-cover-foot">
          <div class="deck-cover-tags">
            ${tags.map((t) => `<span class="deck-cover-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <span class="deck-cover-cta">Open dossier ${ICONS.arrowUpRight || "↗"}</span>
        </div>
      </div>
    `;

    stage.appendChild(el);
    items.push({ el, spine: el.querySelector(".deck-spine"), cover: el.querySelector(".deck-cover"), v, pIdx, lift: 0 });
  }

  // Build bottom index ruler ticks
  if (ruler) {
    ruler.querySelectorAll(".deck-tick").forEach((n) => n.remove());
    for (let i = 0; i < N; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "deck-tick";
      btn.setAttribute("data-deck-jump", String(i));
      btn.setAttribute("aria-label", `Jump to ${trimTrailingPeriod(projects[i].name)}`);
      btn.innerHTML = `<span class="deck-tick-bar"></span><span class="deck-tick-label">${String(i + 1).padStart(2, "0")}</span>`;
      btn.addEventListener("click", () => {
        jumpToIndex(i);
      });
      ruler.appendChild(btn);
    }
  }

  // Measured arc geometry
  let H = 340;
  let ws = 75;
  let d = 258;
  let gap = 15;
  let U = 469;
  let XS = new Float32Array(2);

  function scl(u) {
    return 1 / (1 + Math.pow(Math.abs(u) / U, 1.6));
  }

  function measure() {
    H = Math.max(200, probe.getBoundingClientRect().height || 340);
    ws = H * 0.21;
    d = H * 0.78;
    gap = H * 0.044;
    U = window.innerWidth <= 767 ? H * 1.05 : H * 1.38;

    const maxU = Math.ceil(U * 3);
    const steps = Math.ceil(maxU / 2) + 2;
    XS = new Float32Array(steps);
    let acc = 0;
    for (let i = 1; i < steps; i++) {
      const u = i * 2;
      acc += 2 / (1 + Math.pow(u / U, 1.6));
      XS[i] = acc;
    }

    items.forEach((it) => {
      it.el.style.setProperty("--deck-h", `${H}px`);
      it.el.style.setProperty("--deck-ws", `${ws}px`);
      it.el.style.setProperty("--deck-d", `${d}px`);
      if (it.spine) {
        it.spine.style.width = `${ws}px`;
        it.spine.style.height = `${H}px`;
        it.spine.style.top = `${-H / 2}px`;
        it.spine.style.left = `${-ws / 2}px`;
        it.spine.style.transform = `translateZ(${d / 2}px)`;
      }
      if (it.cover) {
        it.cover.style.width = `${d}px`;
        it.cover.style.height = `${H}px`;
        it.cover.style.top = `${-H / 2}px`;
        it.cover.style.left = `${-d / 2}px`;
        it.cover.style.transform = `rotateY(90deg) translateZ(${ws / 2}px)`;
      }
    });
  }

  function xsc(u) {
    const au = Math.abs(u);
    const idx = Math.min(XS.length - 1, Math.round(au / 2));
    return (u < 0 ? -1 : 1) * XS[idx];
  }

  function B(r) {
    if (Math.abs(r) >= 1) return r > 0 ? 0.5 : -0.5;
    return (r + Math.sin(Math.PI * r) / Math.PI) * 0.5;
  }

  function F(r) {
    return r * (ws + gap) + (d - ws + 1.4 * gap) * B(r);
  }

  function rel(v, sPos) {
    let r = (v - sPos) % TOTAL;
    if (r < -TOTAL / 2) r += TOTAL;
    if (r >= TOTAL / 2) r -= TOTAL;
    return r;
  }

  // State (start on index 0 = PaySplit Ledger)
  let s = N;
  let T = N;
  let activeIdx = 0;
  let dragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragT0 = T;
  let hoveredV = -1;
  let wheelSnapTimer = 0;
  let pointerX = window.innerWidth / 2;
  let pointerY = 0;
  let tiltX = 0;
  let tiltY = 0;
  let sheetOpen = false;
  let lastTriggerEl = null;

  function swapMaskText(container, text, dir) {
    if (!container) return;
    const oldSpans = Array.from(container.querySelectorAll(".mask-span"));
    const nextSpan = document.createElement("span");
    nextSpan.className = "mask-span";
    nextSpan.textContent = text;
    container.appendChild(nextSpan);

    if (reducedMotion()) {
      oldSpans.forEach((n) => n.remove());
      nextSpan.style.transform = "translateY(0%)";
      return;
    }

    const dSign = dir === 0 ? 1 : dir > 0 ? 1 : -1;
    nextSpan.animate(
      [
        { transform: `translateY(${dSign * 105}%)` },
        { transform: "translateY(0%)" }
      ],
      { duration: 520, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "both" }
    );
    oldSpans.forEach((old) => {
      const anim = old.animate(
        [
          { transform: "translateY(0%)" },
          { transform: `translateY(${-dSign * 105}%)` }
        ],
        { duration: 520, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "both" }
      );
      anim.onfinish = () => old.remove();
    });
  }

  function updateCaption(pIdx, dir) {
    const p = projects[pIdx];
    if (!p) return;
    const subtitle = trimTrailingPeriod(p.subtitle || p.kind || formatCategoryLabel(p.category));
    const num = String(pIdx + 1).padStart(2, "0");
    const proof = getCoverProofLabel(p);
    swapMaskText(captionTitle, trimTrailingPeriod(p.name), dir);
    swapMaskText(captionSub, subtitle, dir);
    swapMaskText(captionMeta, `${num} / ${String(N).padStart(2, "0")}  —  ${formatCategoryLabel(p.category).toUpperCase()}  —  ${proof.toUpperCase()}`, dir);

    if (captionAction) {
      const secondaryBtn = p.liveUrl && isSafeUrl(p.liveUrl)
        ? `<a class="btn btn-secondary btn-sm" href="${safeUrl(p.liveUrl)}" target="_blank" rel="noreferrer">Live site ${ICONS.arrowUpRight || ""}</a>`
        : p.repoPrivate
          ? `<a class="btn btn-secondary btn-sm" href="#contact">Request code</a>`
          : p.githubUrl && isSafeUrl(p.githubUrl)
            ? `<a class="btn btn-secondary btn-sm" href="${safeUrl(p.githubUrl)}" target="_blank" rel="noreferrer">Source ${ICONS.arrowUpRight || ""}</a>`
            : "";

      captionAction.innerHTML = `
        <button type="button" class="btn btn-primary btn-sm" id="deck-open-active-btn">Inspect dossier</button>
        ${secondaryBtn}
      `;
      const openBtn = captionAction.querySelector("#deck-open-active-btn");
      if (openBtn) {
        openBtn.addEventListener("click", () => openSheet(pIdx, openBtn));
      }
    }

    if (ruler) {
      ruler.querySelectorAll(".deck-tick").forEach((tick) => {
        const idx = Number(tick.getAttribute("data-deck-jump"));
        tick.classList.toggle("is-active", idx === pIdx);
      });
    }
  }

  function jumpToIndex(targetIdx) {
    const curMod = ((Math.round(T) % N) + N) % N;
    let delta = targetIdx - curMod;
    if (delta > N / 2) delta -= N;
    if (delta < -N / 2) delta += N;
    T = Math.round(T) + delta;
    scheduleLoop();
  }

  function stepBy(delta) {
    T = Math.round(T) + delta;
    scheduleLoop();
  }

  function getActiveCoverEl() {
    let best = null;
    let bestDist = Infinity;
    items.forEach((it) => {
      const dist = Math.abs(rel(it.v, s));
      if (dist < bestDist) {
        bestDist = dist;
        best = it.cover;
      }
    });
    return best;
  }

  // WAAPI clip-path full-screen dossier sheet
  function openSheet(pIdx, triggerEl) {
    if (!sheet || !sheetBody || sheetOpen) return;
    const p = projects[pIdx];
    if (!p) return;

    sheetOpen = true;
    T = Math.round(T);
    s = T;
    lastTriggerEl = triggerEl instanceof HTMLElement ? triggerEl : document.activeElement;

    const num = String(pIdx + 1).padStart(2, "0");
    if (sheetIndexEl) sheetIndexEl.textContent = `DOSSIER ${num} / ${String(N).padStart(2, "0")}`;

    const tags = Array.isArray(p.tags) ? p.tags : [];
    const highlights = Array.isArray(p.highlights) ? p.highlights : [];
    const linksHtml = [
      p.liveUrl && isSafeUrl(p.liveUrl)
        ? `<a class="btn btn-primary" href="${safeUrl(p.liveUrl)}" target="_blank" rel="noreferrer">Open live site ${ICONS.arrowUpRight || ""}</a>`
        : "",
      p.repoPrivate
        ? `<a class="btn btn-secondary" href="#contact" data-sheet-jump>Private repo · Request access</a>`
        : p.githubUrl && isSafeUrl(p.githubUrl)
          ? `<a class="btn btn-secondary" href="${safeUrl(p.githubUrl)}" target="_blank" rel="noreferrer">View on GitHub ${ICONS.arrowUpRight || ""}</a>`
          : "",
      `<button type="button" class="btn btn-ghost" data-sheet-modal="${escapeHtml(p.id)}">Full spec modal</button>`
    ]
      .filter(Boolean)
      .join("");

    sheetBody.innerHTML = `
      <div class="deck-sheet-grid">
        <div class="deck-sheet-col">
          <div class="deck-sheet-mask"><p class="deck-sheet-kicker">${escapeHtml(formatCategoryLabel(p.category))} · ${escapeHtml(getCoverProofLabel(p))}</p></div>
          <div class="deck-sheet-mask"><h2 class="deck-sheet-title">${escapeHtml(trimTrailingPeriod(p.name))}</h2></div>
          <div class="deck-sheet-mask"><p class="deck-sheet-sub">${escapeHtml(trimTrailingPeriod(p.subtitle || p.kind || ""))}</p></div>
          <div class="deck-sheet-mask"><p class="deck-sheet-desc">${escapeHtml(p.description || "")}</p></div>

          ${p.problem ? `<div class="deck-sheet-block"><h3 class="deck-sheet-label">Problem</h3><p>${escapeHtml(p.problem)}</p></div>` : ""}
          ${p.architectureSummary ? `<div class="deck-sheet-block"><h3 class="deck-sheet-label">Architecture</h3><p>${escapeHtml(p.architectureSummary)}</p></div>` : ""}
          ${p.impact ? `<div class="deck-sheet-block"><h3 class="deck-sheet-label">Verified impact</h3><p>${escapeHtml(p.impact)}</p></div>` : ""}

          <div class="deck-sheet-actions">${linksHtml}</div>
        </div>

        <div class="deck-sheet-col deck-sheet-col--right">
          <div class="deck-sheet-poster">
            <div class="deck-poster-head">
              <span class="deck-poster-num">${escapeHtml(num)}</span>
              <span class="deck-poster-status">${escapeHtml(getCoverProofLabel(p))}</span>
            </div>
            <div class="deck-poster-title">${escapeHtml(trimTrailingPeriod(p.name))}</div>
            ${highlights.length ? `<ul class="deck-poster-list">${highlights.slice(0, 5).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>` : ""}
            ${buildMetricsBars(p.metrics)}
            <div class="deck-poster-tags">${tags.map((t) => `<span class="badge badge-cat">${escapeHtml(t)}</span>`).join("")}</div>
          </div>
        </div>
      </div>
    `;

    sheetBody.querySelectorAll("[data-sheet-jump]").forEach((a) => {
      a.addEventListener("click", () => closeSheet());
    });
    sheetBody.querySelectorAll("[data-sheet-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-sheet-modal");
        closeSheet();
        window.setTimeout(() => {
          if (typeof window.openProjectModal === "function") {
            window.openProjectModal(pid);
          }
        }, 200);
      });
    });

    const coverEl = getActiveCoverEl();
    const rect = coverEl ? coverEl.getBoundingClientRect() : null;
    const dur = reducedMotion() ? 1 : 720;

    sheet.hidden = false;
    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    setBodyScrollLock("deck-sheet", true);

    if (rect && rect.width > 20 && !reducedMotion()) {
      const top = Math.max(0, Math.round(rect.top));
      const left = Math.max(0, Math.round(rect.left));
      const bottom = Math.max(0, Math.round(window.innerHeight - rect.bottom));
      const right = Math.max(0, Math.round(window.innerWidth - rect.right));
      sheet.getAnimations().forEach((a) => a.cancel());
      sheet.animate(
        [
          { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 12px)` },
          { clipPath: "inset(0px 0px 0px 0px round 0px)" }
        ],
        { duration: dur, easing: "cubic-bezier(0.76, 0, 0.18, 1)", fill: "both" }
      );
    }

    const maskKids = Array.from(sheetBody.querySelectorAll(".deck-sheet-mask > *"));
    maskKids.forEach((child, i) => {
      if (reducedMotion()) {
        child.style.transform = "translateY(0%)";
      } else {
        child.animate(
          [
            { transform: "translateY(108%)" },
            { transform: "translateY(0%)" }
          ],
          {
            duration: 650,
            delay: 260 + i * 65,
            easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
            fill: "both"
          }
        );
      }
    });

    if (sheetClose) {
      window.requestAnimationFrame(() => sheetClose.focus({ preventScroll: true }));
    }
  }

  function closeSheet() {
    if (!sheet || !sheetOpen) return;
    sheetOpen = false;
    const coverEl = getActiveCoverEl();
    const rect = coverEl ? coverEl.getBoundingClientRect() : null;
    const finish = () => {
      sheet.classList.remove("open");
      sheet.setAttribute("aria-hidden", "true");
      sheet.hidden = true;
      sheet.getAnimations().forEach((a) => a.cancel());
      setBodyScrollLock("deck-sheet", false);
      if (lastTriggerEl && lastTriggerEl.isConnected) {
        lastTriggerEl.focus({ preventScroll: true });
      }
    };

    if (rect && rect.width > 20 && !reducedMotion()) {
      const top = Math.max(0, Math.round(rect.top));
      const left = Math.max(0, Math.round(rect.left));
      const bottom = Math.max(0, Math.round(window.innerHeight - rect.bottom));
      const right = Math.max(0, Math.round(window.innerWidth - rect.right));
      sheet.getAnimations().forEach((a) => a.cancel());
      const anim = sheet.animate(
        [
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
          { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 12px)` }
        ],
        { duration: 520, easing: "cubic-bezier(0.76, 0, 0.18, 1)", fill: "both" }
      );
      anim.onfinish = finish;
    } else {
      finish();
    }
  }

  if (sheetClose) sheetClose.addEventListener("click", closeSheet);
  if (prevBtn) prevBtn.addEventListener("click", () => stepBy(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepBy(1));

  // Pointer drag (horizontal only; touch-action: pan-y keeps vertical scrolling free)
  shelf.addEventListener("pointerdown", (e) => {
    if (sheetOpen) return;
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragT0 = T;
    scheduleLoop();
  });

  window.addEventListener("pointermove", (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (dragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!dragMoved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        dragMoved = true;
      }
      if (dragMoved) {
        T = dragT0 - dx / Math.max(40, ws + gap);
        scheduleLoop();
      }
    }
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    if (dragMoved) {
      T = Math.round(T);
    }
    scheduleLoop();
  });

  // Wheel: strictly horizontal swipes only so vertical scroll never traps!
  shelf.addEventListener(
    "wheel",
    (e) => {
      if (sheetOpen) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
        e.preventDefault();
        T += (e.deltaX / Math.max(40, ws + gap)) * 0.45;
        window.clearTimeout(wheelSnapTimer);
        wheelSnapTimer = window.setTimeout(() => {
          T = Math.round(T);
          scheduleLoop();
        }, 160);
        scheduleLoop();
      }
    },
    { passive: false }
  );

  // Item click & hover
  items.forEach((it) => {
    it.el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (dragMoved) return;
      const r = rel(it.v, s);
      if (Math.abs(r) < 0.45) {
        openSheet(it.pIdx, it.el);
      } else {
        T = Math.round(T + r);
        scheduleLoop();
      }
    });
    it.el.addEventListener("pointerenter", () => {
      hoveredV = it.v;
      scheduleLoop();
    });
    it.el.addEventListener("pointerleave", () => {
      if (hoveredV === it.v) hoveredV = -1;
    });
  });

  // Keyboard support inside shelf
  section.addEventListener("keydown", (e) => {
    if (sheetOpen) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "Enter" && shelf.contains(document.activeElement)) {
      e.preventDefault();
      openSheet(activeIdx, document.activeElement);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheetOpen) {
      e.preventDefault();
      closeSheet();
    }
  });

  // Render loop
  let rafId = 0;
  let lastTs = performance.now();
  let inView = false;

  function renderFrame(ts) {
    rafId = 0;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;

    const k = dragging ? 18 : 5.4;
    if (reducedMotion()) {
      s = T;
    } else {
      s += (T - s) * (1 - Math.exp(-k * dt));
    }

    // Wrap loop safely
    if (Math.abs(s) > N * 4) {
      const shift = Math.round(s / N) * N;
      s -= shift;
      T -= shift;
    }

    const nextActive = ((Math.round(s) % N) + N) % N;
    if (nextActive !== activeIdx) {
      const dir = T - s >= 0 ? 1 : -1;
      activeIdx = nextActive;
      updateCaption(activeIdx, dir);
    }

    // Update ruler dot position
    if (rulerDot && N > 1) {
      const frac = (((s % N) + N) % N) / (N - 1);
      const safeFrac = Math.min(1, Math.max(0, frac));
      rulerDot.style.left = `${(safeFrac * 100).toFixed(2)}%`;
    }

    // Pointer-fine cover tilt
    const shelfRect = shelf.getBoundingClientRect();
    const cx = shelfRect.left + shelfRect.width / 2;
    const cy = shelfRect.top + shelfRect.height / 2;
    const onCover =
      finePointer() &&
      !sheetOpen &&
      !reducedMotion() &&
      Math.abs(T - s) < 0.3 &&
      Math.abs(pointerX - cx) < d * 0.55 &&
      Math.abs(pointerY - cy) < H * 0.55;

    const tgtTiltY = onCover ? ((pointerX - cx) / (d * 0.55)) * 7.5 : ((pointerX - cx) / Math.max(1, window.innerWidth)) * 3.0;
    const tgtTiltX = onCover ? -((pointerY - cy) / (H * 0.5)) * 4.5 : 0;
    const te = reducedMotion() ? 1 : 1 - Math.exp(-7 * dt);
    tiltX += (tgtTiltX - tiltX) * te;
    tiltY += (tgtTiltY - tiltY) * te;

    let moving = Math.abs(T - s) > 0.001 || Math.abs(tgtTiltX - tiltX) > 0.02 || Math.abs(tgtTiltY - tiltY) > 0.02;

    items.forEach((it) => {
      const r = rel(it.v, s);
      const u = F(r);
      if (Math.abs(u) > U * 1.95) {
        it.el.style.visibility = "hidden";
        return;
      }
      it.el.style.visibility = "visible";

      const o = smoothstep(0, 1, Math.max(0, 1 - Math.abs(r)));
      const sc = scl(u);
      const invSc = 1 / sc;

      const targetLift = it.v === hoveredV && Math.abs(r) > 0.5 ? 1 : 0;
      it.lift += (targetLift - it.lift) * (reducedMotion() ? 1 : 1 - Math.exp(-12 * dt));
      if (Math.abs(targetLift - it.lift) > 0.01) moving = true;

      const z = PERSPECTIVE * (1 - invSc) + o * H * 0.1;
      const x = xsc(u) * invSc;
      const y = (H * 0.5 * (1 - sc) * 0.42 + o * H * 0.012 - it.lift * H * 0.05) * invSc;
      const rotY = Math.sign(u) * Math.min(1, Math.abs(u) / U) * 26 * (1 - o) - 90 * o + tiltY * o;
      const rotX = tiltX * o;

      it.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      it.el.style.zIndex = String(Math.round(3000 + z));
      it.el.classList.toggle("is-center", o > 0.72);
      it.el.setAttribute("tabindex", o > 0.72 ? "0" : "-1");

      if (it.spine) {
        it.spine.style.setProperty("--shade", String(Math.min(0.62, o * 0.55 + (1 - sc) * 0.34).toFixed(3)));
        it.spine.style.visibility = o > 0.94 ? "hidden" : "visible";
      }
      if (it.cover) {
        it.cover.style.setProperty("--shade", String(((1 - o) * 0.82).toFixed(3)));
        it.cover.style.visibility = o < 0.08 ? "hidden" : "visible";
      }
    });

    if (inView && (moving || dragging || onCover)) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function scheduleLoop() {
    if (!rafId) {
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) scheduleLoop();
    },
    { threshold: 0.01 }
  );
  io.observe(section);

  window.addEventListener("resize", () => {
    measure();
    scheduleLoop();
  });

  measure();
  updateCaption(0, 0);
  renderFrame(performance.now());
}
