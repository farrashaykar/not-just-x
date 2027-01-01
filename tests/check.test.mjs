import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const SCRIPT = join(import.meta.dirname, "../skills/not-just-x/scripts/check.mjs"), run = (...a) => spawnSync(process.execPath, [SCRIPT, ...a], { encoding: "utf8" });
const SLOP = join(import.meta.dirname, "../skills/not-just-x/scripts/slop.mjs"), runSlop = (...a) => spawnSync(process.execPath, [SLOP, ...a], { encoding: "utf8" });
const dir = mkdtempSync(join(tmpdir(), "njx-test-")), file = (n, t) => { writeFileSync(join(dir, n), t); return join(dir, n); };
test.after(() => rmSync(dir, { recursive: true, force: true }));

test("an edit in place is compared with the kept original", () => {
  const f = file("a.md", "It's not just a shop, it's a movement. We sold 40 loaves on Monday.");
  assert.match(run("--start", f).stdout, /en-contrast-frame[\s\S]*original is kept/);
  file("a.md", "We sold 50 loaves on Monday."); assert.match(run(f).stdout, /No known pattern left[\s\S]*number is gone[^\n]*40[\s\S]*not in the original[^\n]*50/);
  file("a.md", "We sold 40 loaves on Monday."); assert.doesNotMatch(run(f).stdout, /number is gone/);
});
test("--start refuses a pre-created symlink or loose temp store", () => {
  const fake = mkdtempSync(join(tmpdir(), "njx-check-tmp-")), outside = mkdtempSync(join(tmpdir(), "njx-check-outside-"));
  const env = { ...process.env, TMPDIR: fake, TMP: fake, TEMP: fake, LOCALAPPDATA: fake }, f = file("store-safe.md", "We sold 40 loaves on Monday.");
  try {
    const first = spawnSync(process.execPath, [SCRIPT, "--start", f], { encoding: "utf8", env });
    assert.equal(first.status, 0, first.stderr);
    const name = readdirSync(fake).find((n) => n.startsWith("not-just-x-"));
    assert.ok(name, "private store created");
    const storePath = join(fake, name);
    rmSync(storePath, { recursive: true, force: true });
    symlinkSync(outside, storePath, process.platform === "win32" ? "junction" : "dir");
    const bad = spawnSync(process.execPath, [SCRIPT, "--start", f], { encoding: "utf8", env });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /refusing unsafe temporary store/);
    assert.equal(readdirSync(outside).length, 0);
  } finally {
    rmSync(fake, { recursive: true, force: true }); rmSync(outside, { recursive: true, force: true });
  }
});
test("slop accepts - with --stdin as the same input, and still rejects real paths with --stdin", () => {
  const text = "It's not just a shop, it's a movement. We sold 40 loaves on Monday.";
  const r = spawnSync(process.execPath, [SLOP, "-", "--stdin", "--json"], { encoding: "utf8", input: text });
  assert.equal(r.status, 0, r.stderr);
  const j = JSON.parse(r.stdout);
  assert.equal(j.file, "-");
  assert.ok(j.findings.some((f) => f.rule === "en-contrast-frame"));
  const both = spawnSync(process.execPath, [SLOP, "-", "--stdin", file("stdin-extra.md", "Plain text.")], { encoding: "utf8", input: text });
  assert.equal(both.status, 1);
  assert.match(both.stderr, /cannot be combined with file paths/);
});
test("win32 refuses a temp store with a broad ACL", { skip: process.platform !== "win32" }, () => {
  const fake = mkdtempSync(join(tmpdir(), "njx-win-acl-")), f = file("store-acl.md", "We sold 40 loaves on Monday.");
  try {
    const env = { ...process.env, LOCALAPPDATA: fake, TMPDIR: fake, TMP: fake, TEMP: fake };
    const first = spawnSync(process.execPath, [SCRIPT, "--start", f], { encoding: "utf8", env });
    assert.equal(first.status, 0, first.stderr);
    const store = readdirSync(fake).find((n) => n.startsWith("not-just-x-"));
    assert.ok(store, "private store created under LOCALAPPDATA");
    const grant = spawnSync("icacls", [join(fake, store), "/grant", "*S-1-5-32-545:(OI)(CI)R"], { encoding: "utf8" });
    assert.equal(grant.status, 0, grant.stderr);
    const bad = spawnSync(process.execPath, [SCRIPT, "--start", f], { encoding: "utf8", env });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /refusing unsafe temporary store/);
  } finally {
    rmSync(fake, { recursive: true, force: true });
  }
});
test("one file without a kept original gives a report", () => assert.match(run(file("b.md", "Kami bukan sekadar toko, tapi rumah kedua.")).stdout, /^slop score \d+ of 100/));
test("two files, and open gaps are listed", () => assert.match(run(file("c.md", "It opens soon."), file("d.md", "It opens on [fill in: date].")).stdout, /Gaps the user has to fill: \[fill in: date\]/));
test("code gets findings and no score", () => { const r = run(file("e.js", "// Import the fs module\nimport fs from 'node:fs';\n")).stdout; assert.match(r, /1 finding [\s\S]*en-comment-narration/); assert.doesNotMatch(r, /slop score/); });
test("wrong use explains itself", () => { const r = run("--mode", "poem"); assert.equal(r.status, 1); assert.match(r.stderr, /Usage/); });
test("unchanged sentences are counted", () => {
  const a = "We bake bread every day. The shop opens at seven. My sister runs the till. The oven came from Bandung.", b = "We bake bread every day. We open at seven. My sister runs the till! The oven is from Bandung.";
  assert.match(run(file("f.md", a), file("g.md", b)).stdout, /2 of 4 sentences are unchanged/);
});
test("check reports an over-edit warning when most sentences are replaced", () => {
  const a = file("edit-guard-a.md", "We sold 40 loaves on Monday. The shop opened at seven. My sister runs the till. The oven came from Bandung.");
  const b = file("edit-guard-b.md", "The bakery moved to a new street. Fresh bread arrives every morning. Customers queue before noon. The team bought a second oven.");
  const j = JSON.parse(run(a, b, "--json").stdout);
  assert.equal(j.editGuard.sentencesBefore, 4);
  assert.ok(j.editGuard.sentenceChangeShare >= 0.7, JSON.stringify(j.editGuard));
  assert.match(j.editGuard.warning, /sentences changed/i);
  const light = JSON.parse(run(a, file("edit-guard-c.md", "We sold 40 loaves on Monday. The shop opens at seven. My sister runs the till. The oven came from Bandung."), "--json").stdout);
  assert.equal(light.editGuard.warning, null);
  assert.ok(light.editGuard.sentenceChangeShare <= 0.3);
});
test("check reports register drift and protects glossary terms", () => {
  const before = file("guard-register-a.md", "It's fine. We sold 40 loaves on Monday."), after = file("guard-register-b.md", "It is fine. We sold 40 loaves on Monday.");
  const reg = JSON.parse(run(before, after, "--json").stdout);
  assert.equal(reg.register.supported, true);
  assert.equal(reg.register.before, "casual");
  assert.ok(reg.register.findings.some((f) => f.rule === "register-casual-dropped"));
  assert.match(run(before, after).stdout, /Register check: register-casual-dropped/);
  const ga = file("guard-glossary-a.md", "We use Cedar Point for the July campout."), gb = file("guard-glossary-b.md", "We use the old venue for the July campout.");
  const gloss = JSON.parse(run(ga, gb, "--json", "--glossary", "Cedar Point").stdout);
  assert.deepEqual(gloss.glossary.missing, ["Cedar Point"]);
  assert.match(gloss.glossary.warning, /Cedar Point \(1 -> 0\)/);
  assert.match(run(ga, gb, "--glossary", "Cedar Point").stdout, /Glossary check: protected term missing or reduced/);
  const kept = JSON.parse(run(ga, file("guard-glossary-c.md", "We use Cedar Point for the August campout."), "--json", "--glossary", "Cedar Point").stdout);
  assert.deepEqual(kept.glossary.missing, []);
  assert.match(run(ga, file("guard-glossary-d.md", "We use Cedar Point for the August campout."), "--glossary", "Cedar Point").stdout, /Glossary check: all 1 protected term kept/);
  assert.equal(run(ga, gb, "--glossary").status, 1);
});

test("--json gives the same comparison as structured data", () => {
  const a = file("h.md", "It's not just a shop, it's a movement. We sold 40 loaves on Monday."), b = file("i.md", "We sold 40 loaves on Monday.");
  const j = JSON.parse(run(a, b, "--json").stdout);
  assert.equal(j.before.score > j.after.score, true);
  assert.equal(j.facts.changed, 0);
  assert.equal(j.after.findings.length, 0);
});
test("--fail-on exits with code 2 when the score reaches the threshold", () => {
  const bad = file("j.md", "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. It isn't just service, it's a passion. Let's dive in.");
  assert.equal(run("--fail-on", "70", bad).status, 2);
  assert.equal(run("--fail-on", "101", bad).status, 1);
  assert.equal(runSlop("--fail-on", "70", bad).status, 2);
  assert.equal(runSlop("--fail-on", "abc", bad).status, 1);
  assert.equal(run("--fail-on", "100", file("k.md", "We sold 40 loaves on Monday.")).status, 0);
});
test("three or more files get one report each, per-file code mode and batch fail-on", () => {
  const bad = file("batch-bad.md", "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. It isn't just service, it's a passion. Let's dive in. [fill in: launch date]");
  const good = file("batch-good.md", "We sold 40 loaves on Monday.");
  const code = file("batch-code.js", "// Import the fs module\nimport fs from 'node:fs';\n");
  const run1 = run(bad, good, code), out = run1.stdout;
  assert.equal(run1.status, 0, run1.stderr);
  assert.match(out, /batch-bad\.md: slop score \d+ of 100/);
  assert.match(out, /batch-good\.md: slop score/);
  assert.match(out, /batch-code\.js: 1 finding[\s\S]*en-comment-narration/);
  assert.match(out, /Gaps the user has to fill: \[fill in: launch date\]/);
  const j = JSON.parse(run(bad, good, code, "--json").stdout);
  assert.equal(j.length, 3);
  assert.equal(j[2].file, code); assert.equal(j[2].mode, "code"); assert.equal(j[2].score, null);
  assert.equal(j[0].gaps[0], "[fill in: launch date]"); assert.equal(j[1].gaps.length, 0);
  const forced = JSON.parse(run("--mode", "general", bad, good, code, "--json").stdout);
  assert.deepEqual(forced.map((x) => x.mode), ["general", "general", "general"]);
  assert.equal(run("--fail-on", "70", bad, good, code).status, 2);
  const missing = run(bad, good, join(dir, "nope.md"));
  assert.equal(missing.status, 1); assert.match(missing.stderr, /cannot read .*nope\.md/);
});

test("--fail-on-facts blocks changed facts and accepts exact values or contextual phrases", () => {
  const a = file("gate-a.md", "We sold 40 loaves on Monday."), b = file("gate-b.md", "We sold 50 loaves on Monday."), c = file("gate-c.md", "We sold 40 loaves on Monday and opened at seven.");
  const blocked = run(a, b, "--fail-on-facts");
  assert.equal(blocked.status, 3, blocked.stderr);
  assert.match(blocked.stdout, /Fact gate: blocked 2 fact changes outside the allow-facts list\./);
  const partial = JSON.parse(run(a, b, "--fail-on-facts", "--allow-facts", "50", "--json").stdout);
  assert.equal(partial.factsGate.enabled, true);
  assert.equal(partial.factsGate.blocked, 1);
  assert.equal(partial.factsGate.strict, false);
  assert.deepEqual(partial.factsGate.allow, ["50"]);
  assert.equal(run(a, b, "--fail-on-facts", "--allow-facts", "50").status, 3);
  const passed = JSON.parse(run(a, b, "--fail-on-facts", "--allow-facts", "40,50", "--json").stdout);
  assert.equal(passed.factsGate.blocked, 0);
  const human = run(a, b, "--fail-on-facts", "--allow-facts", "40,50");
  assert.equal(human.status, 0, human.stderr);
  assert.match(human.stdout, /Fact gate: passed/);

  const p1 = file("gate-loaves-1.md", "We sold 40 loaves on Monday."), p2 = file("gate-loaves-2.md", "We sold 41 loaves on Monday.");
  const phrase = JSON.parse(run(p1, p2, "--fail-on-facts", "--allow-facts", "40 loaves", "--json").stdout);
  assert.equal(phrase.factsGate.blocked, 0, JSON.stringify(phrase.facts));
  assert.equal(run(p1, p2, "--fail-on-facts", "--allow-facts", "40 loaves").status, 0);
  assert.equal(run(p1, p2, "--fail-on-facts", "--allow-facts", "40").status, 3);
  assert.equal(run(p1, p2, "--fail-on-facts", "--allow-facts", "41").status, 3);

  const d1 = file("gate-date-1.md", "The report is due 18 April."), d2 = file("gate-date-2.md", "The report is due 19 April.");
  assert.equal(run(d1, d2, "--fail-on-facts", "--allow-facts", "18 April").status, 0);
  assert.equal(run(d1, d2, "--fail-on-facts", "--allow-facts", "date").status, 3);
  assert.equal(run(d1, d2, "--fail-on-facts", "--allow-facts", "18 April,19 April").status, 0);
  const i1 = file("gate-iso-1.md", "Dates: 2027-01-02."), i2 = file("gate-iso-2.md", "Dates: 2027-02-01.");
  assert.equal(run(i1, i2, "--fail-on-facts", "--allow-facts", "2027-01-02,2027-02-01").status, 0);
  assert.equal(run(i1, i2, "--fail-on-facts").status, 3);

  const soft = file("gate-soft.md", "Applicants must submit by Friday."), softer = file("gate-softer.md", "Applicants should submit by Friday.");
  const softRun = run(soft, softer, "--fail-on-facts", "--json");
  assert.equal(softRun.status, 0);
  assert.equal(JSON.parse(softRun.stdout).factsGate.strict, false);
  assert.ok(JSON.parse(softRun.stdout).facts.items.some((x) => x.level === "check"));
  const strictSoft = run(soft, softer, "--fail-on-facts", "--strict-facts", "--json");
  assert.equal(strictSoft.status, 3);
  const strictJson = JSON.parse(strictSoft.stdout);
  assert.equal(strictJson.factsGate.strict, true);
  assert.equal(strictJson.factsGate.blocked, 1);
  assert.equal(run(soft, softer, "--fail-on-facts", "--strict-facts", "--allow-facts", "must,should").status, 0);
  const bound = file("gate-bound.md", "It takes up to 12 hours."), boundEdit = file("gate-bound-2.md", "It takes 12 hours.");
  assert.equal(run(bound, boundEdit, "--fail-on-facts").status, 0);
  assert.equal(run(bound, boundEdit, "--fail-on-facts", "--strict-facts").status, 3);
  assert.equal(run(a, "--fail-on-facts").status, 1);
  const batch = run(a, b, c, "--fail-on-facts");
  assert.equal(batch.status, 1);
  assert.match(batch.stderr, /needs a before and after text/);
  assert.equal(run(a, b, "--fail-on-facts", "--fail-on", "100").status, 3);
});
