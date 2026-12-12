# CONTEXT.md — Live Project Handoff State

> **Last Verified:** 2026-12-12  
> **Active Branch:** `master` (synced with `origin/master` at `a1a9262` prior to this documentation commit)  
> **Live URL:** https://abaid-ullah-portfolio.onrender.com/

---

## 1. Currently Completed
- **Core Portfolio Site ([`index.html`](index.html)):**
  - Sticky header with desktop navigation, GitHub link, theme picker trigger, and mobile hamburger/theme controls.
  - Slide-out mobile navigation drawer ([`src/scripts/modules/mobile-nav.js`](src/scripts/modules/mobile-nav.js)).
  - Hero section with author badge (`/profile.png`, "Open to Work" status), Title Case heading, tech pills, compact mobile 2-column primary CTA row + full-width Resume PDF download, and interactive parametric ray canvas ([`src/scripts/modules/ray-canvas.js`](src/scripts/modules/ray-canvas.js)).
  - Capstone FYP highlight section (**Litho Publishing Ecosystem**) with team roster and Abaidullah's 4 owned features (`F4`, `F5`, `F6`, `F22`).
  - Featured flagship project cards (`Shop.co`, `Litho Template Marketplace`, `Attendance Management System`).
  - Full 11-project searchable/sortable/filterable registry ([`src/scripts/modules/catalog.js`](src/scripts/modules/catalog.js)) with **Cards Grid** and **Split View** (keyboard `ArrowUp`/`ArrowDown`/`Enter` + `Ctrl/Cmd+K` search shortcut).
  - Interactive ATS Resume showcase banner + modal PDF viewer ([`src/scripts/modules/modal.js`](src/scripts/modules/modal.js)) with mobile fallback links.
  - Experience & Verified Credentials section with high-res proof modal for Quaid Ventures Experience Letter, Tracking IT Internship Certificate, and Pak Angels GenAI Certificate.
  - Interactive Developer CLI Terminal ([`src/scripts/modules/terminal.js`](src/scripts/modules/terminal.js)) with command history (`ArrowUp`/`ArrowDown`) and mobile one-tap quick command chips.
  - Technical Skills Matrix, Education & Leadership Timeline, Direct Contact section (`mailto:` form + clipboard copy buttons), and Footer.
- **Theme Engine ([`src/scripts/modules/theme.js`](src/scripts/modules/theme.js)):**
  - 10 switchable color palettes (`dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox`) persisted in `localStorage["litho-theme"]` with an inline pre-render script in `index.html` to prevent FOUC.
- **Mobile Polish & Performance:**
  - Responsive breakpoints at `1024px`, `860px`, `768px`, `480px`, and `360px` in [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css).
  - Compact 2-column button pairings on mobile, `135px` scaled ray canvas, `scroll-padding-top` clearance for sticky navbar, `apple-touch-icon`, and explicit image `width`/`height` + `loading="lazy"` on contact avatar.
- **SEO & Deployment:**
  - [`public/robots.txt`](public/robots.txt), [`public/sitemap.xml`](public/sitemap.xml), [`render.yaml`](render.yaml), and [`vercel.json`](vercel.json) configured.

---

## 2. Active / In-Progress Work
- None. All mobile polish, performance tweaks, and documentation handoff files are complete.

---

## 3. Known Bugs, Discrepancies & Blockers
1. **Terminal Theme Alias Mismatch (Minor):**
   - [`src/scripts/modules/terminal.js`](src/scripts/modules/terminal.js) `themeMap` includes `kanagawa` (which is **not** defined in `THEMES` in [`src/scripts/modules/theme.js`](src/scripts/modules/theme.js) or in CSS) and omits `everforest` and `retro-82` (which **are** defined in `theme.js`).
2. **No Automated Test Runner or Linter:**
   - `package.json` only includes `dev`, `build`, and `preview` scripts (`vite`). There are no automated unit, integration, or E2E tests.
3. **Unrelated Untracked Local Files:**
   - `last_run_date.txt`, `outreach_history.json`, and `scripts/startup_outreach.ps1` exist in the workspace root locally and are **not** part of the portfolio application. Do not commit them.
4. **Windows-Only Resume PDF Generator:**
   - [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js) hardcodes `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` to print [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf).

---

## 4. Build & Verification Status
- **`npm run build`:** **PASS** (verified 2026-12-12: `vite build`, 13 modules transformed, `dist/index.html` 66.13 kB, `dist/assets/*.css` 49.89 kB, `dist/assets/*.js` 57.35 kB in 401ms).

---

## 5. Prioritized Next Steps for Incoming AI Agents
1. **Sync Terminal `themeMap` with `theme.js`:** Add `everforest` and `retro-82` to `themeMap` in [`src/scripts/modules/terminal.js`](src/scripts/modules/terminal.js), and either remove `kanagawa` or add a `kanagawa` theme palette to `theme.js` and `litho-design-system.css`.
2. **Optional Cross-Platform Resume Script:** If resume edits are needed on non-Windows environments, parameterize or fallback the Edge binary path in [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js).
3. **Optional Tooling:** Add lightweight ESLint / HTML validation or Playwright mobile smoke tests if automated CI checks are desired later.
