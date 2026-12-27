# DESIGN.md — UX Flows, Data Models, State & Module Contracts

## 1. Visual Design System — Obsidian Foundry
- **Aesthetic Direction:** Precision engineering monograph with subtle specular top hairlines, layered dark surfaces, tabular monospace metrics, restrained motion, and high recruiter scannability.
- **Typography:**
  - `--font-display`: `'Bricolage Grotesque', system-ui, -apple-system, sans-serif` (600/700/800)
  - `--font-sans`: `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` (400/500/600/700)
  - `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (`tabular-nums`)
- **Color Tokens (`dark` default & `light`):**
  - `dark`: `--bg: #08090D`, `--surface: #0F1219`, `--surface-elevated: #161B26`, `--text: #F3F5F9`, `--muted: #9CA6BA`, `--accent: #38BDF8`, `--accent-2: #2563EB`, `--proof: #10B981`, `--warning: #F59E0B`.
  - `light`: `--bg: #F8FAFC`, `--surface: #FFFFFF`, `--surface-elevated: #F1F5F9`, `--text: #0B1220`, `--muted: #475569`, `--accent: #1D4ED8`, `--accent-2: #2563EB`, `--proof: #047857`.
- **10 Synced Palettes (WCAG AA verified >= 4.94:1 across ink/accent/btn/proof pairs):**
  `dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine` (`--accent: #9E4A63`), `hackerman`, `gruvbox`.

---

## 2. UX & Navigation Flows ([`index.html`](index.html))
1. **Initial Load & FOUC Prevention:** Synchronous inline `<script>` in `<head>` reads `localStorage.getItem("litho-theme")`, validates `/^[a-z0-9-]{1,32}$/`, and applies `document.documentElement.dataset.theme` (default `"dark"`) before CSS paints.
2. **Sticky Header (`#site-header`) & Mobile Drawer (`#mobile-nav-drawer`):**
   - Desktop links (`#work`, `#fyp`, `#catalog`, `#experience`, `#resume`, `#terminal`, `#contact`), `#cmdk-open-btn` (`⌘K`), and `#theme-toggle-btn`.
   - Below `860px`, swaps to `#mobile-theme-toggle-btn` and `#mobile-menu-toggle` controlling `#mobile-nav-drawer` + `#mobile-nav-backdrop`.
3. **Hero Split Layout (`#hero`):**
   - Left column: portrait lockup (`/profile.png`) + emerald availability dot, bold `<h1>`, proof-packed bio, primary CTAs (`Explore Case Studies`, `Inspect Tailored CV`, inline copy-email button, GitHub/LinkedIn `.btn-icon`), and 4-column `#hero-metrics-strip` — all fitting above the fold at `1440x900`.
   - Right column: `#blueprint-card` over ambient HiDPI `#hero-ray-canvas` with `#blueprint-tabs` (`01 PaySplit`, `02 Litho`, `03 Humify`), interactive SVG `#blueprint-stage`, `#blueprint-meta` telemetry pills, `#blueprint-invariants` detail readout, and `#blueprint-actions`.
4. **60-Second Role Lens Strip (`#role-lens-bar`):**
   - 5 role pills (`all`, `backend`, `fullstack`, `ai-systems`, `mobile`). Clicking highlights matching cards (`.is-role-match`), syncs `#catalog`, and updates `#role-lens-resume-cta` to open the matching CV track (`fullstack`, `ai`, or `flutter`).
5. **Flagship Case Studies (`#work` / `#flagship-grid`):**
   - Asymmetric bento grid: `paysplit-ledger` and `litho-ecosystem` span wide (2 columns with Problem → Architecture → Verified Impact rows); `humify-hr` and `shop-co` sit side-by-side. Private repos surface `Request Code` (`#contact`) instead of dead 404 GitHub links; duplicate test-count badges are suppressed when `status` already reports test count.
6. **Capstone FYP Deep-Dive (`#fyp`):** Litho Publishing Ecosystem overview (`lithomd.tech`, `lithomd.tech/marketplace`, `litho-md/litho`, `litho-md/litho-web`), 2×2 `F4`/`F5`/`F6`/`F22` ownership cards, and 4-member team roster.
7. **16-Project Systems Registry (`#catalog`):** Search input (`#catalog-search`), sort select (`#catalog-sort`), category pills (`all`, `fullstack`, `backend`, `systems`, `ai`, `mobile`), Cards Grid / Split View toggle (Split View hidden `<= 860px`), and keyboard `ArrowUp`/`ArrowDown`/`Enter` navigation.
8. **Experience, Proof Vault & Education (`#experience`):** Vertical `#experience-timeline` (`work` newest first + `leadership`), 3-column scanned credential thumbnails (`#verified-credentials-grid`, 16:10 crop opening Lightbox modal), and UET Lahore / Honors / Leadership cards.
9. **Multi-Track ATS Resume Hub (`#resume` / `#resume-tracks-grid`):** 3 selectable cards (`Full-Stack & Backend`, `AI & Systems`, `Flutter & Mobile`) with preview modal and direct PDF download.
10. **Technical Skills Matrix (`#skills` / `#skills-matrix-grid`):** 8 capability groups rendered as crisp monospace chips.
11. **Interactive CLI Terminal (`#terminal`):** Console emulator (`guest@foundry:~$`) with command history, mobile one-tap `#terminal-chips`, and synced theme switcher.
12. **Direct Contact (`#contact`) & Footer:** Copyable email/phone (`[data-copy]` inline `Copied ✓`), lazy `/avatar.png`, `mailto:` form (`#contact-form`), and jump/CV links.
13. **5 Accessible Modals (outside `<main>`, `hidden` + `.open` sync):** Theme Picker, Project Deep-Dive, Multi-Track Resume Viewer (lazy iframe + `.mobile-pdf-notice` `<= 768px`), Credential Lightbox, and Global `⌘K` Command Palette.

---

## 3. Data Schemas ([`src/scripts/data/projects.js`](src/scripts/data/projects.js))
9 exported constants:
- **`PROFILE_INFO`:** `{ name, handle, location, email, altEmail, phone, portfolio, github, linkedin, availability, eyebrow, headline, title, bio, education: { institution, degree, period, cgpa, honors, coursework[] }, leadership[], skills: { languages, frontend, backend, databases, systems, ai, mobile, testing } }`
- **`PROOF_METRICS[]` (4 items):** `{ value, label, detail }`
- **`ROLE_TRACKS[]` (5 items):** `{ id, label, catalogCategory, resumeTrack, summary, highlightIds[] }`
- **`RESUMES_DATA[]` (3 items):** `{ id, label, shortLabel, pdfUrl, filename, bestFor, highlights[] }`
- **`ARCHITECTURE_BLUEPRINTS[]` (3 items):** `{ id, indexLabel, tabLabel, title, subtitle, projectId, liveUrl, githubUrl, repoPrivate?, statusBadge, telemetry: [{ label, value }], nodes: [{ id, layer, label, sublabel, x, y, tone, invariant, detail, tech[] }], edges: [{ from, to, label, animated? }] }` (node `x, y` are center coordinates inside SVG `viewBox="0 0 560 280"`).
- **`FYP_DATA`:** `{ title, institution, department, degree, team[], description, abaidullahOwnership[], liveUrl, marketplaceUrl, githubUrl, webGithubUrl }`
- **`INTERNSHIPS_DATA[]` (5 items):** `{ type: "work"|"leadership", role, organization, period, location, letterUrl?, certificateUrl?, credentialId?, githubUrl?, points[] }`
- **`CERTIFICATIONS_DATA[]` (6 items):** `{ id, title, issuer, period, credentialId?, image?, githubUrl?, skills[], description }` (first 3 carry verified `/credentials/*` scan images).
- **`PROJECTS_DATA[]` (16 items):** `{ id, name, subtitle, featured, flagshipSpan?, roleTracks[], liveUrl, secondaryLiveUrl?, githubUrl, secondaryGithubUrl?, repoPrivate?, category: "fullstack"|"backend"|"systems"|"ai"|"mobile", tags[], status, kind, testCount?, updated, problem, architectureSummary, impact, description, highlights[], architecture: Record<string, string>, metricsRubric, metrics: { backendComplexity, databaseArchitecture, testCoverage, systemsLogic, productionReadiness } }`

---

## 4. State Management
| State | Owner | Persistence |
| :--- | :--- | :--- |
| Active theme (`currentTheme`) | `theme.js` / `terminal.js` | `localStorage["litho-theme"]` + `html[data-theme]` + `themechange` event |
| Active blueprint & node | `blueprint.js` | In-memory |
| Selected role lens | `sections.js` | In-memory (syncs `catalog.js` & `#role-lens-resume-cta`) |
| Catalog filters, sort, view mode, split index | `catalog.js` | In-memory |
| Command palette query & selection index | `command-palette.js` | In-memory |
| Terminal command history | `terminal.js` | In-memory |
| Modal / drawer state + scroll lock | `modal.js`, `theme.js`, `command-palette.js`, `mobile-nav.js` | DOM `hidden` + `.open` + ref-counted body scroll lock |

---

## 5. Module API & Global Window Hooks
- **Global `window` hooks:** `openProjectModal`, `closeProjectModal`, `openResumeModal`, `closeResumeModal`, `openCredentialModal`, `closeCredentialModal`, `openCommandPalette`, `closeCommandPalette`, `openThemePicker`, `closeThemePicker`, `openMobileNav`, `closeMobileNav`.
- **Toast policy (ADR-004):** `src/scripts/modules/toast.js` exports `showToast()` as a strict no-op; copy actions use inline `.is-copied` (`Copied ✓`) states via `dom-utils.js`.
- **Security hygiene:** All dynamic HTML runs through `escapeHtml()`, and every rendered URL passes `safeUrl()` allowing only `https://`, `http://`, `/`, or `#`.
