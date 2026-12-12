# AGENTS.md — AI Coding Agent Entry Instructions

> **Mandatory First Step:** Before modifying any file in this repository, read the complete handoff suite in order:
> 1. [`CONTEXT.md`](CONTEXT.md) — Current project state, known issues, and prioritized next steps
> 2. [`PROBLEM.md`](PROBLEM.md) — Goals, scope, constraints, and edge cases
> 3. [`DESIGN.md`](DESIGN.md) — UX flows, data schemas, state, and module contracts
> 4. [`ARCHITECTURE.md`](ARCHITECTURE.md) — System architecture, file map, and build/run commands
> 5. [`DECISIONS.md`](DECISIONS.md) — Architectural Decision Records (do not undo intentional trade-offs)
> 6. [`TESTING.md`](TESTING.md) — Verification procedures, build status, and manual checklists

---

## Project Identity
- **Repository:** `abaid-ullah-portfolio` (`git@github.com:Abaidullah9/portfolio.git`)
- **Stack:** Vanilla HTML5, CSS3 (Custom Properties / Litho Design System), Vanilla ES Modules (`type: "module"`), bundled with **Vite** (`^6.2.0`).
- **Deployment:** Static site deployed on **Render** ([`render.yaml`](render.yaml)) and compatible with **Vercel** ([`vercel.json`](vercel.json)).

---

## Coding Conventions
1. **No Frontend Frameworks:** Keep the portfolio itself dependency-free at runtime (no React, Tailwind, or external UI kits). Use semantic HTML in [`index.html`](index.html), CSS custom properties in [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css), and modular ES6 JavaScript in `src/scripts/`.
2. **Single Source of Truth for Portfolio Data:** Store and update all projects, FYP details, certifications, internships, and profile metadata in [`src/scripts/data/projects.js`](src/scripts/data/projects.js). Both the catalog UI ([`src/scripts/modules/catalog.js`](src/scripts/modules/catalog.js)), modals ([`src/scripts/modules/modal.js`](src/scripts/modules/modal.js)), and interactive CLI terminal ([`src/scripts/modules/terminal.js`](src/scripts/modules/terminal.js)) read from this file.
3. **CSS & Responsive Discipline:**
   - Use CSS variables defined on `:root` and `[data-theme="..."]` in [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css).
   - Maintain mobile breakpoints (`1024px`, `860px`, `768px`, `480px`, `360px`) and avoid introducing `minmax(350px, ...)` grids without mobile `1fr` overrides.
   - Preserve `scroll-padding-top` on `html` so sticky header navigation never obscures section headings.
4. **Theme Consistency:** When adding or renaming themes, update both CSS `[data-theme="..."]` blocks in [`src/styles/litho-design-system.css`](src/styles/litho-design-system.css), `THEMES` in [`src/scripts/modules/theme.js`](src/scripts/modules/theme.js), and `themeMap` in [`src/scripts/modules/terminal.js`](src/scripts/modules/terminal.js).

---

## Strict Rules & Constraints
- **Do NOT re-enable toast notifications:** [`src/scripts/modules/toast.js`](src/scripts/modules/toast.js) (`showToast`) is intentionally a no-op per user preference. Do not reintroduce toast popups.
- **Do NOT fabricate credentials, metrics, or URLs:** Only reference real projects, dates, GPAs, and URLs verified in [`src/scripts/data/projects.js`](src/scripts/data/projects.js) and `public/credentials/`.
- **Keep `dist/` and `node_modules/` untracked:** Never commit build outputs or dependencies.
- **Do NOT stage unrelated local files:** If `last_run_date.txt`, `outreach_history.json`, or `scripts/startup_outreach.ps1` appear in `git status`, leave them unstaged unless explicitly instructed otherwise.
- **Resume Sync:** [`public/Abaid_Ullah_Resume.pdf`](public/Abaid_Ullah_Resume.pdf) is generated from [`scripts/build_ats_resume.js`](scripts/build_ats_resume.js) (which uses Windows Microsoft Edge headless). Update the script and regenerate the PDF if resume details change.

---

## Workflow Expectations
1. Read all handoff docs listed at the top before editing code.
2. Make minimal, focused edits grounded in existing modules.
3. Always run `npm run build` after changes to confirm Vite transforms all modules cleanly without errors.
4. Manually verify affected sections on desktop and mobile viewports (`<= 768px` and `<= 360px`) per [`TESTING.md`](TESTING.md).
5. Update [`CONTEXT.md`](CONTEXT.md) (and [`DECISIONS.md`](DECISIONS.md) if architectural trade-offs change) before finishing a session.
