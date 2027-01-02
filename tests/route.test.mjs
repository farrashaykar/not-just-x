import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const route = (q, opts) => routeQuery(q, opts);
test("routeQuery suggests the expected domain and sub-medium for clear requests", () => {
  const cases = [
    ["bikinin caption instagram dari catatan ini, santai aja", "content", "caption"],
    ["rapihin ringkasan dashboard penjualan buat direksi", "data", "dashboard"],
    ["perbaiki surat lamaran kerja yang kaku", "career", "cover-letter"],
    ["make the error message in this upload form clearer", "ux", "errors"],
    ["tighten this system prompt and keep the JSON keys", "prompt", "system"],
    ["buat pengumuman kantor tentang libur 17 Desember", "formal", "notices"],
    ["bikinin naskah video pendek dari catatan ini", "content", "script"],
    ["tighten this podcast intro script", "content", "script"],
    ["caption for a tiktok video", "content", "caption"],
    ["clean up the comments in this bash script", "code", "comments"],
    ["write API reference docs for the refunds endpoint", "code", "api-reference"],
    ["tulis dokumentasi API untuk endpoint refund", "code", "api-reference"],
    ["write a code quality report for the parser module", "code", "quality"],
    ["tulis laporan kualitas kode untuk modul ini", "code", "quality"],
    ["edit this thesis abstract for a journal", "academic", "paper"],
    ["rapihin rubrik penilaian dan rencana pembelajaran", "education", "rubric-lesson"],
    ["bikinin pidato perpisahan singkat untuk ketua RT", "formal", "speech"],
    ["rapihin sambutan pembukaan acara", "formal", "speech"],
    ["write a short wedding toast", "formal", "speech"],
    ["buat panduan cara reset password untuk pengguna", "docs", "guide"],
    ["write a help center article about refunds", "docs", "guide"],
    ["write alt text for a photo of a red bike outside the shop", "ux", "alt-text"],
    ["tulis deskripsi gambar untuk foto produk sepatu", "ux", "alt-text"],
    ["write chart alt text for this bar chart", "data", "charts"],
    ["write an image prompt for a product photo of a red bike", "prompt", "image-prompts"],
    ["bikinin prompt gambar untuk thumbnail podcast", "prompt", "image-prompts"],
    ["turn these notes into a prompt for an image generation model", "prompt", "image-prompts"],
    ["turn these notes into a 3-slide deck outline with speaker notes", "formal", "slides"],
    ["rapihin slide presentasi ini", "formal", "slides"],
    ["bikinin outline pitch deck untuk investor", "formal", "slides"],
    ["write an SEO title and meta description for this coffee shop page", "product", "seo"],
    ["tulis judul SEO dan meta description untuk halaman produk ini", "product", "seo"],
    ["optimasi slug url dan heading halaman", "product", "seo"],
    ["edit this newsletter issue and its subject line", "content", "newsletter"],
    ["tulis newsletter bulanan untuk anggota koperasi", "content", "newsletter"],
  ];
  for (const [q, dom, sub] of cases) {
    const r = route(q);
    assert.equal(r.needsReview, false, q);
    assert.ok(r.domains.some((d) => d.id === dom), `${q} -> ${r.domains.map((d) => d.id)}`);
    assert.ok(r.subs.some((s) => s.key === `${dom}/${sub}`), `${q} -> ${r.subs.map((s) => s.key)}`);
    assert.ok(r.chosen && existsSync(join(ROOT, "skills/not-just-x", r.chosen.core.replace(/^references\//, "references/"))));
    assert.equal(r.chosen.sub, `${dom}/${sub}`, `${q} -> chosen ${r.chosen.sub}`);
    assert.equal(r.subs[0].key, r.chosen.sub, `${q} -> top sub ${r.subs[0].key}`);
    assert.ok(existsSync(join(ROOT, "skills/not-just-x", r.subs[0].file.replace(/^references\//, "references/"))));
  }
});
test("routeQuery reports review, check-only and register-only flags instead of forcing a domain", () => {
  const none = route("zzzz");
  assert.equal(none.needsReview, true);
  assert.equal(none.chosen, null);
  assert.equal(route("ini kerasa AI ga? tandain aja, jangan diubah dulu").checkOnly, true);
  assert.equal(route("bikin lebih santai").registerOnly, true);
  assert.equal(route("buat caption tentang acara pembukaan").chosen.sub, "content/caption");
  assert.equal(route("bikin tutorial video pendek").chosen.sub, "content/script");
});
test("route CLI returns JSON and reads a draft file", () => {
  const r = spawnSync(process.execPath, [join(ROOT, "skills/not-just-x/scripts/route.mjs"), "rapihin cover letter ini", "--json", "--top", "2"], { encoding: "utf8" });
  assert.equal(r.status, 0);
  const j = JSON.parse(r.stdout);
  assert.equal(j.domains.length, 2);
  assert.equal(j.chosen.core, "references/mediums/career/core.md");
});
test("route CLI without arguments prints usage and exits one", () => {
  const r = spawnSync(process.execPath, [join(ROOT, "skills/not-just-x/scripts/route.mjs")], { encoding: "utf8" });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Usage: node scripts\/route\.mjs/);
});
test("route CLI rejects invalid --top and unreadable drafts", () => {
  const script = join(ROOT, "skills/not-just-x/scripts/route.mjs");
  for (const value of ["0", "abc"]) {
    const r = spawnSync(process.execPath, [script, "caption", "--top", value], { encoding: "utf8" });
    assert.equal(r.status, 1, value);
    assert.match(r.stderr, /--top must be a positive number/);
  }
  const missing = spawnSync(process.execPath, [script, "caption", "--draft", join(ROOT, "no-such-file.md")], { encoding: "utf8" });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /cannot read/);
});
test("generic everyday aliases are not router triggers", () => {
  const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
  const all = Object.values(manifest.domains).flatMap((d) => Object.values(d.subs).flatMap((s) => s.aliases ?? []));
  for (const bad of ["price", "plan", "support", "refund", "summary", "explanation", "feedback", "reply", "review", "confirm", "post", "thread", "utas", "in the code", "this code", "di kode", "kode ini", "hero", "landing", "numbers", "statistics", "statistik", "disclosure"]) assert.ok(!all.includes(bad), `generic alias still present: ${bad}`);
  for (const q of ["the support team sent a note", "a simple plan for Saturday", "a short summary of the meeting", "an explanation of photosynthesis"]) {
    const r = route(q);
    assert.notEqual(r.chosen?.sub, "product/pricing-support", q);
    assert.equal(r.subs[0]?.key, r.chosen?.sub, q);
  }
  for (const q of ["the hero of the story", "landing the plane"]) {
    const r = route(q);
    assert.notEqual(r.chosen?.sub, "product/landing", q);
    assert.ok(r.tokens.every((t) => t !== "hero" && t !== "landing"), q);
  }
  for (const q of ["an explanation of photosynthesis", "give me an explanation of this error", "what is a plain explanation of inflation"]) {
    const r = route(q);
    assert.notEqual(r.chosen?.sub, "education/rubric-lesson", q);
    assert.ok(!r.tokens.includes("explanation"), q);
  }
  for (const q of ["write a lesson explanation about photosynthesis for my class", "buat penjelasan pelajaran tentang fotosintesis untuk siswa"]) {
    const r = route(q);
    assert.equal(r.chosen?.sub, "education/rubric-lesson", q);
  }
  for (const q of ["write a landing page for a bike shop", "hero section copy for this page", "rapihin halaman landing produk ini"]) {
    const r = route(q);
    assert.equal(r.chosen?.sub, "product/landing", q);
  }
  for (const q of ["what are the numbers in this report", "traffic statistics for the site", "send me the disclosure form", "berapa statistik pengunjung bulan ini"]) {
    const r = route(q);
    assert.notEqual(r.chosen?.sub, "academic/citations-stats", q);
    assert.ok(r.tokens.every((t) => !["statistic", "statistik", "disclosure"].includes(t)), q);
  }
  for (const q of ["check the statistical reporting and p-value in this paper", "write an AI-use disclosure for this paper", "rapihin daftar pustaka dan sitasi paper ini"]) {
    const r = route(q);
    assert.equal(r.chosen?.sub, "academic/citations-stats", q);
  }
});
test("route CLI human output lists sub files, alternatives and review notes", () => {
  const script = join(ROOT, "skills/not-just-x/scripts/route.mjs");
  const r = spawnSync(process.execPath, [script, "rapihin cover letter ini"], { encoding: "utf8" });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /domain: career/);
  assert.match(r.stdout, /sub: career\/cover-letter/);
  assert.match(r.stdout, /file: references\/mediums\/career\/cover-letter\.md/);
  assert.match(r.stdout, /other subs:/);
  assert.match(r.stdout, /other domains:/);
  const check = spawnSync(process.execPath, [script, "ini kerasa AI ga? tandain aja, jangan diubah dulu"], { encoding: "utf8" });
  assert.match(check.stdout, /check-only request; do not edit the text/);
  const tone = spawnSync(process.execPath, [script, "bikin lebih santai"], { encoding: "utf8" });
  assert.match(tone.stdout, /register or tone request/);
});
