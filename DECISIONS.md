# DECISIONS.md — Architectural Decision Records (ADRs)

Do not reverse these intentional trade-offs without explicit user approval.

---

## ADR-001: Zero-Framework Vanilla ES Modules + Vite
- **Chosen:** Vanilla HTML5, CSS3, and ES6 modules bundled with Vite (`v6.4.6`).
- **Rejected:** React, Next.js, or Tailwind CSS for the portfolio shell itself.
- **Why:** Keeps runtime bundle fast and lean (`119.52 kB` JS / `35.47 kB` gzip, `75.94 kB` CSS / `13.82 kB` gzip, zero runtime dependencies), avoids hydration overhead, and deploys statically to Render/Vercel with instant cold loads.

## ADR-002: CSS Custom Properties & Inline FOUC-Prevention Script
- **Chosen:** `[data-theme="..."]` CSS custom properties paired with a synchronous inline `<script>` in [`index.html`](index.html) reading `localStorage["litho-theme"]` before first paint.
- **Rejected:** Loading themes asynchronously in `main.js` or restricting to a single palette.
- **Why:** Prevents flash of wrong-theme content (FOUC) while supporting 10 developer-focused color palettes with persistent user preference.

## ADR-003: Single Static Data Module (`src/scripts/data/projects.js`)
- **Chosen:** Exporting `PROFILE_INFO`, `PROOF_METRICS`, `ROLE_TRACKS`, `RESUMES_DATA`, `ARCHITECTURE_BLUEPRINTS`, `FYP_DATA`, `INTERNSHIPS_DATA`, `CERTIFICATIONS_DATA`, and `PROJECTS_DATA` from [`src/scripts/data/projects.js`](src/scripts/data/projects.js).
- **Rejected:** Runtime GitHub REST API fetching or headless CMS infrastructure.
- **Why:** Eliminates API rate limits, network latency, and fabricated/stale repo counts; keeps hero metrics, blueprints, flagship bento, catalog, modals, command palette, and terminal 100% consistent and offline-resilient.

## ADR-004: Permanently Disabled Toast Notifications
- **Chosen:** Keeping `showToast()` in [`src/scripts/modules/toast.js`](src/scripts/modules/toast.js) as a strict no-op and reporting clipboard copies via inline button feedback (`Copied ✓` + `.is-copied` for 1800ms).
- **Rejected:** Floating toast banners on theme switch or clipboard copy.
- **Why:** Explicitly disabled per user preference to preserve an uncluttered, distraction-free UI while still giving direct confirmation where the user clicked.

## ADR-005: `mailto:` Contact Form Instead of Backend Mail API
- **Chosen:** Constructing a `mailto:abaidullah99999@gmail.com` URI in [`src/scripts/main.js`](src/scripts/main.js) on form submission.
- **Rejected:** Deploying an Express/serverless mail relay or SaaS form service requiring keys.
- **Why:** Preserves 100% static deployment simplicity with zero secrets, zero spam-filtering maintenance, and direct sender attribution.

## ADR-006: Headless Edge HTML-to-PDF Resume Pipeline
- **Chosen:** [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js) writing [`scripts/resume_preview.html`](scripts/resume_preview.html) and invoking Windows Microsoft Edge (`--headless=new --print-to-pdf`) to output [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf).
- **Rejected:** Installing heavy Puppeteer/Chromium packages or editing binaries manually.
- **Why:** Keeps `package.json` minimal while producing deterministic, ATS-parseable single-page PDFs versioned alongside source code.

## ADR-007: Compact Mobile Action Grids & Terminal Quick Chips
- **Chosen:** Responsive breakpoints (`1120px`, `960px`, `860px`, `768px`, `480px`, `360px`), hiding desktop-only `.view-toggle` on `<= 860px`, showing `.mobile-pdf-notice` on `<= 768px`, and providing one-tap `.term-chip` quick commands in `#terminal-chips`.
- **Rejected:** Rigid `minmax(350px, ...)` card grids or keyboard-only CLI input on phones.
- **Why:** Guarantees zero horizontal overflow down to `360px` and keeps the interactive terminal usable on touch devices.

## ADR-008: Obsidian Foundry Visual System & 10-Theme WCAG AA Parity
- **Chosen:** Replacing generic dark/light/template styling with **Obsidian Foundry** (`#08090D` canvas, `#0F1219` surface, `#38BDF8` signal cyan-blue, `#10B981` proof emerald, `Bricolage Grotesque` / `Plus Jakarta Sans` / `JetBrains Mono`) and syncing exact 10 theme IDs (`dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox`) across CSS, `theme.js`, and `terminal.js`.
- **Rejected:** Retaining the stale `kanagawa` alias mismatch in `terminal.js` or low-contrast decorative accents.
- **Why:** Establishes distinctive visual craft with verified WCAG AA contrast (`>= 4.94:1`) across all 10 palettes (including deepening `rose-pine` `--accent` to `#9E4A63`).

## ADR-009: Interactive Live System Blueprint Inspector (`01 PaySplit`, `02 Litho`, `03 Humify`)
- **Chosen:** Dedicated SVG architecture inspector (`viewBox="0 0 560 280"`) in the hero right column with keyboard-accessible tabs, clickable nodes updating `#blueprint-invariants`, telemetry pills, and vertical-only edge labels when horizontal node gap `< 60px`.
- **Rejected:** Static decorative hero canvas or dense overlapping edge text inside narrow SVG gaps.
- **Why:** Lets technical reviewers inspect real system invariants (`R1–R8` double-entry, `F4/F5/F6/F22` compiler pipeline, `AsyncLocalStorage` multi-tenant RBAC) in the first 3 seconds with clean legibility on desktop and mobile.

## ADR-010: Multi-Track CV Hub, Role Lens & Global `⌘K` Command Palette
- **Chosen:** Pairing 3 tailored ATS PDF tracks (`fullstack`, `ai`, `flutter`) with a 5-role `#role-lens-bar` and a zero-dependency `⌘K` / `Ctrl+K` Command Palette (`command-palette.js`).
- **Rejected:** A single generic resume PDF and manual scrolling through 16 repositories.
- **Why:** Gives recruiters a 60-second role-filtered path from target role → highlighted case studies → matching tailored CV, while power users jump directly to any project, theme, or action via keyboard.

## ADR-011: Honest Private-Repository Handling (Zero Dead 404 Links)
- **Chosen:** Keeping `githubUrl` in `projects.js` as structured metadata while marking private GitHub repos (`Abaidullah9/SplitWise`, `HomeLedger-Mobile`, `Bitenow`) with `repoPrivate: true`, rendering `Request Code` / `Private Repo · Request Access` links to `#contact` across blueprint, cards, split view, and project modal, and noting private status in CLI terminal output.
- **Rejected:** Rendering unauthenticated GitHub URLs that return HTTP 404 to recruiters, or fabricating public mirror links.
- **Why:** Preserves recruiter trust, avoids dead links, and stays strictly accurate about repository visibility.
