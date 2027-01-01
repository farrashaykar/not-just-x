import { test } from "node:test";
import assert from "node:assert/strict";
import { compare, extract, toNumber } from "../skills/not-just-x/scripts/facts.mjs";

const kinds = (a, b) => compare(a, b).items.map((x) => `${x.level}:${x.kind}`);
const clean = (a, b) => assert.deepEqual(compare(a, b).items, []);
const flags = (a, b, expected) => assert.ok(kinds(a, b).includes(expected), `expected ${expected}, got ${JSON.stringify(compare(a, b).items)}`);

test("reads numbers in both notations", () => {
  for (const [raw, value] of [["1,306", 1306], ["1.306", 1306], ["1.250,5", 1250.5], ["1,250.5", 1250.5], ["0.05", 0.05], ["0,125", 0.125], ["0.125", 0.125], ["12", 12], ["2.400.000", 2400000]]) assert.equal(toNumber(raw), value, raw);
});

test("leaves honest edits alone", () => {
  clean("In today's fast-paced world, we cut weekly meetings from 5 to 2.", "We cut weekly meetings from 5 to 2.");
  clean("Omzetnya naik 12 persen menjadi Rp40 juta.", "Omzet naik 12% menjadi Rp40.000.000.");
  clean("It took about four seconds.", "It took about 4 seconds.");
  clean("SATUSEHAT menerima data dari 3.057 rumah sakit.", "Data dari 3.057 rumah sakit diterima SATUSEHAT.");
  clean("We didn't redesign the form for fun. 7 of 10 users now finish it.", "We didn't do it for fun: 7 of 10 users now finish the redesigned form.");
});

test("catches numbers", () => {
  flags("Revenue grew 23% in 2024.", "Revenue grew 32% in 2024.", "changed:number");
  flags("Revenue grew a lot.", "Revenue grew 40%.", "changed:number");
  flags("The other closed with over 300 members.", "The other closed with 300 members.", "check:number");
  flags("Kurang dari 50 orang hadir.", "50 orang hadir.", "check:number");
  flags("We hired 5 engineers and 3 designers.", "We hired 3 engineers and 5 designers.", "check:number");
  flags("The fee is $40.", "The fee is €40.", "check:number");
  flags("Results were significant (p < 0.05).", "Results were significant (p < 0.01).", "changed:number");
});

test("catches names, links, quotes, citations and code", () => {
  flags("The study was led by Siti Rahma at UGM.", "The study was led by Siti Rahma at ITB.", "changed:name");
  flags("The report came from the ministry.", "The report came from the World Bank.", "changed:name");
  flags("See https://example.org/a for details.", "See https://example.org/b for details.", "changed:link");
  flags("She said “we never tested the backup” on Monday.", "She said “we did not test the backup” on Monday.", "changed:quote");
  flags("Sleep loss harms memory (Walker, 2017).", "Sleep loss harms memory.", "changed:citation");
  flags("As shown before [12].", "As shown before [13].", "changed:citation");
  flags("Run `npm ci` first.", "Run `npm install` first.", "changed:code");
  flags("Upgrade to v2.1.358 today.", "Upgrade to v2.1.385 today.", "changed:name");
});

test("catches moved certainty", () => {
  flags("The drug may reduce pain.", "The drug reduces pain.", "check:certainty");
  flags("Obat ini mungkin mengurangi nyeri.", "Obat ini mengurangi nyeri.", "check:certainty");
  flags("Coffee was associated with lower risk.", "Coffee led to lower risk.", "check:certainty");
  flags("The log does not prove who opened it.", "The log proves who opened it.", "check:negation");
  flags("Sebagian pasien pulih.", "Semua pasien pulih.", "check:certainty");
});

test("does not treat ordinary capitals as names", () => {
  assert.deepEqual(extract("The report is late. Nobody noticed.").name, []);
  assert.deepEqual(extract("# Why We Moved The Office\n\nIt was cheaper.").name, []);
  assert.deepEqual(extract("Kami pindah kantor. Alasannya biaya.").name, []);
});

// Found by editing drafts with planted traps, 27 December 2026
const notes = (a, b) => compare(a, b).items.map((x) => x.message).join("; ");
test("a decimal comma that becomes a point is reported", () => { assert.match(notes("Hampir separuh (48,6%) setuju.", "Hampir separuh (48.6%) setuju."), /decimal/); assert.equal(notes("In all, 1,250 came.", "In all, 1250 came."), ""); });
test("p < .05 is not p = .05", () => assert.match(notes("The effect was significant, p < .05.", "The effect was significant, p = .05."), /became/));
test("a bigger role than the original is reported", () => {
  assert.match(notes("Helped the team move the payroll.", "Led the payroll move for the team."), /role/); assert.match(notes("Membantu admin gudang.", "Mengelola gudang bersama admin."), /role/);
  assert.equal(notes("The delay led nowhere.", "The delay led to nothing.").includes("role"), false); assert.equal(notes("She finished it.", "She managed to finish it.").includes("role"), false);
});
test("a citation that moved to another claim is reported", () => {
  const a = "Short sleep lowers recall in students (Walker, 2010). Coffee improves attention for several hours.", moved = "Short sleep lowers recall in students. Coffee improves attention for several hours (Walker, 2010).";
  assert.match(notes(a, moved), /another claim/); assert.equal(notes(a, "Students recall less after short sleep (Walker, 2010). Coffee improves attention for hours."), ""); assert.equal(notes(a, a), "");
});
test("empty formulas and the month of May are not hedges", () => { assert.equal(notes("Dapat diketahui bahwa 58 siswa setuju.", "58 siswa setuju."), ""); assert.equal(notes("We met in May and in June.", "We met twice, in spring and in June.").includes("hedge"), false); });

test("'dapat' inside a wish or a hope is not a hedge", () => {
  const kinds = (a, b) => compare(a, b).items.map((x) => x.kind);
  assert.ok(!kinds("Buku dipinjam 40 kali. Ke depannya, diharapkan perpustakaan dapat terus memberikan manfaat.", "Buku dipinjam 40 kali.").includes("certainty"));
  assert.ok(!kinds("Buku dipinjam 40 kali. Semoga layanan ini dapat berkembang.", "Buku dipinjam 40 kali.").includes("certainty"));
  assert.ok(kinds("Kurang tidur dapat menurunkan nilai siswa.", "Kurang tidur menurunkan nilai siswa.").includes("certainty"));
});

test("best-case timings stay best-case and exact percentages stay exact", () => {
  const best = compare("The script ran 3 times, fastest 8s.", "The script ran 3 times and only needs 8s.");
  assert.ok(best.items.some((x) => x.level === "check" && x.kind === "qualifier" && /fastest/.test(x.from) && /only/.test(x.to)), JSON.stringify(best.items));
  flags("The script ran 3 times, fastest 8s.", "The script only needs 8s.", "check:qualifier");
  flags("The script ran 3 times, fastest 8s.", "The script only needs 8s.", "check:number");

  flags("Refunds fell 12%.", "Refunds fell about 12%.", "check:number");
  flags("Refunds fell 12%.", "Refunds fell about a dozen percent.", "check:qualifier");
  flags("Omzet naik 12%.", "Omzet naik sekitar 12%.", "check:number");
  flags("退款率为 12%。", "退款率大约 12%。", "check:number");
  clean("Refunds fell about 12%.", "Refunds fell around 12%.");
  clean("The script ran 3 times, fastest 8s.", "The script ran 3 times, quickest 8s.");
});

test("shifted dates are reported without inventing a hedge", () => {
  flags("The report is due Friday.", "The report is due Thursday.", "changed:date");
  flags("The report is due 4 May.", "The report is due 4 June.", "changed:date");
  flags("Rapat dijadwalkan Senin, 7 April.", "Rapat dijadwalkan Selasa, 7 April.", "changed:date");
  flags("会议定在周一。", "会议定在周二。", "changed:date");
  const may = compare("We met in May and in June.", "We met in June.");
  assert.ok(may.items.some((x) => x.kind === "date"), JSON.stringify(may.items));
  assert.ok(!may.items.some((x) => x.kind === "certainty"), JSON.stringify(may.items));
});

test("obligations are not flattened into recommendations in any language", () => {
  const en = compare("Applicants must submit by Friday.", "Applicants should submit by Friday.");
  assert.ok(en.items.some((x) => x.level === "check" && x.kind === "modality" && /obligation/.test(x.message) && x.from === "must" && x.to === "should"), JSON.stringify(en.items));
  flags("Peserta wajib membawa KTP.", "Peserta disarankan membawa KTP.", "check:modality");
  flags("申请人必须在周五前提交表格。", "建议申请人在周五前提交表格。", "check:modality");
  flags("Applicants should keep the receipt.", "Applicants must keep the receipt.", "check:modality");
  clean("Applicants must submit by Friday.", "Applicants have to submit by Friday.");
  clean("Peserta wajib membawa KTP.", "Peserta harus membawa KTP.");
});

test("degree bounds and ceilings stay when the number stays", () => {
  const cases = [
    ["You can save up to 30% on every order.", "You can save 30% on every order."],
    ["You can save a maximum of 30% on every order.", "You can save 30% on every order."],
    ["The highest saving is 30%.", "The saving is 30%."],
    ["这款套餐最高能省 30%。", "这款套餐能省 30%。"],
    ["这款套餐最多能省 30%。", "这款套餐能省 30%。"],
    ["每天至多 3 次。", "每天 3 次。"],
  ];
  for (const [before, after] of cases) {
    const r = compare(before, after);
    assert.equal(r.changed, 0, `${before} -> ${after}: ${JSON.stringify(r.items)}`);
    assert.ok(r.items.some((x) => x.level === "check" && x.kind === "qualifier"), `${before} -> ${after}: ${JSON.stringify(r.items)}`);
  }
  clean("You can save up to 30% on every order.", "You can save at most 30% on every order.");
  clean("最高能省 30%。", "最多能省 30%。");
});

test("Chinese dates, Latin-script names and negation are tracked", () => {
  flags("会议定在 9 月 12 日。", "会议定在 9 月 13 日。", "changed:date");
  flags("报名截止 2025 年 5 月 3 日。", "报名截止 2025 年 6 月 3 日。", "changed:date");
  flags("下周三交材料。", "下周四交材料。", "changed:date");
  flags("由 AP 和 MS 负责。", "由 Apple 和 MS 负责。", "changed:name");
  flags("研究没有发现显著差异。", "研究发现显著差异。", "check:negation");
  flags("本品不含防腐剂。", "本品含防腐剂。", "check:negation");
  flags("材料未提交。", "材料已提交。", "check:negation");
  clean("研究没有发现显著差异，参与者可能不收费。", "研究未发现显著差异，参与者或许不收费。");
  clean("这家店不错。", "这家店很好。");
});

test("ranges compare by value, catch endpoint changes and report a reversed order", () => {
  clean("The range is 10-20.", "The range is 10 to 20.");
  clean("The range is 10–20.", "The range is 10 to 20.");
  clean("It covers 10 - 20 kg.", "It covers 10 to 20 kg.");
  clean("The price is $10–$20.", "The price is $10 to $20.");
  flags("The range is 10-20.", "The range is 10-25.", "changed:number");
  flags("The price is $10–$20.", "The price is $10–$25.", "changed:number");
  const reversed = compare("The range is 10-20.", "The range is 20-10.");
  assert.ok(reversed.items.some((x) => x.level === "check" && x.kind === "number" && /reversed/.test(x.message)), JSON.stringify(reversed.items));
});

test("defined acronyms keep the entity, while translated or swapped entities are reported", () => {
  clean("The report came from the World Health Organization (WHO).", "The report came from WHO.");
  clean("世界卫生组织（WHO）发布报告。", "WHO 发布报告。");
  clean("WHO 发布报告。", "世界卫生组织（WHO）发布报告。");
  flags("The report came from the World Health Organization (WHO).", "The report came from the World Trade Organization (WTO).", "changed:name");
  flags("The report came from the Ministry of Health.", "The report came from Kementerian Kesehatan.", "changed:name");
});

test("Han-character personal names framed by person cues are tracked", () => {
  flags("由王小明负责。", "由李大明负责。", "changed:name");
  flags("王小明说项目已完成。", "李大明说项目已完成。", "changed:name");
  flags("张三和李四参加了会议。", "张三和王五参加了会议。", "changed:name");
  flags("记者王小明报道了此事。", "记者李大明报道了此事。", "changed:name");
  flags("会议由王小明主持。", "会议由李大明主持。", "changed:name");
  clean("许多人参加了活动。", "很多人参加了活动。");
  clean("程序运行正常。", "程序运行得很正常。");
  clean("他高兴地笑了。", "他开心地笑了。");
  clean("周报已经发了。", "周报上周就发了。");
});

test("month-less days and numeric months stay distinct in English, Indonesian and Chinese", () => {
  flags("The meeting is on the 12th.", "The meeting is in December.", "changed:date");
  flags("The 12th was rainy.", "December was rainy.", "changed:date");
  flags("Rapat tanggal 12.", "Rapat bulan 12.", "changed:date");
  flags("会议定在 12 日。", "会议定在 12 月。", "changed:date");
  flags("会议定在 12 号。", "会议定在 13 号。", "changed:date");
  clean("会议定在 12 日。", "会议定在 12 号。");
  clean("会议定在 12 月。", "会议定在 12 月。");
  clean("Rapat tanggal 12.", "Rapat 12.");
  flags("The meeting is on the 12th.", "The meeting is on the 12th of May.", "changed:date");
});

test("units, vague quantities, time windows and leftover placeholders are guarded", () => {
  flags("The session lasts 15 minutes.", "The session lasts 15 hours.", "changed:number");
  clean("The session lasts 15 minutes.", "The session lasts 15 min.");
  flags("The session lasts 15 minutes.", "The session lasts a dozen minutes.", "changed:number");
  flags("会议持续 15 分钟。", "会议持续 15 小时。", "changed:number");
  flags("会议持续 15 分钟。", "会议持续十几分钟。", "changed:number");
  flags("请在 3 天内提交。", "请在 3 天后提交。", "check:window");
  clean("Reply by Friday.", "Reply before Friday.");
  flags("Reply within 2 days.", "Reply after 2 days.", "check:window");
  flags("The trial runs until 30 June.", "The trial runs from 30 June.", "check:window");
  flags("The rule has applied since 2021.", "The rule applied in 2021.", "check:window");
  flags("It is 12 kg.", "It is 12.", "check:number");
  flags("It is 12 kg.", "It is 12 km.", "changed:number");
  flags("We will notify you by Friday.", "We will notify you [fill in: date] by Friday.", "check:gap");
  flags("We will notify you [fill in: date] by Friday.", "We will notify you [fill in: date] by Friday.", "check:gap");
  clean("We will notify you [fill in: date] by Friday.", "We will notify you by Friday.");
});

test("Japanese, Korean and French dates, units and precision markers are tracked", () => {
  flags("毎日15分で練習します。", "毎日15時間で練習します。", "changed:number");
  flags("作業は15分です。", "作業は15時間です。", "changed:number");
  clean("毎日15分で練習します。", "毎日15 minで練習します。");
  flags("最大で約40%削減されます。", "40%削減されます。", "check:qualifier");
  flags("40%以上の人が賛成しています。", "40%の人が賛成しています。", "check:qualifier");
  flags("4月15日まで無料です。", "4月16日まで無料です。", "changed:date");
  flags("4月15日以降に申し込めます。", "4月15日までに申し込めます。", "check:window");
  clean("この店は予約3件です。", "この店は3件です。");
  flags("第3章の売上は12%増です。", "第3章の売上は13%増です。", "changed:number");

  flags("작업 시간을 최대 약 40% 줄입니다.", "작업 시간을 40% 줄입니다.", "check:qualifier");
  flags("무료 체험은 4월 15일까지입니다.", "무료 체험은 4월 16일까지입니다.", "changed:date");
  flags("2026년 4월 15일 개강합니다.", "2026년 4월 16일 개강합니다.", "changed:date");
  assert.deepEqual(extract("무료 체험은 4월 15일까지입니다.").date, ["month 4 day 15"]);
  flags("15분 걸립니다.", "15시간 걸립니다.", "changed:number");
  flags("참가자는 5명 이상입니다.", "참가자는 5명입니다.", "check:number");
  clean("참가자는 5명 이상입니다.", "참가자는 최소 5명입니다.");

  flags("Le délai est de 15 minutes.", "Le délai est de 15 heures.", "changed:number");
  clean("Le délai est de 15 minutes.", "Le délai est de 15 min.");
  flags("La réduction est d'environ 40 %.", "La réduction est de 40 %.", "check:qualifier");
  clean("La réduction est d'environ 40 %.", "La réduction est d'à peu près 40 %.");
  flags("L'essai est ouvert jusqu'au 15 avril.", "L'essai est ouvert jusqu'au 16 avril.", "changed:date");
  flags("L'essai est ouvert jusqu'au 15 avril 2026.", "L'essai est ouvert jusqu'au 15 avril 2027.", "changed:date");
  flags("La réunion est lundi.", "La réunion est mardi.", "changed:date");
  flags("En mai 2026, nous ouvrons.", "En juin 2026, nous ouvrons.", "changed:date");
  flags("En mai, nous ouvrons.", "En juin, nous ouvrons.", "changed:date");
  clean("En mai, nous ouvrons.", "Nous ouvrons en mai.");
  assert.deepEqual(extract("Mars is the fourth planet.").date, []);
  flags("Les inscriptions sont ouvertes à partir du 15 avril.", "Les inscriptions sont ouvertes jusqu'au 15 avril.", "check:window");
  assert.deepEqual(extract("L'essai est ouvert jusqu'au 15 avril 2026.").date, ["2026 year month 4 day 15"]);
  flags("Il faut au moins 3 jours.", "Il faut 3 jours.", "check:qualifier");
  flags("Le traitement prend 40 % maximum.", "Le traitement prend 40 %.", "check:qualifier");
  clean("L'essai est ouvert jusqu'au 15 avril.", "L'essai court jusqu'au 15 avril.");
  clean("La réunion est lundi.", "La réunion aura lieu lundi.");
});

test("ISO and numeric calendar dates compare by date value", () => {
  flags("Dates: 2027-01-02.", "Dates: 2027-02-01.", "changed:date");
  flags("Report issued 2027/01/02.", "Report issued 2027/02/01.", "changed:date");
  clean("Dates: 2027-01-02.", "Dates: 2027-01-02.");
  clean("Report issued 2027/01/02.", "Report issued on 2027-01-02.");
  const j = compare("Dates: 2027-01-02.", "Dates: 2027-02-01.");
  assert.ok(j.items.some((x) => x.from === "2027 year month 1 day 2" || x.from === "2 January 2027" || /2027 year month 1 day 2/.test(x.from ?? "")), JSON.stringify(j.items));
});

test("range meaning is guarded when a range becomes separate choices", () => {
  flags("The range is 3-5 days.", "The range is 3 or 5 days.", "check:number");
  flags("The range is 3 or 5 days.", "The range is 3-5 days.", "check:number");
  clean("The range is 3-5 days.", "The range is 3 to 5 days.");
});

test("polarity flips are reported", () => {
  flags("The board approved the plan.", "The board rejected the plan.", "changed:polarity");
  flags("Peserta setuju dengan rencana.", "Peserta menolak rencana.", "changed:polarity");
  flags("Le conseil a approuvé le plan.", "Le conseil a rejeté le plan.", "changed:polarity");
  flags("会议批准了计划。", "会议拒绝了计划。", "changed:polarity");
  clean("The board approved the plan after it rejected the draft.", "The board approved the plan after it rejected the draft.");
  clean("The board approved the plan.", "The board approved the plan.");
});

test("future plans do not silently become completed actions", () => {
  flags("The board will approve the plan.", "The board has approved the plan.", "changed:tense");
  flags("The board will approve the plan.", "The board approved the plan.", "check:tense");
  clean("The board will approve the plan.", "The board is going to approve the plan.");
  flags("Dewan akan menyetujui rencana.", "Dewan sudah menyetujui rencana.", "changed:tense");
  clean("Dewan akan menyetujui rencana.", "Dewan bakal menyetujui rencana.");
});

test("actor swaps are reported when the rest of the sentence stays", () => {
  flags("Volunteers painted the fence.", "The council painted the fence.", "changed:actor");
  const sameActor = compare("The board approved the plan.", "The board rejected the plan.");
  assert.ok(!sameActor.items.some((x) => x.kind === "actor"), JSON.stringify(sameActor.items));
  clean("SATUSEHAT menerima data dari 3.057 rumah sakit.", "Data dari 3.057 rumah sakit diterima SATUSEHAT.");
  const named = compare("The report came from the ministry.", "The report came from the World Bank.");
  assert.ok(named.items.some((x) => x.kind === "name"), JSON.stringify(named.items));
  assert.ok(!named.items.some((x) => x.kind === "actor"), JSON.stringify(named.items));
});

test("short names and sentence-initial names are not silently lost", () => {
  flags("AI and Bo Li wrote this.", "Bo Li wrote this.", "changed:name");
  flags("Bo Li wrote this.", "Wrote this.", "changed:name");
  clean("AI and Bo Li wrote this.", "The report was written by AI and Bo Li.");
  assert.ok(extract("Bo Li wrote this.").name.includes("Bo Li"));
});

test("the fact guard checks fidelity to the draft, not whether the draft is true", () => {
  const r = compare("The study reports a 42% saving in 2025.", "The study reports a 42% saving in 2025.");
  assert.deepEqual(r.items, []);
  const changed = compare("The study reports a 42% saving in 2025.", "The study reports a 45% saving in 2025.");
  assert.ok(changed.changed >= 1);
  assert.ok(changed.items.some((x) => x.kind === "number"));
});
