/**
 * Shared DOM, escaping, URL validation, clipboard, and scroll-lock helpers.
 */

const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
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
export async function copyWithInlineFeedback(button, text, copiedLabel = "Copied ✓", durationMs = 1800) {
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
  button.textContent = copied ? copiedLabel : text;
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
 * Format category label cleanly.
 */
export function formatCategoryLabel(category) {
  const map = {
    all: "All Systems",
    fullstack: "Full-Stack",
    backend: "Backend & APIs",
    systems: "Systems & Compilers",
    ai: "AI & ML",
    mobile: "Flutter & Mobile"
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
