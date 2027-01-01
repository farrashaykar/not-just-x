import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { test } from "node:test";
import { measureRhythm } from "../skills/not-just-x/scripts/rhythm.mjs";

const SCRIPT = join(import.meta.dirname, "../skills/not-just-x/scripts/rhythm.mjs");

test("rhythm metrics describe sentence length, rhythm and formatting without claiming authorship", () => {
  const varied = measureRhythm("We shipped it. The new returns portal opens on 12 May and cuts refunds from nine days to four. Done.", { lang: "en" });
  assert.equal(varied.language, "en");
  assert.equal(varied.unit, "words");
  assert.equal(varied.sentences.count, 3);
  assert.equal(varied.sentences.min, 1);
  assert.equal(varied.sentences.max, 16);
  assert.ok(varied.sentences.cv > 0.5, JSON.stringify(varied.sentences));
  assert.ok(varied.punctuation.sentenceMarksPer1000 > 0);
  assert.ok(Array.isArray(varied.signals));
  const uniform = measureRhythm("One two three four five. Six seven eight nine ten. Eleven twelve thirteen fourteen fifteen. Sixteen seventeen eighteen nineteen twenty.", { lang: "en" });
  assert.ok(uniform.sentences.cv < varied.sentences.cv);
  assert.ok(varied.signals.every((s) => /descriptive|not an authorship/i.test(s) || !/AI|machine|human/i.test(s)), JSON.stringify(varied.signals));
});

test("rhythm metrics count CJK characters and script ratios", () => {
  const ja = measureRhythm("今日は駅前の喫茶店でコーヒーを飲みました。とてもおいしかったです。また来ます。", { lang: "ja" });
  assert.equal(ja.unit, "characters");
  assert.equal(ja.sentences.count, 3);
  assert.ok(ja.script.hiragana > 0);
  assert.ok(ja.script.han > 0);
  assert.equal(ja.script.hangul, 0);
  const ko = measureRhythm("오늘은 역 앞 카페에서 친구와 커피를 마셨습니다. 정말 좋았어요. 다음 주에 또 가려고 합니다.", { lang: "ko" });
  assert.equal(ko.unit, "characters");
  assert.ok(ko.script.hangul > 0);
});

test("rhythm metrics ignore code and headings for prose rhythm but count formatting", () => {
  const source = "# Heading\n\nWe sold 40 loaves. The shop opened at seven.\n\n```js\nconst x = 1;\n```\n\n- one\n- two\n\n**Important** point.";
  const r = measureRhythm(source, { lang: "en" });
  assert.equal(r.formatting.headings, 1);
  assert.equal(r.formatting.bulletLines, 2);
  assert.equal(r.formatting.boldSpans, 1);
  assert.equal(r.sentences.count, 3);
});

test("rhythm CLI reads stdin and files, validates flags and returns JSON", () => {
  const stdin = spawnSync(process.execPath, [SCRIPT, "-", "--lang", "en", "--json"], { encoding: "utf8", input: "We shipped it. The portal opens in May. Done." });
  assert.equal(stdin.status, 0, stdin.stderr);
  const j = JSON.parse(stdin.stdout);
  assert.equal(j.language, "en");
  assert.equal(j.sentences.count, 3);
  const unknown = spawnSync(process.execPath, [SCRIPT, "--bogus"], { encoding: "utf8" });
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown flag: --bogus/);
  const missing = spawnSync(process.execPath, [SCRIPT, "no-such-rhythm-file.md"], { encoding: "utf8" });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /cannot read/);
  const badLang = spawnSync(process.execPath, [SCRIPT, "-", "--lang", "xx"], { encoding: "utf8", input: "Hello." });
  assert.equal(badLang.status, 1);
});
