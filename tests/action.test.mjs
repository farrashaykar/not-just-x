import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const ROOT = join(import.meta.dirname, ".."), ACTION = join(ROOT, "tools/action.mjs");
const BAD = "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. It isn't just service, it's a passion. Let's dive in.";

test("action.yml is a zero-dependency composite action", () => {
  const yml = readFileSync(join(ROOT, "action.yml"), "utf8");
  assert.match(yml, /using: "composite"/);
  assert.match(yml, /INPUT_FILES: \$\{\{ inputs\.files \}\}/);
  assert.match(yml, /INPUT_LANG: \$\{\{ inputs\.lang \}\}/);
  assert.match(yml, /INPUT_PRESET: \$\{\{ inputs\.preset \}\}/);
  assert.match(yml, /INPUT_ONLY: \$\{\{ inputs\.only \}\}/);
  assert.match(yml, /INPUT_SKIP: \$\{\{ inputs\.skip \}\}/);
  assert.match(yml, /INPUT_FACT_GATE: \$\{\{ inputs\.fact-gate \}\}/);
  assert.match(yml, /INPUT_ALLOW_FACTS: \$\{\{ inputs\.allow-facts \}\}/);
  assert.match(yml, /INPUT_STRICT_FACTS: \$\{\{ inputs\.strict-facts \}\}/);
  assert.match(yml, /INPUT_FAIL_ON: \$\{\{ inputs\.fail-on \}\}/);
  assert.match(yml, /tools\/action\.mjs/);
  assert.match(yml, /Force language: en, id, zh, ja, ko or fr/);
  assert.match(yml, /default: "60"/);
  assert.ok(existsSync(join(ROOT, "docs/ACTION.md")));
});

test("the action helper checks files, writes a summary and fails on the threshold", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-action-"));
  try {
    const summary = join(dir, "summary.md");
    mkdirSync(join(dir, "docs"), { recursive: true });
    writeFileSync(join(dir, "bad.md"), BAD);
    writeFileSync(join(dir, "clean.md"), "We sold 40 loaves on Monday.");
    writeFileSync(join(dir, "docs/guide.md"), "Buka app.acme.id lalu pilih Lupa kata sandi. Tautan dikirim dalam 10 menit.");
    const env = { ...process.env, INPUT_FILES: "", INPUT_MODE: "", INPUT_PRESET: "", INPUT_LANG: "", INPUT_ONLY: "", INPUT_SKIP: "", INPUT_FACT_GATE: "", INPUT_ALLOW_FACTS: "", INPUT_FAIL_ON: "", GITHUB_STEP_SUMMARY: summary };
    const run = (...args) => spawnSync(process.execPath, [ACTION, ...args], { cwd: dir, env, encoding: "utf8" });
    const bad = run("--fail-on", "70", "bad.md");
    assert.equal(bad.status, 2);
    assert.match(bad.stdout, /slop score \d+ of 100/);
    assert.match(bad.stdout, /bad\.md/);
    assert.match(bad.stdout, /::error file=bad\.md/);
    assert.match(readFileSync(summary, "utf8"), /\| `bad\.md` \| general \| \d+ \|/);
    const clean = run("--fail-on", "70", "clean.md");
    assert.equal(clean.status, 0);
    const glob = run("--fail-on", "100", "docs/**/*.md");
    assert.equal(glob.status, 0);
    assert.match(glob.stdout, /docs\/guide\.md:/);
    const multi = spawnSync(process.execPath, [ACTION, "--fail-on", "70"], { cwd: dir, env: { ...env, INPUT_FILES: "clean.md\nbad.md" }, encoding: "utf8" });
    assert.equal(multi.status, 2);
    assert.match(multi.stdout, /bad\.md/);
    const forced = run("--lang", "id", "docs/guide.md");
    assert.equal(forced.status, 0);
    assert.match(forced.stdout, /docs\/guide\.md:.*, id, general mode/);
    assert.equal(run("--lang", "fr", "clean.md").status, 0);
    assert.equal(run("--lang", "de", "clean.md").status, 1);
    assert.equal(run("--mode", "poem", "clean.md").status, 1);
    assert.equal(run("missing.md").status, 1);

    const preset = run("--preset", "caption", "bad.md");
    assert.equal(preset.status, 0, preset.stderr);
    assert.match(preset.stdout, /content mode/);
    const picked = run("--only", "en-contrast-frame", "bad.md");
    assert.equal(picked.status, 0, picked.stderr);
    assert.match(picked.stdout, /en-contrast-frame/);
    assert.doesNotMatch(picked.stdout, /en-inflated-words/);
    const skipped = run("--skip", "en-contrast-frame,en-stock-opening", "bad.md");
    assert.equal(skipped.status, 0, skipped.stderr);
    assert.doesNotMatch(skipped.stdout, /en-contrast-frame/);
    const envPicked = spawnSync(process.execPath, [ACTION], { cwd: dir, env: { ...env, INPUT_FILES: "bad.md", INPUT_PRESET: "caption", INPUT_ONLY: "en-contrast-frame" }, encoding: "utf8" });
    assert.equal(envPicked.status, 0, envPicked.stderr);
    assert.match(envPicked.stdout, /en-contrast-frame/);
    assert.doesNotMatch(envPicked.stdout, /en-inflated-words/);
    assert.equal(run("--preset", "poem", "clean.md").status, 1);
    assert.equal(run("--mode", "product", "--preset", "caption", "clean.md").status, 1);
    assert.equal(run("--only", "en-nope", "clean.md").status, 1);
    for (const flag of ["--mode", "--preset", "--lang", "--only", "--skip", "--allow-facts", "--fail-on"]) {
      const missing = run(flag);
      assert.equal(missing.status, 1, flag);
      assert.match(missing.stderr, new RegExp(`Missing value for ${flag}`), flag);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("the action fact gate compares files with BASE_SHA and honours allow-facts", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-action-gate-"));
  try {
    const git = (...args) => execFileSync("git", args, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    git("init");
    git("config", "user.email", "test@example.com");
    git("config", "user.name", "Test");
    writeFileSync(join(dir, "draft.md"), "We sold 30 loaves on Monday.\n");
    git("add", "draft.md");
    git("commit", "-m", "initial");
    writeFileSync(join(dir, "draft.md"), "We sold 40 loaves on Monday.\n");
    git("add", "draft.md");
    git("commit", "-m", "base");
    const base = git("rev-parse", "HEAD");
    writeFileSync(join(dir, "draft.md"), "We sold 50 loaves on Monday.\n");
    const summary = join(dir, "summary.md");
    const env = { ...process.env, INPUT_FILES: "", INPUT_MODE: "", INPUT_PRESET: "", INPUT_LANG: "", INPUT_ONLY: "", INPUT_SKIP: "", INPUT_FACT_GATE: "true", INPUT_ALLOW_FACTS: "", INPUT_STRICT_FACTS: "", INPUT_FAIL_ON: "", BASE_SHA: base, HEAD_SHA: "HEAD", GITHUB_STEP_SUMMARY: summary };
    const blocked = spawnSync(process.execPath, [ACTION, "draft.md"], { cwd: dir, env, encoding: "utf8" });
    assert.equal(blocked.status, 3, blocked.stderr);
    assert.match(blocked.stdout, /fact gate blocked 2 fact changes/);
    assert.match(readFileSync(summary, "utf8"), /Fact gate: 1 compared/);
    const zero = spawnSync(process.execPath, [ACTION, "draft.md"], { cwd: dir, env: { ...env, BASE_SHA: "0".repeat(40) }, encoding: "utf8" });
    assert.equal(zero.status, 3, zero.stderr);
    assert.match(zero.stdout, /fact gate blocked 2 fact changes/);
    const allowed = spawnSync(process.execPath, [ACTION, "--allow-facts", "40,50", "draft.md"], { cwd: dir, env, encoding: "utf8" });
    assert.equal(allowed.status, 0, allowed.stderr);
    assert.match(allowed.stdout, /fact gate passed with 2 allowed changes/);
    const normal = spawnSync(process.execPath, [ACTION, "draft.md"], { cwd: dir, env: { ...env, INPUT_FACT_GATE: "", INPUT_ALLOW_FACTS: "", INPUT_FAIL_ON: "100" }, encoding: "utf8" });
    assert.equal(normal.status, 0, normal.stderr);
    const noGate = spawnSync(process.execPath, [ACTION, "draft.md"], { cwd: dir, env: { ...env, INPUT_FACT_GATE: "", INPUT_ALLOW_FACTS: "", INPUT_FAIL_ON: "" }, encoding: "utf8" });
    assert.equal(noGate.status, 0, noGate.stderr);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("the action fact gate supports --strict-facts for check-level changes", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-action-strict-"));
  try {
    const git = (...args) => execFileSync("git", args, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    git("init");
    git("config", "user.email", "test@example.com");
    git("config", "user.name", "Test");
    writeFileSync(join(dir, "soft.md"), "Applicants must submit by Friday.\n");
    git("add", "soft.md");
    git("commit", "-m", "base");
    const base = git("rev-parse", "HEAD");
    writeFileSync(join(dir, "soft.md"), "Applicants should submit by Friday.\n");
    const env = { ...process.env, INPUT_FILES: "", INPUT_MODE: "", INPUT_PRESET: "", INPUT_LANG: "", INPUT_ONLY: "", INPUT_SKIP: "", INPUT_FACT_GATE: "true", INPUT_ALLOW_FACTS: "", INPUT_STRICT_FACTS: "true", INPUT_FAIL_ON: "", BASE_SHA: base, HEAD_SHA: "HEAD", GITHUB_STEP_SUMMARY: "" };
    const strict = spawnSync(process.execPath, [ACTION, "soft.md"], { cwd: dir, env, encoding: "utf8" });
    assert.equal(strict.status, 3, strict.stderr);
    assert.match(strict.stdout, /fact gate blocked 1 fact change/);
    const relaxed = spawnSync(process.execPath, [ACTION, "soft.md"], { cwd: dir, env: { ...env, INPUT_STRICT_FACTS: "" }, encoding: "utf8" });
    assert.equal(relaxed.status, 0, relaxed.stderr);
    const allowed = spawnSync(process.execPath, [ACTION, "--strict-facts", "--allow-facts", "must,should", "soft.md"], { cwd: dir, env, encoding: "utf8" });
    assert.equal(allowed.status, 0, allowed.stderr);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
