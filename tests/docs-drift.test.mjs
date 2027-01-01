import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { CONFIG_KEYS } from "../skills/not-just-x/scripts/config.mjs";
import { RULES } from "../skills/not-just-x/scripts/slop.mjs";

const ROOT = join(import.meta.dirname, ".."), read = (file) => readFileSync(join(ROOT, file), "utf8");

test("every manifest domain and sub-medium is named in SKILL.md", () => {
  const manifest = JSON.parse(read("skills/not-just-x/references/manifest.json")), skill = read("skills/not-just-x/SKILL.md");
  for (const [domain, value] of Object.entries(manifest.domains)) {
    assert.ok(skill.includes(`\`${domain}\``), `SKILL.md is missing domain ${domain}`);
    for (const sub of Object.keys(value.subs)) assert.ok(skill.includes(`\`${sub}\``), `SKILL.md is missing sub-medium ${domain}/${sub}`);
  }
});

test("public docs do not regress to stale 61-case, 22-run or weight claims", () => {
  for (const file of ["README.md", "README.id.md", "README.ms.md", "README.es.md", "README.ja.md", "README.zh.md"]) {
    const text = read(file);
    assert.doesNotMatch(text, /96% (?:to|sampai|hingga|a|〜|到) 100%/, `${file}: stale 61-case headline remains`);
    assert.doesNotMatch(text, /four drafts each|empat draf masing-masing|quatre brouillons chacun|cuatro borradores cada/, `${file}: stale draft count wording remains`);
  }
  for (const file of ["docs/MODELS.md", "docs/ROADMAP.md", "CHANGELOG.md", "docs/AUTONOMOUS-PLAN.md"]) {
    assert.doesNotMatch(read(file), /39 failed checks across 22 runs/, `${file}: wrong 22-run total remains`);
  }
  assert.match(read("docs/MODELS.md"), /39 failed checks across 20 runs/);
  assert.doesNotMatch(read("docs/BENCHMARKS.md"), /All four beta packs have fitted weights/);
  assert.match(read("docs/BENCHMARKS.md"), /84 of the 185 rule ids/);
});

test("config keys, rule counts and backlog IDs stay aligned with the docs", () => {
  const rulesDoc = read("docs/RULES.md"), arch = read("docs/ARCHITECTURE.md"), audit = read("docs/AUDIT.md"), roadmap = read("docs/ROADMAP.md");
  for (const key of CONFIG_KEYS) {
    assert.ok(rulesDoc.includes(`\`${key}\``), `docs/RULES.md is missing config key ${key}`);
    assert.ok(arch.split("\n").find((line) => line.includes("config.mjs")).includes(key), `docs/ARCHITECTURE.md is missing config key ${key}`);
  }
  const counts = { shared: RULES.filter((r) => !r.lang).length, en: RULES.filter((r) => r.lang === "en").length, id: RULES.filter((r) => r.lang === "id").length, zh: RULES.filter((r) => r.lang === "zh").length, ja: RULES.filter((r) => r.lang === "ja").length, ko: RULES.filter((r) => r.lang === "ko").length, fr: RULES.filter((r) => r.lang === "fr").length };
  assert.equal(RULES.length, 185);
  assert.deepEqual(counts, { shared: 19, en: 44, id: 35, zh: 36, ja: 17, ko: 17, fr: 17 });
  assert.match(rulesDoc, /185 rules: 19 shared, 44 English, 35 Indonesian, 36 Mandarin and 17 each for beta Japanese, Korean and French/);
  assert.match(audit, /185 rules \(19 shared, 44 English, 35 Indonesian, 36 Mandarin, 17 Japanese, 17 Korean, 17 French\)/);
  for (const id of ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "B1", "B2", "B3", "B4", "B5", "B6", "B7", "C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10", "D1", "D2", "D3", "D4", "D5", "E1", "E2"]) {
    assert.ok(roadmap.includes(`| ${id} |`), `docs/ROADMAP.md backlog register is missing ${id}`);
  }
});
