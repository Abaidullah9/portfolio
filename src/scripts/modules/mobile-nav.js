/**
 * Mobile Navigation Drawer Controller
 * Handles open/close transitions, Escape key, viewport resize auto-close,
 * focus restoration, and reference-counted scroll locking.
 */

import { setBodyScrollLock } from "./dom-utils.js";

const LOCK_KEY = "mobile-nav";

export function initMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const closeBtn = document.getElementById("mobile-nav-close");
  const drawer = document.getElementById("mobile-nav-drawer");
  const backdrop = document.getElementById("mobile-nav-backdrop");

  if (!drawer || !backdrop) return;

  let lastFocusedEl = null;

  function isOpen() {
    return drawer.classList.contains("open");
  }

  function openMobileNav() {
    if (isOpen()) return;
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    if (toggleBtn) {
      toggleBtn.classList.add("active");
      toggleBtn.setAttribute("aria-expanded", "true");
    }
    setBodyScrollLock(LOCK_KEY, true);
    if (closeBtn) {
      window.requestAnimationFrame(() => closeBtn.focus({ preventScroll: true }));
    }
  }

  function closeMobileNav() {
    if (!isOpen()) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (toggleBtn) {
      toggleBtn.classList.remove("active");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
    setBodyScrollLock(LOCK_KEY, false);
    if (lastFocusedEl && lastFocusedEl.isConnected) {
      lastFocusedEl.focus({ preventScroll: true });
    }
    lastFocusedEl = null;
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isOpen()) closeMobileNav();
      else openMobileNav();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMobileNav);
  }

  backdrop.addEventListener("click", closeMobileNav);

  drawer.querySelectorAll('a[href^="#"], .mobile-nav-link').forEach((link) => {
    link.addEventListener("click", () => closeMobileNav());
  });

  drawer.querySelectorAll("[data-open-resume], #mobile-resume-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMobileNav();
      const track = btn.getAttribute("data-open-resume") || "fullstack";
      if (typeof window.openResumeModal === "function") {
        window.openResumeModal(track);
      }
    });
  });

  drawer.querySelectorAll("[data-cmdk-open], #mobile-cmdk-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMobileNav();
      if (typeof window.openCommandPalette === "function") {
        window.openCommandPalette();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      e.preventDefault();
      closeMobileNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && isOpen()) {
      closeMobileNav();
    }
  });

  window.openMobileNav = openMobileNav;
  window.closeMobileNav = closeMobileNav;
}
