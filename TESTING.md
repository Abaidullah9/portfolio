# TESTING.md — Verification, Checklists & Coverage Gaps

## 1. Current Automated Verification Status
- **Build Command:** `npm run build` (`vite build`)
- **Last Verified Result (2026-12-12):** **PASS**
  - `13 modules transformed`
  - `dist/index.html`: `66.13 kB` (gzip `14.59 kB`)
  - `dist/assets/index-*.css`: `49.89 kB` (gzip `9.37 kB`)
  - `dist/assets/index-*.js`: `57.35 kB` (gzip `19.21 kB`, sourcemap `114.52 kB`)
  - Built in `401ms` with zero errors or warnings.

---

## 2. Unit, Integration & E2E Test Status
- **Unit Tests:** None configured (`package.json` has no `test` script or test framework).
- **Integration / E2E Tests:** None configured.
- **Linter / Formatter:** None configured (`eslint` / `stylelint` not installed).

### Known Test Gaps
- No automated DOM tests for `catalog.js` filtering/sorting, `terminal.js` command parsing, or `modal.js` open/close state.
- No automated visual regression or mobile viewport overflow assertions (`360px`, `480px`, `768px`).
- No automated link-checker verifying external live demo URLs (`shop-co-rust-phi.vercel.app`, `litho-template-marketplace.onrender.com`, `attendance-management-system-weld.vercel.app`).

---

## 3. Test Data & Static Fixtures
- **Portfolio Registry Fixture:** [`src/scripts/data/projects.js`](src/scripts/data/projects.js) (`FYP_DATA`, `CERTIFICATIONS_DATA`, `INTERNSHIPS_DATA`, `PROJECTS_DATA` [11 items], `PROFILE_INFO`).
- **Credential Image Fixtures:**
  - [`public/credentials/pak-angels-genai-certificate.jpg`](public/credentials/pak-angels-genai-certificate.jpg)
  - [`public/credentials/quaid-ventures-experience-letter.png`](public/credentials/quaid-ventures-experience-letter.png)
  - [`public/credentials/tracking-internship-certificate.png`](public/credentials/tracking-internship-certificate.png)
- **PDF Fixture:** [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf) (regenerated via `node scripts/build_ats_resume.js` on Windows).

---

## 4. Manual Verification Checklist
Run `npm run dev` (serves `http://localhost:3000`) or `npm run preview` after `npm run build` and verify:

### Desktop (`>= 1025px`)
- [ ] **Theme Picker:** Click `#theme-toggle-btn`, select all 10 themes, reload page, and confirm `localStorage["litho-theme"]` persists without FOUC.
- [ ] **Ray Visualizer:** Click `#hero-ray-container` to cycle `RAY 01/05` through `RAY 05/05` (`HARMONIC`, `VORTEX`, `LATTICE`, `QUANTUM`, `NEURAL`).
- [ ] **Catalog & Split View:** Filter by each category pill, test `Ctrl/Cmd+K` search shortcut, switch between `Cards` and `Split` view, and test `ArrowUp` / `ArrowDown` / `Enter` in Split View.
- [ ] **Modals:** Open Project Architecture (`Inspect ⓘ`), ATS Resume (`Resume / CV 👁`), and Credential Proof modals; confirm `Escape` and backdrop click close each and restore `body` scroll.
- [ ] **Terminal:** Run `help`, `cat fyp`, `cat resume`, `projects --live`, `skills`, `contact`, `theme nord`, `clear`, and `ArrowUp`/`ArrowDown` history.

### Mobile (`<= 768px`, `<= 480px`, `<= 360px`)
- [ ] **No Horizontal Overflow:** Verify `document.documentElement.scrollWidth <= window.innerWidth` across all sections.
- [ ] **Mobile Drawer:** Open `#mobile-menu-toggle`, navigate to a section (verify sticky header does not cover heading thanks to `scroll-padding-top`), and open Resume modal from drawer.
- [ ] **Button Ratios:** Confirm 2-column button rows in Hero, Flagship cards, FYP card, Resume card, and Cert cards do not wrap awkwardly.
- [ ] **Terminal Chips:** Tap `.term-chip` buttons (`help`, `cat fyp`, `projects --live`, `skills`, `cat resume`) and confirm instant output without requiring keyboard input.
- [ ] **Resume PDF Mobile Notice:** Confirm `.mobile-pdf-notice` banner renders inside Resume modal with working `Open Full PDF Tab ↗` and `Download PDF ↓` links.
