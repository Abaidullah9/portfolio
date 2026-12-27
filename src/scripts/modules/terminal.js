/**
 * Interactive Developer Terminal
 * Theme aliases are 100% synced with CSS [data-theme="..."] and theme.js.
 */

import {
  PROJECTS_DATA,
  PROFILE_INFO,
  PROOF_METRICS,
  FYP_DATA,
  CERTIFICATIONS_DATA,
  INTERNSHIPS_DATA
} from "../data/projects.js";
import { applyTheme, THEMES } from "./theme.js";
import { escapeHtml, trimTrailingPeriod } from "./dom-utils.js";

const THEME_MAP = {
  dark: "dark",
  graphite: "dark",
  light: "light",
  paper: "light",
  tokyo: "tokyo-night",
  "tokyo-night": "tokyo-night",
  mocha: "catppuccin",
  catppuccin: "catppuccin",
  nord: "nord",
  everforest: "everforest",
  forest: "everforest",
  retro: "retro-82",
  "retro-82": "retro-82",
  rose: "rose-pine",
  "rose-pine": "rose-pine",
  hackerman: "hackerman",
  terminal: "hackerman",
  matrix: "hackerman",
  gruvbox: "gruvbox"
};

function formatProjectBrief(projectId) {
  const p = PROJECTS_DATA.find((item) => item.id === projectId);
  if (!p) return `Project '${projectId}' not found`;

  const lines = [
    `${trimTrailingPeriod(p.name)} — ${trimTrailingPeriod(p.subtitle || p.kind)}`,
    "----------------------------------------------------------------",
    p.problem ? `Problem       ${p.problem}` : null,
    p.architectureSummary ? `Architecture  ${p.architectureSummary}` : null,
    p.impact ? `Impact        ${p.impact}` : null,
    p.testCount ? `Tests         ${p.testCount}` : null,
    p.liveUrl ? `Live URL      ${p.liveUrl}` : null,
    p.repoPrivate
      ? "GitHub        Private repository (request access via #contact)"
      : p.githubUrl
        ? `GitHub        ${p.githubUrl}`
        : null,
    "",
    "Key highlights",
    ...(Array.isArray(p.highlights) ? p.highlights.slice(0, 5).map((h) => `  - ${h}`) : [])
  ].filter((line) => line !== null);

  return lines.join("\n");
}

export function initTerminal() {
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const terminalOutput = document.getElementById("terminal-output");
  if (!terminalInput || !terminalOutput) return;

  const history = [];
  let historyIndex = -1;

  function openResumeTrack(trackId) {
    if (typeof window.openResumeModal === "function") {
      window.openResumeModal(trackId);
    }
    return `Opening ${trackId} resume PDF viewer`;
  }

  const COMMANDS = {
    help: () => `
Available commands
  help              Display this command guide
  paysplit          Deep-dive summary for PaySplit Ledger (SplitWise)
  litho             Deep-dive summary for Litho Publishing Ecosystem (FYP)
  humify            Deep-dive summary for Humify Enterprise HR and Payroll
  stats             Verified proof metrics strip
  projects          List all ${PROJECTS_DATA.length} verified engineering projects
  projects --live   List live production deployments
  cat fyp           Inspect Litho FYP team and F4/F5/F6/F22 ownership
  cat resume        Print condensed resume and UET academic credentials
  resume            Open interactive ATS resume modal
  open resume       Open interactive ATS resume modal
  cv --fullstack    Preview Full-stack and backend resume track
  cv --ai           Preview AI and systems resume track
  cv --flutter      Preview Flutter and mobile resume track
  certs             List verified credentials and technical coursework
  internships       List engineering internships and leadership roles
  skills            Display full technical stack matrix
  contact           Direct contact channels (email, phone, GitHub, LinkedIn)
  hire              Summary and direct outreach channels
  whoami            Print visitor session identity
  theme <name>      Switch theme (${THEMES.map((t) => t.id).join(", ")})
  clear             Clear terminal output
    `.trim(),

    paysplit: () => formatProjectBrief("paysplit-ledger"),
    litho: () => formatProjectBrief("litho-ecosystem"),
    humify: () => formatProjectBrief("humify-hr"),

    stats: () =>
      [
        "Verified portfolio proof metrics",
        ...PROOF_METRICS.map(
          (m) => `  ${String(m.value).padEnd(6)} ${trimTrailingPeriod(m.label).padEnd(22)} ${m.detail ? `(${m.detail})` : ""}`
        )
      ].join("\n"),

    "cat fyp": () => `
Final year project — Litho Publishing Ecosystem
----------------------------------------------------------------
Title         ${FYP_DATA.title}
Institution   ${FYP_DATA.institution}
Degree        ${FYP_DATA.degree || "B.S. Computer Science (2023–2027)"}

Team members
${(FYP_DATA.team || []).map((m) => `  - ${m.name} (${m.roll}) — ${m.role}`).join("\n")}

Direct ownership
${(FYP_DATA.abaidullahOwnership || []).map((o) => `  ${o.feature}\n    ${o.detail}`).join("\n\n")}

Platform      ${FYP_DATA.liveUrl}
Marketplace   ${FYP_DATA.marketplaceUrl || FYP_DATA.liveUrl}
GitHub repo   ${FYP_DATA.githubUrl}
    `.trim(),

    "cat resume": () => `
${PROFILE_INFO.name} — ${PROFILE_INFO.availability}
----------------------------------------------------------------
Institution   ${PROFILE_INFO.education.institution}
Degree        ${PROFILE_INFO.education.degree} (${PROFILE_INFO.education.period})
CGPA          ${PROFILE_INFO.education.cgpa}
Honors        ${PROFILE_INFO.education.honors}
Portfolio     ${PROFILE_INFO.portfolio}
Tracks        cv --fullstack | cv --ai | cv --flutter
    `.trim(),

    resume: () => openResumeTrack("fullstack"),
    "open resume": () => openResumeTrack("fullstack"),
    "cv --fullstack": () => openResumeTrack("fullstack"),
    "cv --ai": () => openResumeTrack("ai"),
    "cv --flutter": () => openResumeTrack("flutter"),

    certs: () =>
      [
        `Verified certifications and coursework (${CERTIFICATIONS_DATA.length})`,
        ...CERTIFICATIONS_DATA.map(
          (c, i) =>
            `  [${i + 1}] ${c.title} | ${c.issuer} (${c.period})${c.credentialId ? ` · ID: ${c.credentialId}` : ""}`
        )
      ].join("\n"),

    internships: () =>
      [
        `Experience and leadership (${INTERNSHIPS_DATA.length})`,
        ...INTERNSHIPS_DATA.map(
          (x, i) => `  [${i + 1}] ${x.role} — ${x.organization} (${x.period})\n      ${x.points?.[0] || ""}`
        )
      ].join("\n\n"),

    projects: () =>
      [
        `Verified engineering projects (${PROJECTS_DATA.length})`,
        ...PROJECTS_DATA.map(
          (p, i) =>
            `  [${String(i + 1).padStart(2, "0")}] ${p.name.padEnd(32)} | ${p.category.padEnd(9)} | ${p.liveUrl ? "Live" : p.repoPrivate ? "Private" : "Public"}`
        )
      ].join("\n"),

    "projects --live": () => {
      const liveProjects = PROJECTS_DATA.filter((p) => p.liveUrl);
      return [
        `Verified live deployments (${liveProjects.length})`,
        ...liveProjects.map((p, i) => `  ${i + 1}. ${p.name}: ${p.liveUrl}`)
      ].join("\n");
    },

    skills: () =>
      Object.entries(PROFILE_INFO.skills || {})
        .map(([k, list]) => `  ${k.padEnd(11)} ${(Array.isArray(list) ? list : []).join(", ")}`)
        .join("\n"),

    contact: () => `
Direct contact channels
  Email       ${PROFILE_INFO.email}
  Phone       ${PROFILE_INFO.phone}
  Portfolio   ${PROFILE_INFO.portfolio}
  GitHub      ${PROFILE_INFO.github}
  LinkedIn    ${PROFILE_INFO.linkedin}
  Location    ${PROFILE_INFO.location}
    `.trim(),

    hire: () => `
${PROFILE_INFO.availability}
  - 930+ automated tests across PaySplit (447), Humify (380), and HomeLedger (105)
  - Internships at Quaid Ventures, Tracking IT, and Pak Angels × iCodeGuru (Top Performer)
  - Compiler and LaTeX backend lead on Litho (UET Lahore capstone FYP)

Direct contact
  Email       ${PROFILE_INFO.email}
  LinkedIn    ${PROFILE_INFO.linkedin}
  Resumes     Run 'cv --fullstack', 'cv --ai', or 'cv --flutter'
    `.trim(),

    whoami: () => `guest@portfolio: visitor inspecting ${PROFILE_INFO.name}'s dossier`,

    clear: () => {
      terminalOutput.innerHTML = "";
      return null;
    }
  };

  function appendLine(className, text) {
    const line = document.createElement("div");
    line.className = `term-line ${className}`;
    line.textContent = text;
    terminalOutput.appendChild(line);
  }

  function runCommand(rawCmd) {
    const trimmed = String(rawCmd || "").trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIndex = history.length;

    const echo = document.createElement("div");
    echo.className = "term-line term-cmd";
    echo.innerHTML = `<span class="term-accent">guest@portfolio:~$</span> ${escapeHtml(trimmed)}`;
    terminalOutput.appendChild(echo);

    const normalized = trimmed.toLowerCase().replace(/\s+/g, " ");

    if (normalized.startsWith("theme ")) {
      const arg = normalized.split(" ")[1];
      const targetTheme = THEME_MAP[arg];
      if (targetTheme) {
        applyTheme(targetTheme);
        appendLine("term-ok", `Theme switched to '${targetTheme}'`);
      } else {
        appendLine(
          "term-err",
          `Unknown theme '${arg}'. Available: ${THEMES.map((t) => t.id).join(", ")}`
        );
      }
    } else if (Object.prototype.hasOwnProperty.call(COMMANDS, normalized)) {
      const output = COMMANDS[normalized]();
      if (output !== null) {
        const pre = document.createElement("pre");
        pre.className = "term-line term-muted";
        pre.textContent = output;
        terminalOutput.appendChild(pre);
      }
    } else {
      appendLine("term-err", `Command not found: '${trimmed}'. Type 'help' to list commands`);
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  if (terminalForm) {
    terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cmd = terminalInput.value;
      terminalInput.value = "";
      runCommand(cmd);
    });
  }

  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !terminalForm) {
      e.preventDefault();
      const cmd = terminalInput.value;
      terminalInput.value = "";
      runCommand(cmd);
    } else if (e.key === "ArrowUp") {
      if (historyIndex > 0) {
        e.preventDefault();
        historyIndex -= 1;
        terminalInput.value = history[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex += 1;
        terminalInput.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        terminalInput.value = "";
      }
    }
  });

  const chipsContainer = document.getElementById("terminal-chips");
  if (chipsContainer) {
    chipsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest(".term-chip");
      if (!chip) return;
      const cmd = chip.getAttribute("data-cmd") || chip.textContent.trim();
      if (cmd) {
        terminalInput.value = "";
        runCommand(cmd);
      }
    });
  } else {
    document.querySelectorAll(".term-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const cmd = chip.getAttribute("data-cmd") || chip.textContent.trim();
        if (cmd) {
          terminalInput.value = "";
          runCommand(cmd);
        }
      });
    });
  }

  if (terminalOutput.children.length === 0) {
    appendLine("term-accent", "Engineering dossier console — Abaid Ullah Bhatti");
    appendLine("term-muted", "Type help, paysplit, litho, humify, stats, or select a command below");
  }
}
