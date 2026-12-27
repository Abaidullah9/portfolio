/**
 * Shared DOM, escaping, URL validation, clipboard, icon, and scroll-lock helpers.
 */

const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};

/**
 * Uniform 16px stroke-1.5 monochrome inline icons taking current text-role color.
 */
export const ICONS = {
  external:
    '<svg class="ui-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h6v6"/><path d="M12.5 3.5l-7 7"/></svg>',
  arrowRight:
    '<svg class="ui-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h9"/><path d="M9 4.5L12.5 8 9 11.5"/></svg>',
  download:
    '<svg class="ui-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v7"/><path d="M5 7.5L8 10.5 11 7.5"/><path d="M3.5 12.5h9"/></svg>',
  lock:
    '<svg class="ui-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6" rx="1.5"/><path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7"/></svg>',
  check:
    '<svg class="ui-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>'
};

/**
 * Escape dynamic text before inserting into HTML strings.
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Allow only safe navigation URLs (https, http, root-relative, or hash).
 */
export function safeUrl(url, fallback = "#") {
  if (typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    (trimmed.startsWith("/") && !trimmed.startsWith("//")) ||
    trimmed.startsWith("#")
  ) {
    return trimmed;
  }
  return fallback;
}

/**
 * Safe URL check returning boolean (useful for optional Live/GitHub buttons).
 */
export function isSafeUrl(url) {
  return safeUrl(url, "") !== "";
}

/**
 * Copy text using Clipboard API with textarea fallback.
 */
export async function writeClipboardText(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below for restricted contexts
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

const copyTimers = new WeakMap();

/**
 * Copy text and show inline confirmation directly on the button (ADR-004: no toasts).
 */
export async function copyWithInlineFeedback(button, text, copiedLabel = "Copied", durationMs = 1800) {
  if (!button || !text) return false;
  const copied = await writeClipboardText(text);

  if (!button.dataset.originalHtml) {
    button.dataset.originalHtml = button.innerHTML;
  }
  const previousTimer = copyTimers.get(button);
  if (previousTimer) {
    window.clearTimeout(previousTimer);
  }

  button.classList.add("is-copied");
  button.innerHTML = copied ? `${ICONS.check}<span>${escapeHtml(copiedLabel)}</span>` : escapeHtml(text);
  if (copied) {
    button.setAttribute("aria-label", `${copiedLabel}: ${text}`);
  }

  const timerId = window.setTimeout(() => {
    button.classList.remove("is-copied");
    if (button.dataset.originalHtml) {
      button.innerHTML = button.dataset.originalHtml;
    }
    button.removeAttribute("aria-label");
    copyTimers.delete(button);
  }, durationMs);
  copyTimers.set(button, timerId);

  return copied;
}

const activeScrollLocks = new Set();

/**
 * Reference-counted body scroll lock so stacked modals/drawers never fight over overflow.
 */
export function setBodyScrollLock(ownerKey, locked) {
  if (locked) {
    activeScrollLocks.add(ownerKey);
  } else {
    activeScrollLocks.delete(ownerKey);
  }
  document.body.style.overflow = activeScrollLocks.size > 0 ? "hidden" : "";
}

/**
 * Format category label in sentence case.
 */
export function formatCategoryLabel(category) {
  const map = {
    all: "All systems",
    fullstack: "Full-stack",
    backend: "Backend and APIs",
    systems: "Systems and compilers",
    ai: "AI and ML",
    mobile: "Flutter and mobile"
  };
  return map[category] || category || "Engineering";
}

/**
 * Format YYYY-MM-DD dates consistently without timezone drift.
 */
export function formatDateShort(dateStr) {
  if (!dateStr || typeof dateStr !== "string") return "";
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return dateStr;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthIdx = Number(match[2]) - 1;
  const month = months[monthIdx] || match[2];
  return `${month} ${match[1]}`;
}

/**
 * Format integer minor units (e.g. 480000 paisa -> "4,800.00") without float division.
 */
export function formatMinorUnits(minorInt) {
  const n = Math.trunc(Number(minorInt) || 0);
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, "0");
  return `${sign}${whole.toLocaleString("en-US")}.${frac}`;
}

/**
 * Strip a single trailing period from short UI labels/captions if present.
 */
export function trimTrailingPeriod(text) {
  return String(text || "").replace(/\.$/, "");
}
