/**
 * Application Entry Point
 * Orchestrates scroll-driven WebGL2 fibre story, curved 3D project deck,
 * and all portfolio modules with zero runtime frameworks.
 */

import { PROFILE_INFO } from "./data/projects.js";
import { initTheme } from "./modules/theme.js";
import { initFibreStage } from "./modules/fibre-stage.js";
import { initProjectDeck } from "./modules/project-deck.js";
import { initBlueprint } from "./modules/blueprint.js";
import { initCatalog } from "./modules/catalog.js";
import { initSections } from "./modules/sections.js";
import { initProjectModal } from "./modules/modal.js";
import { initCommandPalette } from "./modules/command-palette.js";
import { initTerminal } from "./modules/terminal.js";
import { initMobileNav } from "./modules/mobile-nav.js";
import { copyWithInlineFeedback, ICONS } from "./modules/dom-utils.js";

function initHeaderScrollState() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const sync = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 28);
  };
  sync();
  window.addEventListener("scroll", sync, { passive: true });
}

function initScrollReveals() {
  const targets = Array.from(document.querySelectorAll(".reveal-item"));
  if (targets.length === 0) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHeaderScrollState();
  initProjectModal();
  initCatalog();
  initSections();
  initBlueprint();
  initFibreStage();
  initProjectDeck();
  initCommandPalette();
  initTerminal();
  initMobileNav();
  initScrollReveals();

  // Inline clipboard copy buttons (ADR-004: strictly no toast notifications)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.getAttribute("data-copy");
    if (text) {
      copyWithInlineFeedback(btn, text, "Copied", 1800);
    }
  });

  // Declarative resume modal openers anywhere in static markup
  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    if (btn.closest("#mobile-nav-drawer")) return;
    btn.addEventListener("click", () => {
      const track = btn.getAttribute("data-open-resume") || "fullstack";
      if (typeof window.openResumeModal === "function") {
        window.openResumeModal(track);
      }
    });
  });

  // Contact form mailto: handoff (ADR-005)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameEl = contactForm.querySelector("#contact-name");
      const emailEl = contactForm.querySelector("#contact-email");
      const topicEl = contactForm.querySelector("#contact-topic, #contact-role");
      const messageEl = contactForm.querySelector("#contact-message");
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      const name = (nameEl?.value || "").trim();
      const email = (emailEl?.value || "").trim();
      const topic = (topicEl?.value || "Engineering inquiry").trim();
      const message = (messageEl?.value || "").trim();

      const recipient = PROFILE_INFO?.email || "abaidullah99999@gmail.com";
      const subject = encodeURIComponent(`[${topic}] Inquiry from ${name || "Visitor"}`);
      const body = encodeURIComponent(
        `Sender: ${name || "N/A"}${email ? ` (${email})` : ""}\nTopic: ${topic}\n\n${message}`
      );

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

      if (submitBtn) {
        if (!submitBtn.dataset.originalHtml) {
          submitBtn.dataset.originalHtml = submitBtn.innerHTML;
        }
        submitBtn.classList.add("is-copied");
        submitBtn.innerHTML = `${ICONS.check}<span>Opening mail client</span>`;
        window.setTimeout(() => {
          submitBtn.classList.remove("is-copied");
          if (submitBtn.dataset.originalHtml) {
            submitBtn.innerHTML = submitBtn.dataset.originalHtml;
          }
        }, 2200);
      }

      contactForm.reset();
    });
  }

  // Smooth scrolling for internal anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      if (targetId === "#story-track" || targetId === "#hero") {
        e.preventDefault();
        if (typeof window.closeMobileNav === "function") {
          window.closeMobileNav();
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      let targetEl = null;
      try {
        targetEl = document.querySelector(targetId);
      } catch {
        return;
      }
      if (!targetEl) return;
      e.preventDefault();
      if (typeof window.closeMobileNav === "function") {
        window.closeMobileNav();
      }
      targetEl.scrollIntoView({ behavior: "smooth" });
    });
  });
});
