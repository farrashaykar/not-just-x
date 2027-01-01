import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { inspectFormat } from "../skills/not-just-x/scripts/format.mjs";
import { classifyText, curateRows } from "../tools/social-curate.mjs";
import { armsFor, hasFact, loadArms, loadTasks, modelSpec, opencodeDefaultModel, promptFor, versionOf } from "../evals/compare/run.mjs";
import { judgeGraders } from "../evals/run.mjs";

const ROOT = join(import.meta.dirname, ".."), run = (script, args, opts = {}) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8", ...opts });
const REPRO = join(ROOT, "skills/not-just-x/scripts/repro.mjs"), FORMAT = join(ROOT, "skills/not-just-x/scripts/format.mjs");
const CHECKSUMS = join(ROOT, "tools/checksums.mjs"), SOCIAL = join(ROOT, "tools/social-curate.mjs"), SUMMARY = join(ROOT, "evals/summary.mjs");

test("repro human output covers single files, code mode, redaction and changed facts", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-repro-human-"));
  try {
    const before = join(dir, "draft.md"), after = join(dir, "after.md"), css = join(dir, "style.css");
    writeFileSync(before, "We sold 40 loaves on Monday. It's not just a shop, it's a movement. Contact ana@example.com.\n");
    writeFileSync(after, "We sold 45 loaves on Monday.\n");
    writeFileSync(css, "body { font-size: 12px; }\n");
    const single = run(REPRO, [before]);
    assert.equal(single.status, 0, single.stderr);
    assert.match(single.stdout, /repro: .*draft\.md/);
    assert.match(single.stdout, /slop score \d+ of 100|findings?/);
    assert.match(single.stdout, /rule hits:|timing: inspect/);
    const code = run(REPRO, [css]);
    assert.equal(code.status, 0, code.stderr);
    assert.match(code.stdout, /findings?/);
    const redacted = run(REPRO, [before, "--redact"]);
    assert.equal(redacted.status, 0, redacted.stderr);
    assert.ok(!redacted.stdout.includes("ana@example.com"));
    const changed = run(REPRO, [before, after]);
    assert.equal(changed.status, 0, changed.stderr);
    assert.match(changed.stdout, /facts: \d+ changed/);
    assert.match(changed.stdout, /number is gone or altered: "40"/);
    assert.match(changed.stdout, /number was not in the original: "45"/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("format unit conversions, CSS edge blocks, HTML edges and CLI errors", () => {
  for (const [value, expected] of [["2cm", null], ["1in", null], ["72pt", null], ["96px", null], ["5mm", "format-cramped-margin"]]) {
    const rules = inspectFormat(`@page { margin: ${value}; }`, { file: "page.css" }).findings.map((f) => f.rule);
    if (expected) assert.ok(rules.includes(expected), value);
    else assert.deepEqual(rules, [], value);
  }
  const edge = inspectFormat(`@font-face { font-family: A; } @keyframes x { from { opacity: 0; } } @media (min-width: 1px) { p { font-size: 10px; } } h1 { font-size: 10px; } .note { font-size: 11px; } body { max-width: 901px; line-height: 110%; }`, { file: "edge.css" });
  assert.ok(edge.findings.some((f) => f.rule === "format-tiny-text"));
  assert.ok(edge.findings.some((f) => f.rule === "format-wide-measure"));
  assert.ok(edge.findings.some((f) => f.rule === "format-tight-leading"));
  const html = inspectFormat(`<style>@page { margin: 5mm; } body { font-size: 10px; }</style><div style="line-height: 1.1"></div><font size=2>x</font>`, { file: "page.html" });
  assert.ok(html.findings.some((f) => f.rule === "format-tiny-text"));
  assert.ok(html.findings.some((f) => f.rule === "format-tight-leading"));
  const noArgs = run(FORMAT, []);
  assert.equal(noArgs.status, 1); assert.match(noArgs.stderr, /Usage/);
  const missing = run(FORMAT, [join(tmpdir(), "njx-format-nope.css")]);
  assert.equal(missing.status, 1); assert.match(missing.stderr, /file not found/);
  const unsupported = run(FORMAT, [join(ROOT, "README.md")]);
  assert.equal(unsupported.status, 1); assert.match(unsupported.stderr, /reads \.css, \.html and \.svg/);
});

test("format CLI handles multiple files, redaction and the fail gate", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-format-multi-"));
  try {
    const good = join(dir, "good.css"), bad = join(dir, "bad.css");
    writeFileSync(good, "body { font-size: 16px; line-height: 1.5; }\n");
    writeFileSync(bad, "body { font-size: 10px; }\n");
    const json = run(FORMAT, [good, bad, "--json", "--redact"]);
    assert.equal(json.status, 0, json.stderr);
    assert.equal(JSON.parse(json.stdout).length, 2);
    const human = run(FORMAT, [bad, "--redact"]);
    assert.equal(human.status, 0, human.stderr);
    assert.match(human.stdout, /typography finding/);
    const failed = run(FORMAT, [bad, "--fail"]);
    assert.equal(failed.status, 2);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("checksums CLI reports missing, changed and extra files in a temporary root", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-checksums-cli-"));
  try {
    mkdirSync(join(dir, "tools"), { recursive: true }); mkdirSync(join(dir, "data", "cache"), { recursive: true });
    cpSync(CHECKSUMS, join(dir, "tools", "checksums.mjs"));
    writeFileSync(join(dir, "data", "a.txt"), "alpha\n"); writeFileSync(join(dir, "data", "cache", "skip.txt"), "ignored\n");
    const script = join(dir, "tools", "checksums.mjs");
    const missing = run(script, [], { cwd: dir });
    assert.equal(missing.status, 1); assert.match(missing.stdout, /not in manifest: data\/a\.txt/);
    const write = run(script, ["--write"], { cwd: dir });
    assert.equal(write.status, 0, write.stderr); assert.match(write.stdout, /1 files hashed/);
    const ok = run(script, [], { cwd: dir });
    assert.equal(ok.status, 0, ok.stderr); assert.match(ok.stdout, /data checksums ok: 1 files/);
    writeFileSync(join(dir, "data", "a.txt"), "changed\n");
    const changed = run(script, [], { cwd: dir });
    assert.equal(changed.status, 1); assert.match(changed.stdout, /changed: data\/a\.txt/);
    writeFileSync(join(dir, "data", "CHECKSUMS.sha256"), readFileSync(join(dir, "data", "CHECKSUMS.sha256"), "utf8") + "deadbeef  data/ghost.txt\n");
    const extra = run(script, [], { cwd: dir });
    assert.equal(extra.status, 1); assert.match(extra.stdout, /missing on disk: data\/ghost\.txt/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("social-curate CLI reads raw files, writes rows, previews and rejects bad input", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-social-cli-"));
  try {
    mkdirSync(join(dir, "data", "texts"), { recursive: true });
    writeFileSync(join(dir, "data", "texts", "existing.jsonl"), JSON.stringify({ text: "Minggu pagi gue bersepeda keliling kota lama" }) + "\n");
    const raw = join(dir, "raw.jsonl"), out = join(dir, "out.jsonl");
    writeFileSync(raw, [
      { text: "Minggu pagi gue bersepeda keliling kota lama" },
      { text: "Pulang kerja naik bus kota lumayan macet tapi tetap seru" },
      { text: "beli kopi terus ngobrol sama barista sampai sore" },
    ].map((r) => JSON.stringify(r)).join("\n") + "\n");
    const preview = run(SOCIAL, ["--in", raw, "--avoid-existing", "--lang", "id", "--genre", "casual", "--licence", "CC-BY-4.0", "--credit", "test", "--ref", "https://example.org", "--min-words", "4", "--max-words", "20"], { cwd: dir });
    assert.equal(preview.status, 0, preview.stderr);
    const pj = JSON.parse(preview.stdout);
    assert.equal(pj.read, 3); assert.equal(pj.duplicates, 1); assert.equal(pj.kept, 2); assert.equal(pj.output, null);
    assert.ok(Array.isArray(pj.preview) && pj.preview.length === 2);
    const written = run(SOCIAL, ["--in", raw, "--out", out, "--avoid-existing", "--lang", "id", "--genre", "casual", "--licence", "CC-BY-4.0", "--credit", "test", "--ref", "https://example.org", "--min-words", "4", "--max-words", "20", "--allow-emoji", "--max-slop", "100"], { cwd: dir });
    assert.equal(written.status, 0, written.stderr);
    assert.equal(readFileSync(out, "utf8").trim().split("\n").length, 2);
    const noInput = run(SOCIAL, [], { cwd: dir });
    assert.equal(noInput.status, 1); assert.match(noInput.stderr, /Usage/);
    const bad = join(dir, "bad.jsonl"); writeFileSync(bad, "{not json}\n");
    const invalid = run(SOCIAL, ["--in", bad], { cwd: dir });
    assert.equal(invalid.status, 1); assert.match(invalid.stderr, /Invalid JSON/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("social-curate filters edge cases and row field fallbacks", () => {
  assert.deepEqual(classifyText("", { minWords: 1 }), ["empty"]);
  assert.ok(classifyText("apa \uFFFD ini", { minWords: 1 }).includes("replacement-char"));
  assert.ok(classifyText("lihat [username] di sini", { minWords: 1 }).includes("placeholder"));
  assert.ok(classifyText("terlalu pendek", {}).includes("too-short"));
  assert.ok(classifyText(Array.from({ length: 45 }, () => "kata").join(" "), {}).includes("too-long"));
  const rows = [
    null, { text: 42 }, { text: "Sudah gue tulis dari kemarin tapi belum dikirim", model: "ai" },
    { text: "Hari ini gue masak nasi goreng buat teman kantor", id: "custom", licence: "MIT", credit: "row credit", ref: "https://row.example", date: "2026-01-01" },
    { text: null, id: "bad" },
  ];
  const out = curateRows(rows, { minWords: 4, maxWords: 20, credit: "fallback", ref: "https://fallback.example" });
  assert.equal(out.stats.rejected["invalid-row"], 3);
  assert.equal(out.stats.rejected["model-not-human"], 1);
  assert.equal(out.rows.length, 1);
  assert.deepEqual({ id: out.rows[0].id, licence: out.rows[0].licence, credit: out.rows[0].credit, ref: out.rows[0].ref, date: out.rows[0].date }, { id: "custom", licence: "MIT", credit: "row credit", ref: "https://row.example", date: "2026-01-01" });
  const fallback = curateRows([{ text: "Hari ini gue masak nasi goreng buat teman kantor", licence: "CC0-1.0" }], { minWords: 4, maxWords: 20, credit: "fallback", ref: "https://fallback.example", date: "2026-02-02" });
  assert.equal(fallback.rows[0].credit, "fallback"); assert.equal(fallback.rows[0].date, "2026-02-02");
});

test("summary CLI prints tables, answers, costs, saves baselines and flags regressions", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-summary-cli-"));
  try {
    const pass = { costUsd: 0.1, durationSeconds: 30, answer: "the answer", graders: [{ name: "used", passed: true }, { name: "keep-1", passed: true, explanation: "ok" }, { name: "judge-1", passed: true, explanation: "ok" }] };
    const base = { runner: "opencode", model: "test-model", judgeModel: "judge-model", costUsd: 0.2, durationSeconds: 120, cases: [{ name: "write-from-notes-en", arms: { with: [pass], without: [{ costUsd: 0.02, durationSeconds: 15, graders: [{ name: "keep-1", passed: false, explanation: "no" }, { name: "judge-1", passed: true, explanation: "ok" }] }] } }] };
    const good = join(dir, "good.json"), saved = join(dir, "base.json"), bad = join(dir, "bad.json"), claude = join(dir, "claude.json");
    writeFileSync(good, JSON.stringify(base));
    const first = run(SUMMARY, [good, "--save", saved]);
    assert.equal(first.status, 0, first.stderr);
    assert.match(first.stdout, /### English/); assert.match(first.stdout, /With the skill/); assert.match(first.stdout, /OpenCode test-model \(judge judge-model\)/);
    const badBase = structuredClone(base); badBase.cases[0].arms.with[0].graders[2].passed = false; badBase.cases[0].arms.with[0].graders[2].explanation = "no date";
    writeFileSync(bad, JSON.stringify(badBase));
    const regression = run(SUMMARY, [bad, "--answers", "--against", saved]);
    assert.equal(regression.status, 1);
    assert.match(regression.stdout, /failed checks with the skill/); assert.match(regression.stdout, /--- write-from-notes-en/); assert.match(regression.stdout, /Worse than the baseline/); assert.match(regression.stdout, /Every fact in the post comes from the notes/);
    const claudeBase = { runner: "claude", claudeVersion: "test-claude", costUsd: 0.1, durationSeconds: 60, cases: base.cases };
    writeFileSync(claude, JSON.stringify(claudeBase));
    const claudeOut = run(SUMMARY, [claude]);
    assert.equal(claudeOut.status, 0, claudeOut.stderr);
    assert.match(claudeOut.stdout, /Claude Code test-claude/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("compare runner helpers load arms and tasks, build prompts and read versions", () => {
  assert.deepEqual(modelSpec("vercel/deepseek/deepseek-v4.1-flash-1214#high"), { selector: "vercel/deepseek/deepseek-v4.1-flash-1214", id: "deepseek/deepseek-v4.1-flash-1214", variant: "high" });
  assert.throws(() => modelSpec("model; rm -rf /"), /Invalid model selector/);
  assert.throws(() => modelSpec("model#a#b"), /Invalid model selector/);
  const badJobs = spawnSync(process.execPath, [join(ROOT, "evals/compare/run.mjs"), "--list", "--jobs", "0"], { encoding: "utf8" });
  assert.equal(badJobs.status, 1); assert.match(badJobs.stderr, /--jobs must be a positive integer/);
  const tasks = loadTasks("en/content-tool-library-post");
  assert.equal(tasks.length, 1); assert.equal(tasks[0].id, "en/content-tool-library-post");
  assert.ok(hasFact(tasks[0].draft, tasks[0].facts.find((f) => f.words.length)));
  const arms = loadArms(), own = arms.find((a) => a.name === "not-just-x"), plain = arms.find((a) => a.name === "plain");
  assert.ok(own && plain); assert.ok(armsFor("en", arms).some((a) => a.name === "not-just-x"));
  assert.match(promptFor(tasks[0], own), /Use the installed skill not-just-x/);
  assert.match(promptFor(tasks[0], plain), /The text is in draft\.md\. Write the final version/);
  const idTask = { lang: "id", request: "Tolong rapikan teks ini." };
  assert.match(promptFor(idTask, own), /Pakai skill yang terpasang: not-just-x/);
  assert.match(promptFor(idTask, plain), /Teksnya ada di draft\.md\./);
  const zhTask = { lang: "zh", request: "请检查这段文字。" };
  assert.match(promptFor(zhTask, own), /使用已安装的技能：not-just-x/);
  assert.match(promptFor(zhTask, plain), /文本在 draft\.md 里。/);
  for (const [lang, request, ownPattern, plainPattern] of [
    ["ja", "\u3053\u306e\u6587\u3092\u6574\u3048\u3066", /\u30a4\u30f3\u30b9\u30c8\u30fc\u30eb\u6e08\u307f\u306e\u30b9\u30ad\u30eb not-just-x/, /\u4e0b\u66f8\u304d\u306f draft\.md/],
    ["ko", "\uc774 \ubb38\ub2e8\uc744 \ub2e4\ub4ec\uc5b4", /\uc124\uce58\ub41c \uc2a4\ud0ac not-just-x/, /\ucd08\uc548\uc740 draft\.md/],
    ["fr", "Corrigez ce texte", /Utilisez la comp\u00e9tence install\u00e9e not-just-x/, /Le brouillon est dans draft\.md/],
  ]) {
    const task = { lang, request };
    assert.match(promptFor(task, own), ownPattern, lang);
    assert.match(promptFor(task, plain), plainPattern, lang);
    assert.ok(armsFor(lang, arms).some((a) => a.name === "not-just-x"), lang);
  }
  assert.ok(hasFact("这项研究调查了 84 位学生，并提到 CWE-20 输入校验。", { words: ["84", "CWE-20"] }));
  const badArm = spawnSync(process.execPath, [join(ROOT, "evals/compare/run.mjs"), "--list", "--arms", "no-such-arm"], { encoding: "utf8" });
  assert.equal(badArm.status, 1); assert.match(badArm.stderr, /No such arm: no-such-arm/);
  const dir = mkdtempSync(join(tmpdir(), "njx-version-"));
  try {
    writeFileSync(join(dir, "a.txt"), "one");
    const v1 = versionOf(dir); writeFileSync(join(dir, "a.txt"), "two"); assert.notEqual(v1, versionOf(dir));
    const old = process.env.OPENCODE_CONFIG, cfg = join(dir, "opencode.json");
    writeFileSync(cfg, JSON.stringify({ model: "vendor/test-model" })); process.env.OPENCODE_CONFIG = cfg; assert.equal(opencodeDefaultModel(), "vendor/test-model");
    writeFileSync(cfg, "{bad"); assert.notEqual(opencodeDefaultModel(), "vendor/test-model");
    delete process.env.OPENCODE_CONFIG; assert.ok([null, "string"].includes(opencodeDefaultModel() === null ? null : typeof opencodeDefaultModel()));
    if (old !== undefined) process.env.OPENCODE_CONFIG = old; else delete process.env.OPENCODE_CONFIG;
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("judge graders handle loose answer shapes and report unusable answers", () => {
  const c = { drop: ["x"], judge: ["It keeps the date."] };
  const names = (answer) => judgeGraders(c, answer).map((g) => [g.name, g.passed, g.explanation]);
  assert.deepEqual(names([{ id: "drop", passed: "yes", reason: "ok" }, { id: "judge-1", result: "no", explanation: "bad date" }]), [["drop", true, "ok"], ["judge-1", false, "bad date"]]);
  assert.deepEqual(names({ drop: true, "judge-1": false }), [["drop", true, ""], ["judge-1", false, ""]]);
  assert.deepEqual(names({ checks: [{ name: "drop", verdict: "PASS", why: "fine" }, { name: "judge-1", verdict: "FAIL", why: "no" }] }), [["drop", true, "fine"], ["judge-1", false, "no"]]);
  assert.match(names(null)[0][2], /grader threw/);
  assert.match(names({ checks: [{ id: "drop", pass: "maybe", why: "unknown" }, { id: "judge-1", pass: true }] })[0][2], /grader threw/);
});
