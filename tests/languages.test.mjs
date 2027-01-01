// Beta packs for Japanese, Korean and French. Every rule is exercised with its own examples in rules.test.mjs;
// these drafts check that the language detector, scoring, fact guard and text stay together.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { compare } from "../skills/not-just-x/scripts/facts.mjs";
import { RULES, inspect } from "../skills/not-just-x/scripts/slop.mjs";
import { languages } from "../skills/not-just-x/scripts/voice.mjs";

const REFS = join(import.meta.dirname, "..", "skills/not-just-x/references/language");

const drafts = {
  ja: [
    {
      id: "ja-office",
      rules: ["ja-stock-opening", "ja-connector-pile", "ja-formal-pile"],
      before: "現代社会において、経費精算は多くの企業にとって課題です。まず、現状を確認しましょう。次に、課題を整理します。最後に、3月からの処理日数を5日から2日に短縮する改善策を確認させていただきますので、ご確認のほどよろしくお願いいたします。",
      after: "3月から経費精算をオンラインに切り替え、処理日数を5日から2日に短縮しました。",
    },
    {
      id: "ja-hook",
      rules: ["ja-hype-hook", "ja-overpromise"],
      before: "保存必須！知らないと損する神テクニックをプロが教えます。この教材なら誰でも簡単に、毎日15分で英語が話せます。失敗しません。チャンネル登録もお忘れなく！",
      after: "この教材は毎日15分の会話練習から始められます。",
    },
    {
      id: "ja-article",
      rules: ["ja-meta-opening", "ja-pseudo-insight", "ja-thanks-closer"],
      before: "本記事では、経費精算のやり方を解説します。この方法こそが時短の鍵にほかならない。最後までお読みいただきありがとうございました。",
      after: "経費精算は、領収書を撮影してアプリに上げ、上長の承認を待つだけです。",
    },
    {
      id: "ja-popularity",
      rules: ["ja-popularity-claim"],
      before: "多くの企業が導入し、絶大な信頼を得ています。取引先は 12社です。",
      after: "取引先は 12社です。",
    },
  ],
  ko: [
    {
      id: "ko-office",
      rules: ["ko-stock-opening", "ko-connector-pile", "ko-formal-pile"],
      before: "현대 사회에서는 디지털 전환이 기업의 필수 과제가 되었습니다. 첫째, 현황을 확인합니다. 둘째, 문제를 정리합니다. 마지막으로 3월부터 5일에서 2일로 줄이는 개선안을 검토합니다. 시스템을 도입하면 업무를 효율화할 수 있습니다.",
      after: "3월부터 지출 결의를 온라인으로 바꿔 처리 기간을 5일에서 2일로 줄였습니다.",
    },
    {
      id: "ko-hook",
      rules: ["ko-hype-hook", "ko-overpromise", "ko-hedge-stack"],
      before: "저장 필수! 모르면 손해 보는 초간단 꿀팁, 구독과 좋아요도 눌러 주세요! 이 방법이면 누구나 쉽게 한 번에 해결하고 절대 성공합니다. 이 변경은 매출에 영향을 줄 수도 있을 가능성이 있습니다.",
      after: "지난주 매출은 그대로였습니다.",
    },
    {
      id: "ko-article",
      rules: ["ko-meta-opening", "ko-pseudo-insight", "ko-thanks-closer"],
      before: "이 글에서는 경비 정산 절차를 정리해 드립니다. 이 방법이야말로 업무 시간을 줄이는 핵심이라고 해도 과언이 아닙니다. 끝까지 읽어 주셔서 감사합니다.",
      after: "경비 정산은 영수증을 찍어 앱에 올리고 팀장 승인을 받으면 끝납니다.",
    },
    {
      id: "ko-popularity",
      rules: ["ko-popularity-claim"],
      before: "많은 기업이 이용하고 있으며, 12곳의 거래처에서 압도적인 신뢰를 받고 있습니다.",
      after: "거래처는 12곳이고 상담은 평일 오전에 전화로 받습니다.",
    },
  ],
  fr: [
    {
      id: "fr-office",
      rules: ["fr-stock-opening", "fr-connector-pile", "fr-formal-pile"],
      before: "À l'ère du numérique, la transformation digitale est devenue indispensable. Premièrement, nous vérifions l'existant. Deuxièmement, nous listons les problèmes. Enfin, nous proposons des solutions. Il est important de noter que le dispositif réduit le délai de 5 à 2 jours.",
      after: "Le délai de remboursement est passé de 5 à 2 jours.",
    },
    {
      id: "fr-hook",
      rules: ["fr-hype-hook", "fr-overpromise", "fr-empty-cta"],
      before: "À sauvegarder absolument ! La méthode secrète des experts que personne ne vous dira. Cette méthode garantit un résultat et sans aucun risque. Qu'en pensez-vous ? Dites-moi en commentaire et n'oubliez pas de liker et partager !",
      after: "La méthode tient en quelques minutes de pratique par jour.",
    },
    {
      id: "fr-article",
      rules: ["fr-meta-opening", "fr-pseudo-insight", "fr-thanks-closer"],
      before: "Dans cet article, nous allons voir comment réduire vos notes de frais. Cette méthode n'est rien d'autre qu'une révolution pour l'équipe. Merci de votre lecture.",
      after: "Les notes de frais passent par l'application et le délai est passé de cinq à deux jours.",
    },
    {
      id: "fr-popularity",
      rules: ["fr-popularity-claim"],
      before: "Des milliers d'entreprises nous font confiance. Notre solution est le leader du marché.",
      after: "L'outil est utilisé par plusieurs services de santé de la région.",
    },
  ],
};

test("language detection recognises Japanese, Korean and French without breaking the older pairs", () => {
  assert.deepEqual(languages("今日は駅前の喫茶店で、友だちとコーヒーを飲みました。美味しかったです。"), ["ja"]);
  assert.deepEqual(languages("오늘은 역 앞 카페에서 친구와 커피를 마셨습니다. 정말 좋았어요."), ["ko"]);
  assert.deepEqual(languages("La boutique du coin est fermée depuis le mois dernier, parce que la patronne est partie à la mer avec sa sœur."), ["fr"]);
  assert.deepEqual(languages("We moved the returns desk to the front of the shop."), ["en"]);
  assert.equal(languages("Toko di pojok itu sudah tutup sejak pemiliknya pindah.")[0], "id");
  assert.equal(languages("La boutique du coin est fermée depuis le mois dernier, parce que la patronne est partie à la mer avec sa sœur.")[0], "fr");
  assert.deepEqual(languages("街角的小店从上个月起一直关着门，因为老板和妹妹搬去了海边。"), ["zh"]);
});

test("beta packs have their own rules and every rule id uses its language prefix", () => {
  for (const [lang, prefix, least] of [["ja", "ja-", 20], ["ko", "ko-", 20], ["fr", "fr-", 20]]) {
    const rules = RULES.filter((r) => r.lang === lang);
    assert.ok(rules.length >= least, `${lang}: ${rules.length}`);
    assert.ok(rules.every((r) => r.id.startsWith(prefix)), lang);
  }
});

test("beta references keep the beta label and one habit row per rule", () => {
  for (const [lang, file] of [["ja", "japanese.md"], ["ko", "korean.md"], ["fr", "french.md"]]) {
    const text = readFileSync(join(REFS, file), "utf8");
    assert.match(text, /beta/, `${file}: beta label missing`);
    assert.doesNotMatch(text, /sudah direview|reviewed by a native|native review (?:done|passed)/i, `${file}: claims native review`);
    const rows = text.split("\n").filter((line) => line.startsWith("|")).length - 2;
    assert.equal(rows, RULES.filter((r) => r.lang === lang).length, `${file}: habit table rows`);
  }
});

test("Japanese, Korean and French drafts flag habits, quiet the edit, drop the score and keep facts", () => {
  for (const [lang, list] of Object.entries(drafts)) {
    for (const d of list) {
      const before = inspect(d.before, { lang, mode: "general" });
      const after = inspect(d.after, { lang, mode: "general" });
      const found = new Set(before.findings.map((f) => f.rule));
      for (const rule of d.rules) assert.ok(found.has(rule), `${d.id}: expected ${rule}, got ${[...found].join(", ")}`);
      for (const rule of d.rules) assert.ok(!after.findings.some((f) => f.rule === rule), `${d.id}: ${rule} still fires on the edit`);
      assert.ok(after.score < before.score, `${d.id}: score did not drop (${before.score} -> ${after.score})`);
      const facts = compare(d.before, d.after);
      assert.equal(facts.changed, 0, `${d.id}: ${JSON.stringify(facts.items)}`);
      for (const kind of ["qualifier", "date", "modality"]) assert.ok(!facts.items.some((x) => x.kind === kind), `${d.id}: ${kind} changed`);
    }
  }
});

test("Japanese short texts warn in characters and the CLI accepts the new language flags", async () => {
  const { spawnSync } = await import("node:child_process");
  const { mkdtempSync, rmSync, writeFileSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const dir = mkdtempSync(join(tmpdir(), "njx-lang-"));
  try {
    const file = join(dir, "short.md");
    writeFileSync(file, "現代社会において、DXは企業にとって不可欠です。");
    const slop = join(import.meta.dirname, "..", "skills/not-just-x/scripts/slop.mjs");
    const r = spawnSync(process.execPath, [slop, file, "--lang", "ja"], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /unreliable below about 80 characters/);
    assert.match(r.stdout, /ja-stock-opening|ja-buzzword/);
    for (const lang of ["ko", "fr"]) {
      const out = spawnSync(process.execPath, [slop, file, "--lang", lang, "--json"], { encoding: "utf8" });
      assert.equal(out.status, 0, out.stderr);
      assert.equal(JSON.parse(out.stdout).language, lang);
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
