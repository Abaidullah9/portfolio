/**
 * Global Command Palette (⌘K / Ctrl+K)
 * Provides keyboard-driven navigation across sections, 16 projects,
 * 3 resume tracks, quick actions, and all 10 themes.
 */

import { PROFILE_INFO, PROJECTS_DATA, RESUMES_DATA } from "../data/projects.js";
import { applyTheme, getCurrentTheme, THEMES } from "./theme.js";
import {
  copyWithInlineFeedback,
  escapeHtml,
  formatCategoryLabel,
  safeUrl,
  setBodyScrollLock,
  trimTrailingPeriod
} from "./dom-utils.js";

const LOCK_KEY = "cmdk";
let initialized = false;
let selectedIndex = 0;
let filteredItems = [];
let lastFocusedEl = null;

function isEditableElement(el) {
  if (!el || !(el instanceof HTMLElement)) return false;
  const tag = el.tagName.toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
}

function buildCommands() {
  const navItems = [
    ["#story-track", "Scroll story and workbench", "Jump"],
    ["#showcase", "3D interactive project deck", "Jump"],
    ["#work", "Selected case studies", "Jump"],
    ["#fyp", "Capstone FYP (Litho)", "Jump"],
    ["#catalog", "Systems registry (16 repos)", "Jump"],
    ["#experience", "Experience and verified proof", "Jump"],
    ["#resume", "Tailored resumes", "Jump"],
    ["#skills", "Technical skills matrix", "Jump"],
    ["#terminal", "Developer terminal", "Jump"],
    ["#contact", "Contact and direct inquiry", "Jump"]
  ].map(([href, label, kbd]) => ({
    group: "Navigate",
    id: `nav-${href}`,
    label,
    subtitle: href,
    kbd,
    keywords: `jump section ${label} ${href}`,
    run: () => {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
      return true;
    }
  }));

  const resumeItems = (Array.isArray(RESUMES_DATA) ? RESUMES_DATA : []).map((track) => ({
    group: "Resumes",
    id: `resume-${track.id}`,
    label: `Preview ${trimTrailingPeriod(track.label)} resume`,
    subtitle: trimTrailingPeriod(track.bestFor || track.filename),
    kbd: "PDF",
    keywords: `cv resume pdf ${track.id} ${track.label} ${track.bestFor || ""}`,
    run: () => {
      if (typeof window.openResumeModal === "function") {
        window.openResumeModal(track.id);
      }
      return true;
    }
  }));

  const projectItems = (Array.isArray(PROJECTS_DATA) ? PROJECTS_DATA : []).map((p) => ({
    group: "Projects",
    id: `proj-${p.id}`,
    label: trimTrailingPeriod(p.name),
    subtitle: trimTrailingPeriod(p.subtitle || formatCategoryLabel(p.category)),
    kbd: p.featured ? "Featured" : formatCategoryLabel(p.category),
    keywords: `${p.name} ${p.subtitle || ""} ${p.category} ${(p.tags || []).join(" ")}`,
    run: () => {
      if (typeof window.openProjectModal === "function") {
        window.openProjectModal(p.id);
      }
      return true;
    }
  }));

  const actionItems = [
    {
      group: "Quick actions",
      id: "action-copy-email",
      label: `Copy email (${PROFILE_INFO.email})`,
      subtitle: "Copies directly to clipboard inline",
      kbd: "Copy",
      keywords: "copy email mail contact abaidullah",
      keepOpen: true,
      run: async (buttonEl) => {
        await copyWithInlineFeedback(buttonEl, PROFILE_INFO.email, "Copied", 1800);
        return false;
      }
    },
    {
      group: "Quick actions",
      id: "action-github",
      label: "Open GitHub profile",
      subtitle: PROFILE_INFO.github,
      kbd: "Open",
      keywords: "github profile code repos open source",
      run: () => {
        window.open(safeUrl(PROFILE_INFO.github), "_blank", "noopener,noreferrer");
        return true;
      }
    },
    {
      group: "Quick actions",
      id: "action-linkedin",
      label: "Open LinkedIn profile",
      subtitle: PROFILE_INFO.linkedin,
      kbd: "Open",
      keywords: "linkedin profile network recruiter",
      run: () => {
        window.open(safeUrl(PROFILE_INFO.linkedin), "_blank", "noopener,noreferrer");
        return true;
      }
    },
    {
      group: "Quick actions",
      id: "action-theme-picker",
      label: "Open theme picker",
      subtitle: "Compare all 10 graphite, paper, and IDE palettes",
      kbd: "UI",
      keywords: "theme picker colors palette appearance",
      run: () => {
        if (typeof window.openThemePicker === "function") {
          window.openThemePicker();
        }
        return true;
      }
    }
  ];

  const themeItems = THEMES.map((t) => ({
    group: "Themes",
    id: `theme-${t.id}`,
    label: `Theme: ${t.name}`,
    subtitle: t.desc,
    kbd: getCurrentTheme() === t.id ? "Active" : "Set",
    keywords: `theme color palette switch ${t.id} ${t.name} ${t.desc}`,
    run: () => {
      applyTheme(t.id);
      return true;
    }
  }));

  return [...actionItems, ...resumeItems, ...navItems, ...projectItems, ...themeItems];
}

export function initCommandPalette() {
  if (initialized) return;
  initialized = true;

  const overlay = document.getElementById("cmdk-overlay");
  const dialog = document.getElementById("cmdk-dialog");
  const input = document.getElementById("cmdk-input");
  const results = document.getElementById("cmdk-results");
  const closeBtn = document.getElementById("cmdk-close");
  const openBtn = document.getElementById("cmdk-open-btn");
  const mobileOpenBtn = document.getElementById("mobile-cmdk-open-btn");

  if (!overlay || !dialog || !input || !results) return;

  function isOpen() {
    return overlay.classList.contains("open");
  }

  function renderList() {
    const query = input.value.toLowerCase().trim();
    const commands = buildCommands();
    filteredItems = query
      ? commands.filter((item) => {
          const hay = `${item.label} ${item.subtitle || ""} ${item.group} ${item.keywords || ""}`.toLowerCase();
          return hay.includes(query);
        })
      : commands;

    if (selectedIndex >= filteredItems.length) {
      selectedIndex = Math.max(0, filteredItems.length - 1);
    }

    if (filteredItems.length === 0) {
      results.innerHTML = `<div class="cmdk-empty">No matching commands for “${escapeHtml(input.value)}”</div>`;
      return;
    }

    let lastGroup = "";
    const html = [];
    filteredItems.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        html.push(`<div class="cmdk-group-label" role="presentation">${escapeHtml(item.group)}</div>`);
      }
      const isSelected = idx === selectedIndex;
      html.push(`
        <button
          type="button"
          class="cmdk-item ${isSelected ? "is-selected" : ""}"
          role="option"
          aria-selected="${isSelected}"
          data-cmdk-idx="${idx}"
        >
          <span class="cmdk-item-text">
            <strong>${escapeHtml(item.label)}</strong>
            ${item.subtitle ? `<small>${escapeHtml(item.subtitle)}</small>` : ""}
          </span>
          <span class="cmdk-kbd">${escapeHtml(item.kbd || "Enter")}</span>
        </button>
      `);
    });

    results.innerHTML = html.join("");
    const activeEl = results.querySelector(".cmdk-item.is-selected");
    if (activeEl instanceof HTMLElement) {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }

  function openCommandPalette() {
    if (isOpen()) return;
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    overlay.hidden = false;
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    dialog.classList.add("open");
    setBodyScrollLock(LOCK_KEY, true);
    input.value = "";
    selectedIndex = 0;
    renderList();
    window.requestAnimationFrame(() => input.focus({ preventScroll: true }));
  }

  function closeCommandPalette() {
    if (!isOpen()) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    overlay.hidden = true;
    dialog.classList.remove("open");
    setBodyScrollLock(LOCK_KEY, false);
    if (lastFocusedEl && lastFocusedEl.isConnected) {
      lastFocusedEl.focus({ preventScroll: true });
    }
    lastFocusedEl = null;
  }

  async function executeItem(idx) {
    const item = filteredItems[idx];
    if (!item) return;
    const buttonEl = results.querySelector(`[data-cmdk-idx="${idx}"]`);
    if (item.keepOpen) {
      await item.run(buttonEl);
      return;
    }
    closeCommandPalette();
    await item.run(buttonEl);
  }

  results.setAttribute("role", "listbox");

  input.addEventListener("input", () => {
    selectedIndex = 0;
    renderList();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        selectedIndex = (selectedIndex + 1) % filteredItems.length;
        renderList();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        selectedIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
        renderList();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeItem(selectedIndex);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeCommandPalette();
    }
  });

  results.addEventListener("click", (e) => {
    const item = e.target.closest("[data-cmdk-idx]");
    if (!item) return;
    executeItem(Number(item.getAttribute("data-cmdk-idx")));
  });

  results.addEventListener("pointermove", (e) => {
    const item = e.target.closest("[data-cmdk-idx]");
    if (!item) return;
    const idx = Number(item.getAttribute("data-cmdk-idx"));
    if (idx !== selectedIndex) {
      selectedIndex = idx;
      results.querySelectorAll(".cmdk-item").forEach((el) => {
        const active = Number(el.getAttribute("data-cmdk-idx")) === selectedIndex;
        el.classList.toggle("is-selected", active);
        el.setAttribute("aria-selected", String(active));
      });
    }
  });

  if (openBtn) {
    openBtn.addEventListener("click", () => openCommandPalette());
  }

  if (mobileOpenBtn) {
    mobileOpenBtn.addEventListener("click", () => openCommandPalette());
  }

  document.querySelectorAll("[data-cmdk-open]").forEach((btn) => {
    btn.addEventListener("click", () => openCommandPalette());
  });

  if (closeBtn) closeBtn.addEventListener("click", closeCommandPalette);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeCommandPalette();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      if (isOpen()) {
        e.preventDefault();
        closeCommandPalette();
        return;
      }
      if (isEditableElement(document.activeElement)) return;
      e.preventDefault();
      openCommandPalette();
      return;
    }
    if (e.key === "Escape" && isOpen()) {
      e.preventDefault();
      closeCommandPalette();
    }
  });

  window.openCommandPalette = openCommandPalette;
  window.closeCommandPalette = closeCommandPalette;
}
