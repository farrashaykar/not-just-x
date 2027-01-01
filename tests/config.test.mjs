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

test("slop and check read stdin and allow a forced language", () => {
  const text = "Kami bukan sekadar toko, tapi rumah kedua. Ini kalimat yang cukup panjang untuk dideteksi.";
  const auto = run(SLOP, ["-", "--json"], { input: text });
  assert.equal(auto.status, 0);
  assert.equal(JSON.parse(auto.stdout).language, "id");
  const forced = run(SLOP, ["--stdin", "--json", "--lang", "en"], { input: text });
  assert.equal(forced.status, 0);
  const j = JSON.parse(forced.stdout);
  assert.equal(j.file, "-");
  assert.equal(j.language, "en");
  const check = run(CHECK, ["--stdin", "--json", "--lang", "id"], { input: text });
  assert.equal(check.status, 0);
  const c = JSON.parse(check.stdout);
  assert.equal(c.file, "stdin");
  assert.equal(c.language, "id");
  assert.equal(typeof c.score, "number");
});

test(".notjustx.json applies mode, lang and failOn, and CLI flags override", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-config-"));
  try {
    writeFileSync(join(dir, "draft.md"), "We sold 40 loaves on Monday.");
    writeFileSync(join(dir, "bad.md"), BAD);
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ mode: "product", lang: "en", failOn: 0 }));
    const slop = run(SLOP, ["draft.md", "--json"], { cwd: dir });
    assert.equal(slop.status, 2);
    const sj = JSON.parse(slop.stdout);
    assert.equal(sj.mode, "product");
    assert.equal(sj.language, "en");
    const check = run(CHECK, ["draft.md", "--json"], { cwd: dir });
    assert.equal(check.status, 2);
    assert.equal(JSON.parse(check.stdout).mode, "product");
    const clean = run(CHECK, ["draft.md", "--json", "--fail-on", "50"], { cwd: dir });
    assert.equal(clean.status, 0);
    const bad = run(SLOP, ["bad.md", "--json"], { cwd: dir });
    assert.equal(bad.status, 2);
    assert.ok(JSON.parse(bad.stdout).score > 50);
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ mode: "product", unknownKey: 1 }));
    const invalid = run(CHECK, ["draft.md"], { cwd: dir });
    assert.equal(invalid.status, 1);
    assert.match(invalid.stderr, /Unknown key/);
    writeFileSync(join(dir, ".notjustx.json"), "{oops");
    const broken = run(SLOP, ["draft.md"], { cwd: dir });
    assert.equal(broken.status, 1);
    assert.match(broken.stderr, /Invalid JSON/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test(".notjustx.json can turn on the facts gate and whitelist values", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-config-gate-"));
  try {
    writeFileSync(join(dir, "before.md"), "We sold 40 loaves on Monday.");
    writeFileSync(join(dir, "after.md"), "We sold 50 loaves on Monday.");
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ failOnFacts: true }));
    const blocked = run(CHECK, ["before.md", "after.md"], { cwd: dir });
    assert.equal(blocked.status, 3);
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ failOnFacts: true, allowFacts: ["40", "50"] }));
    const passed = run(CHECK, ["before.md", "after.md", "--json"], { cwd: dir });
    assert.equal(passed.status, 0);
    assert.equal(JSON.parse(passed.stdout).factsGate.blocked, 0);
    const overridden = run(CHECK, ["before.md", "after.md", "--allow-facts", "40"], { cwd: dir });
    assert.equal(overridden.status, 3);
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ failOnFacts: true, allowFacts: ["40", "50"], strictFacts: true }));
    const strict = JSON.parse(run(CHECK, ["before.md", "after.md", "--json"], { cwd: dir }).stdout);
    assert.equal(strict.factsGate.strict, true);
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ failOnFacts: "yes" }));
    assert.match(run(CHECK, ["before.md", "after.md"], { cwd: dir }).stderr, /Invalid failOnFacts/);
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ allowFacts: 5 }));
    assert.match(run(CHECK, ["before.md", "after.md"], { cwd: dir }).stderr, /Invalid allowFacts/);
    writeFileSync(join(dir, ".notjustx.json"), JSON.stringify({ strictFacts: "yes" }));
    assert.match(run(CHECK, ["before.md", "after.md"], { cwd: dir }).stderr, /Invalid strictFacts/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
