# DECISIONS.md — Architectural Decision Records (ADRs)

Do not reverse these intentional trade-offs without explicit user approval.

---

## ADR-001: Zero-Framework Vanilla ES Modules + Vite
- **Chosen:** Vanilla HTML5, CSS3, and ES6 modules bundled with Vite (`^6.2.0`).
- **Rejected:** React, Next.js, or Tailwind CSS for the portfolio shell itself.
- **Why:** Keeps runtime bundle minimal (`~57 kB` JS, `~50 kB` CSS uncompressed), avoids framework hydration overhead for a static showcase, and enables instant static hosting on Render/Vercel with zero runtime dependencies.

## ADR-002: Litho Design System & Inline FOUC-Prevention Script
- **Chosen:** CSS custom properties on `[data-theme="..."]` in [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css) paired with a synchronous inline `<script>` in [`index.html`](index.html#L23-L29) reading `localStorage["litho-theme"]` before first paint.
- **Rejected:** Loading themes asynchronously in `main.js` or using a single dark/light toggle.
- **Why:** Prevents flash of unstyled/wrong-theme content (FOUC) on page load while faithfully matching the 10-palette Litho Template Marketplace experience.

## ADR-003: Single Static Data Module (`src/scripts/data/projects.js`)
- **Chosen:** Exporting `FYP_DATA`, `CERTIFICATIONS_DATA`, `INTERNSHIPS_DATA`, `PROJECTS_DATA`, and `PROFILE_INFO` from [`src/scripts/data/projects.js`](src/scripts/data/projects.js).
- **Rejected:** Fetching GitHub REST API at runtime or maintaining a headless CMS.
- **Why:** Eliminates GitHub rate-limit failures, network latency, and stale/incomplete repo metadata; keeps the catalog, modals, and CLI terminal 100% consistent and offline-resilient.

## ADR-004: Permanently Disabled Toast Notifications
- **Chosen:** Keeping `showToast()` in [`src/scripts/modules/toast.js`](src/scripts/modules/toast.js) as a no-op (`// Permanently disabled: notifications never displayed per user preference`) and omitting theme-change toasts in [`src/scripts/modules/theme.js`](src/scripts/modules/theme.js).
- **Rejected:** Displaying floating toast banners on theme switch or clipboard copy.
- **Why:** Explicitly disabled per user preference to keep the UI clean and distraction-free.

## ADR-005: `mailto:` Contact Form Instead of Backend Mail API
- **Chosen:** Constructing a `mailto:abaidullah99999@gmail.com` URI in [`src/scripts/main.js`](src/scripts/main.js#L39-L55) on form submission.
- **Rejected:** Deploying an Express/serverless email endpoint or third-party form SaaS requiring API keys.
- **Why:** Preserves 100% static deployment simplicity with zero secrets, zero spam-filtering backend maintenance, and direct sender attribution.

## ADR-006: Headless Edge HTML-to-PDF Resume Pipeline
- **Chosen:** [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js) writing [`scripts/resume_preview.html`](scripts/resume_preview.html) and invoking Windows Microsoft Edge (`--headless=new --print-to-pdf`) to output [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf).
- **Rejected:** Installing heavy Puppeteer/Chromium npm dependencies or maintaining a binary PDF manually in Word.
- **Why:** Keeps `package.json` lean while producing a deterministic, ATS-parseable single-page PDF versioned alongside source code.

## ADR-007: Compact Mobile 2-Column Button Grids & Terminal Quick Chips
- **Chosen:** Pairing secondary actions in 50/50 2-column CSS grids on `<= 768px`, scaling `.market-hero-ray` to `135px`, hiding desktop-only `.catalog-view-mode` on mobile, and adding one-tap `.term-chip` command buttons in [`index.html`](index.html) / [`src/scripts/modules/terminal.js`](src/scripts/modules/terminal.js).
- **Rejected:** Full-width vertically stacked button lists and keyboard-only CLI input on mobile.
- **Why:** Cuts mobile vertical card bloat nearly in half, eliminates `350px+` grid horizontal overflow, and makes the interactive terminal effortless on touchscreens.
