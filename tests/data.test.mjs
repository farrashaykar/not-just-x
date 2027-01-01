import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { checkManifest, manifest } from "../tools/checksums.mjs";

const ROOT = join(import.meta.dirname, ".."), DIR = join(ROOT, "data/texts");
const files = readdirSync(DIR).filter((f) => f.endsWith(".jsonl")).sort();
const readRows = (f) => readFileSync(join(DIR, f), "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));

test("data files match the checksum manifest", () => {
  const result = checkManifest(ROOT);
  assert.deepEqual(result, { ok: true, changed: [], missing: [], extra: [] });
  const listed = manifest(ROOT).trim().split("\n").map((line) => line.split("  ").slice(1).join("  "));
  for (const name of files) assert.ok(listed.includes(`data/texts/${name}`), `not hashed: data/texts/${name}`);
  for (const name of ["data/README.md", "data/prompts-casual.json", "data/prompts-id.json", "data/prompts-beta.json", "data/prompts-beta-2.json", "data/prompts-beta-3.json", "data/prompts-zh-2.json"]) assert.ok(listed.includes(name), `not hashed: ${name}`);
  assert.ok(!listed.some((path) => path.includes("/cache/")), "cache files must not be hashed");
});

test("no real email addresses or phone numbers are passed on in texts", () => {
  // Same contact pattern as tools/fetch-data.mjs, with the two placeholders that masking writes.
  const CONTACT = /[\w.+-]+@[\w-]+\.\w[\w.]*\w|(?<![\d.\-/])(?:\+\d{1,3}[ -]?)?(?:\(\d{2,4}\)[ -]?)?\d{3,4}[ -]\d{3,4}[ -]?\d{3,4}(?![\d-])|(?<!\d)08\d{8,11}(?!\d)/g;
  const ALLOW = new Set(["name@example.com", "000-0000"]);
  for (const f of files) {
    for (const r of readRows(f)) {
      const hits = (r.text.match(CONTACT) ?? []).filter((hit) => !ALLOW.has(hit));
      assert.deepEqual(hits, [], `${f}: contact in ${r.id}`);
    }
  }
});

test("data files follow the JSONL schema and do not reuse ids", () => {
  const ids = new Set();
  for (const f of files) {
    const rows = readRows(f);
    assert.ok(rows.length > 0, f);
    for (const r of rows) {
      assert.ok(r.id && r.lang && r.label && r.genre && r.licence && r.text, `${f}: missing field in ${r.id}`);
      assert.ok(["en", "id", "zh", "ja", "ko", "fr"].includes(r.lang), `${f}: bad lang in ${r.id}`);
      assert.ok(["human", "ai"].includes(r.label), `${f}: bad label in ${r.id}`);
      assert.ok(!r.text.includes("\uFFFD"), `${f}: replacement character in ${r.id}`);
      assert.ok(!ids.has(r.id), `${f}: duplicate id ${r.id}`);
      ids.add(r.id);
    }
  }
  for (const [project, licence, credit, repo] of [["hoppscotch", "MIT", "Hoppscotch contributors", "hoppscotch/hoppscotch"], ["jitsi", "Apache-2.0", "Jitsi Meet contributors", "jitsi/jitsi-meet"], ["zulip", "Apache-2.0", "Zulip contributors", "zulip/zulip"], ["medusa", "MIT", "Medusa contributors", "medusajs/medusa"], ["strapi", "MIT", "Strapi contributors", "strapi/strapi"]]) {
    for (const lang of ["en", "id"]) {
      const rows = readRows(`${project}-${lang}.jsonl`);
      assert.equal(rows.length, 100, `${project}-${lang} rows`);
      assert.equal(new Set(rows.map((r) => r.text.toLowerCase())).size, 100, `${project}-${lang} unique`);
      for (const r of rows) {
        assert.equal(r.lang, lang); assert.equal(r.label, "human"); assert.equal(r.genre, "ui");
        assert.equal(r.licence, licence); assert.match(r.credit, new RegExp(`^${credit}`));
        assert.match(r.ref, new RegExp(`^https://github\\.com/${repo}/blob/[0-9a-f]{40}/`));
        assert.ok(r.key && r.text.length >= 3 && r.text.length <= 160, `bad UI row ${r.id}`);
        assert.ok(!/https?:\/\/|@[\w.-]+|\{|\}|<[^>]+>/i.test(r.text), `unsafe UI text ${r.id}`);
      }
    }
  }
});

test("Beta corpora keep 100 human Wikipedia rows and the current generated rows for Japanese, Korean, French and Chinese", () => {
  const prompts = JSON.parse(readFileSync(join(ROOT, "data/prompts-beta.json"), "utf8"));
  const prompts2 = JSON.parse(readFileSync(join(ROOT, "data/prompts-beta-2.json"), "utf8"));
  for (const lang of ["ja", "ko", "fr", "zh"]) {
    const wiki = readRows(`wiki-${lang}.jsonl`), gen = readRows(`generated-${lang}.jsonl`), expected = { zh: 91, ja: 129, ko: 122, fr: 124 }[lang];
    assert.equal(wiki.length, 100, `wiki-${lang} rows`);
    assert.equal(gen.length, expected, `generated-${lang} rows`);
    assert.equal(new Set(wiki.map((r) => r.text.toLowerCase())).size, 100, `wiki-${lang} unique`);
    assert.equal(new Set(gen.map((r) => `${r.model} ${r.prompt}`)).size, expected, `generated-${lang} unique model/prompt pairs`);
    for (const r of wiki) {
      assert.equal(r.lang, lang); assert.equal(r.label, "human"); assert.equal(r.genre, "encyclopedia");
      assert.equal(r.licence, "CC-BY-SA-3.0"); assert.match(r.credit, /Wikipedia contributors$/);
      assert.match(r.ref, new RegExp(`^https://${lang}\\.wikipedia\\.org/wiki/`));
      assert.ok(r.title && r.text.length >= 80, `short wiki row ${r.id}`);
      assert.ok(!/https?:\/\/|\{\{|\[\[|<[a-z/]/i.test(r.text), `markup in ${r.id}`);
    }
    for (const r of gen) {
      assert.equal(r.lang, lang); assert.equal(r.label, "ai"); assert.ok(["claude-haiku-5-5", "opencode/deepseek-v4.1-flash-free", "opencode/flint-v1.1-free", "openrouter/openrouter/free"].includes(r.model), `${r.id}: model ${r.model}`);
      assert.equal(r.licence, "CC0-1.0"); assert.match(r.prompt, /\S/); assert.match(r.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(r.text.length >= 40, `short generated row ${r.id}`);
    }
    assert.equal(new Set(gen.map((r) => r.genre)).size, lang === "zh" ? 9 : 14, `generated-${lang} genres`);
    assert.ok(gen.some((r) => r.model === "claude-haiku-5-5"), `generated-${lang} model`);
    assert.equal(Object.values(prompts[lang].genres).flat().length + 2, 30, `prompts-${lang} templates`);
    if (lang !== "zh") {
      assert.equal(prompts2[lang].titles, 10, `prompts2-${lang} titles`);
      assert.equal(Object.values(prompts2[lang].genres).flat().length + 2, 22, `prompts2-${lang} templates`);
    }
  }
});

test("Chinese Wikinews rows are clean, licensed, unique and human news", () => {
  assert.ok(files.includes("news-zh.jsonl"));
  const rows = readRows("news-zh.jsonl");
  assert.equal(rows.length, 100);
  assert.equal(new Set(rows.map((r) => r.id)).size, 100);
  assert.equal(new Set(rows.map((r) => r.text)).size, 100);
  for (const r of rows) {
    assert.equal(r.lang, "zh"); assert.equal(r.label, "human"); assert.equal(r.genre, "news");
    assert.equal(r.licence, "CC-BY-4.0"); assert.equal(r.credit, "Chinese Wikinews contributors");
    assert.match(r.ref, /^https:\/\/zh\.wikinews\.org\/w\/index\.php\?oldid=\d+$/);
    assert.ok(r.title && r.text.length >= 80, `short news row ${r.id}`);
    assert.ok(!/https?:\/\/|\{\{|\[\[|\]\]|<[a-z/]|www\.|@/i.test(r.text), `markup or contact in ${r.id}`);
  }
});

test("non-Wikipedia human sources are clean, licensed and unique", () => {
  const cases = [
    ["globalvoices-en.jsonl", "en", "journalism", /^https:\/\/globalvoices\.org\//],
    ["globalvoices-id-older.jsonl", "id", "journalism", /^https:\/\/id\.globalvoices\.org\//],
    ["globalvoices-fr.jsonl", "fr", "journalism", /^https:\/\/fr\.globalvoices\.org\//],
    ["globalvoices-ko.jsonl", "ko", "journalism", /^https:\/\/ko\.globalvoices\.org\//],
    ["aozora-ja.jsonl", "ja", "literature", /^https:\/\/www\.aozora\.gr\.jp\/cards\/\d+\/card\d+\.html$/],
  ];
  for (const [file, lang, genre, ref] of cases) {
    assert.ok(files.includes(file), file);
    const rows = readRows(file);
    assert.equal(rows.length, 100, file);
    assert.equal(new Set(rows.map((r) => r.id)).size, 100, file);
    assert.equal(new Set(rows.map((r) => r.text.toLowerCase())).size, 100, file);
    for (const r of rows) {
      assert.equal(r.lang, lang); assert.equal(r.label, "human"); assert.equal(r.genre, genre);
      assert.equal(r.licence, lang === "ja" ? "CC-BY-4.0" : "CC-BY-3.0");
      assert.equal(r.credit, lang === "ja" ? "Aozora Bunko contributors" : "Global Voices contributors");
      assert.match(r.ref, ref, r.id);
      assert.ok(r.title && r.text.length >= 80, `short row ${r.id}`);
      assert.ok(!/https?:\/\/|www\.|@[\w.]+|\{\{|\[\[|\]\]|<[a-z/]|&[a-z#0-9]+;/i.test(r.text), `markup or contact in ${r.id}`);
    }
    if (file === "aozora-ja.jsonl") {
      for (const r of rows) { assert.ok(r.author, r.id); assert.ok(!/｜|《|》|※|自殺|心中|殺人|強姦|レイプ/u.test(r.text), `unsafe Aozora ${r.id}`); }
    } else {
      for (const r of rows) assert.ok(!/^\s*(?:Photo|Image|Crédit|사진|이미지)\b/i.test(r.text), `caption in ${r.id}`);
      assert.ok(rows.some((r) => r.id.startsWith(`gv-${lang}-`)), `${file} id prefix`);
    }
  }
});

test("curated IndoNLU reviews keep 800 clean unique human Indonesian rows", () => {
  assert.ok(files.includes("indonlu-id.jsonl"));
  const rows = readRows("indonlu-id.jsonl");
  assert.equal(rows.length, 800);
  assert.equal(new Set(rows.map((r) => r.text.toLowerCase())).size, 800);
  for (const r of rows) {
    assert.equal(r.lang, "id"); assert.equal(r.label, "human"); assert.equal(r.genre, "product"); assert.equal(r.licence, "MIT");
    assert.match(r.ref, /github\.com\/IndoNLP\/indonlu/);
    assert.match(r.credit, /^IndoNLU /);
    assert.ok(!/https?:\/\/|www\.|@[\w.]+|\b0\d{8,}\b|\b\d{10,}\b|[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(r.text), `unsafe text in ${r.id}`);
  }
  assert.match(readFileSync(join(ROOT, "data/README.md"), "utf8"), /indonlu-id[\s\S]*800|indonlu-id[\s\S]*320 restaurant/);
});

test("Karya spoken Indonesian rows are clean, private and licensed", () => {
  assert.ok(files.includes("karya-id-spoken.jsonl"));
  const rows = readRows("karya-id-spoken.jsonl");
  assert.equal(rows.length, 29);
  assert.equal(new Set(rows.map((r) => r.text.toLowerCase())).size, 29);
  for (const r of rows) {
    assert.equal(r.lang, "id"); assert.equal(r.label, "human"); assert.equal(r.genre, "spoken"); assert.equal(r.licence, "CC-BY-4.0");
    assert.match(r.credit, /^Karya Bahasa Indonesia Spontaneous Speech/);
    assert.equal(r.ref, "https://www.karya.in/data-catalogue/2");
    assert.ok(!/https?:\/\/|www\.|@[\w.]+|\b0\d{8,}\b|\b\d{10,}\b|[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(r.text), `unsafe text in ${r.id}`);
    assert.ok(!/\[(?:inaudible|unintelligible)\]|usia kandungan|pereda nyeri/i.test(r.text), `audit miss in ${r.id}`);
  }
  assert.match(readFileSync(join(ROOT, "data/README.md"), "utf8"), /karya-id-spoken[\s\S]*29/);
});
test("recent Wikimedia discussion rows are clean, private and licensed", () => {
  assert.ok(files.includes("talk-id-recent.jsonl"));
  const rows = readRows("talk-id-recent.jsonl");
  assert.equal(rows.length, 343);
  assert.equal(new Set(rows.map((r) => r.text.toLowerCase())).size, 343);
  for (const r of rows) {
    assert.equal(r.lang, "id"); assert.equal(r.label, "human"); assert.equal(r.genre, "discussion"); assert.equal(r.licence, "CC-BY-SA-4.0");
    assert.equal(r.credit, "Indonesian Wikipedia contributors");
    assert.match(r.ref, /^https:\/\/id\.wikipedia\.org\/w\/index\.php\?oldid=\d+$/);
    assert.match(r.pair, /^Wikipedia:Warung Kopi \((?:Bahasa|Teknis|Lain-lain)\)\/Arsip\/202[2-6]/);
    assert.ok(r.id.startsWith("talkr-"));
    assert.ok(!/https?:\/\/|www\.|@[\w.]+|\b0\d{8,}\b|\b\d{10,}\b|[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(r.text), `unsafe text in ${r.id}`);
    assert.ok(!/\{\{|\}\}|\[\[|\]\]|<\/?[a-z]/i.test(r.text), `markup in ${r.id}`);
    assert.ok(!/\b(?:tuduhan|menuduh|blokir|vandal)\b/i.test(r.text), `conflict word in ${r.id}`);
    assert.ok(r.text.split(/\s+/).length >= 35, `too short ${r.id}`);
  }
  assert.match(readFileSync(join(ROOT, "data/README.md"), "utf8"), /talk-id-recent[\s\S]*343/);
});
test("social-media curation docs and subagent are present and wired", () => {
  for (const f of ["agents/social-data-curator.md", "docs/DATASETS.md", "tools/social-curate.mjs", "tools/curate-indonlu.mjs"]) assert.ok(existsSync(join(ROOT, f)), f);
  const agent = readFileSync(join(ROOT, "agents/social-data-curator.md"), "utf8");
  assert.match(agent, /^---\nname: social-data-curator\n/);
  assert.match(agent, /tools\/social-curate\.mjs/);
  assert.match(agent, /tools\/measure\.mjs --write/);
  assert.match(agent, /licence/i);
  assert.match(agent, /private|privacy/i);
  assert.match(readFileSync(join(ROOT, "docs/DATASETS.md"), "utf8"), /social-curate\.mjs/);
});
