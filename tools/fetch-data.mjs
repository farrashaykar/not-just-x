#!/usr/bin/env node
// Downloads the texts that the rules are measured on. Texts with a licence that allows passing them on go to data/texts/ and are part of
// this repository. The others may be read and counted but not passed on: they go to data/cache/, which git ignores.
//   node tools/fetch-data.mjs            everything that is missing
//   node tools/fetch-data.mjs wiki-id    one source, again
// Every line is { id, lang, label: "human" | "ai", genre, model, licence, credit, ref, text }. Sources are described in data/README.md.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { inspect } from "../skills/not-just-x/scripts/slop.mjs";
import { AI_TEMPLATES, SENSITIVE } from "./social-curate.mjs";

const DATA = join(import.meta.dirname, "../data"), HF = "https://datasets-server.huggingface.co";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, type = "json") {
  for (let i = 0; ; i++) {
    const r = await fetch(url, { headers: { "user-agent": "text-research/1.0" }, signal: AbortSignal.timeout(30000) }).catch((e) => ({ ok: false, status: e.message }));
    if (r.ok) return type === "json" ? r.json() : r.text();
    if (i === 7) throw new Error(`${r.status} ${url}`);
    await wait(Math.max(1000 * Number(r.headers?.get("retry-after") ?? 0), 1500 * 2 ** Math.min(i, 4)));
  }
}
async function rows(dataset, config, split, where, max) {
  const out = [], q = `dataset=${encodeURIComponent(dataset)}&config=${config}&split=${split}`;
  for (let offset = 0; offset < max; offset += 100) {
    const j = await get(`${HF}/${where ? "filter" : "rows"}?${q}${where ? `&where=${encodeURIComponent(where)}` : ""}&offset=${offset}&length=${Math.min(100, max - offset)}`);
    out.push(...j.rows.map((r) => r.row));
    if (offset + 100 >= j.num_rows_total) break;
  }
  return out;
}
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", apos: "'" };
const html = (t) => t.replace(/<(script|style|figure|blockquote|table)[\s\S]*?<\/\1>/g, "").replace(/<\/(p|h\d|li|div)>|<br ?\/?>/g, "\n\n").replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m).replace(/[ \t]+/g, " ").replace(/\s*\n\s*\n\s*/g, "\n\n").trim();
function wikitext(t) {
  let s = t.replace(/<!--[\s\S]*?-->/g, "").replace(/<ref[^>]*\/>/g, "").replace(/<ref[\s\S]*?<\/ref>/g, "").replace(/<(gallery|math|table|div)[\s\S]*?<\/\1>/g, "").replace(/\{\|[\s\S]*?\n\|\}/g, "");
  for (let old; old !== s; ) { old = s; s = s.replace(/\{\{[^{}]*\}\}/g, "").replace(/\[\[(?:Berkas|File|Gambar|Image|Kategori|Category):(?:[^[\]]|\[\[[^\]]*\]\])*\]\]/gi, ""); }
  return s.replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\[https?:\S+ ?([^\]]*)\]/g, "$1").replace(/'{2,}/g, "").replace(/<[^>]+>/g, "").split("\n").filter((l) => /[.!?]["”)]?\s*$/.test(l) && !/^[=*#:;|!]/.test(l)).join("\n\n").trim();
}
const wiki = async (q) => { await wait(1500); return (await get(`https://id.wikipedia.org/w/api.php?${new URLSearchParams({ action: "query", format: "json", formatversion: 2, ...q })}`)).query; };
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu;
const words = (t) => (t.match(CJK)?.length ?? 0) + (t.replace(CJK, " ").match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;
// Long texts are cut at a sentence end, so that both sides have similar lengths
const cut = (t, max = 450) => { const s = t.split(/(?<=[.!?]["”)]?\s)/); let out = "", n = 0; for (const x of s) { if (n && n + words(x) > max) break; out += x; n += words(x); } return out.trim(); };
const cutBeta = (t, max = 450) => { const s = t.split(/(?<=[.!?])(?=\s|$)|(?<=[。！？])/); let out = "", n = 0; for (const x of s) { if (n && n + words(x) > max) break; out += x; n += words(x); } return out.trim(); };
// A spread sample of the Wikimedia article dump on Hugging Face (CC-BY-SA-3.0), filtered to readable prose and cut at a sentence end.
const wikiBeta = (lang, config, name) => async ()=>{
  const probe = await get(`${HF}/rows?dataset=wikimedia%2Fwikipedia&config=${config}&split=train&offset=0&length=1`);
  const total = probe.num_rows_total, out = [], seen = new Set();
  for (const frac of [0.03, 0.17, 0.31, 0.45, 0.59, 0.73, 0.87]) {
    const offset = Math.floor(total * frac);
    const j = await get(`${HF}/rows?dataset=wikimedia%2Fwikipedia&config=${config}&split=train&offset=${offset}&length=100`);
    for (const item of j.rows ?? []) {
      const r = item.row, title = String(r.title ?? "");
      let raw = String(r.text ?? "").replace(/\[\d+\]/g, "").replace(/\n{2,}/g, "\n\n").trim();
      if (/https?:\/\/|\{\{|\[\[|\]\]|<[a-z/]|\|/i.test(raw)) continue;
      if (lang === "ko") raw = raw.replace(/([.!?])(?=[가-힣A-Za-z0-9])/g, "$1 ");
      const text = cutBeta(raw, 450);
      if (!title || title.length > 90 || words(text) < 80) continue;
      const key = text.slice(0, 120).toLowerCase(); if (seen.has(key)) continue; seen.add(key);
      out.push({ id: `${lang}wiki-${r.id}`, lang, label: "human", genre: "encyclopedia", model: null, licence: "CC-BY-SA-3.0", credit: `${name} Wikipedia contributors`, ref: r.url, title, text });
      if (out.length >= 100) return out;
    }
  }
  return out;
};

// Open-source UI copy (MIT or Apache-2.0), pinned to one commit each. Short human interface strings for English and Indonesian.
const UI_PROJECTS = {
  hoppscotch: { repo: "hoppscotch/hoppscotch", sha: "807421e03691b6c0c1355a34b7dbde17a7a16200", en: "packages/hoppscotch-common/locales/en.json", id: "packages/hoppscotch-common/locales/id.json", licence: "MIT", credit: "Hoppscotch contributors" },
  jitsi: { repo: "jitsi/jitsi-meet", sha: "4e71bbc5ab578931ce6eac9ef471a9069b8b05af", en: "lang/main.json", id: "lang/main-id.json", licence: "Apache-2.0", credit: "Jitsi Meet contributors" },
  zulip: { repo: "zulip/zulip", sha: "1476eb0b3d5adcfa8e159b3c0e58bfa027cc4cce", pair: "locale/id/translations.json", licence: "Apache-2.0", credit: "Zulip contributors" },
  medusa: { repo: "medusajs/medusa", sha: "bcca1e18c19dba5e62b9fe267495b35bcc343d4d", en: "packages/admin/dashboard/src/i18n/translations/en.json", id: "packages/admin/dashboard/src/i18n/translations/id.json", licence: "MIT", credit: "Medusa contributors" },
  strapi: { repo: "strapi/strapi", sha: "34eb4370b8ca2eabd707bc86f076c7dd3397a937", en: "packages/core/admin/admin/src/translations/en.json", id: "packages/core/admin/admin/src/translations/id.json", licence: "MIT", credit: "Strapi contributors" },
};
const UI_ID_CUE = /\b(?:yang|dan|atau|untuk|tidak|belum|sudah|dengan|pada|dari|ini|itu|anda|kamu|pilih|buka|tutup|simpan|hapus|salin|tempel|cari|muat|kirim|ubah|tambah|semua|gagal|berhasil|sedang|akan|harus|bisa|dapat|lagi|juga|hanya|lebih|paling|setiap|saat|jika|agar|supaya|karena|oleh|dalam|atas|bawah|sebelum|sesudah|kembali|ulang|lanjut|selesai|mulai|hentikan|jalankan|gunakan|masukkan|keluar|masuk|daftar|halaman|pengaturan|tema|bahasa|waktu|tanggal|nama|kunci|nilai|ukuran|jumlah|hasil|kesalahan|pesan|contoh|kode|berkas|folder|proyek|koleksi|lingkungan|permintaan|respons|akun|pengguna|profil|izin|akses|sandi|rahasia|aman|bahaya|bersihkan|perbarui|segarkan|unduh|unggah|impor|ekspor|bagikan|hubungkan|putuskan|aktif|nonaktif|aktifkan|nonaktifkan|tersedia|diperlukan|opsional|otomatis|manual|bawaan|kustom|acak|urutkan|saring|tampilkan|sembunyikan|perluas|perkecil|potong|batalkan|ulangi|tunggu|memuat|memproses|menyimpan|mengunggah|mengunduh|menghapus|membuat|mengubah|menambah|memilih|membuka|menutup|mencari|mengirim|menerima|menjalankan|menghentikan|menggunakan|mengatur|melihat|menampilkan|menyembunyikan|mendukung|mendapatkan|memerlukan|memiliki|berisi|termasuk|salah|benar|kosong|penuh|baru|lama|cepat|lambat|besar|kecil|tinggi|rendah|panjang|pendek|mudah|sulit|sama|berbeda|lain|lainnya|beberapa|banyak|sedikit|satu|dua|tiga|pertama|terakhir|sekarang|nanti|segera|minggu|bulan|tahun|menit|detik)\b|\p{L}{3,}(?:kan|nya)\b/iu;
const flattenUi = (o, p = "", out = []) => { for (const [k, v] of Object.entries(o)) { if (typeof v === "string") out.push([p + k, v.trim().replace(/\s+/g, " ")]); else if (v && typeof v === "object") flattenUi(v, p + k + ".", out); } return out; };
const uiClean = (t) => t.length >= 3 && t.length <= 160 && /[A-Za-z]/.test(t) && !/https?:\/\/|www\.|@[\w.-]+|\{|\}|<[^>]+>|<\/?[a-z]|\n|\t|\\n|`|\*\*|\]\(|\b(?:sk-|ghp_|xoxb-)/i.test(t);
const uiSource = (project, lang) => async () => {
  const cfg = UI_PROJECTS[project], raw = (path) => `https://raw.githubusercontent.com/${cfg.repo}/${cfg.sha}/${path}`, path = cfg.pair ?? cfg[lang];
  const trim = (s) => s.trim().replace(/\s+/g, " ");
  let en, src;
  if (cfg.pair) {
    const pairs = Object.entries(JSON.parse(await get(raw(path), "text"))).filter(([, v]) => typeof v === "string" && v.trim());
    en = new Map(pairs.map(([k]) => [k, trim(k)]));
    src = pairs.map(([k, v]) => [k, lang === "en" ? en.get(k) : trim(v)]);
  } else {
    en = new Map(flattenUi(JSON.parse(await get(raw(cfg.en), "text"))));
    src = flattenUi(JSON.parse(await get(raw(path), "text")));
  }
  const seen = new Set(), rows = [];
  for (const [key, text] of src) {
    if (key.startsWith("$") || !uiClean(text)) continue;
    if (lang === "id" && (en.get(key) === text || !UI_ID_CUE.test(text))) continue;
    const k = text.toLowerCase(); if (seen.has(k)) continue; seen.add(k);
    rows.push({ key, text });
  }
  const picked = Array.from({ length: 100 }, (_, i) => rows[Math.floor(i * rows.length / 100)]);
  return picked.map(({ key, text }, i) => ({ id: `ui-${project}-${lang}-${String(i + 1).padStart(3, "0")}`, lang, label: "human", genre: "ui", model: null, licence: cfg.licence, credit: `${cfg.credit}${lang === "id" ? " (Indonesian translation)" : ""}`, ref: `https://github.com/${cfg.repo}/blob/${cfg.sha}/${path}`, key, text }));
};

// Free licences by their SPDX name. Non-commercial and "research use" texts are left out on purpose
const FREE = [
  [/^CC0|arXiv metadata \(CC0\)|Dataverse, CC0/, "CC0-1.0"], [/^public domain|^US-PD/i, "public domain"], [/^CC[- ]BY[- ]SA[- ](\d\.\d)/, "CC-BY-SA-$1"], [/^CC[- ]BY[- ](\d\.\d)/, "CC-BY-$1"],
  [/^MIT/, "MIT"], [/^Apache-2\.0/, "Apache-2.0"], [/^BSD-3-Clause/, "BSD-3-Clause"], [/^PSF-2\.0/, "PSF-2.0"], [/^Open Parliament Licence v3\.0/, "Open Parliament Licence v3.0"],
];
// Addresses and phone numbers are masked in everything we pass on, invented ones too, because nobody can tell them apart
const CONTACT = /[\w.+-]+@[\w-]+\.\w[\w.]*\w|(?<![\d.\-/])(?:\+\d{1,3}[ -]?)?(?:\(\d{2,4}\)[ -]?)?\d{3,4}[ -]\d{3,4}[ -]?\d{3,4}(?![\d-])|(?<!\d)08\d{8,11}(?!\d)/g;
export function split(source, list) {
  const free = [], rest = [];
  for (const r of list) {
    const hit = FREE.find(([re]) => re.test(r.licence ?? "")); if (!hit) { rest.push(r); continue; }
    const licence = r.licence.match(hit[0])[0].replace(hit[0], hit[1]), credit = r.credit ?? r.licence.match(/\((.+)\)/)?.[1];
    free.push({ ...r, licence, ...(credit && { credit }), text: r.text.replace(CONTACT, (m) => (m.includes("@") ? "name@example.com" : "000-0000")) });
  }
  for (const [dir, rows] of [["texts", free], ["cache", rest]]) { mkdirSync(join(DATA, dir), { recursive: true }); const f = join(DATA, dir, `${source}.jsonl`); if (rows.length) writeFileSync(f, rows.map((r) => JSON.stringify(r)).join("\n") + "\n"); else rmSync(f, { force: true }); }
  return { free: free.length, rest: rest.length };
}

// Chinese Wikinews (CC-BY-4.0) technology/computer/game/transport/entertainment/film categories, revision pinned per line.
// Fixed categories are sampled in order; sensitive topics, prose less than 80 CJK/word units, markup, URLs and contacts are skipped.
const ZH_NEWS_BAD = /自杀|自殺|殺|死|傷|襲擊|袭击|炸彈|炸弹|槍|枪|強姦|强奸|性侵|虐待|家暴|毒品|販毒|贩毒|色情|裸|賭|赌|墮胎|懷孕|怀孕|癌症|癌|愛滋|艾滋|肺炎|流感|疫情|病毒|疫苗|死亡|罹難|罹难|空難|空难|車禍|车祸|火災|火灾|地震|海嘯|海啸|颱風|台风|颶風|飓风|洪水|命案|兇|凶|詐騙|诈骗|逮捕|判刑|入獄|入狱|監禁|监禁|綁架|绑架|猥褻|猥亵|恐怖|恐襲|恐袭|戰爭|战争|軍演|軍方|军方|導彈|导弹|示威|抗議|抗议|騷亂|骚乱|暴動|暴动|罷工|罢工|上訪|上访|維權|维权|法輪|法轮|六四|天安門|天安门|達賴|达赖|西藏|新疆|台獨|台独|藏獨|藏独|私人|私密|未成年|學生|学生|老師|老师|體罰|体罚|欺凌|性騷擾|性骚扰|性感|脫光|脱光/u;
const zhNewsClean = (t) => {
  let s = t.replace(/<!--[\s\S]*?-->/g, "").replace(/<ref[^>]*\/>/g, "").replace(/<ref[\s\S]*?<\/ref>/g, "").replace(/<(gallery|math|table|div)[\s\S]*?<\/\1>/g, "").replace(/\{\|[\s\S]*?\n\|\}/g, "");
  for (let old; old !== s;) { old = s; s = s.replace(/\{\{[^{}]*\}\}/g, "").replace(/\[\[(?:Berkas|File|Gambar|Image|Kategori|Category|分類|分类|檔案|文件|圖片|图片):(?:[^[\]]|\[\[[^\]]*\]\])*\]\]/gi, ""); }
  return s.replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\[https?:\S+ ?([^\]]*)\]/g, "$1").replace(/https?:\/\/\S+/g, "").replace(/'{2,}/g, "").replace(/<[^>]+>/g, "")
    .split("\n").map((l) => l.trim()).filter((l) => l && !/^[=*#:;|!]/.test(l) && !/^[a-z]{2}:/i.test(l) && !/^(?:分类|分類|新聞|新闻|來源|来源|外部链接|外部連結|參見|参见|相关新闻|相關新聞)[:：]?/.test(l)).join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
};
const zhNews = async () => {
  const headers = { "User-Agent": "not-just-x-data-curation/1.0 (https://github.com/adramelech-labs/not-just-x)" };
  const titles = [], seenTitle = new Set(), out = [], seen = new Set();
  for (const c of ["科技", "電腦", "遊戲", "交通", "娛樂", "電影"]) {
    await wait(1500);
    const q = new URLSearchParams({ action: "query", format: "json", formatversion: "2", list: "categorymembers", cmtitle: `Category:${c}`, cmnamespace: "0", cmlimit: "500" });
    const j = await (await fetch(`https://zh.wikinews.org/w/api.php?${q}`, { headers, signal: AbortSignal.timeout(30000) })).json();
    for (const m of j.query?.categorymembers ?? []) if (!seenTitle.has(m.title)) { seenTitle.add(m.title); titles.push(m.title); }
  }
  for (let i = 0; i < titles.length && out.length < 100; i += 25) {
    await wait(1500);
    const q = new URLSearchParams({ action: "query", format: "json", formatversion: "2", titles: titles.slice(i, i + 25).join("|"), prop: "revisions|info", rvprop: "content|ids|timestamp", rvslots: "main", inprop: "url" });
    const j = await (await fetch(`https://zh.wikinews.org/w/api.php?${q}`, { headers, signal: AbortSignal.timeout(30000) })).json();
    for (const p of j.query?.pages ?? []) {
      const rev = p.revisions?.[0], raw = rev?.slots?.main?.content ?? "";
      if (!raw || /報紙頭條|新闻头条|新聞頭條|维基新闻|維基新聞/.test(p.title)) continue;
      let text = zhNewsClean(raw);
      if (/https?:\/\/|www\.|@|\[\[|\]\]|\{\{|\}\}/i.test(text) || ZH_NEWS_BAD.test(p.title) || ZH_NEWS_BAD.test(text)) continue;
      text = cutBeta(text, 450);
      if (words(text) < 80 || text.length < 80) continue;
      const key = text.slice(0, 80); if (seen.has(key)) continue; seen.add(key);
      out.push({ id: `zhnews-${rev.revid}`, lang: "zh", label: "human", genre: "news", model: null, licence: "CC-BY-4.0", credit: "Chinese Wikinews contributors", ref: `https://zh.wikinews.org/w/index.php?oldid=${rev.revid}`, title: p.title, text });
      if (out.length >= 100) break;
    }
  }
  return out;
};

// Global Voices Lingua sites (CC-BY-3.0) for English, French, Korean and older Indonesian posts.
// Only human journalism before November 2022; markup, photo captions, URLs, handles and very short texts are skipped, then 100 spread rows are kept.
const gvText = (raw) => {
  const cleaned = html(String(raw)
    .replace(/<div[^>]*class="[^"]*wp-caption[^"]*"[\s\S]*?<\/div>/gi, "")
    .replace(/<figure[\s\S]*?<\/figure>/gi, "")
    .replace(/<p[^>]*class="[^"]*wp-caption-text[^"]*"[\s\S]*?<\/p>/gi, ""));
  const lines = cleaned.split(/\n+/).map((l) => l.trim()).filter((l) => l
    && !(l.length < 240 && /^(?:photo|image|crédit|credit|source|사진|이미지|출처|그림)\b/i.test(l))
    && !(l.length < 240 && /\b(?:photo by|photo:|photo :|photo par|image by|image:|used under|used with permission|creative commons|사용 허가|위키미디어 공용)\b/i.test(l)));
  return cut(lines.join("\n\n"));
};
const globalVoices = (lang, base, start = 1) => async () => {
  const out = [], seen = new Set();
  for (let page = start; page <= start + 4 && out.length < 100; page++) {
    let posts;
    try { posts = await get(`${base}/wp-json/wp/v2/posts?before=2022-11-01T00:00:00&per_page=50&page=${page}&_fields=id,date,link,title,content`); } catch { break; }
    if (!posts.length) break;
    for (const p of posts) {
      const text = gvText(p.content.rendered);
      if (words(text) < 60 || /https?:\/\/|www\.|@[\w.]+|\{\{|\[\[|\]\]|<[a-z/]|&[a-z#0-9]+;/i.test(text)) continue;
      const key = text.slice(0, 100).toLowerCase(); if (seen.has(key)) continue; seen.add(key);
      out.push({ id: `gv-${lang}-${p.id}`, lang, label: "human", genre: "journalism", model: null, licence: "CC-BY-3.0", credit: "Global Voices contributors", ref: p.link, title: html(p.title.rendered), text });
    }
    if (posts.length < 50) break;
    await wait(400);
  }
  if (out.length <= 100) return out;
  return Array.from({ length: 100 }, (_, i) => out[Math.floor(i * out.length / 100)]);
};

// Aozora Bunko Japanese literature via the CC-BY-4.0 clean dataset. Only public-domain works in modern kana, at most two works per author.
const AOZORA_BAD = /自殺|心中|殺人|強姦|レイプ|性交|陰部|排泄|拷問|処刑|虐待|幼児|児童買春|近親相姦|変態|淫|裸婦|ヌード/u;
const aozoraJa = async () => {
  const probe = await get(`${HF}/rows?dataset=globis-university%2Faozorabunko-clean&config=default&split=train&offset=0&length=1`);
  const total = probe.num_rows_total, out = [], seenWork = new Set(), seenText = new Set(), perAuthor = new Map();
  for (let k = 0; k < 20 && out.length < 100; k++) {
    const offset = Math.floor(total * (0.01 + k * 0.05));
    let j;
    try { j = await get(`${HF}/rows?dataset=globis-university%2Faozorabunko-clean&config=default&split=train&offset=${offset}&length=100`); } catch { continue; }
    for (const item of j.rows ?? []) {
      const row = item.row, meta = row.meta ?? {};
      if (meta["作品著作権フラグ"] !== "なし" || meta["人物著作権フラグ"] !== "なし" || meta["文字遣い種別"] !== "新字新仮名") continue;
      const author = `${meta["姓"] ?? ""}${meta["名"] ?? ""}`.trim();
      if ((perAuthor.get(author) ?? 0) >= 2) continue;
      const raw = String(row.text ?? "").replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
      if (/https?:\/\/|\{\{|\[\[|\]\]|<[a-z/]|｜|《|》|※/i.test(raw)) continue;
      const text = cutBeta(raw, 450), key = text.slice(0, 100), workId = String(meta["作品ID"] ?? ""), title = String(meta["作品名"] ?? "");
      if (words(text) < 80 || !workId || seenWork.has(workId) || seenText.has(key) || AOZORA_BAD.test(title) || AOZORA_BAD.test(text)) continue;
      seenWork.add(workId); seenText.add(key); perAuthor.set(author, (perAuthor.get(author) ?? 0) + 1);
      out.push({ id: `aozora-${workId}`, lang: "ja", label: "human", genre: "literature", model: null, licence: "CC-BY-4.0", credit: "Aozora Bunko contributors", ref: meta["図書カードURL"] || "https://www.aozora.gr.jp/", title, author, text });
      if (out.length >= 100) return out;
    }
    await wait(250);
  }
  return out;
};

const SOURCES = {
  "wasit-en": async () => (await rows("wasitaigeneratedcom/ai-detector-benchmark-2026-09", "default", "train", "", 2600)).filter((r) => r.lang === "en" && r.text && ["human", "ai"].includes(r.label)).map((r) => ({ id: r.id, lang: "en", label: r.label, genre: r.group.split("/")[1] ?? r.group, model: r.generator, licence: r.text_license, text: r.text })),
  "humanizerbench-en": async () => (await rows("HumanizerBench/humanizerbench", "samples", "train", "", 300)).map((r) => ({ id: r.id, lang: "en", label: "ai", genre: r.category, model: r.source_model_slug, licence: "CC-BY-4.0", text: r.input_text })),
  "slopbench-en": async () => (await rows("sloptotal/slopbench", "en_paired", "test", `"label"='human'`, 1700)).map((r) => ({ id: r.id, lang: "en", label: "human", genre: r.source, model: null, licence: r.license, ref: r.ref, text: r.text })),
  "posts-en": async () => {
    const out = [];
    for (const d of ["linkedin"]) for (const [label, kind] of [["human", 0], ["ai", 1]]) out.push(...(await rows("VoightKampffLabs/slop-detect-dataset-v6", "default", "validation", `"dataset_id"='${d}' AND "kind"=${kind} AND "words">=60`, 600)).map((r) => ({ id: r.sample_id, pair: r.doc_id, lang: "en", label, genre: d, model: r.model || null, licence: label === "ai" ? "CC-BY-4.0" : "measured only", text: r.text })));
    return out;
  },
  "arena-id": async () => (await rows("lmarena-ai/arena-human-preference-140k", "default", "train", `"language"='id'`, 300)).flatMap((r) => ["a", "b"].map((s) => ({ id: `${r.id}-${s}`, pair: r.id, lang: "id", label: "ai", genre: "chat answer", model: r[`model_${s}`], licence: "measured only", text: r[`conversation_${s}`].filter((m) => m.role === "assistant").at(-1)?.content.map((c) => c.text ?? "").join("\n") ?? "" }))).filter((r) => r.text),
  "news-id": async () => (await Promise.all([["human", 0], ["ai", 1]].map(([label, n]) => rows("Jinyan1/COLING_2025_MGT_multingual", "default", "train", `"lang"='id' AND "label"=${n}`, 700).then((l) => l.map((r) => ({ id: `m4-${r.id ?? r.hash ?? createHash("sha256").update(r.text).digest("hex").slice(0, 12)}`, lang: "id", label, genre: "news", model: label === "ai" ? r.model : null, licence: "measured only", text: cut(r.text) })))))).flat(),
  "globalvoices-id": async () => {
    const out = [];
    for (let page = 1; page <= 8; page++) out.push(...(await get(`https://id.globalvoices.org/wp-json/wp/v2/posts?before=2022-11-01T00:00:00&per_page=50&page=${page}&_fields=id,date,link,title,content`)).map((p) => ({ id: `gv-${p.id}`, lang: "id", label: "human", genre: "journalism", model: null, licence: "CC-BY-3.0", ref: p.link, title: html(p.title.rendered), text: cut(html(p.content.rendered)) })));
    return out;
  },
  "globalvoices-id-older": globalVoices("id", "https://id.globalvoices.org", 9),
  "globalvoices-en": globalVoices("en", "https://globalvoices.org"),
  "globalvoices-fr": globalVoices("fr", "https://fr.globalvoices.org"),
  "globalvoices-ko": globalVoices("ko", "https://ko.globalvoices.org"),
  "wiki-id": async () => {
    // Featured and good articles as they stood on 31 October 2022, before ChatGPT. One request at a time, as Wikipedia asks
    const out = [], titles = [];
    for (const c of ["Kategori:Artikel pilihan", "Kategori:Artikel bagus"]) titles.push(...(await wiki({ list: "categorymembers", cmtitle: c, cmnamespace: 0, cmlimit: 200 })).categorymembers.map((m) => m.title));
    for (const title of titles.filter((_, i) => i % Math.ceil(titles.length / 130) === 0)) {
      const r = (await wiki({ prop: "revisions", titles: title, rvstart: "2022-10-31T00:00:00Z", rvdir: "older", rvlimit: 1, rvprop: "ids|content", rvslots: "main" })).pages[0].revisions?.[0];
      if (r) out.push({ id: `idwiki-${r.revid}`, lang: "id", label: "human", genre: "encyclopedia", model: null, licence: "CC-BY-SA-4.0", ref: `https://id.wikipedia.org/w/index.php?oldid=${r.revid}`, title, text: cut(wikitext(r.slots.main.content)) });
    }
    return out;
  },
  "wiki-ja": wikiBeta("ja", "20231101.ja", "Japanese"),
  "wiki-ko": wikiBeta("ko", "20231101.ko", "Korean"),
  "wiki-fr": wikiBeta("fr", "20231101.fr", "French"),
  "wiki-zh": wikiBeta("zh", "20231101.zh", "Chinese"),
  "news-zh": zhNews,
  "aozora-ja": aozoraJa,
  "hoppscotch-en": uiSource("hoppscotch", "en"),
  "hoppscotch-id": uiSource("hoppscotch", "id"),
  "jitsi-en": uiSource("jitsi", "en"),
  "jitsi-id": uiSource("jitsi", "id"),
  "zulip-en": uiSource("zulip", "en"),
  "zulip-id": uiSource("zulip", "id"),
  "medusa-en": uiSource("medusa", "en"),
  "medusa-id": uiSource("medusa", "id"),
  "strapi-en": uiSource("strapi", "en"),
  "strapi-id": uiSource("strapi", "id"),
  "talk-id": async () => {
    // Comments in the archives of Warung Kopi, the village pump of Indonesian Wikipedia: the only informal Indonesian here that may be shared
    const out = [], pages = (await wiki({ list: "allpages", apprefix: "Warung Kopi", apnamespace: 4, aplimit: 500 })).allpages.filter((p) => /arsip/i.test(p.title));
    for (const p of pages.filter((_, i) => i % Math.ceil(pages.length / 60) === 0)) {
      const r = (await wiki({ prop: "revisions", titles: p.title, rvlimit: 1, rvprop: "ids|content", rvslots: "main" })).pages[0].revisions?.[0]; let n = 0;
      for (const part of (r?.slots.main.content ?? "").split(/\n(?=[:*]*[^\n]{0,40}==)|(?<=\((?:UTC|WIB)\))/)) {
        const sign = part.match(/\d{1,2} \p{L}+ (20\d\d) \d{2}[.:]\d{2} \((?:UTC|WIB)\)$/u); if (!sign || Number(sign[1]) > 2021) continue;
        const text = part.slice(0, sign.index).replace(/^=+.*=+\s*$/gm, "").replace(/<(small|span|font|sup|sub)[\s\S]*?<\/\1>/g, "").replace(/\{\{[^{}]*\}\}|<ref[\s\S]*?<\/ref>|<[^>]+>|\[\[(?:User|Pengguna|Pembicaraan Pengguna|User talk|Istimewa)[^\]]*\]\]/gi, "").replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\[https?:\S+ ?([^\]]*)\]/g, "$1").replace(/'{2,}/g, "").replace(/^[:*#]+\s*/gm, "").replace(/[ \t]*(?:--|—|–)?[ \t]*(?:\(?\s*(?:bicara|talk|kontrib)\s*\)?[ \t]*)*$/i, "").trim();
        if (words(text) >= 60 && inspect(text).language === "id") out.push({ id: `talk-${r.revid}-${n++}`, pair: p.title, lang: "id", label: "human", genre: "discussion", model: null, licence: "CC-BY-SA-4.0", ref: `https://id.wikipedia.org/w/index.php?oldid=${r.revid}`, text: cut(text) });
      }
    }
    return out;
  },
  "talk-id-recent": async () => {
    // 2022-2026 comments in the Bahasa, Teknis and Lain-lain Warung Kopi archives. Shareable under CC-BY-SA-4.0.
    // Policy, proposal and user-talk pages are left out; pings, signatures, handles, personal disputes and sensitive topics are removed.
    const api = async (q) => { await wait(1500); return get(`https://id.wikipedia.org/w/api.php?${new URLSearchParams({ action: "query", format: "json", formatversion: "2", ...q })}`); };
    const titles = []; let cont;
    for (let i = 0; i < 5; i++) {
      const j = await api({ list: "allpages", apprefix: "Warung Kopi", apnamespace: "4", aplimit: "500", ...(cont ?? {}) });
      titles.push(...j.query.allpages.map((x) => x.title));
      if (!j.continue) break; cont = j.continue;
    }
    const selected = titles.filter((t) => /\/Arsip\/(?:202[2-6])(?:\/|$)/.test(t) && !/\((?:Kebijakan|Usulan)\)/.test(t) && !/Semua|Pesan global/i.test(t));
    const clean = (raw) => {
      let s = raw.replace(/<!--[\s\S]*?-->/g, "").replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>/gi, "").replace(/<(gallery|math|table|div|timeline|syntaxhighlight|source)[\s\S]*?<\/\1>/gi, "").replace(/\{\|[\s\S]*?\n\|\}/g, "");
      for (let old; old !== s; ) { old = s; s = s.replace(/\{\{[^{}]*\}\}/g, "").replace(/\[\[(?:Berkas|File|Gambar|Image|Kategori|Category):(?:[^[\]]|\[\[[^\]]*\]\])*\]\]/gi, ""); }
      return s.replace(/\[\[(?:Pengguna|User|Pembicaraan Pengguna|Pembicaraan pengguna|User talk|Pembicaraan|Talk|Istimewa|Special|Wikipedia|Templat|Template):[^\]]*\]\]/gi, "").replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1").replace(/\[https?:\/\/\S+ ?([^\]]*)\]/g, "$1").replace(/https?:\/\/\S+|www\.\S+/gi, "").replace(/<[^>]+>/g, " ").replace(/&(?:nbsp|middot|amp|lt|gt|quot|#\d+|#x[\da-f]+);/gi, " ").replace(/'{2,}/g, "").replace(/^[:*#;]+\s*/gm, "").replace(/^=+.*=+\s*$/gm, "").replace(/[ \t]*\(?(?:bicara|talk|kontrib|bicara kontrib|contribs)\)?[ \t]*/gi, " ").replace(/\(\s*\)/g, "").replace(/(^|\s)@(?=\s|[.,!?;:]|$)/g, "$1").replace(/\s+([,.;:!?])/g, "$1").replace(/[ \t]*(?:--|—|–)?[ \t]*$/gm, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").replace(/^[\s,.;:!?]+/, "").trim();
    };
    const SIGN = /\d{1,2}\s+\p{L}+\s+(20(?:2[2-6]))\s+\d{1,2}[.:]\d{2}\s+\((?:UTC|WIB|WITA|WIT)\)/u;
    const MASS = /(MediaWiki message delivery|Pesan massal|Tech News|WMF|Wikimedia Foundation|Special:MyLanguage|Baca pesan ini dalam bahasa lain|Newsletter|surat berita|Pengiriman pesan|MassMessage|Undangan untuk|WikiCon|WikiNusantara|Wiki Loves|WikiGap|Artikels? bulan ini|Mohon baca|This is a message from)/i;
    const HANDLE = /\b(?:bung|mas|pak|bu|bang|sdr)\.?\s+[A-Z][\p{L}\p{N}]+|\bpengguna\s+(?:Ozakinesia|HaikalFK|Alamnirvana|Thehayeaway|WBI)\b|\b(?:RianHS|HaEr48|HaikalFK|GuerraSucia|Ozakinesia|Alamnirvana|Thehayeaway)\b/iu;
    const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
    const seen = new Set(), out = [];
    for (let i = 0; i < selected.length; i += 3) {
      const j = await api({ prop: "revisions", titles: selected.slice(i, i + 3).join("|"), rvprop: "ids|timestamp|content", rvslots: "main" });
      for (const page of j.query.pages ?? []) {
        if (page.missing) continue;
        const rev = page.revisions?.[0], raw = rev?.slots?.main?.content ?? "";
        for (const part of raw.split(/\n(?=[:*]*[^\n]{0,60}==)|(?<=\((?:UTC|WIB|WITA|WIT)\))/)) {
          const sign = part.match(SIGN); if (!sign) continue;
          const text = clean(part.slice(0, sign.index)); if (!text) continue;
          const w = words(text), key = text.toLowerCase().replace(/\s+/g, " ");
          const bad = w < 35 || w > 450 || seen.has(key) || !/[.!?…]["”)]?\s*$/.test(text) || inspect(text).language !== "id"
            || MASS.test(part.slice(0, sign.index)) || SENSITIVE.test(text) || AI_TEMPLATES.test(text) || EMOJI.test(text)
            || /https?:\/\/|www\.|\[\[|\]\]|\{\{|\}\}|\||<[a-z/]|@|[<>]|&[a-z#0-9]+;|▪|꧋|\(\s*\)/i.test(text)
            || /(?:\+?62|0)8\d{7,12}/.test(text)
            || /\b(?:pengguna|user|pembicaraan|talk):/i.test(text)
            || /\b(?:menuduh|dituduh|tuduhan|blokir|diblokir|memblokir|vandal|sok|bodoh|goblok|tolol|bangsat|pembicaraan|halaman pem)\b/i.test(text)
            || HANDLE.test(text)
            || /\b(?:di|ke|dari|pada|untuk|dengan|lihat|menjadi|adalah|yaitu|seperti|misalnya|atau|dan|yang)\s*[.,?!]/i.test(text)
            || /(.)\1{5,}/.test(text) || /\b([\p{L}\p{N}]+)(?:\s+\1\b){2,}/iu.test(text)
            || (text.match(/[^\p{L}\p{N}\s.,!?;:()'’"“”%\-–—/…]/gu) ?? []).length > Math.max(1, w * 0.03)
            || new Set(text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).size / w < 0.38;
          if (bad) continue;
          seen.add(key);
          out.push({ id: `talkr-${rev.revid}-${createHash("sha256").update(text).digest("hex").slice(0, 12)}`, pair: page.title, lang: "id", label: "human", genre: "discussion", model: null, licence: "CC-BY-SA-4.0", credit: "Indonesian Wikipedia contributors", ref: `https://id.wikipedia.org/w/index.php?oldid=${rev.revid}`, text });
        }
      }
    }
    return out;
  },
};

if (process.argv[1]?.endsWith("fetch-data.mjs")) {
  const wanted = process.argv.slice(2), missing = (s) => !["texts", "cache"].some((d) => existsSync(join(DATA, d, `${s}.jsonl`)));
  await Promise.all(Object.keys(SOURCES).filter((s) => (wanted.length ? wanted.includes(s) : missing(s))).map(async (s) => {
    try {
      const min = s === "talk-id-recent" ? 35 : /^(?:hoppscotch|jitsi|zulip|medusa|strapi)-/.test(s) ? 1 : 60, seen = new Set(), list = (await SOURCES[s]()).filter((r) => words(r.text) >= min && !seen.has(r.text) && seen.add(r.text)), n = split(s, list);
      console.log(`${s}: ${list.filter((r) => r.label === "human").length} human, ${list.filter((r) => r.label === "ai").length} ai; ${n.free} free to share, ${n.rest} only for measuring`);
    } catch (e) { console.error(`${s}: ${e.message}`); process.exitCode = 1; }
  }));
}
