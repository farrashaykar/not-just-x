import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const readmes = ["README.md", "README.id.md", "README.ms.md", "README.es.md", "README.ja.md", "README.zh.md"];
test("every README medium table lists every core and sub-medium from the manifest", () => {
  for (const f of readmes) {
    const text = readFileSync(join(ROOT, f), "utf8");
    assert.ok(text.includes("references/core.md"), `${f}: universal core missing`);
    assert.ok(text.includes("references/manifest.json"), `${f}: manifest missing`);
    for (const [id, d] of Object.entries(manifest.domains)) {
      assert.ok(text.includes(`skills/not-just-x/references/${d.core}`), `${f}: ${id} core missing`);
      for (const [sub, s] of Object.entries(d.subs)) assert.ok(text.includes(`skills/not-just-x/references/${s.file}`), `${f}: ${id}/${sub} missing`);
    }
    assert.ok(!/\| (?:Medium|Medio|媒介|メディア) \|[^\n]*\| Core \|/.test(text), `${f}: separate Core column should stay merged into Medium`);
    assert.ok(!text.includes("<details"), `${f}: <details> hides important sections; keep them visible`);
  }
});
test("README badges use current live endpoints and every internal badge anchor matches its localized heading", () => {
  const anchors = {
    "README.md": "#what-it-handles",
    "README.id.md": "#yang-ditangani",
    "README.ms.md": "#apa-yang-ditangani",
    "README.es.md": "#qué-cubre",
    "README.ja.md": "#対応メディア",
    "README.zh.md": "#适用媒介",
  };
  const current = [
    "https://img.shields.io/badge/languages-EN%20%7C%20ID%20ready%20%7C%20beta%3A%20ZH%20JA%20KO%20FR-7c3aed.svg",
    "https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml/badge.svg",
    "https://img.shields.io/github/v/release/adramelech-labs/not-just-x?label=version&color=0f172a",
    "https://img.shields.io/badge/license-Apache--2.0-blue.svg",
    "https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg",
    "https://toolindex.org/badges/not-just-x.svg",
  ];
  const stale = [
    "Upstar-%235%20Agent%20skills%20this%20week",
    "upstar.dev/", "trendoday.com/", "skillsdepository.com/", "skills.sh/",
    "skillsdepository.com/badges/scan-a.svg", "December 28, 2026",
  ];
  const slug = (heading) => heading.trim().toLowerCase().replace(/`/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-");
  for (const f of readmes) {
    const text = readFileSync(join(ROOT, f), "utf8");
    for (const url of current) assert.ok(text.includes(url), `${f}: missing current badge ${url}`);
    for (const part of stale) assert.ok(!text.includes(part), `${f}: stale badge text ${part}`);
    assert.ok(text.includes(`<a href="${anchors[f]}"><img src="https://img.shields.io/badge/languages-`), `${f}: language badge anchor`);
    const headings = new Set([...text.matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) => slug(m[1])));
    for (const [, href] of text.matchAll(/<a href="#([^"]+)"/g)) assert.ok(headings.has(decodeURIComponent(href)), `${f}: broken anchor #${href}`);
  }
});
test("every README keeps the evaluation overview with current test count and links", () => {
  const tests = readFileSync(join(ROOT, "tests/references.test.mjs"), "utf8").length; // read to ensure exists
  assert.ok(tests > 0);
  for (const f of readmes) {
    const text = readFileSync(join(ROOT, f), "utf8");
    for (const link of ["docs/MODELS.md", "evals/compare/RESULTS.md", "evals/detectors/README.md", "experiments/README.md", "docs/ACTION.md", "docs/MCP.md"]) assert.ok(text.includes(link), `${f}: missing ${link}`);
    assert.match(text, /454/);
  }
});
test("every README links the docs and project links page beside the playground", () => {
  for (const f of readmes) {
    const text = readFileSync(join(ROOT, f), "utf8");
    assert.ok(text.includes("https://adramelech-labs.github.io/not-just-x/site/index.html"), `${f}: site links page missing`);
  }
});
test("the no-Node onboarding, brand-voice template and workflow kit link stay wired", () => {
  const template = readFileSync(join(ROOT, "examples/brand-voice-template.md"), "utf8");
  for (const part of ["Brand voice template", "Sample 1", "Sample 2", "What the edit must guard", "Copy-paste prompt"]) assert.ok(template.includes(part), `template missing ${part}`);
  for (const f of readmes) {
    const text = readFileSync(join(ROOT, f), "utf8");
    assert.ok(text.includes("examples/brand-voice-template.md"), `${f}: brand voice template link missing`);
    assert.ok(text.includes("https://github.com/farrashaykar/content-agent-kit"), `${f}: workflow kit link missing`);
    assert.ok(text.includes("skills/not-just-x/SKILL.md"), `${f}: no-Node SKILL.md link missing`);
  }
});
