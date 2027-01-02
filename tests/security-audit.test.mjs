import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { inspect } from "../skills/not-just-x/scripts/slop.mjs";

const ROOT = join(import.meta.dirname, ".."), read = (file) => readFileSync(join(ROOT, file), "utf8");
const skill = read("skills/not-just-x/SKILL.md");
const manifest = JSON.parse(read("skills/not-just-x/references/manifest.json"));

test("ClawHub audit fixes stay wired into the skill, references and scripts", () => {
  assert.match(skill, /^allowed-tools: Read, Write, Edit, Glob, Grep, Bash\(node:\*\)$/m);
  assert.ok(skill.includes("references/cli.md") && skill.includes("references/revision.md"));
  assert.ok(skill.split(/\r?\n/).length <= 200, "SKILL.md grew past the scanner line bound");
  for (const name of ["cli.md", "revision.md"]) assert.ok(manifest.shared.includes(name), `${name} missing from shared manifest`);
  const aliases = Object.values(manifest.domains).flatMap((d) => Object.values(d.subs).flatMap((s) => s.aliases ?? []));
  for (const bad of ["price", "plan", "support", "refund", "summary", "explanation", "feedback", "reply", "review", "confirm", "post", "thread", "utas", "in the code", "this code", "di kode", "kode ini", "resume", "riwayat", "bullets", "title", "judul", "discussion", "diskusi", "metode", "judge", "json", "schema", "toast", "toasts", "remarks", "pembawa"]) assert.ok(!aliases.includes(bad), `generic alias returned: ${bad}`);
  for (const bad of ["judge", "json", "schema", "rubric", "json output prompt", "json schema prompt", "grading rubric", "evaluation rubric", "judge prompt", "prompt judge", "prompt schema", "output schema prompt"]) assert.ok(!manifest.domains.prompt.subs["rag-structured"].aliases.includes(bad), `generic prompt alias returned: ${bad}`);
  const revision = read("skills/not-just-x/references/revision.md");
  for (const part of ["keep a copy of the original", "replace that file only when the user asked", "never overwrite unrelated existing content"]) assert.ok(revision.includes(part), `revision overwrite guard missing: ${part}`);
  const comments = read("skills/not-just-x/references/mediums/code/comments.md"), codeCore = read("skills/not-just-x/references/mediums/code/core.md");
  for (const text of [comments, codeCore]) {
    assert.ok(text.includes("Documentation example only"));
    assert.ok(!/warehouse API|\bpost\(|\bwrite_rows\b/.test(text), "data-looking example returned");
    assert.ok(text.includes("format_price"));
  }
  const career = read("skills/not-just-x/references/mediums/career/core.md");
  assert.ok(!career.includes("Put everything the user told you in one file"));
  for (const part of ["temporary file", "delete", "--redact", "sensitive personal data"]) assert.ok(career.includes(part), `career privacy wording missing: ${part}`);
  assert.ok(read("skills/not-just-x/references/mediums/data/metrics-dictionary.md").includes("text edit only"));
  const chinese = read("skills/not-just-x/references/language/chinese.md");
  for (const part of ["真实的限制", "风险警告", "AI 使用披露"]) assert.ok(chinese.includes(part), `Mandarin caveat guidance missing: ${part}`);
  const cli = read("skills/not-just-x/references/cli.md");
  for (const part of ["Pasted drafts and privacy", "owner-only permissions", "delete both files immediately", "0700", "0600"]) assert.ok(cli.includes(part), `pasted-draft privacy wording missing: ${part}`);
  for (const polite of ["ご確認いただければ幸いです。", "ご確認のほどよろしくお願いいたします。", "資料を確認させていただきます。"]) {
    const r = inspect(polite, { lang: "ja", mode: "general" });
    assert.ok(!r.findings.some((f) => f.rule === "ja-formal-pile" || f.rule === "ja-hope-ending"), `ordinary Japanese politeness flagged: ${polite}`);
  }
  assert.ok(inspect("資料を確認させていただきますので、ご確認のほどよろしくお願いいたします。", { lang: "ja", mode: "general" }).findings.some((f) => f.rule === "ja-formal-pile"));
  for (const closing of ["引き続きよろしくお願いいたします。", "今後ともよろしくお願い申し上げます。"]) {
    assert.ok(!inspect(closing, { lang: "ja", mode: "general" }).findings.some((f) => f.rule === "ja-thanks-closer"), `ordinary Japanese closing flagged: ${closing}`);
  }
  assert.ok(inspect("記事は金曜日に公開します。最後までお読みいただきありがとうございました。", { lang: "ja", mode: "general" }).findings.some((f) => f.rule === "ja-thanks-closer"));
  for (const polite of ["Bonne journée.", "Nous vous remercions par avance."]) {
    assert.ok(!inspect(polite, { lang: "fr", mode: "general" }).findings.some((f) => f.rule === "fr-formal-pile" || f.rule === "fr-hope-ending"), `ordinary French politeness flagged: ${polite}`);
  }
  assert.ok(inspect("Nous vous prions de bien vouloir confirmer votre présence. Nous vous remercions par avance.", { lang: "fr", mode: "general" }).findings.some((f) => f.rule === "fr-formal-pile"));
  assert.ok(inspect("画期的な在庫管理システムで、作業時間を最大で約40%削減できます。", { lang: "ja", mode: "general" }).findings.some((f) => f.rule === "ja-buzzword"));
  assert.ok(inspect("無料トライアルは4月15日までです。ぜひこの機会にご検討ください。", { lang: "ja", mode: "general" }).findings.some((f) => f.rule === "ja-empty-cta"));
  assert.ok(inspect("L'essai gratuit est ouvert jusqu'au 15 avril. Contactez-nous dès aujourd'hui !", { lang: "fr", mode: "general" }).findings.some((f) => f.rule === "fr-empty-cta"));
  const french = read("skills/not-just-x/references/language/french.md"), japanese = read("skills/not-just-x/references/language/japanese.md"), korean = read("skills/not-just-x/references/language/korean.md");
  for (const [name, text, fact] of [["French", french, "Le formulaire est ouvert jusqu'au 30 juin."], ["Japanese", japanese, "伝票処理の時間は半分になります。"], ["Korean", korean, "전표 처리 시간이 절반으로 줄어듭니다."]]) {
    assert.ok(text.split(fact).length - 1 >= 2, `${name} rewrite adds a fact that is not in the original: ${fact}`);
  }
  const citations = read("skills/not-just-x/references/mediums/academic/citations-stats.md");
  assert.ok(citations.includes("do not assign findings to sources"));
  assert.ok(!citations.includes("one study found no link"));
  const reviews = read("skills/not-just-x/references/mediums/career/reviews.md");
  assert.ok(!reviews.includes("trained two new cashiers") && reviews.includes("[fill in: one example"));
  const update = read("skills/not-just-x/scripts/update.mjs"), updateMain = update.slice(update.indexOf("export async function main"));
  assert.ok(!updateMain.includes("git pull") && !updateMain.includes("pull("), "update main must not run git pull");
  assert.ok(update.includes("The update CLI never runs git") && update.includes("read-only"), "update git disclaimer must distinguish the read-only gitRoot helper");
  assert.ok(update.includes("refusing symlink in update"));
  assert.ok(read("skills/not-just-x/scripts/repro.mjs").includes("--out cannot overwrite an input file"));
  const paper = read("skills/not-just-x/scripts/paper.mjs");
  assert.ok(paper.includes('redirect: "error"') && paper.includes("api.datacite.org") && paper.includes("not a DOI"));
  assert.ok(read("docs/SECURITY-AUDIT.md").includes("ClawHub security audit follow-up"));
});

test("the security follow-up covers the ClawHub snapshots and is linked from SECURITY.md", () => {
  const doc = read("docs/SECURITY-AUDIT.md");
  assert.ok(doc.includes("https://clawhub.ai/farrashaykar/skills/not-just-x/security-audit"));
  assert.match(doc, /false positive/i);
  for (const part of ["18 findings", "23 findings", "Findings (26)", "Version 1.0.4", "Version 1.0.5", "Version 1.0.6", "Version 1.0.16", "Version 1.0.17", "Version 1.0.18", "French, Japanese and Korean rewrite examples", "Citation-editing example", "Reference-letter example", "Pasted drafts", "Japanese pack flags ordinary polite requests", "feedback", "Destination symlinks checked only after copying", "French rules flag standalone politeness", "Japanese ending rule flags the exact standalone polite request", "Revision workflow requires writing and changing a file", "Generic code-reference aliases", "Never writes outside the skill folder", "syncs only the installed skill folder"]) {
    assert.ok(doc.includes(part), `SECURITY-AUDIT missing ${part}`);
  }
  const security = read("SECURITY.md");
  assert.ok(security.includes("docs/SECURITY-AUDIT.md"));
  for (const part of ["allowed-tools", "redirects", "never runs `git`", "hard links", "Pasted drafts", "ordinary single"]) assert.ok(security.includes(part), `SECURITY.md missing ${part}`);
  assert.ok(read("docs/AUDIT.md").includes("454 tests"));
});
