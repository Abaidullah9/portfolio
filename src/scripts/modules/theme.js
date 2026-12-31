/**
 * Theme Engine — 10 synchronized Graphite / Paper and quieted IDE palettes.
 * Synced identically with CSS [data-theme="..."] and terminal.js THEME_MAP.
 */

import { escapeHtml, setBodyScrollLock } from "./dom-utils.js";

const STORAGE_KEY = "litho-theme";
const SCROLL_LOCK_KEY = "theme-picker";

export const THEMES = [
  {
    id: "dark",
    name: "Obsidian gold",
    shortName: "Obsidian",
    bg: "#0E0904",
    panel: "#17120D",
    panel2: "#221A13",
    accent: "#E7BD64",
    accentContrast: "#0E0904",
    proof: "#E59674",
    heading: "#F5F4F7",
    text: "#F5F4F7",
    muted: "#BFB8AE",
    desc: "Warm obsidian and burnished gold"
  },
  {
    id: "light",
    name: "Paper light",
    shortName: "Light",
    bg: "#FCFAF8",
    panel: "#FFFFFF",
    panel2: "#F0EDEB",
    accent: "#883E1A",
    accentContrast: "#FFFFFF",
    proof: "#745213",
    heading: "#141211",
    text: "#141211",
    muted: "#676461",
    desc: "Archival paper and copper ink"
  },
  {
    id: "tokyo-night",
    name: "Tokyo Night",
    shortName: "Tokyo",
    bg: "#1A1B26",
    panel: "#202230",
    panel2: "#26293B",
    accent: "#7AA2F7",
    accentContrast: "#15161E",
    proof: "#E0AF68",
    heading: "#C0CAF5",
    text: "#C0CAF5",
    muted: "#9AA5CE",
    desc: "Muted navy and slate blue"
  },
  {
    id: "catppuccin",
    name: "Mocha",
    shortName: "Mocha",
    bg: "#1E1E2E",
    panel: "#242436",
    panel2: "#2E2E42",
    accent: "#E5A580",
    accentContrast: "#181825",
    proof: "#E5C890",
    heading: "#CDD6F4",
    text: "#CDD6F4",
    muted: "#A6ADC8",
    desc: "Muted mocha and peach"
  },
  {
    id: "nord",
    name: "Nord",
    shortName: "Nord",
    bg: "#2E3440",
    panel: "#353C4A",
    panel2: "#3E4656",
    accent: "#88C0D0",
    accentContrast: "#242933",
    proof: "#EBCB8B",
    heading: "#ECEFF4",
    text: "#ECEFF4",
    muted: "#C8D0DC",
    desc: "Arctic slate and frost"
  },
  {
    id: "everforest",
    name: "Everforest",
    shortName: "Everforest",
    bg: "#2B3339",
    panel: "#323C41",
    panel2: "#3B454B",
    accent: "#A7C080",
    accentContrast: "#232A2E",
    proof: "#DBBC7F",
    heading: "#D3C6AA",
    text: "#D3C6AA",
    muted: "#9DA9A0",
    desc: "Muted forest and sage"
  },
  {
    id: "retro-82",
    name: "Retro 82",
    shortName: "Retro 82",
    bg: "#131C26",
    panel: "#192431",
    panel2: "#212F40",
    accent: "#E09A61",
    accentContrast: "#131C26",
    proof: "#E2BE74",
    heading: "#E8DFCE",
    text: "#E8DFCE",
    muted: "#A8B2BC",
    desc: "Muted blueprint and ochre"
  },
  {
    id: "rose-pine",
    name: "Rosé Pine",
    shortName: "Rosé Pine",
    bg: "#FAF4ED",
    panel: "#FFFDF9",
    panel2: "#F2E9DE",
    accent: "#9E4A63",
    accentContrast: "#FFFFFF",
    proof: "#8A5A2B",
    heading: "#464261",
    text: "#464261",
    muted: "#6E6A86",
    desc: "Dawn paper and muted rose"
  },
  {
    id: "hackerman",
    name: "Terminal",
    shortName: "Terminal",
    bg: "#101411",
    panel: "#151B16",
    panel2: "#1C241E",
    accent: "#59C173",
    accentContrast: "#101411",
    proof: "#D9B675",
    heading: "#DDE6DD",
    text: "#DDE6DD",
    muted: "#8BA38E",
    desc: "Quiet charcoal and phosphor"
  },
  {
    id: "gruvbox",
    name: "Gruvbox",
    shortName: "Gruvbox",
    bg: "#282828",
    panel: "#302E2C",
    panel2: "#3A3735",
    accent: "#D98A3C",
    accentContrast: "#242220",
    proof: "#D8A657",
    heading: "#EBDBB2",
    text: "#EBDBB2",
    muted: "#B8AB93",
    desc: "Warm carbon and amber"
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
      // Ignore storage quota or privacy mode failures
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
        <div class="theme-card-preview" style="background: ${escapeHtml(t.bg)}; border-color: ${escapeHtml(t.heading)}1F;">
          <div class="preview-top-row">
            <span class="preview-chip" style="background: ${escapeHtml(t.accent)}; color: ${escapeHtml(t.accentContrast)};">
              ${escapeHtml(t.id)}
            </span>
            <span class="preview-dot" style="background: ${escapeHtml(t.proof)};"></span>
          </div>
          <div class="preview-card-body" style="background: ${escapeHtml(t.panel)}; border: 1px solid ${escapeHtml(t.heading)}14;">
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
    if (isOpen()) closePicker();
    else openPicker();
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
