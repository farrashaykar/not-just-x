import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { listChanges, revertChanges } from "../skills/not-just-x/scripts/changes.mjs";

const SCRIPT = join(import.meta.dirname, "../skills/not-just-x/scripts/changes.mjs");
const BIN = join(import.meta.dirname, "../bin/not-just-x.mjs");

test("changes are listed with ids and safe or guessed labels", () => {
  const before = "In today's fast-paced world, the shop opens early. We sold 40 loaves on Monday.";
  const after = "We sold 41 loaves on Monday.";
  const changes = listChanges(before, after);
  assert.equal(changes.length, 2);
  assert.equal(changes[0].id, 1);
  assert.equal(changes[0].kind, "remove");
  assert.equal(changes[0].safety, "safe");
  const replace = changes.find((c) => c.kind === "replace");
  assert.ok(replace);
  assert.equal(replace.safety, "guessed");
  assert.ok(replace.reasons.some((r) => /number/.test(r)), JSON.stringify(replace));
});

test("rollback by id restores removed, replaced and added sentences", () => {
  const before = "In today's fast-paced world, the shop opens early. We sold 40 loaves on Monday.";
  const after = "We sold 41 loaves on Monday. The shop opens at seven.";
  const changes = listChanges(before, after);
  const ids = changes.map((c) => c.id);
  const reverted = revertChanges(before, after, ids);
  assert.match(reverted, /In today's fast-paced world, the shop opens early\./);
  assert.match(reverted, /We sold 40 loaves on Monday\./);
  assert.doesNotMatch(reverted, /We sold 41 loaves/);
  assert.doesNotMatch(reverted, /opens at seven/);
  const onlyReplace = changes.find((c) => c.kind === "replace");
  const partial = revertChanges(before, after, [onlyReplace.id]);
  assert.match(partial, /We sold 40 loaves on Monday\./);
  assert.match(partial, /opens at seven/);
});

test("changes work across Chinese sentences and keep paragraph breaks on rollback", () => {
  const before = "今天天气很好。我们卖了40个面包。";
  const after = "我们卖了41个面包。";
  const changes = listChanges(before, after);
  assert.equal(changes.length, 2);
  assert.equal(changes[0].kind, "remove");
  assert.equal(changes[0].safety, "safe");
  const replace = changes.find((c) => c.kind === "replace");
  assert.ok(replace);
  assert.equal(replace.safety, "guessed");
  assert.ok(replace.reasons.some((r) => /number/.test(r)), JSON.stringify(replace));
  assert.equal(revertChanges(before, after, changes.map((c) => c.id)), before);
  const a = "First sentence.\n\nSecond sentence.";
  const b = "First sentence.\n\nSecond sentence.\n\nThird sentence.";
  const added = listChanges(a, b);
  assert.equal(added.length, 1);
  assert.equal(added[0].kind, "add");
  assert.equal(added[0].safety, "guessed");
  assert.equal(revertChanges(a, b, [added[0].id]), a);
});

test("change list and rollback work for all six languages", () => {
  const cases = [
    ["en", "It is sunny today. We sold 40 loaves.", "We sold 41 loaves."],
    ["id", "Hari ini cerah. Kami menjual 40 roti.", "Kami menjual 41 roti."],
    ["zh", "今天天气很好。我们卖了40个面包。", "我们卖了41个面包。"],
    ["ja", "今日は晴れです。在庫は40個です。", "在庫は41個です。"],
    ["ko", "오늘은 맑습니다. 재고는 40개입니다.", "재고는 41개입니다."],
    ["fr", "Il fait beau. Nous avons vendu 40 pains.", "Nous avons vendu 41 pains."],
  ];
  for (const [lang, before, after] of cases) {
    const changes = listChanges(before, after);
    assert.equal(changes.length, 2, `${lang}: ${JSON.stringify(changes)}`);
    assert.ok(changes.some((c) => c.kind === "replace" && c.safety === "guessed" && c.reasons.some((r) => /number/.test(r))), `${lang} replace`);
    assert.equal(revertChanges(before, after, changes.map((c) => c.id)), before, `${lang} rollback`);
  }
});

test("glossary terms lost by an edit are guessed, and rollback validates ids", () => {
  const before = "We use blue paint for the July campout.";
  const after = "We use green paint for the July campout.";
  const plain = listChanges(before, after);
  assert.equal(plain[0].safety, "safe");
  const guarded = listChanges(before, after, { glossary: ["blue paint"] });
  assert.equal(guarded[0].safety, "guessed");
  assert.ok(guarded[0].reasons.includes("protected term lost: blue paint"), JSON.stringify(guarded));
  assert.throws(() => revertChanges(before, after, [99]), /Unknown change id: 99/);
  assert.equal(revertChanges(before, after, []), after);
  const dir = mkdtempSync(join(tmpdir(), "njx-changes-glossary-"));
  try {
    const a = join(dir, "before.md"), b = join(dir, "after.md");
    writeFileSync(a, before);
    writeFileSync(b, after);
    const j = JSON.parse(spawnSync(process.execPath, [SCRIPT, a, b, "--json", "--glossary", "blue paint"], { encoding: "utf8" }).stdout);
    assert.equal(j.changes[0].safety, "guessed");
    assert.match(j.changes[0].reasons.join("; "), /protected term lost: blue paint/);
    const badId = spawnSync(process.execPath, [SCRIPT, a, b, "--revert", "99"], { encoding: "utf8" });
    assert.equal(badId.status, 1);
    assert.match(badId.stderr, /Unknown change id: 99/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("identical texts give no changes, and CLI supports JSON, safe-only and revert", () => {
  assert.deepEqual(listChanges("We sold 40 loaves.", "We sold 40 loaves."), []);
  const dir = mkdtempSync(join(tmpdir(), "njx-changes-"));
  try {
    const a = join(dir, "before.md"), b = join(dir, "after.md");
    writeFileSync(a, "In today's fast-paced world, the shop opens early. We sold 40 loaves on Monday.");
    writeFileSync(b, "We sold 41 loaves on Monday.");
    const json = spawnSync(process.execPath, [SCRIPT, a, b, "--json"], { encoding: "utf8" });
    assert.equal(json.status, 0, json.stderr);
    const j = JSON.parse(json.stdout);
    assert.equal(j.changes.length, 2);
    assert.equal(j.summary.safe, 1);
    assert.equal(j.summary.guessed, 1);
    const safe = JSON.parse(spawnSync(process.execPath, [SCRIPT, a, b, "--json", "--safe-only"], { encoding: "utf8" }).stdout);
    assert.equal(safe.changes.length, 1);
    assert.equal(safe.changes[0].safety, "safe");
    const revert = spawnSync(process.execPath, [SCRIPT, a, b, "--revert", "2"], { encoding: "utf8" });
    assert.equal(revert.status, 0, revert.stderr);
    assert.match(revert.stdout, /We sold 40 loaves on Monday\./);
    const viaBin = spawnSync(process.execPath, [BIN, "changes", a, b, "--json"], { encoding: "utf8" });
    assert.equal(viaBin.status, 0, viaBin.stderr);
    assert.equal(JSON.parse(viaBin.stdout).changes.length, 2);
    const bad = spawnSync(process.execPath, [SCRIPT, "--bogus"], { encoding: "utf8" });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /Unknown flag: --bogus/);
    const missing = spawnSync(process.execPath, [SCRIPT, a, join(dir, "nope.md")], { encoding: "utf8" });
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /cannot read/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
