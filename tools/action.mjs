#!/usr/bin/env node
// Checks docs, UI strings and prose with the deterministic not-just-x rules. Used by action.yml and local pre-commit hooks.
//   node tools/action.mjs --fail-on 60 docs/*.md
//   node tools/action.mjs --fact-gate --allow-facts "40 loaves,18 April" docs/*.md
//   node tools/action.mjs [--mode content] [--fail-on 0..100] [files...]
// With no file arguments it reads INPUT_FILES (one per line), or files changed in the GitHub event when BASE_SHA/HEAD_SHA are set.
// Fact gate compares each file with its version at BASE_SHA (or HEAD~1) and exits 3 on a fact change outside allow-facts.
// Add --strict-facts (INPUT_STRICT_FACTS=true) to block check-level items too.
// Exit codes: 0 clean or below threshold, 1 usage or file error, 2 a scored file reached the fail-on threshold, 3 fact gate blocked a change.
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";
import { CODE_FILES, MODES, inspect, resolveSelection } from "../skills/not-just-x/scripts/slop.mjs";
import { LANGUAGES, PRESETS, parseSelectors } from "../skills/not-just-x/scripts/config.mjs";
import { compare, allowFact } from "../skills/not-just-x/scripts/facts.mjs";

const ROOT = process.cwd();
const TEXT_EXT = new Set([".md", ".mdx", ".markdown", ".txt", ".rst", ".adoc", ".html", ".htm", ".css", ".scss", ".json", ".yml", ".yaml", ".toml", ".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".py", ".rb", ".go", ".rs", ".java", ".kt", ".php", ".sh", ".bash", ".ps1", ".sql"]);
const SKIP_DIRS = new Set([".git", "node_modules", "dist", "build", ".next", "coverage", ".venv", "venv", "__pycache__"]);
const posix = (p) => p.split(sep).join("/");
const esc = (s) => String(s).replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");

function usage(message) {
  if (message) console.error(message);
  console.error(`Usage: node tools/action.mjs [--mode ${MODES.join("|")}] [--preset ${Object.keys(PRESETS).join("|")}] [--lang ${LANGUAGES.join("|")}] [--fail-on 0..100] [--fact-gate] [--strict-facts] [--allow-facts list] [--only ids] [--skip ids] [files or globs...]`);
  process.exit(1);
}

let mode = "", preset = "", lang = "", failRaw = "", onlyRaw = "", skipRaw = "", allowRaw = "", cliFiles = [], sawFail = false, factGate = false, strictFacts = false;
const argv = process.argv.slice(2);
let i = 0;
const value = (flag) => { const v = argv[++i]; if (v === undefined) usage(`Missing value for ${flag}`); return v; };
for (; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--mode") mode = value("--mode");
  else if (a === "--preset") preset = value("--preset");
  else if (a === "--lang") lang = value("--lang");
  else if (a === "--only" || a === "--rules") onlyRaw = value(a);
  else if (a === "--skip") skipRaw = value("--skip");
  else if (a === "--allow-facts") allowRaw = value("--allow-facts");
  else if (a === "--fact-gate") factGate = true;
  else if (a === "--strict-facts") strictFacts = true;
  else if (a === "--fail-on") { failRaw = value("--fail-on"); sawFail = true; }
  else if (a === "--help" || a === "-h") usage();
  else if (a.startsWith("--")) usage(`Unknown flag: ${a}`);
  else cliFiles.push(a);
}
if (!mode && process.env.INPUT_MODE) mode = process.env.INPUT_MODE.trim();
if (!preset && process.env.INPUT_PRESET) preset = process.env.INPUT_PRESET.trim();
if (!lang && process.env.INPUT_LANG) lang = process.env.INPUT_LANG.trim();
if (!onlyRaw && process.env.INPUT_ONLY) onlyRaw = process.env.INPUT_ONLY.trim();
if (!skipRaw && process.env.INPUT_SKIP) skipRaw = process.env.INPUT_SKIP.trim();
if (!allowRaw && process.env.INPUT_ALLOW_FACTS) allowRaw = process.env.INPUT_ALLOW_FACTS.trim();
if (!factGate && /^(?:1|true|yes)$/i.test((process.env.INPUT_FACT_GATE ?? "").trim())) factGate = true;
if (!strictFacts && /^(?:1|true|yes)$/i.test((process.env.INPUT_STRICT_FACTS ?? "").trim())) strictFacts = true;
if (!sawFail && process.env.INPUT_FAIL_ON !== undefined) failRaw = process.env.INPUT_FAIL_ON.trim();
const allowFacts = parseSelectors(allowRaw).map((x) => x.toLowerCase());
if (mode && preset) usage("Use either --mode or --preset, not both");
if (mode && !MODES.includes(mode)) usage(`Unknown mode: ${mode}`);
if (preset && !(preset in PRESETS)) usage(`Unknown preset: ${preset}`);
if (preset) mode = PRESETS[preset].mode;
if (lang && !LANGUAGES.includes(lang)) usage(`Unknown language: ${lang}`);
if (!seenFailValue(failRaw) && failRaw !== "") usage(`--fail-on must be 0..100, got: ${failRaw}`);
function seenFailValue(v) { if (v === "") return true; const n = Number(v); return Number.isFinite(n) && n >= 0 && n <= 100; }
const failOn = failRaw === "" ? null : Number(failRaw);
let only, skip;
try { ({ only, skip } = resolveSelection({ only: onlyRaw || undefined, skip: skipRaw || undefined })); } catch (e) { usage(e.message); }

function walk(dir, out) {
  let entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(full, out); }
    else if (e.isFile()) {
      const ext = extname(e.name).toLowerCase();
      if (TEXT_EXT.has(ext) || (ext === "" && /^(?:README|LICENSE|CHANGELOG|NOTICE|AUTHORS)$/i.test(e.name))) out.push(full);
    }
  }
}
function globToRegExp(glob) {
  let s = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "*" && glob[i + 1] === "*") { s += glob[i + 2] === "/" ? "(?:.*/)?" : ".*"; if (glob[i + 2] === "/") i++; i++; }
    else if (c === "*") s += "[^/]*";
    else if (c === "?") s += "[^/]";
    else s += /[\\^$+.()|{}[\]]/.test(c) ? `\\${c}` : c;
  }
  return new RegExp(`^${s}$`);
}
function expand(pattern) {
  const p = pattern.replace(/\\/g, "/").replace(/^\.\//, ""), out = [];
  if (!/[*?]/.test(p)) {
    const full = resolve(ROOT, p);
    if (!existsSync(full)) return null;
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
    return out;
  }
  const before = p.split(/[*?]/)[0], base = before.includes("/") ? before.slice(0, before.lastIndexOf("/")) : "";
  const baseDir = resolve(ROOT, base || ".");
  if (!existsSync(baseDir)) return [];
  const re = globToRegExp(p), all = [];
  walk(baseDir, all);
  for (const f of all) if (re.test(posix(relative(ROOT, f)))) out.push(f);
  return out;
}
function git(args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
}
function changedFiles() {
  const base = (process.env.BASE_SHA ?? "").trim(), head = (process.env.HEAD_SHA ?? "").trim() || "HEAD";
  if (base && !/^0+$/.test(base)) {
    try { return git(["diff", "--name-only", "--diff-filter=ACMR", `${base}...${head}`]); }
    catch { try { return git(["diff", "--name-only", "--diff-filter=ACMR", base, head]); } catch {} }
  }
  try { return git(["diff", "--name-only", "--diff-filter=ACMR", "HEAD~1", "HEAD"]); }
  catch { try { return git(["diff", "--name-only", "--diff-filter=ACMR", "HEAD"]); } catch { return []; } }
}

let patterns = cliFiles;
if (!patterns.length && process.env.INPUT_FILES) patterns = process.env.INPUT_FILES.split(/[\r\n,]+/).map((x) => x.trim()).filter(Boolean);
let files = [];
if (patterns.length) {
  for (const pat of patterns) {
    const found = expand(pat);
    if (found === null) { console.error(`not-just-x: not found: ${pat}`); process.exit(1); }
    files.push(...found);
  }
} else {
  files = changedFiles().map((p) => resolve(ROOT, p));
}
files = [...new Set(files)].sort();
if (!files.length) {
  console.log("not-just-x: no matching text files. Pass files or a glob, or check it out with git history.");
  process.exit(0);
}

let failed = false, factsFailed = false, gateChecked = 0, gateBlockedFiles = 0, checked = 0, skipped = 0;
const baseRefRaw = (process.env.BASE_SHA ?? "").trim(), baseRef = baseRefRaw && !/^0+$/.test(baseRefRaw) ? baseRefRaw : "HEAD~1";
const summary = ["## not-just-x check", "", "| File | Mode | Score | Findings |", "|---|---|---|---|"];
for (const file of files) {
  const rel = posix(relative(ROOT, file)) || file;
  let text;
  try {
    if (statSync(file).size > 2_000_000) { console.log(`${rel}: skipped (larger than 2 MB)`); skipped++; continue; }
    text = readFileSync(file, "utf8");
  } catch (e) { console.error(`not-just-x: cannot read ${rel}: ${e.message}`); process.exitCode = 1; continue; }
  if (text.includes("\u0000")) { console.log(`${rel}: skipped (binary)`); skipped++; continue; }
  const ext = extname(file).toLowerCase(), fileMode = mode || (CODE_FILES.has(ext) ? "code" : "general");
  const r = inspect(text, { file: rel, mode: fileMode, lang: lang || undefined, only, skip });
  checked++;
  const scoreText = r.score == null ? "-" : String(r.score);
  summary.push(`| \`${rel}\` | ${fileMode} | ${scoreText} | ${r.findings.length} |`);
  console.log(`${rel}: ${r.score == null ? `findings ${r.findings.length}` : `slop score ${r.score} of 100`} (${r.words} words, ${r.language}, ${fileMode} mode)`);
  const hit = failOn !== null && r.score != null && r.score >= failOn;
  if (hit) failed = true;
  for (const f of r.findings.slice(0, 20)) {
    const level = hit ? "error" : "warning";
    console.log(`::${level} file=${esc(rel)},line=${f.line ?? 1}::${esc(`${f.rule}: ${f.why} ${f.fix}`)}`);
    console.log(`  ${f.line ? `line ${f.line}: ` : ""}${f.rule}: ${f.why} ${f.fix}${f.quote ? ` (${JSON.stringify(f.quote)})` : ""}`);
  }
  if (r.findings.length > 20) console.log(`  ... ${r.findings.length - 20} more findings`);
  if (factGate) {
    let baseText = null;
    try { baseText = execFileSync("git", ["show", `${baseRef}:${rel}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch {}
    if (baseText === null) console.log(`${rel}: fact gate skipped (no base version in ${baseRef})`);
    else {
      gateChecked++;
      const facts = compare(baseText, text);
      const gated = facts.items.filter((x) => x.level === "changed" || strictFacts);
      const blocked = gated.filter((x) => !allowFact(x, allowFacts, baseText, text));
      if (blocked.length) {
        factsFailed = true; gateBlockedFiles++;
        console.log(`::error file=${esc(rel)}::fact gate blocked ${blocked.length} fact change${blocked.length === 1 ? "" : "s"} outside allow-facts`);
        for (const x of blocked) console.log(`  [${x.level}] ${x.message}: ${[x.from, x.to].filter((v) => v !== undefined).map((v) => JSON.stringify(String(v).length > 90 ? `${String(v).slice(0, 87)}...` : v)).join(" -> ")}`);
      } else if (gated.length) console.log(`${rel}: fact gate passed with ${gated.length} allowed change${gated.length === 1 ? "" : "s"}`);
    }
  }
}
summary.push("", `${checked} file${checked === 1 ? "" : "s"} checked, ${skipped} skipped.` + (failOn !== null ? ` Threshold: ${failOn}.` : "") + (factGate ? ` Fact gate: ${gateChecked} compared against ${baseRef}, ${gateBlockedFiles} blocked.` : ""));
if (process.env.GITHUB_STEP_SUMMARY) { try { appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join("\n") + "\n"); } catch {} }
if (factsFailed) { console.error("not-just-x: fact gate blocked fact changes outside allow-facts."); process.exitCode = 3; }
else if (failed) { console.error(`not-just-x: at least one file reached the score threshold ${failOn}.`); process.exitCode = 2; }
