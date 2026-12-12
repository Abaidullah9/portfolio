# DESIGN.md — UX Flows, Data Models, State & Module Contracts

## 1. UX & Navigation Flows
1. **Initial Load & FOUC Prevention:**
   - Inline `<script>` in [`index.html`](index.html#L23-L29) reads `localStorage.getItem("litho-theme")`, validates `/^[a-z0-9-]{1,32}$/`, and sets `document.documentElement.dataset.theme` (default `"dark"`) before CSS paints.
2. **Primary Section Flow (`index.html`):**
   - **Header (`.market-header`):** Sticky topbar (`var(--topbar)`) with brand link, desktop nav (`#fyp`, `#featured`, `#catalog`, `#experience`, `#skills`, `#terminal`, `Resume / CV 👁`, `#contact`), GitHub icon, and Theme Picker button. On `<= 860px`, swaps desktop nav for mobile Theme button + Hamburger drawer toggle (`.mobile-nav-drawer`).
   - **Hero:** Author badge (`/profile.png`, "Open to Work"), Title Case `<h1>`, 4 tech pills, primary CTA row (`Browse Works →`, `Shop.co Demo ↗`, `Download ATS Resume PDF ↓`), and interactive click-to-cycle Parametric Ray Canvas (`#hero-ray-container`).
   - **FYP Highlight (`#fyp`):** Litho Publishing Ecosystem overview, 4-member team roster, and Abaidullah's owned modules (`F4`, `F5`, `F6`, `F22`).
   - **Featured Flagship (`#featured`):** 3 flagship cards (`Shop.co`, `Litho Template Marketplace`, `Attendance Management System`).
   - **Project Registry (`#catalog`):** Search input (`Ctrl/Cmd+K` shortcut), sort dropdown (`featured`, `updated`, `name`, `complexity`), horizontally scrollable category pills (`all`, `fullstack`, `backend`, `systems`, `ai`), and Cards/Split view switcher (desktop).
   - **Resume & Experience (`#experience`):** ATS Resume banner + Experience & Certifications cards linking to Credential Proof modal and GitHub.
   - **Interactive CLI Terminal (`#terminal`):** Emulated shell (`guest@abaid:~$`) with `Enter` execution, `ArrowUp`/`ArrowDown` history, and `.term-chip` one-tap buttons for mobile.
   - **Skills (`#skills`), Education (`#education`), Contact (`#contact`), Footer:** Skills matrix, UET Lahore / scholarship timeline, copy-to-clipboard contact rows, and `mailto:` form.

---

## 2. Data Schemas ([`src/scripts/data/projects.js`](src/scripts/data/projects.js))
- **`FYP_DATA`:** `{ title, institution, department, degree, team: [{ name, roll, role }], description, abaidullahOwnership: [{ feature, detail }], liveUrl, githubUrl }`
- **`CERTIFICATIONS_DATA[]`:** `{ id, title, issuer, period, credentialId?, image?, githubUrl?, skills: string[], description }`
- **`INTERNSHIPS_DATA[]`:** `{ role, organization, period, location, letterUrl?, certificateUrl?, githubUrl?, points: string[] }`
- **`PROJECTS_DATA[]` (11 entries):** `{ id, name, subtitle, featured: boolean, liveUrl: string|null, githubUrl: string, category: "fullstack"|"backend"|"systems"|"ai", tags: string[], status, kind, stars, forks, updated: "YYYY-MM-DD", description, highlights: string[], architecture: Record<string, string>, metrics: { backendComplexity, databaseArchitecture, testCoverage, systemsLogic, productionReadiness } }`
- **`PROFILE_INFO`:** `{ name, handle, eyebrow, title, bio, location, email, altEmail, phone, portfolio, github, linkedin, education: { institution, degree, period, cgpa, honors }, skills: { languages, frontend, backend, databases, systems, testing } }`

---

## 3. State Management
| State | Owner | Persistence |
| :--- | :--- | :--- |
| Active color theme (`currentTheme`) | `theme.js` / `terminal.js` | `localStorage["litho-theme"]` + `html[data-theme]` |
| Catalog filters (`currentCategory`, `searchQuery`, `currentSort`, `currentView`, `activeSplitIndex`) | `catalog.js` | In-memory (resets on page reload) |
| Terminal command history (`HISTORY`, `historyIndex`) | `terminal.js` | In-memory |
| Ray visualizer preset (`currentModeIndex`, `time`) | `ray-canvas.js` | In-memory (starts at index `3`: `RAY 04/05 - QUANTUM`) |
| Modal & drawer open state + `document.body.style.overflow` | `modal.js`, `mobile-nav.js`, `theme.js` | DOM class `.open` |

---

## 4. Module Responsibilities & Global Window API
- [`src/scripts/main.js`](src/scripts/main.js): `DOMContentLoaded` orchestrator; initializes all 6 modules, binds `[data-copy]` clipboard buttons, handles `#contact-form` `mailto:` submission, and smooth-scrolls `#` anchor links.
- [`src/scripts/modules/theme.js`](src/scripts/modules/theme.js): Renders 10 `THEMES` preview cards in `#theme-cards-container`, manages theme picker modal, syncs desktop/mobile labels.
- [`src/scripts/modules/ray-canvas.js`](src/scripts/modules/ray-canvas.js): HiDPI `<canvas>` animation loop (`Harmonic`, `Vortex`, `Lattice`, `Quantum`, `Neural`) reading `--accent` from computed styles.
- [`src/scripts/modules/catalog.js`](src/scripts/modules/catalog.js): Filters/sorts `PROJECTS_DATA`, renders Cards Grid (`#plugin-grid`) and Split View (`#catalog-split`) with standing metric bars.
- [`src/scripts/modules/modal.js`](src/scripts/modules/modal.js): Manages Project Architecture modal, Resume PDF modal (lazy-loads `iframe.src = "/Abaid_Ullah_Resume.pdf"` on first open), and Credential Proof modal.
- [`src/scripts/modules/terminal.js`](src/scripts/modules/terminal.js): Parses CLI commands (`help`, `cat fyp`, `cat resume`, `resume`, `open resume`, `certs`, `internships`, `projects`, `projects --live`, `skills`, `contact`, `whoami`, `theme <name>`, `clear`) and binds `.term-chip` buttons.
- [`src/scripts/modules/mobile-nav.js`](src/scripts/modules/mobile-nav.js): Controls `#mobile-nav-drawer`, backdrop, Escape key, and auto-close above `860px`.
- [`src/scripts/modules/toast.js`](src/scripts/modules/toast.js): Exports `showToast()` as an intentional no-op.

**Global `window` hooks (used by inline `onclick` attributes in `index.html` and `catalog.js`):**
- `window.openProjectModal(projectId)`
- `window.openResumeModal()` / `window.closeResumeModal()`
- `window.openCredentialModal(imageUrl, title, issuer, githubUrl)` / `window.closeCredentialModal()`
- `window.openMobileNav()` / `window.closeMobileNav()`
