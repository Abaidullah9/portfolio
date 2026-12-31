# DECISIONS.md — Architectural Decision Records (ADRs)

Do not reverse these intentional trade-offs without explicit user approval.

---

## ADR-001: Zero-Framework Vanilla ES Modules + Vite
- **Chosen:** Vanilla HTML5, CSS3, and ES6 modules bundled with Vite (`v6.4.6`).
- **Rejected:** React, Next.js, or Tailwind CSS for the portfolio shell itself.
- **Why:** Keeps bundle lean (`117.34 kB` JS / `32.89 kB` gzip, `61.46 kB` CSS / `11.21 kB` gzip, zero runtime dependencies), avoids hydration overhead, and deploys statically with instant cold loads.

## ADR-002: CSS Custom Properties & Inline FOUC-Prevention Script
- **Chosen:** `[data-theme="..."]` CSS custom properties paired with a synchronous inline `<script>` in [`index.html`](index.html) reading `localStorage["litho-theme"]` before first paint.
- **Rejected:** Loading themes asynchronously in `main.js` or restricting to a single palette.
- **Why:** Prevents flash of wrong-theme content (FOUC) while supporting 10 quietened developer palettes with persistent user preference.

## ADR-003: Single Static Data Module (`src/scripts/data/projects.js`)
- **Chosen:** Exporting `PROFILE_INFO`, `PROOF_METRICS`, `ROLE_TRACKS`, `RESUMES_DATA`, `WORKBENCH_DATA`, `ARCHITECTURE_BLUEPRINTS`, `FYP_DATA`, `INTERNSHIPS_DATA`, `CERTIFICATIONS_DATA`, and `PROJECTS_DATA` from [`src/scripts/data/projects.js`](src/scripts/data/projects.js).
- **Rejected:** Runtime GitHub REST API fetching or headless CMS infrastructure.
- **Why:** Eliminates API rate limits, network latency, and fabricated/stale repo counts; keeps workbench, hero metrics, flagship rows, catalog, modals, command palette, and terminal 100% consistent and offline-resilient.

## ADR-004: Permanently Disabled Toast Notifications
- **Chosen:** Keeping `showToast()` in [`src/scripts/modules/toast.js`](src/scripts/modules/toast.js) as a strict no-op and reporting clipboard copies inline on the clicked button (`Copied`).
- **Rejected:** Floating toast banners on theme switch or clipboard copy.
- **Why:** Explicitly disabled per user preference to preserve an uncluttered UI while still confirming clicks directly in place.

## ADR-005: `mailto:` Contact Form Instead of Backend Mail API
- **Chosen:** Constructing a `mailto:abaidullah99999@gmail.com` URI in [`src/scripts/main.js`](src/scripts/main.js) on form submission.
- **Rejected:** Deploying an Express/serverless mail relay or SaaS form service requiring keys.
- **Why:** Preserves 100% static deployment simplicity with zero secrets and zero backend maintenance.

## ADR-006: Headless Edge HTML-to-PDF Resume Pipeline
- **Chosen:** [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js) writing [`scripts/resume_preview.html`](scripts/resume_preview.html) and invoking Windows Microsoft Edge (`--headless=new --print-to-pdf`) to output [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf).
- **Rejected:** Installing heavy Puppeteer/Chromium packages or editing binaries manually.
- **Why:** Keeps `package.json` minimal while producing deterministic, ATS-parseable single-page PDFs versioned alongside source code.

## ADR-007: Compact Mobile Controls & Terminal Quick Chips
- **Chosen:** Clean single-column collapse below `768px`, `44px` mobile touch targets, hiding desktop-only `.view-toggle` on `<= 860px`, showing `.mobile-pdf-notice` on `<= 768px`, and one-tap `.term-chip` commands in `#terminal-chips`.
- **Rejected:** Rigid `minmax(350px, ...)` grids or keyboard-only CLI input on phones.
- **Why:** Guarantees zero horizontal overflow down to `360px` and keeps the terminal effortless on touch devices.

## ADR-008: Synced 10-Theme Parity *(visual palette superseded by ADR-012)*
- **Original Decision:** Sync exact 10 theme IDs (`dark`, `light`, `tokyo-night`, `catppuccin`, `nord`, `everforest`, `retro-82`, `rose-pine`, `hackerman`, `gruvbox`) across CSS, `theme.js`, and `terminal.js` (removing the legacy `kanagawa` mismatch).
- **Current Status:** 10-theme ID parity remains active; the Obsidian Foundry cyan/Bricolage visual layer was superseded by ADR-012.

## ADR-009: Hero Interactive Proof Slot *(node graph superseded by ADR-012)*
- **Original Decision:** Place an interactive architecture inspector for `01 PaySplit`, `02 Litho`, and `03 Humify` in the hero right column.
- **Current Status:** Superseded by the **Interactive Product Proof Workbench** (`WORKBENCH_DATA`: real double-entry ledger, Markdown → LaTeX proof paper, RBAC trace) under ADR-012.

## ADR-010: Multi-Track CV Hub, Role Lens & Global `⌘K` Command Palette
- **Chosen:** Pairing 3 tailored ATS PDF tracks (`fullstack`, `ai`, `flutter`) with a 5-role `#role-lens-bar` and a zero-dependency `⌘K` / `Ctrl+K` Command Palette (`command-palette.js`).
- **Rejected:** A single generic resume PDF and manual scrolling through 16 repositories.
- **Why:** Gives recruiters a 60-second role-filtered path from target role → highlighted work → matching tailored CV, plus instant keyboard navigation.

## ADR-011: Honest Private-Repository Handling (Zero Dead 404 Links)
- **Chosen:** Keeping `githubUrl` in `projects.js` as metadata while marking private GitHub repos (`Abaidullah9/SplitWise`, `HomeLedger-Mobile`, `Bitenow`) with `repoPrivate: true`, rendering `Request code` / `Private repo · Request access` (`#contact`) across workbench, cards, split view, and project modal.
- **Rejected:** Linking unauthenticated GitHub URLs that return HTTP 404 to recruiters, or fabricating mirror URLs.
- **Why:** Preserves recruiter trust and stays strictly honest about repository visibility.

## ADR-012: Editorial Graphite & Paper Conversion *(superseded visually by ADR-013)*
- **Original Decision:** Convert the portfolio to quiet Editorial Graphite & Paper tokens with `Geist` / `Geist Mono` and an interactive proof workbench.
- **Current Status:** `Geist` / `Geist Mono`, 10-theme parity, anti-slop zero-green discipline, and the Interactive Product Proof Workbench are retained; the static hero frame was elevated to a scroll-driven WebGL2 fibre stage and curved 3D dossier deck under ADR-013.

## ADR-013: Procedural WebGL2 Scroll Story & Pure CSS 3D Dossier Deck
- **Chosen:** Building a pure GLSL ES 3.00 bidirectional scroll-driven light-fibre stage (`fibre-stage.js`) culminating in a 3D-tilted rising Interactive Workbench, followed by a pure CSS 3D curved project dossier shelf (`project-deck.js`) with WAAPI `clip-path` sheet expansion — zero runtime npm dependencies and zero external stock videos.
- **Rejected:** Heavy third-party video backgrounds (buffering/mobile autoplay stalls, non-reversible scrubbing) or Three.js/React/GSAP bundles.
- **Why:** Keeps the entire app self-contained, fast, deterministic, theme-synchronized (`Obsidian gold` + copper on `#0E0904`, bronze-copper ink on archival paper), reversible on scroll, scroll-safe on touch (`touch-action: pan-y`), and gracefully degraded under `prefers-reduced-motion` or missing WebGL2.
- **Chosen:** Superseding ADR-008/009 visual details with an **Editorial Graphite & Paper** system: neutral graphite dark (`#141415`) and crisp paper light (`#FAFAFA`), single **Drafting Copper** accent (`#D48454` dark / `#A85322` light), **Burnished Brass** / **Deep Umber Bronze** proof tokens (`#DFBC88` dark / `#7C5321` light, replacing green proof accents), off-white/charcoal primary CTAs, `Geist` (`400;500;600`) + `Geist Mono` (`400;500`), weights `400`–`500`, sentence case everywhere, `4px` grid, nested radii (`16/12/8/6/4px`), single easing `cubic-bezier(0.22, 1, 0.36, 1)`, zero glows/gradients/emojis/ambient canvas rays (`#hero-ray-canvas` removed; `ray-canvas.js` stubbed), editorial hairline flagship rows, 3-row resume list, 2-column typographic skills rows, and the **Interactive Product Proof Workbench** (`WORKBENCH_DATA`: PaySplit integer ledger `Equal`/`Shares`/`Exact`, Litho Markdown → tactile white LaTeX proof paper, Humify `AsyncLocalStorage` RBAC trace).
- **Rejected:** High-chroma cyan (`#38BDF8`) dark glass aesthetic, decorative canvas rays, uppercase wide-tracked eyebrow tags, bold `700/800` headings, box-in-box card walls, and pill clutter.
- **Why:** Grounds the visual craft directly in Abaidullah's actual engineering domain — typesetting proof sheets, accounting ledgers, and compiler/API build logs — maximizing clarity, credibility, and restraint.

## ADR-013: OKLCH 2-Tier Color Architecture & 6-Viewport Responsive Standard
- **Chosen:** Defining 4 sRGB gamut-safe OKLCH primitive ramps in `:root` (Warm Mineral Stone `H=55°`, Architectural Copper `H=44°`, Burnished Brass `H=78°`, Garnet Danger `H=20°`) mapped strictly into semantic role tokens with separate dark/light `@media (prefers-contrast: more)` blocks, `dvh` sizing, `safe-area-inset-*`, `overscroll-behavior: contain`, `touch-action: manipulation`, `>= 44px` touch targets, `<= 920px` mobile header with `#mobile-cmdk-open-btn`, wrapped filter bars, and compact 3-column mobile PaySplit ledger (`<= 480px`).
- **Rejected:** Raw hex literals inside component CSS, single shared `prefers-contrast` blocks, `vh` units causing mobile browser-bar jumps, and horizontally truncated filter bars on narrow phones.
- **Why:** Guarantees perceptually even contrast verified under both WCAG 2.1 and APCA 0.0.98G-4g alongside comfortable touch ergonomics from `320px` up to `1920px+`.
