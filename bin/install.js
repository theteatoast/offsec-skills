#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const os = require("os");

// ─── Colors ──────────────────────────────────────────────────────────────────
const c = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  white: "\x1b[37m",
};

function log(msg) { console.log(msg); }
function success(msg) { log(`${c.green}✔${c.reset} ${msg}`); }
function warn(msg) { log(`${c.yellow}⚠${c.reset} ${msg}`); }
function error(msg) { log(`${c.red}✖${c.reset} ${msg}`); }

// ─── Banner ──────────────────────────────────────────────────────────────────
function banner() {
  log("");
  log(`${c.bold}${c.red}  ╔═══════════════════════════════════════════════════╗${c.reset}`);
  log(`${c.bold}${c.red}  ║${c.reset}  ${c.bold}${c.white}Offensive Security — Exploit Research Skill${c.reset}    ${c.bold}${c.red}║${c.reset}`);
  log(`${c.bold}${c.red}  ║${c.reset}  ${c.dim}Adaptive whitebox vulnerability research${c.reset}         ${c.bold}${c.red}║${c.reset}`);
  log(`${c.bold}${c.red}  ╚═══════════════════════════════════════════════════╝${c.reset}`);
  log("");
}

// ─── Copy directory recursively ──────────────────────────────────────────────
function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// ─── Count files ─────────────────────────────────────────────────────────────
function countFiles(dir) {
  let count = 0;
  if (!fs.existsSync(dir)) return 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      count += countFiles(path.join(dir, entry.name));
    } else {
      count++;
    }
  }
  return count;
}

// ─── Main ────────────────────────────────────────────────────────────────────
banner();

const skillName = "exploit-research";
const skillSrc = path.join(__dirname, "..", "skill");

if (!fs.existsSync(skillSrc)) {
  error("Skill source directory not found. Package may be corrupted.");
  process.exit(1);
}

const home = os.homedir();

// Install to ALL skill directories — global for every supported tool
const targets = [
  { path: path.join(home, ".claude", "skills"),                label: "~/.claude/skills/" },
  { path: path.join(home, ".opencode", "skills"),              label: "~/.opencode/skills/" },
  { path: path.join(home, ".config", "opencode", "skills"),    label: "~/.config/opencode/skills/" },
  { path: path.join(home, ".agents", "skills"),                label: "~/.agents/skills/" },
];

log(`  Installing ${c.bold}exploit-research${c.reset} skill globally...\n`);

let installed = 0;

for (const target of targets) {
  const dest = path.join(target.path, skillName);
  try {
    // Remove existing installation if present
    if (fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true, force: true });
    }

    copyDirSync(skillSrc, dest);
    const fileCount = countFiles(dest);
    success(`${c.bold}${target.label}${c.reset} ${c.dim}(${fileCount} files)${c.reset}`);
    installed++;
  } catch (err) {
    warn(`Skipped ${target.label}: ${c.dim}${err.message}${c.reset}`);
  }
}

log("");

if (installed > 0) {
  log(`${c.bold}${c.green}  Done!${c.reset} Installed to ${installed} locations.\n`);
  log(`  ${c.bold}How to use:${c.reset}`);
  log(`  ${c.dim}1.${c.reset} Open ${c.cyan}Claude Code${c.reset} or ${c.cyan}OpenCode${c.reset} in any project`);
  log(`  ${c.dim}2.${c.reset} Type ${c.cyan}/skills${c.reset} to see the skill`);
  log(`  ${c.dim}3.${c.reset} Ask: ${c.white}"audit this repo"${c.reset} or ${c.white}"find vulnerabilities"${c.reset}`);
  log("");
} else {
  error("Installation failed. Please check permissions and try again.");
  process.exit(1);
}
