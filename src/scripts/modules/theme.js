/**
 * Theme Engine — 10 synchronized Obsidian Foundry & developer palettes.
 * Synced identically with CSS [data-theme="..."] and terminal.js themeMap.
 */

import { escapeHtml, setBodyScrollLock } from "./dom-utils.js";

const STORAGE_KEY = "litho-theme";
const SCROLL_LOCK_KEY = "theme-picker";

export const THEMES = [
  {
    id: "dark",
    name: "Obsidian Dark",
    shortName: "Obsidian",
    bg: "#08090D",
    panel: "#0F1219",
    panel2: "#161B26",
    accent: "#38BDF8",
    accent2: "#2563EB",
    proof: "#10B981",
    accentContrast: "#08090D",
    heading: "#F3F5F9",
    text: "#F3F5F9",
    muted: "#9CA6BA",
    desc: "Obsidian Foundry & Signal Cyan"
  },
  {
    id: "light",
    name: "Paper Light",
    shortName: "Light",
    bg: "#F8FAFC",
    panel: "#FFFFFF",
    panel2: "#F1F5F9",
    accent: "#1D4ED8",
    accent2: "#2563EB",
    proof: "#047857",
    accentContrast: "#FFFFFF",
    heading: "#0B1220",
    text: "#0B1220",
    muted: "#475569",
    desc: "Crisp Porcelain & Cobalt Ink"
  },
  {
    id: "tokyo-night",
    name: "Tokyo Night",
    shortName: "Tokyo",
    bg: "#1A1B26",
    panel: "#202334",
    panel2: "#272C44",
    accent: "#7AA2F7",
    accent2: "#BB9AF7",
    proof: "#9ECE6A",
    accentContrast: "#15161E",
    heading: "#C0CAF5",
    text: "#C0CAF5",
    muted: "#9AA5CE",
    desc: "Midnight Navy & Neon Periwinkle"
  },
  {
    id: "catppuccin",
    name: "Mocha",
    shortName: "Mocha",
    bg: "#1E1E2E",
    panel: "#24253A",
    panel2: "#313244",
    accent: "#FAB387",
    accent2: "#89B4FA",
    proof: "#A6E3A1",
    accentContrast: "#11111B",
    heading: "#F5E0DC",
    text: "#CDD6F4",
    muted: "#A6ADC8",
    desc: "Catppuccin Pastel Peach"
  },
  {
    id: "nord",
    name: "Nord",
    shortName: "Nord",
    bg: "#2E3440",
    panel: "#373E4D",
    panel2: "#434C5E",
    accent: "#88C0D0",
    accent2: "#81A1C1",
    proof: "#A3BE8C",
    accentContrast: "#2E3440",
    heading: "#ECEFF4",
    text: "#ECEFF4",
    muted: "#D8DEE9",
    desc: "Arctic Slate & Frost Ice"
  },
  {
    id: "everforest",
    name: "Everforest",
    shortName: "Everforest",
    bg: "#2D353B",
    panel: "#343E44",
    panel2: "#3D484F",
    accent: "#7FBBB3",
    accent2: "#A7C080",
    proof: "#A7C080",
    accentContrast: "#232A2E",
    heading: "#D3C6AA",
    text: "#D3C6AA",
    muted: "#A9B6A4",
    desc: "Earthy Forest & Sage Green"
  },
  {
    id: "retro-82",
    name: "Retro 82",
    shortName: "Retro 82",
    bg: "#05182E",
    panel: "#0A2240",
    panel2: "#0F2C52",
    accent: "#FAA968",
    accent2: "#F85525",
    proof: "#5EEAD4",
    accentContrast: "#05182E",
    heading: "#F6DCAC",
    text: "#F6DCAC",
    muted: "#D8BE90",
    desc: "Cyber Navy & Sunset Gold"
  },
  {
    id: "rose-pine",
    name: "Rosé Pine",
    shortName: "Rosé Pine",
    bg: "#FAF4ED",
    panel: "#FFFAF3",
    panel2: "#F2E9DE",
    accent: "#9E4A63",
    accent2: "#286983",
    proof: "#56949F",
    accentContrast: "#FFFFFF",
    heading: "#575279",
    text: "#575279",
    muted: "#6E6A86",
    desc: "Dawn Parchment & Deep Berry"
  },
  {
    id: "hackerman",
    name: "Hackerman",
    shortName: "Hackerman",
    bg: "#070D07",
    panel: "#0D1A0D",
    panel2: "#142614",
    accent: "#00FF66",
    accent2: "#00C44F",
    proof: "#00FF66",
    accentContrast: "#070D07",
    heading: "#D0FFD0",
    text: "#D0FFD0",
    muted: "#7EC97E",
    desc: "CRT Terminal & Phosphor Green"
  },
  {
    id: "gruvbox",
    name: "Gruvbox",
    shortName: "Gruvbox",
    bg: "#282828",
    panel: "#32302F",
    panel2: "#3C3836",
    accent: "#FE8019",
    accent2: "#FABD2F",
    proof: "#B8BB26",
    accentContrast: "#282828",
    heading: "#EBDBB2",
    text: "#EBDBB2",
    muted: "#BDAE93",
    desc: "Warm Carbon & Amber"
  }
];

let activeThemeId = "dark";
let initialized = false;
let lastFocusedBeforePicker = null;

function resolveValidTheme(themeId) {
  return THEMES.some((t) => t.id === themeId) ? themeId : "dark";
}

function readStoredTheme() {
  try {
    return resolveValidTheme(localStorage.getItem(STORAGE_KEY) || "dark");
  } catch {
    return "dark";
  }
}

function syncThemeUi(themeId) {
  const found = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const labelText = found.shortName || found.name;

  const themeLabel = document.getElementById("theme-label");
  const mobileThemeLabel = document.getElementById("mobile-theme-label");
  if (themeLabel) themeLabel.textContent = labelText;
  if (mobileThemeLabel) mobileThemeLabel.textContent = labelText;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", found.bg);
  }

  const cardsContainer = document.getElementById("theme-cards-container");
  if (cardsContainer) {
    cardsContainer.querySelectorAll(".theme-card-option").forEach((card) => {
      const selected = card.dataset.themeId === themeId;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-pressed", String(selected));
    });
  }
}

export function getCurrentTheme() {
  return activeThemeId;
}

export function applyTheme(themeId, options = {}) {
  const valid = resolveValidTheme(themeId);
  activeThemeId = valid;
  document.documentElement.setAttribute("data-theme", valid);

  if (options.persist !== false) {
    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }

  syncThemeUi(valid);

  document.dispatchEvent(
    new CustomEvent("themechange", {
      detail: { theme: valid, palette: THEMES.find((t) => t.id === valid) }
    })
  );

  return valid;
}

function renderThemeCards(container, currentTheme) {
  container.innerHTML = THEMES.map((t) => {
    const isSelected = t.id === currentTheme;
    return `
      <button
        type="button"
        class="theme-card-option ${isSelected ? "is-selected" : ""}"
        data-theme-id="${escapeHtml(t.id)}"
        aria-pressed="${isSelected}"
        aria-label="Apply ${escapeHtml(t.name)} theme"
      >
        <div class="theme-card-preview" style="background: ${escapeHtml(t.bg)}; border-color: ${escapeHtml(t.accent)}44;">
          <div class="preview-top-row">
            <span class="preview-chip" style="background: ${escapeHtml(t.accent)}; color: ${escapeHtml(t.accentContrast)};">
              ${escapeHtml(t.id.toUpperCase())}
            </span>
            <span class="preview-dot" style="background: ${escapeHtml(t.proof)};"></span>
          </div>
          <div class="preview-card-body" style="background: ${escapeHtml(t.panel)}; border: 1px solid ${escapeHtml(t.accent)}33;">
            <span class="preview-text-line title" style="background: ${escapeHtml(t.heading)};"></span>
            <span class="preview-text-line subtitle" style="background: ${escapeHtml(t.muted)};"></span>
            <span class="preview-text-line short" style="background: ${escapeHtml(t.accent)};"></span>
          </div>
          <div class="theme-palette-dots" aria-hidden="true">
            <span class="palette-swatch-pip" style="background: ${escapeHtml(t.bg)};"></span>
            <span class="palette-swatch-pip" style="background: ${escapeHtml(t.panel2)};"></span>
            <span class="palette-swatch-pip" style="background: ${escapeHtml(t.accent)};"></span>
            <span class="palette-swatch-pip" style="background: ${escapeHtml(t.proof)};"></span>
          </div>
        </div>
        <div class="theme-card-info">
          <div class="theme-card-meta">
            <span class="theme-card-title">${escapeHtml(t.name)}</span>
            <span class="theme-card-genre">${escapeHtml(t.desc)}</span>
          </div>
          <span class="theme-card-indicator" aria-hidden="true"></span>
        </div>
      </button>
    `;
  }).join("");
}

export function initTheme() {
  if (initialized) return;
  initialized = true;

  const toggleBtn = document.getElementById("theme-toggle-btn");
  const mobileToggleBtn = document.getElementById("mobile-theme-toggle-btn");
  const overlay = document.getElementById("theme-picker-overlay");
  const picker = document.getElementById("theme-picker");
  const cardsContainer = document.getElementById("theme-cards-container");
  const closeBtn = document.getElementById("theme-picker-close");

  const initialTheme = resolveValidTheme(
    document.documentElement.getAttribute("data-theme") || readStoredTheme()
  );

  if (cardsContainer) {
    renderThemeCards(cardsContainer, initialTheme);
    cardsContainer.addEventListener("click", (e) => {
      const card = e.target.closest(".theme-card-option");
      if (!card) return;
      applyTheme(card.dataset.themeId);
      closePicker();
    });
  }

  function isOpen() {
    return Boolean(picker && picker.classList.contains("open"));
  }

  function openPicker() {
    if (!overlay || !picker) return;
    lastFocusedBeforePicker = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    overlay.hidden = false;
    overlay.classList.add("open");
    picker.classList.add("open");
    setBodyScrollLock(SCROLL_LOCK_KEY, true);
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
    if (mobileToggleBtn) mobileToggleBtn.setAttribute("aria-expanded", "true");
    const selected = picker.querySelector(".theme-card-option.is-selected");
    if (selected instanceof HTMLElement) {
      selected.focus({ preventScroll: true });
    } else if (closeBtn) {
      closeBtn.focus({ preventScroll: true });
    }
  }

  function closePicker() {
    if (!overlay || !picker || !isOpen()) return;
    overlay.classList.remove("open");
    picker.classList.remove("open");
    overlay.hidden = true;
    setBodyScrollLock(SCROLL_LOCK_KEY, false);
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    if (mobileToggleBtn) mobileToggleBtn.setAttribute("aria-expanded", "false");
    if (lastFocusedBeforePicker && lastFocusedBeforePicker.isConnected) {
      lastFocusedBeforePicker.focus({ preventScroll: true });
    }
    lastFocusedBeforePicker = null;
  }

  function handleToggle(e) {
    e.stopPropagation();
    if (isOpen()) {
      closePicker();
    } else {
      openPicker();
    }
  }

  if (toggleBtn) toggleBtn.addEventListener("click", handleToggle);
  if (mobileToggleBtn) mobileToggleBtn.addEventListener("click", handleToggle);
  if (closeBtn) closeBtn.addEventListener("click", closePicker);
  if (overlay) {
    overlay.hidden = true;
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closePicker();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      e.preventDefault();
      closePicker();
    }
  });

  window.openThemePicker = openPicker;
  window.closeThemePicker = closePicker;

  applyTheme(initialTheme, { persist: false });
}
