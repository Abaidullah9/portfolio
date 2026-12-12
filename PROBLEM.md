# PROBLEM.md — Problem Statement, Scope & Constraints

## 1. Problem Statement
Technical recruiters, hiring managers, and engineering leads need a fast, verifiable way to evaluate Abaid Ullah Bhatti's full-stack, backend, and systems engineering work without sifting through scattered GitHub repositories, PDFs, or generic portfolio templates. Most static portfolios fail on two fronts:
1. They lack deep architectural proof (stack trade-offs, test counts, schema design, live demos, and verified internship/certificate evidence).
2. They degrade on mobile viewports due to oversized canvases, stacked full-width buttons, or desktop-only split layouts.

---

## 2. Target Users
- **Primary:** Technical Recruiters & Hiring Managers evaluating software engineering / full-stack intern or junior/new-grad candidates (desktop and mobile).
- **Secondary:** Engineering Leads & Academic Reviewers inspecting the **Litho** Final Year Project (FYP) architecture and 11-project systems registry.
- **Tertiary:** Collaborators & Peers accessing live deployments, GitHub repositories, or direct contact channels.

---

## 3. Project Goals
1. **Immediate Credibility Above the Fold:** Present identity (`/profile.png`, UET Lahore CS 7th Semester, CGPA `3.351`, "Open to Work"), flagship live links, and ATS Resume access in the first viewport.
2. **Deep Technical Inspection:** Allow visitors to inspect architecture breakdowns, stack metrics, live deployments, and verified credential documents directly on-page via modals or an interactive CLI terminal.
3. **Litho Visual Fidelity & Personalization:** Faithfully mirror the Litho Template Marketplace aesthetic (monospace accents, crisp 1px borders, parametric ray canvas, 10 color themes).
4. **First-Class Mobile Ergonomics:** Ensure zero horizontal overflow down to `360px` width, compact 2-column button ratios, mobile navigation drawer, one-tap terminal chips, and mobile-friendly PDF access.

---

## 4. Scope

### In-Scope
- Static single-page portfolio bundled by Vite (`index.html`, `src/styles/`, `src/scripts/`).
- Searchable, filterable, sortable 11-project registry with Cards & Split views.
- Interactive modals for Project Architecture, ATS Resume PDF, and Verified Credential Proofs.
- Interactive CLI terminal emulator with quick-run mobile chips.
- 10-theme switcher persisted in `localStorage`.
- `mailto:`-based contact form and clipboard copy helpers.
- Static ATS Resume HTML-to-PDF build script (`scripts/build_ats_resume.js`).
- SEO metadata, `robots.txt`, `sitemap.xml`, and Render/Vercel static deployment configs.

### Out-of-Scope
- Server-side backend, database, user authentication, or CMS.
- Server-side email API (e.g., SendGrid/Resend) — contact form intentionally delegates to the visitor's mail client via `mailto:`.
- Client-side analytics/tracking scripts (none currently integrated).
- Toast notification popups (intentionally disabled in `src/scripts/modules/toast.js`).

---

## 5. Constraints
- **Zero-Backend Static Hosting:** Must build cleanly to `dist/` via `npm run build` and run purely on static hosts (Render static site / Vercel).
- **No Runtime Framework Overhead:** Built with vanilla HTML, CSS, and ES modules (`vite` is the sole `devDependency`).
- **Truthfulness:** All project metrics, dates, GPAs, and credential images must match [`src/scripts/data/projects.js`](src/scripts/data/projects.js) and `public/credentials/`.

---

## 6. Acceptance Criteria & Edge Cases
- **Build Health:** `npm run build` exits `0` and produces `dist/index.html` + bundled assets.
- **Mobile PDF Preview:** Mobile browsers often struggle with `<iframe>` PDF rendering; [`index.html`](index.html#L1166-L1172) displays a `.mobile-pdf-notice` banner with direct `Open Full PDF Tab ↗` and `Download PDF ↓` links on `<= 768px`.
- **Disabled `localStorage`:** Both the inline FOUC-prevention script in [`index.html`](index.html#L23-L29) and [`src/scripts/modules/theme.js`](src/scripts/modules/theme.js) wrap `localStorage` access in `try/catch` and fall back to `"dark"`.
- **Projects Without Live URLs:** Catalog cards and architecture modals conditionally omit Live Demo buttons when `liveUrl` is `null` (rendering only GitHub and Inspect actions).
- **Narrow Viewports (`<= 360px`):** Container padding shrinks to `12px`, brand subtitle hides (`.brand-detail`), and theme picker grid collapses to 1 column.
