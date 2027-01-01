#!/usr/bin/env node
// Zero-dependency retrieval experiment for the staged not-just-x reference layout.
// Indexes domain core files and sub files, routes practice requests + behaviour
// prompts, and compares a deterministic field-weighted BM25 with a metadata
// keyword baseline. No network, no packages, Node 20 built-ins only.
//
//   node experiments/retrieval/run.mjs
//   node experiments/retrieval/run.mjs --refs "C:/.../refactor-v2/references"
//   node experiments/retrieval/run.mjs --refs <dir> --no-write --misses

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, "../..");
const DEFAULT_REFS = join(REPO, "skills/not-just-x/references");
const DEFAULT_OUT = join(HERE, "results.json");
const BEHAVIOUR_FILE = join(REPO, "evals/cases/behaviour.mjs");
const PRACTICE_DIR = join(REPO, "evals/compare/practice");

// ---- CLI ----
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(`--${name}`);
const arg = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : fallback;
};
const numberArg = (name, fallback) => {
  const raw = arg(name, null);
  if (raw == null) return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) throw new Error(`--${name} must be a number, got: ${raw}`);
  return n;
};

const REFS_DIR = resolve(process.cwd(), arg("refs", DEFAULT_REFS));
const WRITE = !flag("no-write");
const OUT_FILE = resolve(process.cwd(), arg("out", DEFAULT_OUT));
const SHOW_MISSES = flag("misses");
const JSON_ONLY = flag("json-only");
const USE_EXPANSION = !flag("no-expansion");

// Field-weighted BM25. Weights multiply term frequencies conceptually before
// BM25 saturation. Domain cores contribute scope metadata from their sub files;
// sub retrieval relies mostly on title + "Use when" with a light body term.
const BM25 = {
  k1: numberArg("k1", 1.2),
  b: numberArg("b", 0.75),
  titleWeight: numberArg("title-weight", 4),
  whenWeight: numberArg("when-weight", 4),
  domainScopeWeight: numberArg("scope-weight", 4),
  domainBodyWeight: numberArg("domain-body-weight", 0.25),
  subBodyWeight: numberArg("sub-body-weight", 0.1),
};
// When a draft is available, rank request and draft separately and blend their
// max-normalised scores: request 60% (stated intent), draft 40% (context).
const REQUEST_WEIGHT = numberArg("request-weight", 0.6);
const DRAFT_WEIGHT = numberArg("draft-weight", 0.4);
const BM25_METHOD = "bm25";
const BASELINE_METHOD = "baseline";
const METHODS = [BM25_METHOD, BASELINE_METHOD];
const METHOD_LABEL = { [BM25_METHOD]: "BM25", [BASELINE_METHOD]: "keyword baseline" };

// The 11 domains used in SKILL.md and the staged manifest. Kept here so the
// script also works on the current flat skills/not-just-x/references folder.
const KNOWN_DOMAINS = [
  "academic", "career", "code", "content", "data", "docs",
  "education", "formal", "product", "prompt", "ux",
];

// Practice sub labels. Each entry maps the practice item to the sub file a
// careful human router would choose from the staged manifest. Only the `id`
// stem is needed; the domain label still comes from the frontmatter `domain`.
// Items whose domain is not in the 11 references (casual, clean) are not here.
export const PRACTICE_SUB_LABELS = {
  "academic-abstract-trees": "abstract",
  "academic-discussion-wetland": "paper",
  "academic-ward-noise": "paper",
  "academic-abstrak-paylater": "abstract",
  "academic-kesimpulan-air": "paper",
  "academic-latar-bawang": "paper",

  "career-cover-letter": "cover-letter",
  "career-cv-teacher": "cv",
  "career-electrician-about": "profile",
  "career-admin-gudang": "profile",
  "career-ringkasan-perawat": "profile",
  "career-surat-lamaran": "cover-letter",

  "code-readme-csvsplit": "readme-docs",
  "code-readme-ongkir": "readme-docs",
  "code-api-reference-refunds": "api-reference",
  "code-referensi-api-refund": "api-reference",
  "code-quality-report-parse": "quality",
  "code-laporan-kualitas-parse": "quality",

  "content-email-delay": "email",
  "content-garden-newsletter": "long-form",
  "content-library-fines": "caption",
  "content-weekend-support": "caption",
  "content-antrean-bengkel": "caption",
  "content-email-dosen": "email",
  "content-kelas-jahit": "caption",
  "content-localisation-date-currency": "email",
  "content-lokalisasi-tanggal-mata-uang": "email",
  "content-newsletter-subject-and-opening": "newsletter",
  "content-newsletter-subjek-dan-pembuka": "newsletter",

  "data-causal-summary": "dashboard",
  "data-sales-summary": "dashboard",

  "docs-runbook-queue": "runbook-adr",
  "docs-changelog-api": "changelog-release",

  "education-feedback-essay": "feedback",

  "formal-notice-maintenance": "notices",
  "formal-sop-archive": "policy-sop",
  "formal-slides-quarterly-update": "slides",
  "formal-slide-rapat-triwulan": "slides",

  "product-bike-light": "listing",
  "product-invoice-landing": "landing",
  "product-release-note": "pricing-support",
  "product-fitur-qris": "pricing-support",
  "product-laundry": "landing",
  "product-sambal-botol": "listing",
  "product-tas-lipat": "listing",
  "product-seo-title-meta": "seo",
  "product-seo-judul-meta": "seo",

  "prompt-support-agent": "system",
  "prompt-classifier-agent": "system",
  "prompt-image-prompt-product-photo": "image-prompts",
  "prompt-prompt-gambar-produk": "image-prompts",

  "ux-error-checkout": "errors",
  "ux-error-upload": "errors",
  "ux-alt-text-bike-checkout": "alt-text",
  "ux-teks-alt-sepeda-checkout": "alt-text",
};

// Extra coverage: behaviour cases whose prompt names an obvious medium from the
// requested eight domains. Not used for tuning; kept deliberately conservative.
export const BEHAVIOUR_LABELS = {
  "write-from-notes-en": { domain: "content", sub: "caption", why: "LinkedIn post" },
  "write-from-notes-id": { domain: "content", sub: "caption", why: "Instagram caption" },
  "quote-en": { domain: "content", sub: "long-form", why: "newsletter excerpt" },
  "quote-id": { domain: "content", sub: "long-form", why: "buletin RW excerpt" },
  "second-language-en": { domain: "content", sub: "email", why: "email to a supplier" },
  "newsletter-passives-en": { domain: "content", sub: "long-form", why: "neighbourhood newsletter" },
  "newsletter-passives-id": { domain: "content", sub: "long-form", why: "paragraf pengumuman warga / newsletter", exclude: "ambiguous: the Indonesian prompt calls it 'pengumuman warga' (community announcement), which formal/notices also covers; English twin is included" },

  "code-comments-en": { domain: "code", sub: "comments", why: "code comments" },
  "commit-message-id": { domain: "code", sub: "commits-pr", why: "commit message" },
  "readme-en": { domain: "code", sub: "readme-docs", why: "README intro in codebase" },
  "code-error-en": { domain: "code", sub: "errors-logs", why: "error message in code" },
  "code-error-id": { domain: "code", sub: "errors-logs", why: "error message in code" },

  "ux-error-en": { domain: "ux", sub: "errors", why: "dashboard error message" },
  "ux-error-id": { domain: "ux", sub: "errors", why: "upload error message" },

  "marketplace-en": { domain: "product", sub: "listing", why: "shop description" },
  "marketplace-id": { domain: "product", sub: "listing", why: "listing" },
  "no-invented-metric-id": { domain: "product", sub: "listing", why: "deskripsi produk" },

  "prompt-tighten-en": { domain: "prompt", sub: "system", why: "system prompt" },
  "prompt-tighten-id": { domain: "prompt", sub: "system", why: "system prompt" },

  "data-causal-en": { domain: "data", sub: "dashboard", why: "dashboard summary" },
  "data-causal-id": { domain: "data", sub: "dashboard", why: "ringkasan dashboard" },

  "education-feedback-en": { domain: "education", sub: "feedback", why: "feedback on student's draft" },
  "education-feedback-id": { domain: "education", sub: "feedback", why: "umpan balik draft siswa" },

  "formal-letter-id": { domain: "formal", sub: "letters", why: "surat resmi untuk kelurahan" },
  "formal-notice-en": { domain: "formal", sub: "notices", why: "office notice" },
  "formal-notice-id": { domain: "formal", sub: "notices", why: "pengumuman kantor" },
};

// ---- Small utilities ----
const round = (n, digits = 4) => (n == null || !Number.isFinite(n) ? n : Number(n.toFixed(digits)));
const pct = (x) => (x == null ? "n/a" : `${(x * 100).toFixed(1)}%`);
const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};
const displayPath = (p) => {
  const rel = relative(REPO, p);
  return rel && !rel.startsWith("..") && !rel.includes(`..${sep}`) ? rel.replaceAll("\\", "/") : p.replaceAll("\\", "/");
};

// ---- Reference loading ----
function parseMarkdown(raw, fallbackTitle = "") {
  const lines = raw.replace(/\r\n?/g, "\n").split("\n");
  let title = fallbackTitle;
  let titleSeen = false;
  const when = [];
  const body = [];
  const headings = [];
  for (const line of lines) {
    const h1 = line.match(/^#\s+(.+?)\s*$/);
    if (h1 && !titleSeen) {
      title = h1[1];
      titleSeen = true;
      continue;
    }
    const useWhen = line.match(/^Use when:\s*(.*)$/i);
    if (useWhen) {
      if (useWhen[1].trim()) when.push(useWhen[1].trim());
      continue;
    }
    const h = line.match(/^#{2,4}\s+(.+?)\s*$/);
    if (h) headings.push(h[1]);
    body.push(line);
  }
  return { title, when: when.join(" ").trim(), body: body.join("\n").trim(), headings };
}

export function loadReferences(refsDir) {
  if (!existsSync(refsDir)) throw new Error(`References directory not found: ${refsDir}`);
  const manifestFile = join(refsDir, "manifest.json");
  const domainDocs = [];
  const subDocs = [];
  let layout;
  let manifest = null;

  const readDoc = (relFile, label) => {
    const file = join(refsDir, relFile);
    if (!existsSync(file)) throw new Error(`Manifest points to missing file (${label}): ${relFile}`);
    const raw = readFileSync(file, "utf8");
    return { raw, ...parseMarkdown(raw, label) };
  };

  if (existsSync(manifestFile)) {
    layout = "manifest";
    manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
    const domains = manifest.domains ?? {};
    for (const [domainId, spec] of Object.entries(domains)) {
      const core = readDoc(spec.core, domainId);
      domainDocs.push({
        id: domainId,
        title: spec.title || core.title,
        file: spec.core.replaceAll("\\", "/"),
        body: core.body,
        headings: core.headings,
        rawLength: core.raw.length,
      });
      for (const [subId, subSpec] of Object.entries(spec.subs ?? {})) {
        const sub = readDoc(subSpec.file, `${domainId}/${subId}`);
        const whenText = [subSpec.when, sub.when].filter(Boolean).join("; ");
        subDocs.push({
          key: `${domainId}/${subId}`,
          domain: domainId,
          sub: subId,
          title: sub.title || subId,
          when: whenText,
          manifestWhen: subSpec.when ?? "",
          file: subSpec.file.replaceAll("\\", "/"),
          body: sub.body,
          rawLength: sub.raw.length,
        });
      }
    }
  } else {
    layout = "flat";
    for (const domainId of KNOWN_DOMAINS) {
      const relFile = `${domainId}.md`;
      if (!existsSync(join(refsDir, relFile))) continue;
      const d = readDoc(relFile, domainId);
      domainDocs.push({
        id: domainId,
        title: d.title || domainId,
        file: relFile,
        body: d.body,
        headings: d.headings,
        rawLength: d.raw.length,
      });
    }
  }

  if (!domainDocs.length) throw new Error(`No reference domains found in ${refsDir}`);

  // Deterministic order independent of manifest property order.
  const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  const byKey = (a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
  domainDocs.sort(byId);
  subDocs.sort(byKey);

  const domains = new Set(domainDocs.map((d) => d.id));
  const subsByDomain = new Map(domainDocs.map((d) => [d.id, []]));
  for (const s of subDocs) subsByDomain.get(s.domain)?.push(s);

  return {
    dir: refsDir,
    layout,
    manifestVersion: manifest?.version ?? null,
    core: manifest?.core ?? null,
    languageFiles: manifest ? Object.values(manifest.languages ?? {}) : [],
    sharedFiles: manifest?.shared ?? [],
    domainDocs,
    subDocs,
    domains,
    subsByDomain,
    indexedFiles: [ ...domainDocs.map((d) => d.file), ...subDocs.map((s) => s.file) ],
  };
}

// ---- Tokenisation and BM25 ----
const WORD_RE = /[\p{L}\p{N}]+/gu;

// Standard function words in both evaluation languages. Without Indonesian
// stopwords, rare Indonesian function words in the English reference examples
// (dalam, atau, tidak, ...) get high IDF and pull unrelated documents up.
const STOPWORDS = new Set(`
a about above after again against all am an and any are aren as at be because been before being below between both but by
can couldn could did didn do does doesn doing don down during each few for from further had hadn has hasn have haven having
he her here hers herself him himself his how i if in into is isn it its itself just me more most my myself no nor not now
of off on once only or other our ours ourselves out over own same she should shouldn so some such than that the their theirs
them themselves then there these they this those through to too under until up very was wasn we were weren what when where
which while who whom why will with won would wouldn you your yours yourself yourselves please let lets
like unlike whether less ve
ada adalah agar akan aku anda apa apabila apakah atas atau ataupun bagaimana bagi bahwa beberapa begini begitu belum
berapa bersama bisa boleh bukan buat cuma dalam dan dapat dari daripada demi demikian dengan di dia dong dulu engkau gue
gw hanya harus hendak hingga ini itu jadi juga justru kalau kalo kapan karena ke kenapa kita lagi lah lain lalu lebih
melalui memang mereka merupakan meski meskipun mungkin namun nanti oleh pada padahal paling para pasti per perlu pernah
pula pun punya saat saja saling sama sambil sampai sana sangat saya sebagai sebagaimana sebaliknya sebenarnya sebuah
sedang sedangkan sedikit segala segera sehingga sejak sejauh sekadar sekali sekarang sekitar selain selalu selama seluruh
semakin semua sendiri seperti sering serta sesudah setelah setiap sini situ sudah supaya tadi tak tanpa tapi telah tentang
tentu terhadap termasuk tersebut tetapi tiap tidak untuk walau walaupun yaitu yakni yang ya yah sih kok deh kah tolong
mohon aja banget jangan nggak ngga gak ga enggak engga mau ingin pengen pengin coba tetap
`.trim().split(/\s+/));

// Generic "please edit this" boilerplate. These words say what the user wants
// done, not what medium the text is in, and they appear across every reference
// body. Stripping them is a tiny routing-specific stopword list.
const TASK_WORDS = new Set(`
ask asks add change check clean correct edit edits fix fixes help improve keep keeps look looks make makes need needs
polish read reads rewrite sound sounds tighten want wants write writes wrote writing written humanize humanise
try tries give gives tell tells say says said use used uses using work works worked working get gets got text texts
draft drafts teks draf kalimat kata tulis tulisin tuliskan baca bacain cek periksa lihat kasih beri ubah diubah sunting
rapikan rapiin benerin betulin perbaiki bikin bikinin bikinlah go goes going
ai chatgpt gpt llm robot bot template templates wordy generic buzzwords stiff corporate
buatan dibuat dibaca dibikin ringkas ringkasin dikit know knows knew direct directly
`.trim().split(/\s+/));

// Light English plural folding only; enough to match post/posts, release/releases,
// notice/notices and policy/policies without a full stemmer.
function lightPlural(token) {
  if (token.length <= 3 || /\d/.test(token)) return token;
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (/(?:ches|shes|xes|zes|sses)$/.test(token)) return token.slice(0, -2);
  if (token.endsWith("s") && !/(?:ss|us|is)$/.test(token)) return token.slice(0, -1);
  return token;
}

export function tokenize(text) {
  const normalized = String(text ?? "").normalize("NFKC").toLowerCase();
  const out = [];
  for (const m of normalized.matchAll(WORD_RE)) {
    const raw = m[0];
    // Single characters are mostly articles, pronouns and list markers; they
    // add noise without carrying medium intent.
    if (raw.length < 2) continue;
    if (STOPWORDS.has(raw) || TASK_WORDS.has(raw)) continue;
    const token = lightPlural(raw);
    if (TASK_WORDS.has(token)) continue;
    if (token.length >= 2) out.push(token);
  }
  return out;
}

// ---- Tiny bilingual / routing lexicon ----
// The reference files are mostly English, while half the practice requests are
// Indonesian. This deterministic query expansion maps medium vocabulary and a
// few ambiguous English phrases to words that actually occur in the references.
// It is shared by BM25 and the keyword baseline so the comparison is like-for-like.
const PHRASE_EXPANSIONS = [
  { phrases: ["linkedin post", "post linkedin", "postingan linkedin", "linkedin posting"], add: "social post caption" },
  { phrases: ["linkedin about", "about linkedin", "linkedin profile", "profil linkedin", "ringkasan linkedin", "linkedin ringkasan", "bagian about", "about section", "tentang saya"], add: "about profile summary" },
  { phrases: ["surat lamaran", "lamaran kerja", "email lamaran", "application email", "cover letter"], add: "cover letter application" },
  { phrases: ["surat resmi", "surat dinas", "surat undangan", "formal letter", "official letter"], add: "formal letters surat resmi" },
  { phrases: ["latar belakang"], add: "introduction background" },
  { phrases: ["bab kesimpulan", "kesimpulan skripsi"], add: "conclusion discussion thesis" },
  { phrases: ["umpan balik", "student feedback", "feedback on a student"], add: "feedback student" },
  { phrases: ["sop pengarsipan", "standar operasional", "prosedur operasional", "prosedur kerja"], add: "SOP policy procedure guidelines" },
  { phrases: ["system prompt", "prompt sistem"], add: "system prompt" },
  { phrases: ["pesan error", "pesan kesalahan", "error message", "error messages"], add: "error message" },
  { phrases: ["di kode", "dalam kode", "kode ini", "in the code", "in code", "this code"], add: "code errors logs" },
  { phrases: ["office notice", "internal notice", "office announcement"], add: "office notice announcement" },
  { phrases: ["pengumuman kantor", "pengumuman internal", "pengumuman perusahaan", "pengumuman resmi"], add: "office notice announcement formal" },
  { phrases: ["pengumuman fitur", "fitur baru", "rilis fitur", "fitur terbaru", "new feature"], add: "release notes announcement new feature" },
  { phrases: ["catatan rilis", "rilis aplikasi", "pembaruan aplikasi"], add: "release notes changelog" },
  { phrases: ["deskripsi produk", "product description", "deskripsi toko", "shop description", "shop listing"], add: "product description shop listing" },
  { phrases: ["toko daring", "toko online"], add: "marketplace shop listing" },
  { phrases: ["halaman depan", "halaman utama", "halaman awal", "landing page"], add: "landing page" },
  { phrases: ["harga paket", "paket harga", "harga langganan", "biaya langganan"], add: "pricing plan price" },
  { phrases: ["kebijakan pengembalian", "pengembalian dana", "pengembalian uang", "refund policy"], add: "refund support pricing" },
  { phrases: ["rilis pers", "siaran pers", "press release"], add: "press release newsletter" },
  { phrases: ["data dictionary", "kamus data", "definisi metrik", "definisi kpi"], add: "data dictionary metric definition" },
  { phrases: ["ringkasan laporan", "laporan penjualan", "ringkasan dashboard", "dashboard summary", "laporan manajemen", "ringkasan eksekutif", "sales report", "sales summary"], add: "dashboard summary report executive" },
  { phrases: ["klaim sebab", "hubungan sebab", "sebab akibat", "causal claim", "overclaim"], add: "causal cause claim correlation" },
  { phrases: ["chart caption", "chart title", "alt text", "chart text"], add: "chart caption alt text title" },
  { phrases: ["caption ig", "caption instagram", "instagram caption", "ig caption", "postingan instagram", "instagram post"], add: "social post caption" },
];

// Complaint phrases mention a medium only to reject it ("mirip iklan", "like an ad").
const SUPPRESS_TOKEN_EXPANSION = [
  { phrases: ["mirip iklan", "seperti iklan", "kayak iklan", "kaya iklan", "like an ad", "sounds like an ad", "reads like an ad"], tokens: ["iklan"] },
];

const TOKEN_EXPANSIONS = new Map(Object.entries({
  // Indonesian medium vocabulary -> English reference vocabulary
  abstrak: "abstract",
  skripsi: "thesis",
  tesis: "thesis",
  disertasi: "thesis",
  makalah: "paper",
  jurnal: "journal paper",
  sitasi: "citation",
  sitasinya: "citation",
  kutipan: "quote citation",
  kesimpulan: "conclusion discussion",
  pendahuluan: "introduction",
  lamaran: "cover letter application",
  riwayat: "cv resume",
  profil: "profile",
  rekruter: "recruiter",
  postingan: "social post",
  unggahan: "social post",
  utas: "thread social post",
  buletin: "newsletter",
  artikel: "article long form",
  iklan: "ads ad copy promo",
  promosi: "ads promo campaign",
  pengumuman: "announcement notice",
  surel: "email",
  esai: "essay",
  produk: "product",
  deskripsi: "description",
  harga: "price pricing",
  paket: "plan pricing",
  garansi: "warranty",
  pembeli: "buyer customer",
  pelanggan: "customer support",
  penjual: "seller",
  aplikasi: "app",
  fitur: "feature",
  rilis: "release notes",
  pembaruan: "update release",
  layanan: "service support",
  halaman: "page",
  tombol: "button",
  layar: "screen",
  notifikasi: "notification",
  aksesibilitas: "accessibility",
  galat: "error",
  kesalahan: "error",
  unggah: "upload",
  unduh: "download",
  komentar: "comment",
  komit: "commit",
  dokumentasi: "docs documentation",
  dokumen: "document",
  prosedur: "procedure SOP",
  kebijakan: "policy",
  pedoman: "guidelines policy",
  pengarsipan: "archive records policy procedure",
  tenggat: "deadline",
  nilai: "grade",
  siswa: "student",
  murid: "student",
  guru: "teacher",
  ujian: "exam quiz",
  kuis: "quiz",
  rubrik: "rubric",
  laporan: "report summary",
  ringkasan: "summary",
  penjualan: "sales",
  manajemen: "management executive",
  angka: "number data",
  sebab: "cause causal",
  klaim: "claim",
  grafik: "chart",
  diagram: "chart",
  metrik: "metric",
  surat: "letter",
  resmi: "formal",
  kantor: "office",
  sistem: "system",
  // A few single-word English/Indonesian shortcuts
  tokopedia: "marketplace shop listing",
  shopee: "marketplace shop listing",
  marketplace: "marketplace shop listing",
  instagram: "social post caption",
  ig: "instagram social post caption",
  alat: "tool",
}));

function flatForPhrases(text) {
  return ` ${String(text ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
}

export function expandQuery(text) {
  const base = tokenize(text);
  const flat = flatForPhrases(text);
  const extra = [];
  for (const rule of PHRASE_EXPANSIONS) {
    if (rule.phrases.some((p) => flat.includes(` ${p} `))) extra.push(rule.add);
  }
  const suppressed = new Set();
  for (const rule of SUPPRESS_TOKEN_EXPANSION) {
    if (rule.phrases.some((p) => flat.includes(` ${p} `))) for (const t of rule.tokens) suppressed.add(t);
  }
  for (const m of String(text ?? "").normalize("NFKC").toLowerCase().matchAll(WORD_RE)) {
    if (suppressed.has(m[0])) continue;
    const add = TOKEN_EXPANSIONS.get(m[0]);
    if (add) extra.push(add);
  }
  if (!extra.length) return base;
  return [...base, ...tokenize(extra.join(" "))];
}

function buildBm25(docs, fieldsFor, { k1, b }) {
  const records = [];
  const df = new Map();
  let totalLength = 0;

  for (const doc of docs) {
    const tf = new Map();
    let length = 0;
    for (const { text, weight } of fieldsFor(doc)) {
      if (!text || weight <= 0) continue;
      for (const token of tokenize(text)) {
        tf.set(token, (tf.get(token) ?? 0) + weight);
        length += weight;
      }
    }
    records.push({ doc, tf, length });
    totalLength += length;
    for (const token of tf.keys()) df.set(token, (df.get(token) ?? 0) + 1);
  }

  const N = records.length;
  const avgLength = N ? totalLength / N : 0;
  const idfCache = new Map();
  const idf = (token) => {
    if (idfCache.has(token)) return idfCache.get(token);
    const n = df.get(token) ?? 0;
    const value = n ? Math.log(1 + (N - n + 0.5) / (n + 0.5)) : 0;
    idfCache.set(token, value);
    return value;
  };

  return {
    N, avgLength, k1, b, idf,
    records,
    scoreTokens(queryTokens) {
      const unique = [...new Set(queryTokens)];
      const scored = records.map((rec) => {
        let score = 0;
        for (const token of unique) {
          const tf = rec.tf.get(token);
          if (!tf) continue;
          const denom = tf + k1 * (1 - b + b * (rec.length / (avgLength || 1)));
          score += idf(token) * ((tf * (k1 + 1)) / denom);
        }
        return { doc: rec.doc, score };
      });
      return scored;
    },
  };
}

export function buildIndexes(refs, params) {
  const domainBodyWeight = params.domainBodyWeight ?? 0.25;
  const domainScopeWeight = params.domainScopeWeight ?? 4;
  const subBodyWeight = params.subBodyWeight ?? 0.1;
  const scopeFor = (d) => (refs.subsByDomain.get(d.id) ?? []).map((s) => `${s.title} ${s.when}`).join(" ; ");
  const domainIndex = buildBm25(refs.domainDocs, (d) => [
    { text: d.title, weight: params.titleWeight },
    { text: domainScopeWeight > 0 ? scopeFor(d) : "", weight: domainScopeWeight },
    { text: d.body, weight: domainBodyWeight },
  ], params);

  const subIndex = refs.subDocs.length
    ? buildBm25(refs.subDocs, (s) => [
        { text: s.title, weight: params.titleWeight },
        { text: s.when, weight: params.whenWeight },
        { text: s.body, weight: subBodyWeight },
      ], params)
    : null;

  // Keyword baseline: only title and "Use when" metadata. For a domain, the
  // metadata is the domain title plus its sub titles and whens.
  const domainMeta = refs.domainDocs.map((d) => {
    const children = refs.subsByDomain.get(d.id) ?? [];
    const scope = refs.layout === "manifest"
      ? children.map((s) => `${s.title} ${s.when}`).join(" ; ")
      : d.headings.join(" ; ");
    return {
      id: d.id,
      titleTerms: new Set(tokenize(d.title)),
      whenTerms: new Set(tokenize(scope)),
    };
  });
  const subMeta = refs.subDocs.map((s) => ({
    key: s.key,
    domain: s.domain,
    sub: s.sub,
    titleTerms: new Set(tokenize(s.title)),
    whenTerms: new Set(tokenize(s.when)),
  }));

  return { domainIndex, subIndex, domainMeta, subMeta };
}

// ---- Rankers ----
function sortScored(items) {
  return items.sort((a, b) => b.score - a.score || (a.doc.id ?? a.doc.key).localeCompare(b.doc.id ?? b.doc.key));
}

function baselineScore(meta, tokens) {
  let score = 0;
  for (const t of new Set(tokens)) {
    if (meta.titleTerms.has(t)) score += 2;
    if (meta.whenTerms.has(t)) score += 1;
  }
  return score;
}

export function makeRanker(method, refs, built, { expansion = USE_EXPANSION } = {}) {
  const queryTokens = expansion ? expandQuery : tokenize;
  if (method === BM25_METHOD) {
    return {
      rank(query) {
        const tokens = queryTokens(query);
        const domains = sortScored(built.domainIndex.scoreTokens(tokens)).map(({ doc, score }) => ({
          id: doc.id, title: doc.title, score,
        }));
        const subs = built.subIndex
          ? sortScored(built.subIndex.scoreTokens(tokens)).map(({ doc, score }) => ({
              key: doc.key, domain: doc.domain, sub: doc.sub, title: doc.title, score,
            }))
          : [];
        return { domains, subs };
      },
    };
  }
  if (method === BASELINE_METHOD) {
    const titleById = new Map(refs.domainDocs.map((d) => [d.id, d.title]));
    const subTitleByKey = new Map(refs.subDocs.map((s) => [s.key, s.title]));
    return {
      rank(query) {
        const tokens = queryTokens(query);
        const domains = built.domainMeta
          .map((meta) => ({ id: meta.id, title: titleById.get(meta.id) ?? meta.id, score: baselineScore(meta, tokens) }))
          .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
        const subs = built.subMeta
          .map((meta) => ({
            key: meta.key, domain: meta.domain, sub: meta.sub, title: subTitleByKey.get(meta.key) ?? meta.sub,
            score: baselineScore(meta, tokens),
          }))
          .sort((a, b) => b.score - a.score || a.key.localeCompare(b.key));
        return { domains, subs };
      },
    };
  }
  throw new Error(`Unknown method: ${method}`);
}

// Rank request and draft independently, scale each list by its own top score,
// and add the weighted scores. Keeps document metadata (domain, sub) intact so
// the two-stage sub router can still filter by the predicted domain.
export function blendRanked(a, b, alpha = REQUEST_WEIGHT, beta = DRAFT_WEIGHT) {
  const combine = (listA, listB, keyOf) => {
    const maxA = Math.max(0, ...listA.map((x) => x.score));
    const maxB = Math.max(0, ...listB.map((x) => x.score));
    const merged = new Map();
    for (const x of listA) {
      merged.set(keyOf(x), { ...x, score: maxA > 0 ? (alpha * x.score) / maxA : 0 });
    }
    for (const x of listB) {
      const k = keyOf(x);
      const prev = merged.get(k);
      const add = maxB > 0 ? (beta * x.score) / maxB : 0;
      merged.set(k, { ...(prev ?? x), score: (prev?.score ?? 0) + add });
    }
    return [...merged.values()].sort((x, y) => y.score - x.score || keyOf(x).localeCompare(keyOf(y)));
  };
  return {
    domains: combine(a.domains, b.domains, (x) => x.id),
    subs: combine(a.subs, b.subs, (x) => x.key),
  };
}

// ---- Datasets ----
function readPracticeItem(lang, fileName) {
  const file = join(PRACTICE_DIR, lang, fileName);
  const raw = readFileSync(file, "utf8").replace(/\r/g, "");
  const parts = raw.split(/^---\n/m);
  if (parts.length < 2) throw new Error(`Missing frontmatter: ${lang}/${fileName}`);
  const head = parts[1];
  const draft = parts.slice(2).join("---\n").trim();
  const fields = {};
  for (const line of head.split("\n")) {
    const m = line.match(/^(\w+): ?(.*)$/);
    if (m) fields[m[1]] = m[2];
  }
  for (const key of ["domain", "request"]) {
    if (!fields[key]) throw new Error(`Missing ${key} in frontmatter: ${lang}/${fileName}`);
  }
  return {
    id: `${lang}/${fileName.slice(0, -3)}`,
    lang,
    stem: fileName.slice(0, -3),
    domain: fields.domain,
    register: fields.register ?? "",
    request: fields.request,
    draft,
  };
}

// The 8 practice items outside the 11 reference domains (6 casual, 2 clean) that the experiment keeps for sensitivity checks.
const PRACTICE_OUT_OF_SCOPE = new Set(["casual-ebike", "casual-half-marathon", "casual-sourdough", "casual-kucing-kantor", "casual-naik-gunung", "casual-pindah-kos", "clean-news-gas", "clean-makan-siang"]);

function loadPractices() {
  const items = [];
  for (const lang of ["en", "id"]) {
    const dir = join(PRACTICE_DIR, lang);
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
      // practice/ also holds retired official drafts; this experiment keeps its 56 labelled development items and 8 out-of-scope items
      const stem = file.slice(0, -3);
      if (!(stem in PRACTICE_SUB_LABELS) && !PRACTICE_OUT_OF_SCOPE.has(stem)) continue;
      items.push(readPracticeItem(lang, file));
    }
  }
  return items;
}

async function loadBehaviourCases() {
  const mod = await import(pathToFileURL(BEHAVIOUR_FILE).href);
  return mod.default ?? [];
}

function attachLabels(practiceItems, refs, { subLabels }) {
  const inScope = [];
  const outOfScope = [];
  for (const item of practiceItems) {
    if (!refs.domains.has(item.domain)) {
      outOfScope.push({ ...item, reason: `domain '${item.domain}' has no reference in this layout` });
      continue;
    }
    let sub = subLabels[item.stem] ?? null;
    if (refs.subDocs.length) {
      if (!sub) throw new Error(`No sub label for in-scope practice item: ${item.id}`);
      const key = `${item.domain}/${sub}`;
      if (!refs.subDocs.some((s) => s.key === key)) {
        throw new Error(`Sub label ${key} does not exist for ${item.id}`);
      }
    } else {
      sub = null;
    }
    inScope.push({ ...item, sub });
  }
  return { inScope, outOfScope };
}

function buildBehaviourSet(cases, refs) {
  const byName = new Map(cases.map((c) => [c.name, c]));
  const labelled = [];
  const excluded = [];
  for (const [name, label] of Object.entries(BEHAVIOUR_LABELS)) {
    const c = byName.get(name);
    if (!c) throw new Error(`behaviour.mjs case not found: ${name}`);
    if (label.exclude) {
      excluded.push({ name, domain: label.domain, sub: label.sub, reason: label.exclude });
      continue;
    }
    if (!refs.domains.has(label.domain)) continue;
    let sub = label.sub;
    if (refs.subDocs.length && !refs.subDocs.some((s) => s.key === `${label.domain}/${sub}`)) {
      throw new Error(`Behaviour sub label missing in references: ${label.domain}/${sub} (${name})`);
    }
    if (!refs.subDocs.length) sub = null;
    labelled.push({
      id: `behaviour/${name}`,
      name,
      lang: c.lang,
      query: c.prompt,
      domain: label.domain,
      sub,
      why: label.why,
      about: c.about,
    });
  }
  return { labelled, excluded };
}

// ---- Evaluation ----
function rowFromRanked(ranked, item, { dataset, mode }) {
  const domainRank = ranked.domains.findIndex((d) => d.id === item.domain) + 1 || null;
  const subKey = item.sub ? `${item.domain}/${item.sub}` : null;
  const subRank = subKey ? ranked.subs.findIndex((s) => s.key === subKey) + 1 || null : null;
  const topDomain = ranked.domains[0]?.id ?? null;
  const routedCandidates = subKey ? ranked.subs.filter((s) => s.domain === topDomain) : [];
  const idx = subKey ? routedCandidates.findIndex((s) => s.key === subKey) : -1;
  return {
    dataset, mode, id: item.id, lang: item.lang,
    expectedDomain: item.domain, expectedSub: subKey,
    domainRank, subRank, routedDomain: topDomain,
    routedSubRank: idx >= 0 ? idx + 1 : null,
    topDomains: ranked.domains.slice(0, 3).map((d) => ({ id: d.id, score: round(d.score, 4) })),
    topSubs: ranked.subs.slice(0, 3).map((s) => ({ key: s.key, score: round(s.score, 4) })),
  };
}

function summarizeRows(rows) {
  const n = rows.length;
  const domainRanks = rows.map((r) => r.domainRank);
  const subRows = rows.filter((r) => r.expectedSub);
  const subRanks = subRows.map((r) => r.subRank ?? Infinity);
  const routedRanks = subRows.map((r) => r.routedSubRank ?? Infinity);
  const share = (xs, k) => (xs.length ? xs.filter((x) => x <= k).length / xs.length : null);
  const mrr = (xs) => (xs.length ? mean(xs.map((x) => (Number.isFinite(x) ? 1 / x : 0))) : null);

  return {
    n,
    nSub: subRows.length,
    domainR1: share(domainRanks, 1),
    domainR3: share(domainRanks, 3),
    domainMRR: mrr(domainRanks),
    subR1: share(subRanks, 1),
    subR3: share(subRanks, 3),
    subMRR: mrr(subRanks),
    routedSubR1: share(routedRanks, 1),
    routedSubR3: share(routedRanks, 3),
    routedSubMRR: mrr(routedRanks),
  };
}

function summarizeRowsBy(rows, key) {
  const groups = new Map();
  for (const row of rows) {
    const k = row[key];
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(row);
  }
  const out = {};
  for (const [k, group] of [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    out[k] = summarizeRows(group);
  }
  return out;
}

function summarize(rows) {
  return {
    overall: summarizeRows(rows),
    byLang: summarizeRowsBy(rows, "lang"),
    byDomain: summarizeRowsBy(rows, "expectedDomain"),
  };
}

function roundedSummary(s) {
  const r = (x) => (typeof x === "number" ? (Number.isInteger(x) ? x : round(x, 4)) : x);
  const one = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, r(v)]));
  const many = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, one(v)]));
  return { overall: one(s.overall), byLang: many(s.byLang), byDomain: many(s.byDomain) };
}

// ---- Console formatting ----
function printTable(title, rows) {
  console.log(`\n${title}`);
  const headers = ["Method", "Slice", "n", "Dom@1", "Dom@3", "Sub@1", "Sub@3", "Routed@1", "Routed@3"];
  const body = rows.map((r) => [
    r.method, r.slice, String(r.m.n ?? ""),
    pct(r.m.domainR1), pct(r.m.domainR3), pct(r.m.subR1), pct(r.m.subR3),
    pct(r.m.routedSubR1), pct(r.m.routedSubR3),
  ]);
  const widths = headers.map((h, i) => Math.max(h.length, ...body.map((row) => row[i].length)));
  const fmt = (row) => row.map((cell, i) => cell.padEnd(widths[i])).join("  ").trimEnd();
  console.log(fmt(headers));
  console.log(widths.map((w) => "-".repeat(w)).join("  "));
  for (const row of body) console.log(fmt(row));
}

function tableRowsFromMode(dataset, mode, slices = ["overall", "en", "id"]) {
  const rows = [];
  for (const method of METHODS) {
    for (const slice of slices) {
      const summary = dataset[method]?.[mode];
      const m = summary && (slice === "overall" ? summary.overall : summary.byLang[slice]);
      if (m) rows.push({ method: METHOD_LABEL[method], slice, m });
    }
  }
  return rows;
}

function printMisses(rows, label) {
  const misses = rows.filter((r) => r.domainRank !== 1 || (r.expectedSub && r.subRank !== 1));
  if (!misses.length) {
    console.log(`  ${label}: no misses at domain@1 and sub@1`);
    return;
  }
  console.log(`  ${label}: ${misses.length} queries missed domain@1 or sub@1`);
  for (const r of misses) {
    console.log(`   - ${r.id} | want ${r.expectedDomain}${r.expectedSub ? ` / ${r.expectedSub.replace(`${r.expectedDomain}/`, "")}` : ""} | domain rank ${r.domainRank ?? "miss"} top ${r.topDomains.map((d) => d.id).join(",")} | sub rank ${r.subRank ?? "miss"} top ${r.topSubs.map((s) => s.key).join(",")}`);
  }
}

// ---- Main ----
async function main() {
  const loadStarted = performance.now();
  const refs = loadReferences(REFS_DIR);
  const loadMs = performance.now() - loadStarted;

  // In-memory build timing (file load is reported separately).
  let built = buildIndexes(refs, BM25);
  const buildSamples = [];
  {
    const t0 = performance.now();
    built = buildIndexes(refs, BM25);
    buildSamples.push(performance.now() - t0);
    for (let i = 0; i < 24; i++) {
      const t = performance.now();
      buildIndexes(refs, BM25);
      buildSamples.push(performance.now() - t);
    }
  }
  const buildMsMedian = median(buildSamples);
  const buildMsMin = Math.min(...buildSamples);
  const buildMsMax = Math.max(...buildSamples);

  const allPractice = loadPractices();
  const { inScope, outOfScope } = attachLabels(allPractice, refs, { subLabels: PRACTICE_SUB_LABELS });
  const behaviourCases = await loadBehaviourCases();
  const { labelled: behaviour, excluded: behaviourExcluded } = buildBehaviourSet(behaviourCases, refs);

  // Casual is a register label, not one of the 11 domains. As a sensitivity
  // check only, all six casual practice drafts are social posts/captions, so
  // they can reasonably be viewed as content/caption.
  const casual = outOfScope.filter((x) => x.domain === "casual");
  const casualAsContent = refs.domains.has("content") && (!refs.subDocs.length || refs.subDocs.some((s) => s.key === "content/caption"))
    ? casual.map((x) => ({ ...x, domain: "content", sub: refs.subDocs.length ? "caption" : null, mappedFrom: "casual" }))
    : [];

  const rankers = Object.fromEntries(METHODS.map((m) => [m, makeRanker(m, refs, built)]));
  const details = { practice: {}, behaviour: {}, casualSensitivity: {}, outOfScope: {} };
  const datasets = { practice: {}, behaviour: {}, casualSensitivity: {}, outOfScope: {} };

  const practiceModes = [
    { name: "request", run: (ranker, item) => ranker.rank(item.request) },
    {
      name: "request+draft",
      run: (ranker, item) => blendRanked(
        ranker.rank(item.request),
        ranker.rank(item.draft),
        REQUEST_WEIGHT,
        DRAFT_WEIGHT,
      ),
    },
  ];
  const casualModes = practiceModes;
  const behaviourModes = [{ name: "prompt", run: (ranker, item) => ranker.rank(item.query) }];

  function evaluateSet(setName, items, modes) {
    for (const method of METHODS) {
      const ranker = rankers[method];
      details[setName][method] = {};
      datasets[setName][method] = {};
      for (const mode of modes) {
        const rows = [];
        for (const item of items) {
          rows.push(rowFromRanked(mode.run(ranker, item), item, { dataset: setName, mode: mode.name }));
        }
        details[setName][method][mode.name] = rows;
        datasets[setName][method][mode.name] = roundedSummary(summarize(rows));
      }
    }
  }

  evaluateSet("practice", inScope, practiceModes);
  evaluateSet("behaviour", behaviour, behaviourModes);
  if (casualAsContent.length) evaluateSet("casualSensitivity", casualAsContent, casualModes);

  // Out-of-scope practice rows: no label, just what the router would pick.
  for (const method of METHODS) {
    details.outOfScope[method] = {};
    for (const mode of practiceModes) {
      details.outOfScope[method][mode.name] = outOfScope.map((item) => {
        const ranked = mode.run(rankers[method], item);
        return {
          id: item.id, lang: item.lang, label: item.domain, mode: mode.name,
          topDomains: ranked.domains.slice(0, 3).map((d) => ({ id: d.id, score: round(d.score, 4) })),
        };
      });
    }
  }

  // Stable latency benchmark: every evaluated router call, repeated. A
  // request+draft call includes two rankings plus score blending.
  const benchmarkOps = [];
  for (const [items, modes] of [[inScope, practiceModes], [behaviour, behaviourModes], [casualAsContent, casualModes]]) {
    for (const mode of modes) {
      for (const item of items) benchmarkOps.push({ run: (ranker) => mode.run(ranker, item) });
    }
  }
  const LATENCY_REPEATS = 40;
  const avgQueryMs = {};
  const p95QueryMs = {};
  for (const method of METHODS) {
    const perCall = [];
    const ranker = rankers[method];
    for (const op of benchmarkOps) op.run(ranker); // warm up once
    for (let rep = 0; rep < LATENCY_REPEATS; rep++) {
      for (const op of benchmarkOps) {
        const t0 = performance.now();
        op.run(ranker);
        perCall.push(performance.now() - t0);
      }
    }
    perCall.sort((a, b) => a - b);
    avgQueryMs[method] = round(mean(perCall), 5);
    p95QueryMs[method] = round(perCall[Math.floor(perCall.length * 0.95)] ?? null, 5);
  }

  const hash = createHash("sha256");
  for (const rel of ["manifest.json", ...refs.indexedFiles].filter((f) => existsSync(join(REFS_DIR, f)))) {
    hash.update(rel.replaceAll("\\", "/")).update("\0").update(readFileSync(join(REFS_DIR, rel))).update("\0");
  }
  const refsHash = hash.digest("hex").slice(0, 16);

  const meta = {
    generatedAt: new Date().toISOString(),
    node: process.version,
    refsDir: REFS_DIR.replaceAll("\\", "/"),
    refsDisplay: displayPath(REFS_DIR),
    refsLayout: refs.layout,
    refsHash,
    manifestVersion: refs.manifestVersion,
    indexed: {
      domains: refs.domainDocs.length,
      subs: refs.subDocs.length,
      files: refs.indexedFiles.length,
      domainIds: refs.domainDocs.map((d) => d.id),
      subKeys: refs.subDocs.map((s) => s.key),
      chars: [...refs.domainDocs, ...refs.subDocs].reduce((a, d) => a + d.rawLength, 0),
    },
    method: {
      bm25: {
        ...BM25,
        expansion: USE_EXPANSION,
        queryBlend: { request: REQUEST_WEIGHT, draft: DRAFT_WEIGHT },
        tokenizer: "Unicode letters/numbers, lowercase NFKC, min length 2, unique query terms; EN/ID stopwords + generic task-word filter; light English plural folding",
        fields: {
          domain: ["title * titleWeight", "sub titles+whens * domainScopeWeight", "core body * domainBodyWeight"],
          sub: ["title * titleWeight", "Use when * whenWeight", "body * subBodyWeight"],
        },
      },
      baseline: {
        expansion: USE_EXPANSION,
        scoring: "distinct query terms present in title (+2) or when metadata (+1); no idf, tf, body or saturation",
        domainWhen: "sub titles + sub whens from manifest (or H2-H4 headings in flat layout)",
        queryBlend: { request: REQUEST_WEIGHT, draft: DRAFT_WEIGHT },
      },
    },
    counts: {
      practiceTotal: allPractice.length,
      practiceInScope: inScope.length,
      practiceOutOfScope: outOfScope.length,
      practiceSkipped: outOfScope.map((x) => ({ id: x.id, domain: x.domain })),
      casualSensitivity: casualAsContent.length,
      behaviourLabelled: behaviour.length,
      behaviourAvailable: behaviourCases.length,
      behaviourExcluded,
    },
  };

  const results = {
    meta,
    timing: {
      loadMs: round(loadMs, 4),
      buildMs: {
        repeats: buildSamples.length,
        median: round(buildMsMedian, 4),
        min: round(buildMsMin, 4),
        max: round(buildMsMax, 4),
        coldIncludingLoad: round(loadMs + buildSamples[0], 4),
      },
      queryLatencyMs: {
        repeats: LATENCY_REPEATS,
        queries: benchmarkOps.length,
        bm25: { average: avgQueryMs[BM25_METHOD], p95: p95QueryMs[BM25_METHOD] },
        baseline: { average: avgQueryMs[BASELINE_METHOD], p95: p95QueryMs[BASELINE_METHOD] },
      },
    },
    datasets,
    details,
  };

  if (WRITE) {
    mkdirSync(dirname(OUT_FILE), { recursive: true });
    writeFileSync(OUT_FILE, `${JSON.stringify(results, null, 2)}\n`, "utf8");
  }

  if (JSON_ONLY) {
    console.log(JSON.stringify(results.datasets, null, 2));
    return;
  }

  // ---- Human-readable report ----
  console.log(`refs: ${displayPath(REFS_DIR)} (${refs.layout} layout; ${refs.domainDocs.length} domains, ${refs.subDocs.length} subs, ${refs.indexedFiles.length} files)`);
  console.log(`practice: ${inScope.length} in scope, ${outOfScope.length} skipped (${[...new Set(outOfScope.map((x) => x.domain))].join(", ") || "none"}); casual sensitivity: ${casualAsContent.length}; behaviour obvious-medium: ${behaviour.length}`);
  console.log(`index build: ${buildMsMedian.toFixed(2)} ms median (min ${buildMsMin.toFixed(2)}, max ${buildMsMax.toFixed(2)}; plus ${loadMs.toFixed(2)} ms file load, cold ${(loadMs + buildSamples[0]).toFixed(2)} ms)`);
  console.log(`query latency: BM25 ${avgQueryMs[BM25_METHOD].toFixed(3)} ms avg (p95 ${p95QueryMs[BM25_METHOD].toFixed(3)}), baseline ${avgQueryMs[BASELINE_METHOD].toFixed(3)} ms avg (p95 ${p95QueryMs[BASELINE_METHOD].toFixed(3)}); ${benchmarkOps.length} router calls × ${LATENCY_REPEATS} reps`);

  printTable("Practice — request only (main set)", tableRowsFromMode(datasets.practice, "request"));
  printTable("Practice — request + draft", tableRowsFromMode(datasets.practice, "request+draft"));
  printTable("Behaviour — obvious-medium prompts", tableRowsFromMode(datasets.behaviour, "prompt"));

  if (casualAsContent.length) {
    const rows = [];
    for (const method of METHODS) {
      for (const mode of ["request", "request+draft"]) {
        const m = datasets.casualSensitivity[method][mode].overall;
        rows.push({ method: METHOD_LABEL[method], slice: `${mode} (casual→content)`, m });
      }
    }
    printTable("Sensitivity — casual practice items mapped to content/caption (all six are social captions/posts)", rows);
  }

  // Domain-level breakdown for the main request-only view, compact.
  console.log("\nPractice (request only) — domain@1 by true domain");
  const domainKeys = Object.keys(datasets.practice[BM25_METHOD].request.byDomain);
  for (const domain of domainKeys) {
    const b = datasets.practice[BM25_METHOD].request.byDomain[domain];
    const k = datasets.practice[BASELINE_METHOD].request.byDomain[domain];
    console.log(`  ${domain.padEnd(10)} n=${b.n}  BM25 domain@1 ${pct(b.domainR1)} sub@1 ${pct(b.subR1)} | baseline domain@1 ${pct(k.domainR1)} sub@1 ${pct(k.subR1)}`);
  }

  if (SHOW_MISSES) {
    console.log("\nMisses — practice request only");
    printMisses(details.practice[BM25_METHOD].request, "BM25");
    console.log("\nMisses — practice request + draft");
    printMisses(details.practice[BM25_METHOD]["request+draft"], "BM25");
    console.log("\nMisses — behaviour prompts");
    printMisses(details.behaviour[BM25_METHOD].prompt, "BM25");
  }

  // Out-of-scope top picks, useful for seeing whether a router would abstain.
  console.log("\nOut-of-scope practice items (no domain label; top pick only)");
  for (const method of METHODS) {
    for (const mode of practiceModes) {
      const picks = details.outOfScope[method][mode.name].map((r) => `${r.id.split("/")[1]}→${r.topDomains[0]?.id}(${r.topDomains[0]?.score})`);
      console.log(`  ${METHOD_LABEL[method]} ${mode.name}: ${picks.join(", ")}`);
    }
  }

  console.log(WRITE ? `\nwrote ${displayPath(OUT_FILE)}` : "\nresults not written (--no-write)");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err?.stack || String(err));
    process.exitCode = 1;
  });
}
