import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import vm from "node:vm";
import { compare } from "../skills/not-just-x/scripts/facts.mjs";
import { MODES, RULES, inspect } from "../skills/not-just-x/scripts/slop.mjs";
import { ENGINE, buildEngine } from "../tools/build-playground.mjs";

const ROOT = join(import.meta.dirname, ".."), PLAY = join(ROOT, "playground");
const loadEngine = () => {
  const context = {};
  vm.runInNewContext(readFileSync(ENGINE, "utf8"), context, { timeout: 10000 });
  return context.NotJustX;
};
const plain = (value) => JSON.parse(JSON.stringify(value));

test("playground engine is generated from the current CLI sources", () => {
  assert.equal(readFileSync(ENGINE, "utf8"), buildEngine());
});

test("playground exposes the rule engine and fact guard without network APIs", () => {
  const code = readFileSync(ENGINE, "utf8");
  const engine = loadEngine();
  assert.deepEqual(plain(engine.MODES), MODES);
  assert.equal(engine.RULES.length, RULES.length);
  assert.equal(engine.RULES.length, 197);
  assert.equal(typeof engine.inspect, "function");
  assert.equal(typeof engine.compare, "function");
  assert.equal(typeof engine.report, "function");
  assert.ok(!/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(code), "engine must not make network requests");
  assert.ok(!/\bimport\s*\(/.test(code), "engine must be a classic script");
});

test("playground inspect matches the CLI across languages, modes and rule selections", () => {
  const engine = loadEngine();
  const cases = [
    ["In today's fast-paced world, we delve into the vibrant tapestry of innovation. It is not just a tool, it is a game-changer.", { mode: "general" }],
    ["In today's fast-paced world, we delve into the vibrant tapestry of innovation. It is not just a tool, it is a game-changer.", { mode: "content", lang: "en" }],
    ["Di era digital ini, layanan pelanggan bukan sekadar tempat, tapi langkah nyata menuju pelayanan yang lebih baik. Waktu refund turun dari 9 menit menjadi 4 menit.", { mode: "product" }],
    ["在当今快速发展的时代，我们的退货台不只是位置调整，而是全方位的体验革新。退款时间从 9 分钟降到 4 分钟。", { mode: "general" }],
    ["// TODO: improve this later\n// This function adds two numbers\nfunction add(a, b) { return a + b; }", { file: "add.mjs", mode: "code" }],
    ["We fixed the bug. The fix is simple and should hold.", { mode: "general", only: ["en-*"], skip: ["en-filler"] }],
    ["The report is due Friday and the fee is Rp40.000.", { mode: "formal", lang: "id" }],
  ];
  for (const [text, options] of cases) {
    const expected = plain(inspect(text, options));
    const got = plain(engine.inspect(text, options));
    assert.deepEqual(got, expected, `${options.mode ?? "general"} ${options.lang ?? "auto"}: ${text.slice(0, 40)}`);
  }
});

test("playground fact guard matches the CLI on ranges, names, dates and qualifiers", () => {
  const engine = loadEngine();
  const cases = [
    ["The fee is Rp40.000 and must be paid by Friday.", "The fee is Rp40.000 and should be paid by Friday."],
    ["The range is 10-20.", "The range is 20-10."],
    ["The report came from the World Health Organization (WHO).", "The report came from WHO."],
    ["由王小明负责。", "由李大明负责。"],
    ["会议定在 12 日。", "会议定在 12 月。"],
    ["Rapat tanggal 12.", "Rapat bulan 12."],
    ["You can save up to 30% on every order.", "You can save 30% on every order."],
    ["We cut weekly meetings from 5 to 2.", "We cut weekly meetings from 2 to 5."],
    ["毎日15分で練習します。", "毎日15時間で練習します。"],
    ["最大で約40%削減されます。", "40%削減されます。"],
    ["무료 체험은 4월 15일까지입니다.", "무료 체험은 4월 16일까지입니다."],
    ["작업 시간을 최대 약 40% 줄입니다.", "작업 시간을 40% 줄입니다."],
    ["La réduction est d'environ 40 %.", "La réduction est de 40 %."],
    ["La réunion est lundi.", "La réunion est mardi."],
  ];
  for (const [before, after] of cases) assert.deepEqual(plain(engine.compare(before, after)), plain(compare(before, after)), before);
});

test("playground page is offline, wired to the engine and safe with text", () => {
  const html = readFileSync(join(PLAY, "index.html"), "utf8");
  const app = readFileSync(join(PLAY, "app.js"), "utf8");
  assert.match(html, /<script src="engine\.js"><\/script>/);
  assert.match(html, /<script src="app\.js"><\/script>/);
  assert.match(html, /id="draft"/);
  assert.match(html, /id="edited"/);
  assert.match(html, /id="mode"/);
  assert.match(html, /id="lang"/);
  assert.match(html, /id="summary"/);
  assert.match(html, /id="facts"/);
  assert.match(html, /id="findings"/);
  assert.match(html, /id="hits"/);
  assert.match(html, /id="json"/);
  for (const [name, text] of [["index.html", html], ["app.js", app]]) {
    assert.ok(!/https?:\/\//.test(text), `${name} must not link to the network`);
    assert.ok(!/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(text), `${name} must not make network requests`);
  }
  assert.ok(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write/.test(app), "app must render with textContent and DOM nodes");
  assert.match(app, /\["zh", "ja"\]\.includes\(result\.language\)/, "short-text warning uses characters for Japanese and Mandarin");
  assert.ok(!/\b(?:vast\.?ai|colab|google)\b/i.test(html + app), "playground must not name compute providers");
});

test("site links page is static and links the playground, README languages, docs, npm, releases and security policy", () => {
  const page = readFileSync(join(PLAY, "site/index.html"), "utf8");
  const index = readFileSync(join(PLAY, "index.html"), "utf8");
  const hrefs = [...page.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  const repo = "https://github.com/adramelech-labs/not-just-x";
  const required = [
    "../index.html",
    "https://www.npmjs.com/package/not-just-x",
    `${repo}/releases`,
    `${repo}/blob/main/SECURITY.md`,
    repo,
    ...["README.md", "README.id.md", "README.ms.md", "README.es.md", "README.ja.md", "README.zh.md"].map((f) => `${repo}/blob/main/${f}`),
    ...["ARCHITECTURE.md", "MODELS.md", "BENCHMARKS.md", "DATASETS.md", "RULES.md", "FAQ.md", "ROADMAP.md"].map((f) => `${repo}/blob/main/docs/${f}`),
    `${repo}/blob/main/CONTRIBUTING.md`,
    `${repo}/blob/main/CODE_OF_CONDUCT.md`,
  ];
  for (const link of required) assert.ok(hrefs.includes(link), `site page is missing ${link}`);
  assert.match(index, /href="site\/index\.html"/, "playground footer must link the site page");
  for (const href of hrefs) {
    assert.ok(/^(?:https:\/\/|\.\.?\/)/.test(href), `unexpected site link ${href}`);
    if (!/^https?:/.test(href)) assert.ok(existsSync(resolve(PLAY, "site", href.split("#")[0])), `missing relative link ${href}`);
  }
  assert.ok(!/<script/i.test(page), "site page must be static and script free");
  assert.ok(!/\bon(?:click|load|error)=/i.test(page), "site page must not use inline handlers");
  assert.ok(!/\b(?:vast\.?ai|colab|google)\b/i.test(page), "site page must not name compute providers");
});
