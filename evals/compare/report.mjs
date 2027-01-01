#!/usr/bin/env node
// Turns the runs and the judgements into tables, and lists where not-just-x loses.
//   node evals/compare/report.mjs [--dir compare] [--tasks en/]      writes RESULTS.md if everything is finished, prints otherwise
//   node evals/compare/report.mjs --export compare.jsonl             the versions as input for evals/detectors/report.mjs
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { inspect } from "../../skills/not-just-x/scripts/slop.mjs";
import { PARTS, POINTS, blind, complete, judged } from "./judge.mjs";
import { EDITOR, arg, armsFor, loadArms, loadTasks, outdated, saved, styleWords } from "./run.mjs";

const US = "not-just-x", NAMES = { en: "English", id: "Indonesian", zh: "Mandarin Chinese", ja: "Japanese (beta)", ko: "Korean (beta)", fr: "French (beta)" }, MODE = { casual: "content", clean: "general" }, READS = ["first", "second", "third"];
// The published page names the model, not the connection or provider prefix (for example deepseek/deepseek-v4.1-flash-1214).
const modelName = (name) => { const p = String(name).split("/"); return p.length > 1 ? p.slice(1).join("/") : name; };
const words = (t) => t.toLowerCase().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [], mean = (l) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : null);
const f = (x, d = 1) => (x == null ? "-" : x.toFixed(d)), pct = (x) => (x == null ? "-" : `${Math.round(100 * x)}%`);

// Share of words that differ: 0 for the same text, 1 if no word is left in place
function changedWords(a, b) {
  const x = words(a), y = words(b); let row = new Array(y.length + 1).fill(0);
  for (const w of x) { const next = [0]; for (let j = 0; j < y.length; j++) next.push(w === y[j] ? row[j] + 1 : Math.max(row[j + 1], next[j])); row = next; }
  return 1 - (2 * row[y.length]) / (x.length + y.length);
}
// 95% interval of a mean over tasks, always with the same random numbers
function interval(values) {
  if (values.length < 5) return null;
  let s = 7; const random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const means = Array.from({ length: 10000 }, () => mean(values.map(() => values[Math.floor(random() * values.length)]))).sort((a, b) => a - b);
  return [means[250], means[9749]];
}
const range = (values, d = 1) => { const i = interval(values); return i ? ` (${f(i[0], d)} to ${f(i[1], d)})` : ""; };

const arms = loadArms(), tasks = loadTasks(), style = await styleWords(), rows = [], open = [], judgements = [];
const habits = (task, text) => ({ slop: inspect(text, { mode: MODE[task.domain] ?? task.domain }).score, style: task.lang === "en" ? (100 * words(text).filter((w) => style.has(w)).length) / words(text).length : null });
for (const task of tasks) {
  const mine = armsFor(task.lang, arms), j = judged(task, mine);
  if (j.waiting || !complete(j.data)) { open.push(`${task.id} (${j.waiting ? `runs: ${j.waiting.join(", ")}` : `judge: ${PARTS.filter((p) => !j.data[p]?.arms).join(", ")}`})`); continue; }
  judgements.push({ ...j.data, task }); rows.push({ task, arm: "(draft)", ...habits(task, task.draft) });
  mine.forEach((a, i) => {
    const r = j.runs[i], ones = READS.map((p) => j.data[p].arms[a.name]);
    rows.push({ task, arm: a.name, run: r, ...habits(task, blind(r.text, task.draft).text), ...Object.fromEntries([...POINTS, "rank"].map((p) => [p, mean(ones.map((o) => o[p]))])), fact: j.data.facts.arms[a.name], moved: task.domain === "clean" ? changedWords(task.draft, r.text) : null, why: ones.map((o) => o.why) });
  });
}

if (arg("export")) {
  const lines = tasks.flatMap((t) => { const after = Object.fromEntries(armsFor(t.lang, arms).map((a) => [a.name, saved(t, a)?.text]).filter(([, x]) => x)); return Object.keys(after).length ? [JSON.stringify({ id: t.id.replace("/", "-"), lang: t.lang, genre: t.domain, before: t.draft, after })] : []; });
  writeFileSync(arg("export"), `${lines.join("\n")}\n`); console.log(`${lines.length} tasks written to ${arg("export")}`); process.exit();
}

const out = [], say = (...l) => out.push(...l), table = (head, body) => say(`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...body.map((r) => `| ${r.join(" | ")} |`), "");
const pick = (lang, arm, key) => rows.filter((r) => r.task.lang === lang && r.arm === arm).map((r) => (typeof key === "function" ? key(r) : r[key])).filter((x) => x != null);
const release = (a) => (a.repo ? `${a.release}, commit ${a.version.slice(0, 7)}` : a.name === US ? `files ${a.version}` : "-");
say("# Results", "", open.length ? `**Incomplete: ${rows.length ? judgements.length : 0} of ${tasks.length} tasks. Do not quote these numbers.** Open: ${open.join("; ")}.` : `Editor ${modelName(EDITOR)}, judge ${modelName(judgements[0].judge)}. The method was fixed before the run and is in [README.md](README.md).`, "", ...(outdated() ? [`not-just-x has changed since this run. These numbers belong to the version with the files ${arms.find((a) => a.name === US).version}.`, ""] : []));
for (const lang of ["en", "id", "zh", "ja", "ko", "fr"].filter((l) => judgements.some((j) => j.task.lang === l))) {
  const mine = armsFor(lang, arms), n = judgements.filter((j) => j.task.lang === lang).length, by = [...mine].sort((a, b) => mean(pick(lang, a.name, "rank")) - mean(pick(lang, b.name, "rank")));
  const domains = [...new Set(judgements.filter((j) => j.task.lang === lang).map((j) => j.task.domain))];
  say(`## ${NAMES[lang]}`, "", `${n} ${n === 1 ? "task" : "tasks"}, ${mine.length} versions each. Rank 1 is best. ${n < 5 ? "Too few tasks for intervals." : "In brackets: 95% interval over tasks."}`, "");
  table(["Arm", "Version", "Mean rank", ...["Natural", "Clear", "Fits", "Keeps the meaning"]], by.map((a) => [a.name, release(a), f(mean(pick(lang, a.name, "rank"))) + range(pick(lang, a.name, "rank")), ...POINTS.map((p) => f(mean(pick(lang, a.name, p))) + range(pick(lang, a.name, p)))]));
  say(`How often ${US} was placed higher, in ${READS.length * n} readings:`, "");
  table(["Against", "Higher", "Same place", "Lower", "Difference in rank"], by.filter((a) => a.name !== US).map((a) => {
    const pairs = judgements.filter((j) => j.task.lang === lang).flatMap((j) => READS.map((p) => j[p].arms[a.name].rank - j[p].arms[US].rank)), diff = rows.filter((r) => r.task.lang === lang && r.arm === US).map((r) => rows.find((x) => x.task === r.task && x.arm === a.name).rank - r.rank);
    return [a.name, pairs.filter((d) => d > 0).length, pairs.filter((d) => d === 0).length, pairs.filter((d) => d < 0).length, f(mean(diff)) + range(diff)];
  }));
  say("Facts, and harm on the human text:", "");
  table(["Arm", "Listed facts kept", "Statements changed per text", "Statements added per text", "Words changed in the human text"], by.map((a) => [a.name, pct(mean(pick(lang, a.name, (r) => r.fact.kept))), f(mean(pick(lang, a.name, (r) => r.fact.changed.length))), f(mean(pick(lang, a.name, (r) => r.fact.added.length))), pct(mean(pick(lang, a.name, "moved")))]));
  say("Machine habits, lower is less. The slop score is our own tool and favours our skill:", "");
  table(["Arm", "Our slop score, 0 to 100", ...(lang === "en" ? ["Style words per 100 words (Kobak et al.)"] : [])], [{ name: "(draft)" }, ...by].map((a) => [a.name, f(mean(pick(lang, a.name, "slop")), 0), ...(lang === "en" ? [f(mean(pick(lang, a.name, "style")))] : [])]));
  say("Effort per text:", "");
  table(["Arm", "Tokens read", "Tokens written", "List price", "Seconds", "Skill used", "No file"], by.map((a) => { const r = pick(lang, a.name, "run"); return [a.name, Math.round(mean(r.map((x) => x.read))).toLocaleString("en"), Math.round(mean(r.map((x) => x.written))).toLocaleString("en"), `$${f(mean(r.map((x) => x.cost)), 3)}`, f(mean(r.map((x) => x.seconds)), 0), a.name === "plain" ? "-" : `${r.filter((x) => x.loaded.length).length} of ${r.length}`, r.filter((x) => x.noFile).length]; }));
  say("Mean rank by domain. One or two tasks each, so this only shows where to look:", "");
  table(["Arm", ...domains.map((d) => `${d} (${judgements.filter((j) => j.task.lang === lang && j.task.domain === d).length})`)], by.map((a) => [a.name, ...domains.map((d) => f(mean(pick(lang, a.name, (r) => (r.task.domain === d ? r.rank : null)))))]));
}

// ---- Losses: every measure where another arm has a better mean, every task where not-just-x is in the lower half ----
say(`## Where ${US} loses`, "");
const CHECKS = [["mean rank", (r) => r.rank, -1], ...POINTS.map((p) => [{ natural: "natural", clear: "clear", fits: "fits", meaning: "keeps the meaning" }[p], (r) => r[p], 1]), ["listed facts kept", (r) => r.fact.kept, 1], ["statements changed", (r) => r.fact.changed.length, -1], ["statements added", (r) => r.fact.added.length, -1], ["words changed in the human text", (r) => r.moved, -1], ["our slop score", (r) => r.slop, -1], ["style words", (r) => r.style, -1], ["list price", (r) => r.run.cost, -1], ["seconds", (r) => r.run.seconds, -1]];
let losses = 0;
for (const lang of ["en", "id", "zh", "ja", "ko", "fr"].filter((l) => judgements.some((j) => j.task.lang === l))) {
  say(`### ${NAMES[lang]}`, "");
  for (const [name, get, sign] of CHECKS) {
    const better = armsFor(lang, arms).filter((a) => a.name !== US).map((a) => { const d = judgements.filter((j) => j.task.lang === lang).map((j) => { const [us, them] = [US, a.name].map((n) => get(rows.find((r) => r.task === j.task && r.arm === n))); return us == null || them == null ? null : sign * (them - us); }).filter((x) => x != null); return { name: a.name, d: mean(d), sure: (interval(d)?.[0] ?? -1) > 0 }; }).filter((x) => x.d > 1e-9).sort((x, y) => y.d - x.d);
    if (better.length) { losses++; say(`- **${name}**: behind ${better.map((b) => `${b.name}${b.sure ? "" : " (may be chance)"}`).join(", ")}`); }
  }
  const low = rows.filter((r) => r.task.lang === lang && r.arm === US && r.rank > (armsFor(lang, arms).length + 1) / 2);
  if (low.length) say("", `Tasks where ${US} is in the lower half, with the judge's reason:`, "", ...low.map((r) => `- ${r.task.id}, rank ${f(r.rank)}: ${r.why[0]}`));
  const slips = rows.filter((r) => r.task.lang === lang && r.arm === US && (r.fact.lost.length || r.fact.changed.length || r.fact.added.length));
  if (slips.length) say("", "Facts it lost, changed or added:", "", ...slips.flatMap((r) => [...r.fact.lost.map((x) => `- ${r.task.id}, lost: ${x}`), ...r.fact.changed.map((x) => `- ${r.task.id}, changed: "${x.draft}" to "${x.version}"`), ...r.fact.added.map((x) => `- ${r.task.id}, added: "${x}"`)]));
  say("");
}
if (!losses && judgements.length) say("On no measure is another arm ahead.", "");

// ---- Can the judge be trusted? ----
const pairSigns = judgements.flatMap((j) => { const names = Object.keys(j.first.arms); return names.flatMap((a, i) => names.slice(i + 1).map((b) => READS.map((p) => Math.sign(j[p].arms[a].rank - j[p].arms[b].rank)))); });
const agree = pairSigns.flatMap((signs) => { const nz = signs.filter(Boolean); return nz.slice(0, -1).flatMap((x, i) => nz.slice(i + 1).map((y) => x === y)); }), allThree = pairSigns.filter((s) => s.every(Boolean)), leaks = judgements.map((j) => j.leak).filter((l) => l?.of);
const cut = judgements.flatMap((j) => j.cut), refused = judgements.flatMap((j) => Object.values(j.facts.arms)).reduce((s, a) => s + a.refused, 0);
say("## The judge", "", `- Across the three readings, ${pct(agree.length ? agree.filter(Boolean).length / agree.length : null)} of reading pairs put two versions in the same order. Chance is 50%.${allThree.length ? ` All three readings agree on ${pct(allThree.filter((s) => s[0] === s[1] && s[1] === s[2]).length / allThree.length)} of the pairs they all ranked.` : ""}`);
if (leaks.length) say(`- Asked to name the tool behind each version, the judge was right ${leaks.reduce((s, l) => s + l.right, 0)} times out of ${leaks.reduce((s, l) => s + l.of, 0)}. Guessing gives about ${f(leaks.reduce((s, l) => s + l.chance, 0))}.`);
say(`- Labels or change lists were cut from ${cut.length} versions${cut.length ? ` (${[...new Set(cut)].map((a) => `${a} ${cut.filter((x) => x === a).length}`).join(", ")})` : ""}.`, `- ${refused} quotes of the fact check were not in the text and were dropped.`, "");

const text = out.join("\n");
if (open.length || arg("tasks") || arg("arms") || arg("set")) { console.log(text); console.log("Nothing was written, because this is not the whole comparison."); } else { writeFileSync(join(import.meta.dirname, "RESULTS.md"), text); console.log("RESULTS.md written"); }
