import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const ROOT = join(import.meta.dirname, "..");
const SLOP = join(ROOT, "skills/not-just-x/scripts/slop.mjs"), CHECK = join(ROOT, "skills/not-just-x/scripts/check.mjs");
const run = (script, args, opts = {}) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8", ...opts });
const BAD = "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer.";
const dir = mkdtempSync(join(tmpdir(), "njx-ruleset-"));
const file = (name, text) => { writeFileSync(join(dir, name), text); return join(dir, name); };
test.after(() => rmSync(dir, { recursive: true, force: true }));

test("--only, --rules and --skip choose a subset and report rule frequencies", () => {
  const bad = file("bad.md", BAD);
  const full = JSON.parse(run(SLOP, [bad, "--json"]).stdout);
  assert.ok(full.features["en-contrast-frame"] > 0 && full.features["en-inflated-words"] > 0, "fixture should hit several rules");
  assert.ok(full.ruleHits.length >= 2, "ruleHits lists every fired rule");
  assert.ok(full.ruleHits.every((h) => h.id && h.count > 0 && h.strength >= 1 && typeof h.scored === "boolean"));
  assert.deepEqual(full.ruleHits.map((h) => h.count), [...full.ruleHits.map((h) => h.count)].sort((a, b) => b - a), "sorted by count");

  const only = JSON.parse(run(SLOP, [bad, "--json", "--only", "en-contrast-frame"]).stdout);
  assert.deepEqual(Object.keys(only.features), ["en-contrast-frame"]);
  assert.ok(only.findings.every((f) => f.rule === "en-contrast-frame"));
  assert.deepEqual(only.selection, { only: ["en-contrast-frame"], skip: [] });
  assert.ok(only.score <= full.score, "a subset cannot add findings, so its score should not exceed the full score");
  assert.equal(only.ruleHits[0].id, "en-contrast-frame");

  const alias = JSON.parse(run(SLOP, [bad, "--json", "--rules", "en-contrast-frame"]).stdout);
  assert.deepEqual(alias.features, only.features);

  const skip = JSON.parse(run(SLOP, [bad, "--json", "--skip", "en-contrast-frame,en-stock-opening"]).stdout);
  assert.equal(skip.features["en-contrast-frame"], undefined);
  assert.equal(skip.features["en-stock-opening"], undefined);
  assert.ok(skip.features["en-inflated-words"] > 0);
  assert.deepEqual(skip.selection, { only: [], skip: ["en-contrast-frame", "en-stock-opening"] });

  const prefixed = JSON.parse(run(SLOP, [bad, "--json", "--only", "en-*", "--skip", "en-inflated-words"]).stdout);
  assert.ok(Object.keys(prefixed.features).every((id) => id.startsWith("en-")));
  assert.equal(prefixed.features["en-inflated-words"], undefined);

  const human = run(SLOP, [bad, "--only", "en-contrast-frame"]);
  assert.equal(human.status, 0, human.stderr);
  assert.match(human.stdout, /^slop score \d+ of 100/);
  assert.match(human.stdout, /Rules limited: only en-contrast-frame\. The score counts only these rules\./);

  const unknown = run(SLOP, [bad, "--only", "en-nope"]);
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown rule selector in only: en-nope/);
  const empty = run(SLOP, [bad, "--only", "en-*", "--skip", "en-*"]);
  assert.equal(empty.status, 1);
  assert.match(empty.stderr, /leave no rules/);
  const missing = run(SLOP, [bad, "--only"]);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Missing value for --only/);
});

test("presets pick a mode by job name and --list-rules shows the applicable pack", () => {
  const bad = file("preset-bad.md", BAD);
  assert.equal(JSON.parse(run(SLOP, [bad, "--json", "--preset", "caption"]).stdout).mode, "content");
  assert.equal(JSON.parse(run(SLOP, [bad, "--json", "--preset", "paper"]).stdout).mode, "academic");
  assert.equal(JSON.parse(run(SLOP, [bad, "--json", "--preset", "code-comment"]).stdout).mode, "code");
  assert.equal(run(SLOP, [bad, "--preset", "poem"]).status, 1);
  const both = run(SLOP, [bad, "--mode", "product", "--preset", "caption"]);
  assert.equal(both.status, 1);
  assert.match(both.stderr, /Use either --mode or --preset/);

  const list = run(SLOP, ["--list-rules", "--preset", "paper", "--lang", "en"]);
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /^\d+ of 185 rules apply to academic mode for en \(paper preset\)/);
  assert.match(list.stdout, /en-academic-cliche/);
  assert.doesNotMatch(list.stdout, /en-comment-narration/);
  const j = JSON.parse(run(SLOP, ["--list-rules", "--preset", "paper", "--lang", "en", "--json"]).stdout);
  assert.equal(j.mode, "academic");
  assert.equal(j.preset, "paper");
  assert.equal(j.rules.length, 32);
  assert.ok(j.rules.every((r) => ["shared", "en"].includes(r.language)));
  assert.ok(j.rules.every((r) => (r.onlyIn === null || r.onlyIn.includes("academic")) && !r.notIn.includes("academic")));
  assert.ok(j.rules.some((r) => r.id === "en-academic-cliche"));
  assert.ok(!j.rules.some((r) => r.id === "en-comment-narration"));
  const general = JSON.parse(run(SLOP, ["--list-rules", "--json"]).stdout);
  assert.equal(general.mode, "general");
  assert.equal(general.total, 185);
});

test(".notjustx.json accepts preset, only and skip, and CLI flags override", () => {
  const cfgDir = mkdtempSync(join(tmpdir(), "njx-ruleset-config-"));
  try {
    writeFileSync(join(cfgDir, "draft.md"), BAD);
    writeFileSync(join(cfgDir, ".notjustx.json"), JSON.stringify({ preset: "caption", only: "en-*", skip: ["en-inflated-words"], failOn: 0 }));
    const slop = run(SLOP, ["draft.md", "--json"], { cwd: cfgDir });
    assert.equal(slop.status, 2);
    const sj = JSON.parse(slop.stdout);
    assert.equal(sj.mode, "content");
    assert.deepEqual(sj.selection, { only: ["en-*"], skip: ["en-inflated-words"] });
    assert.equal(sj.features["en-inflated-words"], undefined);
    const override = JSON.parse(run(SLOP, ["draft.md", "--json", "--only", "en-contrast-frame"], { cwd: cfgDir }).stdout);
    assert.deepEqual(Object.keys(override.features), ["en-contrast-frame"]);
    assert.deepEqual(override.selection, { only: ["en-contrast-frame"], skip: ["en-inflated-words"] });
    const check = run(CHECK, ["draft.md", "--json"], { cwd: cfgDir });
    assert.equal(check.status, 2);
    assert.equal(JSON.parse(check.stdout).mode, "content");

    writeFileSync(join(cfgDir, ".notjustx.json"), JSON.stringify({ mode: "product", preset: "caption" }));
    const both = run(SLOP, ["draft.md"], { cwd: cfgDir });
    assert.equal(both.status, 1);
    assert.match(both.stderr, /Use either mode or preset/);
    writeFileSync(join(cfgDir, ".notjustx.json"), JSON.stringify({ preset: "poem" }));
    assert.match(run(CHECK, ["draft.md"], { cwd: cfgDir }).stderr, /Invalid preset/);
    writeFileSync(join(cfgDir, ".notjustx.json"), JSON.stringify({ only: [4] }));
    assert.match(run(SLOP, ["draft.md"], { cwd: cfgDir }).stderr, /Invalid only/);
    writeFileSync(join(cfgDir, ".notjustx.json"), JSON.stringify({ only: "en-nope" }));
    const unknown = run(CHECK, ["draft.md"], { cwd: cfgDir });
    assert.equal(unknown.status, 1);
    assert.match(unknown.stderr, /Unknown rule selector in only: en-nope/);
  } finally {
    rmSync(cfgDir, { recursive: true, force: true });
  }
});

test("the script-only demo stays reproducible without a model", () => {
  const before = join(ROOT, "examples/script-only/before.md"), after = join(ROOT, "examples/script-only/after.md");
  const r = run(CHECK, [before, after, "--preset", "listing", "--fail-on-facts"]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /slop score 85 -> 0/);
  assert.match(r.stdout, /No known pattern left\./);
  assert.match(r.stdout, /Fact gate: passed/);
  const json = JSON.parse(run(CHECK, [before, after, "--preset", "listing", "--json"]).stdout);
  assert.equal(json.facts.changed, 0);
});

test("short texts warn with the right unit for English and Mandarin", () => {
  const en = run(SLOP, [file("short-en.md", "It's not just a tool, it's a mindset.")]);
  assert.match(en.stdout, /unreliable below about 80 words/);
  const zh = run(SLOP, [file("short-zh.md", "这次改版实现了质的飞跃。"), "--lang", "zh"]);
  assert.match(zh.stdout, /unreliable below about 80 characters/);
  assert.match(zh.stdout, /zh-stock-metaphor/);
});

test("check.mjs carries the rule subset through single, comparison and batch JSON", () => {
  const a = file("check-a.md", BAD), b = file("check-b.md", "We sold 40 loaves on Monday."), c = file("check-c.md", "It's not just a tool, it's a mindset. The shop opens at seven.");
  const pairBad = file("check-pair-a.md", `${BAD} We sold 40 loaves on Monday.`);
  const pair = JSON.parse(run(CHECK, [pairBad, b, "--json", "--only", "en-contrast-frame", "--preset", "listing"]).stdout);
  assert.equal(pair.mode, "product");
  assert.deepEqual(Object.keys(pair.before.features), ["en-contrast-frame"]);
  assert.deepEqual(pair.before.selection, { only: ["en-contrast-frame"], skip: [] });
  assert.equal(pair.after.ruleHits.length, 0);
  assert.equal(pair.facts.changed, 0);
  const human = run(CHECK, [pairBad, b, "--only", "en-contrast-frame"]);
  assert.equal(human.status, 0, human.stderr);
  assert.match(human.stdout, /Rules limited: only en-contrast-frame/);
  const batch = JSON.parse(run(CHECK, [a, b, c, "--json", "--skip", "en-inflated-words"]).stdout);
  assert.equal(batch.length, 3);
  assert.ok(batch.every((row) => row.selection.skip[0] === "en-inflated-words" && row.features["en-inflated-words"] === undefined));
  assert.ok(batch[0].ruleHits.length > 0);
});
