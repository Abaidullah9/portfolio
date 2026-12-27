/**
 * Application Entry Point
 * Orchestrates all Obsidian Foundry portfolio modules with zero frameworks.
 */

import { PROFILE_INFO } from "./data/projects.js";
import { initTheme } from "./modules/theme.js";
import { initRayCanvas } from "./modules/ray-canvas.js";
import { initBlueprint } from "./modules/blueprint.js";
import { initCatalog } from "./modules/catalog.js";
import { initSections } from "./modules/sections.js";
import { initProjectModal } from "./modules/modal.js";
import { initCommandPalette } from "./modules/command-palette.js";
import { initTerminal } from "./modules/terminal.js";
import { initMobileNav } from "./modules/mobile-nav.js";
import { copyWithInlineFeedback } from "./modules/dom-utils.js";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initProjectModal();
  initCatalog();
  initSections();
  initBlueprint();
  initRayCanvas();
  initCommandPalette();
  initTerminal();
  initMobileNav();

  // Inline clipboard copy buttons (ADR-004: strictly no toast notifications)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.getAttribute("data-copy");
    if (text) {
      copyWithInlineFeedback(btn, text, "Copied ✓", 1800);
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
      const topic = (topicEl?.value || "Engineering Opportunity").trim();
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
        submitBtn.textContent = "Opening Mail Client ✓";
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
