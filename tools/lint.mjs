#!/usr/bin/env node
// Zero-dependency repository checks that sit beside the tests: syntax, JSON/JSONL, versions, public-doc rules.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const posix = (p) => p.split(sep).join("/");
const skip = new Set([".git", "node_modules", "evals/results", "data/cache", "docs/assets/logo-options"]);
const problems = [];
let scripts = 0, jsonFiles = 0, dataRows = 0, docs = 0;

function walk(dir, test, out = []) {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name), rel = posix(relative(ROOT, full));
    if (skip.has(rel) || skip.has(e.name)) continue;
    if (e.isDirectory()) walk(full, test, out);
    else if (test(full)) out.push(full);
  }
  return out;
}
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

// 1. Node syntax
for (const dir of ["skills", "tools", "tests", "evals", "experiments"]) {
  for (const file of walk(join(ROOT, dir), (f) => f.endsWith(".mjs"))) {
    scripts++;
    try { execFileSync(process.execPath, ["--check", file], { stdio: "pipe" }); }
    catch (e) { problems.push(`${posix(relative(ROOT, file))}: syntax error (${String(e.stderr).split(/\r?\n/).find(Boolean) ?? e.message})`); }
  }
}

// 2. JSON and JSONL parse, no replacement characters
for (const file of walk(ROOT, (f) => f.endsWith(".json"))) {
  jsonFiles++;
  try { JSON.parse(readFileSync(file, "utf8")); }
  catch (e) { problems.push(`${posix(relative(ROOT, file))}: invalid JSON (${e.message})`); }
}
for (const file of walk(join(ROOT, "data/texts"), (f) => f.endsWith(".jsonl"))) {
  const rel = posix(relative(ROOT, file));
  for (const [i, line] of readFileSync(file, "utf8").split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    dataRows++;
    try { const row = JSON.parse(line); if (typeof row.text === "string" && row.text.includes("\uFFFD")) problems.push(`${rel}:${i + 1}: replacement character`); }
    catch (e) { problems.push(`${rel}:${i + 1}: invalid JSONL (${e.message})`); }
  }
}

// 3. Version files and README badges agree
const version = JSON.parse(read("package.json")).version;
const expectVersion = [
  [".claude-plugin/plugin.json", (s) => JSON.parse(s).version],
  ["CITATION.cff", (s) => s.match(/^version:\s*(\S+)/m)?.[1]],
  ["skills/not-just-x/VERSION", (s) => s.trim()],
  ["tools/mcp-server.mjs", (s) => s.match(/const VERSION = "([^"]+)"/)?.[1]],
  [".github/ISSUE_TEMPLATE/bug.yml", (s) => s.match(/placeholder: "([^"]+) or commit hash"/)?.[1]],
  ["docs/ACTION.md", (s) => s.match(/not-just-x@v(\d+\.\d+\.\d+)/)?.[1]],
];
for (const [file, get] of expectVersion) {
  const got = existsSync(join(ROOT, file)) ? get(read(file)) : undefined;
  if (got !== version) problems.push(`${file}: version ${got ?? "(missing)"} does not match package.json ${version}`);
}
for (const file of readdirSync(ROOT).filter((f) => /^README(?:\.[\w-]+)?\.md$/.test(f))) {
  const text = read(file);
  // A README may keep the version badge static or use the dynamic GitHub latest-release badge.
  if (!text.includes(`version-${version}-`) && !text.includes("img.shields.io/github/v/release/adramelech-labs/not-just-x")) problems.push(`${file}: version badge is not ${version} and has no dynamic release badge`);
}

// 4. Public documentation rules: no provider or gateway names, READMEs have no em dashes or dash-bullet lists
const publicDocs = [
  ...readdirSync(ROOT).filter((f) => /^README(?:\.[\w-]+)?\.md$/.test(f)),
  "CONTRIBUTING.md", "SECURITY.md", "CHANGELOG.md", "CITATION.cff", "action.yml", "data/README.md", "evals/README.md", "evals/compare/README.md", "evals/detectors/README.md",
  ...walk(join(ROOT, "docs"), (f) => f.endsWith(".md")).map((f) => posix(relative(ROOT, f))),
  ...walk(join(ROOT, "skills/not-just-x"), (f) => f.endsWith(".md")).map((f) => posix(relative(ROOT, f))),
  ...walk(join(ROOT, "experiments"), (f) => f.endsWith("README.md")).map((f) => posix(relative(ROOT, f))),
];
const banned = /\b(?:Coding Portal|Vercel|Token Pass|OpenRouter|MecutinAI)\b/i;
for (const rel of [...new Set(publicDocs)]) {
  const file = join(ROOT, rel);
  if (!existsSync(file)) continue;
  const text = readFileSync(file, "utf8");
  docs++;
  const hit = text.match(banned);
  if (hit) problems.push(`${rel}: names a provider or gateway (${hit[0]})`);
  if (text.includes("\uFFFD")) problems.push(`${rel}: replacement character`);
  if (/^README(?:\.[\w-]+)?\.md$/.test(rel)) {
    if (text.includes("—")) problems.push(`${rel}: em dash in README`);
    let fence = false;
    for (const [i, line] of text.split(/\r?\n/).entries()) {
      if (line.trimStart().startsWith("```")) fence = !fence;
      else if (!fence && /^\s*- /.test(line)) problems.push(`${rel}:${i + 1}: dash-bullet list in README`);
    }
  }
}

if (problems.length) {
  for (const p of problems) console.error(p);
  console.error(`lint failed: ${problems.length} problem${problems.length === 1 ? "" : "s"}`);
  process.exit(1);
}
console.log(`lint ok: ${scripts} scripts, ${jsonFiles} json files, ${dataRows} data rows, ${docs} public docs, version ${version}`);
