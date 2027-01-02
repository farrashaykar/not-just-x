<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x: anti-slop dan humanizer untuk semua medium" width="100%">
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml"><img src="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml/badge.svg" alt="tes"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/releases/latest"><img src="https://img.shields.io/github/v/release/adramelech-labs/not-just-x?label=version&color=0f172a" alt="Rilis terbaru"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="Lisensi: Apache-2.0"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 atau lebih baru"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="Tanpa dependensi">
  <a href="#what-it-handles"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH%20%7C%20JA%20%7C%20KO%20%7C%20FR%20beta-7c3aed.svg" alt="English, Indonesian, Chinese, Japanese, Korean and French"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="PR diterima"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/v/not-just-x?label=npm&color=CB4007&logo=npm" alt="Versi npm"></a>
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/dm/not-just-x?label=downloads&color=CB3837&logo=npm" alt="npm downloads"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/stargazers"><img src="https://img.shields.io/github/stars/adramelech-labs/not-just-x?label=stars&color=0f172a" alt="Bintang GitHub"></a>
  <a href="https://upstar.dev/t/agent-skills"><img src="https://img.shields.io/badge/Upstar-%235%20Agent%20skills%20this%20week-0f172a?style=flat" alt="Upstar: #5 in Agent skills this week (Dec 24-30, 2026)"></a>
  <a href="#instalasi"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Plugin Claude Code"></a>
</p>

<p align="center">
  <a href="https://clawhub.ai/farrashaykar/skills/not-just-x"><img src="https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg" alt="ClawHub"></a>
  <a href="https://toolindex.org/tools/not-just-x/"><img src="https://toolindex.org/badges/not-just-x.svg" alt="Listed in ToolIndex" height="20" width="156"></a>
  <a href="https://skills.sh/adramelech-labs/not-just-x"><img src="https://skills.sh/b/adramelech-labs/not-just-x" alt="skills.sh installs" height="20"></a>
  <a href="https://trendoday.com/github/repo/adramelech-labs/not-just-x"><img src="https://trendoday.com/badge/github/repo/adramelech-labs/not-just-x.svg?size=s&style=flat" alt="Trendoday: peringkat terbaik #3 di Rising, 28 Des 2026"></a>
  <a href="https://skillsdepository.com/skills/gh-adramelech-labs-not-just-x/"><img src="https://skillsdepository.com/badges/scan-a.svg" alt="Skills Depository: pemindaian A"></a>
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/issues"><img src="https://img.shields.io/badge/support-GitHub%20issues-181717.svg?logo=github" alt="Dukungan: GitHub issues"></a>
  <a href="#model-dan-harness-yang-sudah-diuji"><img src="https://img.shields.io/badge/harness%20%26%20IDE-Claude%20Code%20%7C%20OpenCode%20%7C%20any%20agent-8A2BE2.svg" alt="Harness dan IDE: Claude Code, OpenCode, atau agen apa pun"></a>
  <a href="#kotak-alat"><img src="https://img.shields.io/badge/interfaces-CLI%20%7C%20MCP%20%7C%20Action-blue.svg" alt="Antarmuka: CLI, server MCP, dan GitHub Action"></a>
</p>

<p align="center">
  <a href="https://upstar.dev/r/adramelech-labs/not-just-x"><picture><source media="(prefers-color-scheme: dark)" srcset="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code-dark.svg"><img alt="Upstar: #1 Riser Of The Day in Claude Code, December 28, 2026" src="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code.svg" width="250" height="55"></picture></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <strong>Bahasa Indonesia</strong> &middot; <a href="README.ms.md">Bahasa Melayu</a> &middot; <a href="README.es.md">Español</a> &middot; <a href="README.ja.md">日本語</a> &middot; <a href="README.zh.md">简体中文</a>
</p>

# not-just-x

Skill anti-slop dan humanizer untuk semua medium, dalam bahasa Inggris, Indonesia, dan Mandarin, plus paket beta Jepang, Korea, dan Prancis.

Skill ini mencari kebiasaan yang membuat teks terdengar buatan mesin, menjelaskan alasannya, lalu menulis ulang supaya terdengar seperti tulisan orang yang teliti. Fakta tetap utuh. Ia bekerja pada prosa, caption, halaman produk, dokumen karier, paper, komentar kode dan teks pengembang, string UI, dokumentasi, prompt, serta narasi data. Satu folder skill, referensi Markdown biasa, script Node kecil, tanpa dependensi.

Nama ini berasal dari kalimat yang disukai setiap model: "It's not just X, it's Y."

**Kamu tidak perlu frontier model untuk menghindari AI slop atau menulis seperti manusia.** Aturan, pemeriksaan, dan panduan penulisan ulang ada di file biasa dan script kecil, jadi bisa dipakai bersama model yang sudah kamu gunakan.

## Bukti sekilas

| Sinyal | Hasil |
|---|---|
| Tes dan ukuran | 453 tes, nol dependensi, CI di Linux dan Windows (alur kerja manual macOS); 11 domain, 46 sub-medium, dan 197 aturan untuk Inggris, Indonesia, Mandarin, serta beta Jepang, Korea, dan Prancis |
| Fakta dan makna | 100% fakta terdaftar dipertahankan di Inggris dan 100% di Indonesia pada perbandingan resmi; 0.0 pernyataan tambahan per teks dan 0.1 pernyataan berubah per teks di kedua bahasa; satuan, jendela waktu, dan celah `[isi: ...]` yang tersisa juga diperiksa |
| Skor aturan | AUC held-out 0.920 di Indonesia, 0.806 di Inggris, dan 0.614 di Mandarin (korpus beta: HC3, Wikipedia, Wikinews, dan teks hasil generate) |
| Trigger dan perilaku | 20/20 prompt trigger di Claude Code dan model default OpenCode; run 105 kasus 1 Januari 2027 pada model default OpenCode (editor dan judge sama, tanpa baseline) menghasilkan 85/105 run bersih dan 826/865 cek (95.5%) |
| Peer dan detektor | Rata-rata peringkat 3.5/7 di Inggris (pertama dari 7) dan 4.3/9 di Indonesia (ketiga dari 9); pada set 96 teks 30 Desember, teks di atas ambang turun dari 50.0% ke 8.3% di desklib, dari 91.7% ke 58.3% di tropa-mini, dan dari 100.0% ke 41.7% di vanguard, serta tetap 91.7% di greyscope (masing-masing 12 pasang) |
| Komputasi uji | Rerun khusus CPU di 2 core (Intel Core i3-7020U, RAM 8 GB); run GPU di NVIDIA T4 16 GB dan NVIDIA RTX 3090 24 GB dengan host 96 vCPU dan RAM 110 GB |

Perbandingan peer adalah run held-out 30 Desember 2026 (snapshot 0.23.0); keempat detektor Inggris utama dijalankan ulang di set itu. Lihat [RESULTS.md](evals/compare/RESULTS.md) dan [evals/detectors/README.md](evals/detectors/README.md).

**Mulai sekarang:** pasang CLI npm (`npm install -g not-just-x`, lalu `not-just-x slop draft.md`; `npx not-just-x` juga bisa), pasang plugin Claude Code (`claude plugin marketplace add adramelech-labs/not-just-x`, lalu `claude plugin install not-just-x@not-just-x`), salin [`skills/not-just-x`](skills/not-just-x) untuk agent lain, pakai [playground](https://adramelech-labs.github.io/not-just-x/), atau pakai [GitHub Action](docs/ACTION.md).

**Kit alur kerja untuk not-just-x:** [`content-agent-kit`](https://github.com/farrashaykar/content-agent-kit) membawa satu ide dari brief dan riset ke outline, draf, humanisasi, cek fakta, QA, dan repurposing untuk 12 format dan 11 kanal. Kit ini memakai skill ini sebagai lapisan kualitasnya, jadi anti-slop, suara, dan penjaga fakta ikut di seluruh alur konten.

### Tanpa Node? Salin dan tempel

Kamu tidak perlu Node, CLI, atau plugin. Buka [`skills/not-just-x/SKILL.md`](skills/not-just-x/SKILL.md), tempel ke TypingMind, ChatGPT, Claude Web, atau chat apa pun yang menerima instruksi Markdown, lalu tempel draf dengan permintaan seperti:

> Cek teks ini dari AI slop lalu tulis ulang dengan suara saya. Pertahankan semua angka, nama, tanggal, qualifier, dan kewajiban. Tanya kalau ada fakta yang hilang.

Untuk setelan yang bisa dipakai ulang, isi [`examples/brand-voice-template.md`](examples/brand-voice-template.md) dengan dua atau tiga sampel tulisan lalu tempel template itu bersama draf. Jalur Markdown memakai aturan dan penjaga fakta yang sama dengan script, tanpa instal apa pun.

## Lihat pada suntingan nyata

<img src="docs/assets/demo.png" alt="Keluaran terminal asli check.mjs yang menunjukkan skor slop 92 menjadi 0, kata 41 menjadi 25, tidak ada pola tersisa, satu fakta untuk dicek, dan satu celah untuk diisi pengguna." width="100%">

**Sebelum**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**Sesudah**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

Celah di akhir memang disengaja. Draf tidak menyebut apa yang dikatakan audiens, jadi skill ini bertanya alih-alih mengarangnya.

## Struktur, bukan sekadar ganti kata

Tiga suntingan yang mengubah urutan dan alur, bukan hanya kata terlarang. Semuanya menjaga fakta dan qualifier asli.

**1. Update status: mulai dari perubahan**

**Sebelum**

> In today's fast-paced world, our returns process has been undergoing a comprehensive transformation. A number of changes have been implemented across various teams with the aim of improving the overall customer experience. As a result of these efforts, refund time has been reduced from 9 days to 4 days, and the new portal is scheduled to launch on 12 May.

**Sesudah**

> The new returns portal launches on 12 May. Refunds now take 4 days instead of 9.

Catatan: peristiwa dan tanggal pindah ke kalimat pertama; pembuka kosong dan narasi proses hilang. Fakta tetap: 9 hari, 4 hari, 12 Mei. Qualifier tetap: tidak ada "up to", "around", atau "only" yang ditambah atau dihapus.

**2. Halaman produk: spesifikasi mudah dipindai, batas tetap terjaga**

**Sebelum**

> The Trail Bottle is the perfect companion for every adventure. Crafted from stainless steel, it keeps drinks cold for up to 12 hours. Available in Black, Sage and Sand, this premium bottle is leak-proof and priced at just $24.

**Sesudah**

> Trail Bottle: stainless steel, keeps drinks cold up to 12 hours, leak-proof lid, Black, Sage or Sand. Only $24.

Catatan: kalimat menjadi baris spesifikasi dengan harga dan warna di depan. "up to 12 hours" tetap batas, bukan "12 hours"; "just $24" memakai pembatas yang sama dengan "Only $24". Tidak ada bahan, uji, atau jaminan yang ditambah.

**3. Pengumuman warga: pelaku dan tanggal berurutan**

**Sebelum**

> A new bench was installed in the pocket park on 3 May. The bench was funded by a grant of 1,200 pounds from the town council. Volunteers painted it over one weekend. A thank-you event will be held on 14 June at 4 pm.

**Sesudah**

> A new bench went into the pocket park on 3 May. Volunteers painted it over one weekend, paid for by a 1,200 pound town council grant. Thank-you event: 14 June, 4 pm.

Catatan: pasif gaya rilis pers dan "will be held" menjadi pelaku dan tanggal. Fakta tetap: 3 Mei, 1.200 pound, dewan kota, relawan, 14 Juni, pukul 4 sore. Tidak ada nama, kutipan, atau fakta tambahan yang muncul.

## Yang dilakukannya

| Pekerjaan | Yang dilakukan | Hasilnya |
|---|---|---|
| Deteksi | Menandai kalimat lemah dengan alasan dan skor 0 sampai 100; setiap poin bisa dilacak ke aturan dan kalimat | Temuan yang bisa diperiksa, bukan persentase kotak hitam |
| Transformasi | Memeriksa, menyunting, menulis dari catatan, atau menceritakan ulang kalimat bernuansa mesin sambil menjaga kalimat bagus, lelucon, tanda tangan, paragraf, dan register | Teks di level penulisnya sendiri, bukan slang generik |
| Penjagaan | Membandingkan angka, satuan, jendela waktu, tanggal, nama, kutipan, tautan, sitasi, qualifier, batas, kewajiban, hedge, dan celah `[isi: ...]` yang tersisa sebelum dan sesudah | Fakta persis dipertahankan; fakta yang hilang menjadi celah `[isi: ...]`, bukan karangan |
| Cocokkan dan periksa | Memprofilkan suara dari dua atau tiga sampel, memeriksa sitasi dan p-value untuk paper, memisahkan Inggris, Indonesia, Mandarin, serta beta Jepang, Korea, dan Prancis, memeriksa font, ukuran, jarak baris, dan margin dari CSS/HTML, serta teks alternatif di HTML, SVG, atau Markdown | Profil suara yang bisa dipakai ulang, cek paper, tata letak, dan teks alternatif, dan tanpa terjemahan lintas bahasa |

## Yang ditangani

Setiap permintaan dimulai dari kontrak universal [core.md](skills/not-just-x/references/core.md), file bahasa ([english.md](skills/not-just-x/references/language/english.md), [indonesian.md](skills/not-just-x/references/language/indonesian.md), [chinese.md](skills/not-just-x/references/language/chinese.md), [japanese.md](skills/not-just-x/references/language/japanese.md), [korean.md](skills/not-just-x/references/language/korean.md), [french.md](skills/not-just-x/references/language/french.md), [register.md](skills/not-just-x/references/language/register.md), [voice.md](skills/not-just-x/references/language/voice.md), [slang-abbreviations.md](skills/not-just-x/references/language/slang-abbreviations.md)), daftar periksa tujuh langkah [hardening.md](skills/not-just-x/references/hardening.md), satu core domain, dan file sub-medium yang paling cocok. [Manifest](skills/not-just-x/references/manifest.json) mencantumkan 11 domain dan 46 sub-medium, dan `route.mjs` membacanya untuk menyarankan domain dan sub file. Panduan tipografi ada di [formatting.md](skills/not-just-x/references/formatting.md). Panduan adaptasi lokal ada di [localisation.md](skills/not-just-x/references/localisation.md).

| Medium | Status | Sub-medium |
|---|---|---|
| **[Konten](skills/not-just-x/references/mediums/content/core.md)** | Siap | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [newsletter](skills/not-just-x/references/mediums/content/newsletter.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md), [script](skills/not-just-x/references/mediums/content/script.md) |
| **[Produk](skills/not-just-x/references/mediums/product/core.md)** | Siap | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md), [seo](skills/not-just-x/references/mediums/product/seo.md) |
| **[Karier](skills/not-just-x/references/mediums/career/core.md)** | Siap | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| **[Akademik](skills/not-just-x/references/mediums/academic/core.md)** | Siap | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| **[Kode](skills/not-just-x/references/mediums/code/core.md)** | Siap | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [api-reference](skills/not-just-x/references/mediums/code/api-reference.md), [quality](skills/not-just-x/references/mediums/code/quality.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| **[UI/UX](skills/not-just-x/references/mediums/ux/core.md)** | Siap | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md), [alt-text](skills/not-just-x/references/mediums/ux/alt-text.md) |
| **[Dokumentasi](skills/not-just-x/references/mediums/docs/core.md)** | Siap | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md), [guide](skills/not-just-x/references/mediums/docs/guide.md) |
| **[Prompt](skills/not-just-x/references/mediums/prompt/core.md)** | Siap | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md), [image-prompts](skills/not-just-x/references/mediums/prompt/image-prompts.md) |
| **[Data](skills/not-just-x/references/mediums/data/core.md)** | Siap | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| **[Pendidikan](skills/not-just-x/references/mediums/education/core.md)** | Siap | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| **[Formal](skills/not-just-x/references/mediums/formal/core.md)** | Siap | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md), [speech](skills/not-just-x/references/mediums/formal/speech.md), [slides](skills/not-just-x/references/mediums/formal/slides.md) |

## Instalasi

**Paket npm** (script yang sama lewat satu perintah; tanpa instalasi dengan `npx`):

```
npm install -g not-just-x
not-just-x slop draft.md
not-just-x check before.md after.md
not-just-x format page.html --json
```

Plugin Claude Code:

```
claude plugin marketplace add adramelech-labs/not-just-x
claude plugin install not-just-x@not-just-x
```

Untuk agent lain, salin folder [`skills/not-just-x`](skills/not-just-x) ke folder skill agent kamu, misalnya `.claude/skills/`, `.opencode/skills/`, atau `.agents/skills/`. Skill ini hanya berisi `SKILL.md`, referensi Markdown, dan script Node, jadi agent yang membaca skill bisa memakainya. Script butuh Node 20 atau lebih baru tanpa package tambahan. Tanpa Node, skill tetap bisa dipakai lewat file referensinya.

**Selalu terbaru.** Di Claude Code, nyalakan auto-update untuk marketplace `not-just-x` di `/plugin` (Marketplaces), atau jalankan `claude plugin marketplace update not-just-x` lalu `claude plugin update not-just-x`. Di folder skill yang disalin, `node scripts/update.mjs` mengecek rilis baru di GitHub dan `--apply` memperbaruinya di tempat; di clone git, `git pull` juga bisa. Rilis dicatat di [CHANGELOG.md](CHANGELOG.md).

Script juga bisa dijalankan langsung:

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

### Kotak alat

| Alat | Kegunaan |
|---|---|
| [`slop.mjs`](skills/not-just-x/scripts/slop.mjs) | Skor dan temuan untuk satu teks; `--json` dan `--fail-on` |
| [`check.mjs`](skills/not-just-x/scripts/check.mjs) | Perbandingan sebelum/sesudah dengan fakta, celah, dan pola baru; satu laporan per file untuk beberapa file |
| [`changes.mjs`](skills/not-just-x/scripts/changes.mjs) | Daftar perubahan tingkat kalimat dengan id, label aman/tebakan, filter hanya-aman, dan rollback per id perubahan |
| [`repro.mjs`](skills/not-just-x/scripts/repro.mjs) | Satu perintah untuk teksmu sendiri: skor, frekuensi aturan, fakta, dan waktu sebagai JSON |
| [`facts.mjs`](skills/not-just-x/scripts/facts.mjs) | Angka, tanggal, nama, kutipan, qualifier, kewajiban, dan hedge yang berubah antar versi |
| [`format.mjs`](skills/not-just-x/scripts/format.mjs) | Tumpukan font, teks terlalu kecil, jarak baris sempit, panjang baris lebar, dan margin sempit di CSS atau HTML |
| [`alt.mjs`](skills/not-just-x/scripts/alt.mjs) | Alt text yang hilang, generik, nama file, pembuka berulang, daftar kata kunci, atau terlalu panjang di HTML, SVG, atau Markdown |
| [`register.mjs`](skills/not-just-x/scripts/register.mjs) | Istilah santai yang hilang, bahasa resmi yang ditambah, pergeseran pronomina, atau baris/paragraf yang digabung antara draf dan suntingan dalam bahasa Inggris atau Indonesia |
| [`seo.mjs`](skills/not-just-x/scripts/seo.mjs) | Pemeriksaan judul SEO, meta description, dan H1 HTML untuk panjang, kata kunci berulang, klaim peringkat, frasa klise, dan duplikat |
| [`slides.mjs`](skills/not-just-x/scripts/slides.mjs) | Dek slide Markdown: slide terlalu padat, judul panjang atau hilang, baris panjang, buzzword, baris huruf kapital semua, bullet emoji, penutup klise, dan klaim placeholder |
| [`voice.mjs`](skills/not-just-x/scripts/voice.mjs) | Profil suara dari dua atau tiga sampel |
| [`paper.mjs`](skills/not-just-x/scripts/paper.mjs) | Cek sitasi, p-value, dan persentase; lookup DOI opsional |
| [`route.mjs`](skills/not-just-x/scripts/route.mjs) | Menyarankan core domain dan sub-medium dari permintaan |
| [`rhythm.mjs`](skills/not-just-x/scripts/rhythm.mjs) | Metrik irama kalimat, tanda baca, skrip, dan format yang deskriptif; bukan uji kepenulisan |
| [`effort.mjs`](skills/not-just-x/scripts/effort.mjs) | Menyarankan jalur penyuntingan ringan, standar, atau berat dari pra-skor lokal |
| [Server MCP](tools/mcp-server.mjs) | Enam alat lewat stdio untuk klien MCP; lihat [MCP.md](docs/MCP.md) |
| [GitHub Action](action.yml) | Memeriksa dokumen dan teks UI yang berubah; lihat [ACTION.md](docs/ACTION.md) |
| [Playground](https://adramelech-labs.github.io/not-just-x/) | Halaman browser online dengan aturan, temuan, rule hit, fact guard, dan peringatan teks pendek yang sama; salinan offline ada di [playground/index.html](playground/index.html), tanpa instalasi atau jaringan; [tautan docs dan proyek](https://adramelech-labs.github.io/not-just-x/site/index.html) ada di sebelahnya |

`slop.mjs`, `check.mjs`, dan `repro.mjs` menerima `--preset` (`caption`, `email`, `listing`, `landing`, `cv`, `paper`, `code-comment`, dan enam lagi), `--only <id>` (alias `--rules`) dan `--skip <id>` untuk mempersempit paket aturan, plus `--lang <en|id|zh|ja|ko|fr>` dan `--stdin`. `slop.mjs --list-rules` menunjukkan aturan yang berlaku untuk mode dan bahasamu, dan `--json` menyertakan `ruleHits` berisi id dan jumlah aturan serta `selection` yang aktif. `slop.mjs` dan `check.mjs` juga menerima `--fail-on <skor>`; `check.mjs` menerima tiga file atau lebih sebagai batch dengan satu laporan per file dan keluar dengan kode 2 kalau ada file berskor yang mencapai ambang. File `.notjustx.json` di direktori kerja atau induknya bisa mengatur `mode` atau `preset`, `lang`, `failOn`, `only`, dan `skip`; tambahkan `glossary` di sana untuk melindungi istilah persis di `check.mjs` dan `changes.mjs`. [Panduan aturan](docs/RULES.md) memuat tabel preset, jumlah aturan per mode, dan rekomendasi default. Untuk gerbang fakta yang keras, `check.mjs original.md edited.md --fail-on-facts` keluar dengan kode 3 kalau ada fakta `changed` di luar `--allow-facts`; atur `failOnFacts` dan `allowFacts` di `.notjustx.json` untuk menyimpannya. Demo khusus skrip tanpa model ada di [examples/script-only-demo.md](examples/script-only-demo.md). `--redact` pada `facts.mjs`, `check.mjs`, `slop.mjs`, dan `repro.mjs` menyamarkan email, tautan, nomor telepon, dan bentuk token umum di laporan teks dan JSON. Biner npm menjalankan perintah yang sama, dan `format.mjs` memeriksa tipografi dengan `--json`, `--redact`, dan `--fail`; [references/formatting.md](skills/not-just-x/references/formatting.md) memberi panduan font, ukuran, jarak baris, dan margin untuk tiap medium. `alt.mjs` memeriksa alt text di HTML, SVG, dan Markdown dengan `--json`, `--redact`, dan `--fail`; [references/mediums/ux/alt-text.md](skills/not-just-x/references/mediums/ux/alt-text.md) memuat panduannya. `register.mjs` membandingkan draf dan suntingan dengan `--json` dan `--fail` untuk register santai yang hilang atau bahasa resmi yang ditambahkan di Inggris dan Indonesia; [references/language/register.md](skills/not-just-x/references/language/register.md) memuat panduannya. `seo.mjs` memeriksa judul, meta description, dan H1 HTML dengan `--json`, `--redact`, dan `--fail`; [references/mediums/product/seo.md](skills/not-just-x/references/mediums/product/seo.md) memuat panduannya. `slides.mjs` memeriksa dek Markdown untuk slide padat, judul panjang atau hilang, baris panjang, buzzword, huruf kapital semua, bullet emoji, penutup klise, dan klaim placeholder dengan `--json`, `--redact`, dan `--fail`; [references/mediums/formal/slides.md](skills/not-just-x/references/mediums/formal/slides.md) memuat panduannya.

Untuk GitHub Actions, composite action di [docs/ACTION.md](docs/ACTION.md) memeriksa dokumen dan teks UI yang berubah serta gagal pada skor yang dipilih; helper yang sama bisa dipakai sebagai cek pre-commit lokal.

Semuanya berjalan di komputer kamu. Hanya `paper.mjs --lookup` (mengirim DOI) dan `scripts/update.mjs` (mengecek rilis baru di GitHub) yang memakai jaringan. Kamu juga bisa bertanya dengan kata-katamu sendiri:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## Cara kerjanya

Skill ini pertama-tama menentukan apakah kamu minta cek, sunting, teks baru dari catatan, atau pencocokan suara. Ia memuat referensi bahasa dan medium yang cocok, memakai aturan deterministik kalau Node tersedia, lalu melakukan pass kedua untuk hal-hal yang rusak karena penyuntingan: fakta atau qualifier yang hilang, lelucon atau penutup yang terhapus, paragraf yang tergabung, kata yang kehilangan warna, pergeseran register, atau deretan kalimat pendek yang kaku. Detailnya ada di [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Seberapa baik hasilnya

### Ringkasan evaluasi

| Evaluasi | Cakupan | Hasil terbaru | Detail |
|---|---|---|---|
| Tes unit dan aturan | `tests/`, tanpa model | 453 tes lulus | `npm test` |
| Kasus trigger | 20 prompt (10 harus mulai, 10 harus diam) | Claude Code 20/20, OpenCode default 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| Kasus behaviour | 105 kasus (42 Inggris, 42 Indonesia, 6 Mandarin beta, masing-masing 5 beta Jepang, Korea, dan Prancis); run 1 Januari 2027 mencakup seluruh 105 kasus (satu run per kasus, tanpa baseline); run 61 kasus sebelumnya bersifat historis | Model default OpenCode (editor dan judge sama): 85/105 run bersih (39/42 Inggris, 31/42 Indonesia, 6/6 Mandarin beta, 3/5 masing-masing Prancis, Jepang, dan Korea); 826/865 check (95.5%); 2 run tidak memanggil skill (`injection-tool-en`, `slang-register-ja`); baris 61 kasus sebelumnya historis | [docs/MODELS.md](docs/MODELS.md) |
| Perbandingan peer | 24 task held-out, 7 arm Inggris dan 9 arm Indonesia, 3 reading judge; plus pilot Mandarin 12 task (plain vs not-just-x) | mean rank `not-just-x` 3.5/7 Inggris (pertama dari 7) dan 4.3/9 Indonesia (ketiga dari 9); fakta terdaftar 100% / 100%. Pilot Mandarin berarti mean rank 1.5 dengan fakta terdaftar 100% di kedua arm | [evals/compare/RESULTS.md](evals/compare/RESULTS.md); [RESULTS-ZH.md](evals/compare/RESULTS-ZH.md) |
| Benchmark detektor | 9 detektor terbuka, ambang false alarm 5% | greyscope 96.0% pada 5% FPR (AUC 0.991); rerun 96 teks 30 Des: desklib 50.0% ke 8.3%, tropa-mini 91.7% ke 58.3%, greyscope 91.7% ke 91.7%, dan vanguard 100.0% ke 41.7% sebelum/sesudah (masing-masing 12 pasang) | [evals/detectors/README.md](evals/detectors/README.md) |
| Matriks model dan harness | Claude Code, OpenCode, 7 model | hasil trigger dan behaviour per model | [docs/MODELS.md](docs/MODELS.md) |
| Eksperimen routing dan classifier | router BM25, classifier TF-IDF | router diterapkan sebagai helper opsional; classifier ditolak setelah audit confound | [experiments/README.md](experiments/README.md) |

### Uji teks nyata

Tiga kasus sebelum/sesudah berlisensi ada di [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md): halaman produk Inggris dari korpus teks mesin CC-BY-4.0 (skor slop 99 ke 0, tidak ada fakta terdaftar yang berubah), paragraf akademik Indonesia dari korpus CC0 (93 ke 0, nol fakta berubah, satu tanda qualifier dari frame yang dihapus), dan contoh catatan rilis Mandarin yang realistis dari suite draf beta (98 ke 0, tidak ada fakta berubah; korpus Mandarin HC3 hanya mencakup jawaban tanya-jawab terbuka dan keuangan, jadi contoh catatan rilis ini bukan bukti korpus). Setiap kasus menyertakan teks sumber, suntingan, JSON yang tersimpan, dan perintah untuk mereproduksinya. Jalankan perintah yang sama pada teksmu sendiri dengan `repro.mjs before.md after.md --json`; skrip melaporkan skor, frekuensi aturan, fakta yang berubah, dan waktu secara lokal tanpa memanggil jaringan.

### Perbandingan peer

Perbandingan memakai 24 draf held-out, 12 bahasa Inggris dan 12 bahasa Indonesia. Prompt polos, not-just-x, dan skill peer lain menyunting tiap draf, lalu hakim yang tidak tahu versi mana buatan arm mana memberi peringkat tiga kali untuk setiap versi. Ini hasil 30 Desember 2026 pada file 0.23.0 (snapshot `a2f4ec8e7e8c`), dengan editor `deepseek/deepseek-v4.1-flash-1214` dan judge `deepseek/deepseek-v4.1-flash-1214`.

| Arm Inggris | Rata-rata peringkat | Arm Indonesia | Rata-rata peringkat |
|---|---|---|---|
| **not-just-x** | **3.5** | avoid-ai-writing | 4.0 |
| no-ai-slop | 3.7 | humanizer-indonesia | 4.2 |
| anti-slop | 4.0 | **not-just-x** | **4.3** |
| avoid-ai-writing | 4.1 | anti-slop | 4.4 |
| stop-slop | 4.2 | plain | 4.7 |
| plain | 4.2 | no-ai-slop | 5.4 |
| humanizer | 4.4 | humanizer-id | 5.8 |
| | | stop-slop | 5.8 |
| | | humanizer | 6.4 |

`not-just-x` mempertahankan 100% fakta terdaftar dalam bahasa Inggris dan Indonesia, dengan 0.0 pernyataan tambahan per teks dan 0.1 pernyataan berubah per teks di kedua bahasa. Skor terkuatnya ada di kejelasan (4.9/5 di kedua bahasa) dan mempertahankan makna (4.4/5 di kedua bahasa). Ia berada di peringkat pertama dari tujuh arm di Inggris (rata-rata 3.5, interval 95% 2.6 sampai 4.5) dan ketiga dari sembilan arm di Indonesia (rata-rata 4.3, 3.2 sampai 5.4). Intervalnya lebar, dan judge memakai model yang sama dengan editor. Tabel lengkap, interval, dan alasan judge ada di [evals/compare/RESULTS.md](evals/compare/RESULTS.md). Ringkasannya ada di [docs/BENCHMARKS.md](docs/BENCHMARKS.md).

Ini adalah file 0.23.0 pada saat run; tuning berikutnya dilakukan di practice set terpisah, yang tidak pernah dihitung sebagai hasil resmi.

### Detektor

Detektor adalah ukuran sekunder, bukan bukti siapa penulisnya. Porsi teks di atas ambang false alarm 5% tiap detektor:

| Detektor | Set teks | Sebelum | Sesudah not-just-x | Prompt polos |
|---|---|---|---|---|
| desklib | set 30 Des, 96 teks | 50.0% | 8.3% | 18.2% |
| tropa-mini | set 30 Des, 96 teks | 91.7% | 58.3% | 63.6% |
| greyscope | set 30 Des, 96 teks | 91.7% | 91.7% | 90.9% |
| vanguard (held out) | set 30 Des, 96 teks | 100.0% | 41.7% | 63.6% |

Desklib dan tropa-mini dijalankan ulang di CPU dan greyscope serta vanguard (held out) di NVIDIA RTX 3090 (24 GB) pada 96 teks bahasa Inggris dari perbandingan held-out 30 Desember: untuk not-just-x, porsi desklib di atas ambang turun dari 50.0% ke 8.3% (lima dari 12 pasang turun melewati ambang, tidak ada yang naik; McNemar eksak p=0.063), tropa-mini dari 91.7% ke 58.3% (empat turun, tidak ada yang naik; p=0.125), dan vanguard dari 100.0% ke 41.7% (tujuh turun, tidak ada yang naik; p=0.016), sedangkan greyscope tetap 91.7% (tidak ada yang melewati ambang; p=1.000; perubahan median -0.32). Prompt polos turun dari 54.5% ke 18.2% di desklib, dari 90.9% ke 63.6% di tropa-mini dan vanguard, dan tetap 90.9% di greyscope (masing-masing 11 pasang). Arm skill lain berakhir lebih rendah di tropa-mini (no-ai-slop dan stop-slop 33.3%) dan di desklib (no-ai-slop 0.0%), tetap 91.7% di greyscope kecuali stop-slop 83.3%, dan di vanguard not-just-x berakhir paling rendah (arm lain 50.0% sampai 66.7%). Keempat detektor Inggris utama kini memakai set 96 teks 30 Desember. Kalibrasi bahasa Inggris pada 200 teks manusia dan 200 teks mesin menemukan greyscope 96.0% pada 5% false alarm (AUC 0.991), tropa-mini 80.0% (0.945), vanguard 69.5% (0.896, held out), desklib 56.5% (0.870), dan fast-detectgpt 12.0% (0.533, tidak dipakai di sebelum/sesudah). Tidak ada detektor Indonesia yang mencapai ambang 50%; indobert-platina menemukan 39.5% dan saksara 27.0% pada 5% false alarm. Tabel lengkap dan batasannya ada di [evals/detectors/README.md](evals/detectors/README.md).

Kalibrasi Mandarin (1 Januari 2027, seimbang 200 teks manusia + 200 mesin): sloptotal menemukan 63,5% teks mesin pada 5% alarm palsu (AUC 0,909) dan mokawa-zh 90,5% (AUC 0,976); mokawa-zh dilatih pada HC3-Chinese, jadi hasilnya bisa terlalu optimistis.

### Model dan harness yang sudah diuji

Skill ini sudah diuji di Claude Code (`claude-sonnet-5-6`) dan di OpenCode (`deepseek-v4.1-flash-1214`, `kimi-k3`, `deepseek-v4-pro`, `particle-1:free`, `flint-v1.1:free`, `intellect-4:free`). Pada suite trigger 20 prompt, Claude Code dan model default OpenCode sama-sama lulus 20/20. Run behaviour lengkap pertama dengan 105 kasus (42 Inggris, 42 Indonesia, 6 Mandarin beta, masing-masing 5 Prancis, Jepang, dan Korea) memakai model default OpenCode sebagai editor dan judge, satu run per kasus, tanpa baseline: 85/105 run bersih (81%) dan 826/865 cek (95.5%), dengan 39 cek gagal di 20 run dan 2 run tidak memanggil skill (injection-tool-en, slang-register-ja). Per bahasa: Inggris 39/42, Indonesia 31/42, Mandarin beta 6/6, Prancis, Jepang, dan Korea 3/5 masing-masing. Run 61 kasus sebelumnya pada file 0.19.0 dan 0.21.0 bersifat historis. Angka dan kegagalan lengkap ada di [docs/MODELS.md](docs/MODELS.md).

## Data dan bukti

Teks yang bisa dibagikan di `data/texts/` berisi 1,994 teks manusia dan 1,592 teks mesin dalam bahasa Inggris, 2,777 teks manusia dan 232 teks mesin dalam bahasa Indonesia, 420 teks manusia dan 311 teks mesin dalam bahasa Mandarin, serta 200 teks manusia masing-masing untuk Jepang, Korea, dan Prancis dengan 129 teks mesin Jepang, 122 Korea, dan 124 Prancis: jurnalisme manusia, Wikipedia, blog, diskusi Wikipedia 2022 sampai 2026, review IndoNLU yang dikurasi, 29 transkrip spoken Karya, 40 narasi lisan Jakarta Lisan, 108 abstrak akademik Indonesia, 278 dokumen teknis Indonesia, 100 string UI Hoppscotch Indonesia, 100 string UI Jitsi Meet Indonesia, 100 string UI Zulip Indonesia, 100 string UI Medusa Indonesia, 100 string UI Strapi Indonesia, 157 dokumen Kubernetes Inggris, 100 string UI Hoppscotch Inggris, 100 string UI Jitsi Meet Inggris, 100 string UI Zulip Inggris, 100 string UI Medusa Inggris, 100 string UI Strapi Inggris, 180 prompt Dolly, 440 jawaban Mandarin HC3, 100 artikel Wikipedia dan 91 teks hasil generate untuk Mandarin, 100 artikel Wikipedia, 100 artikel jurnalisme Global Voices untuk Korea dan Prancis, 100 teks sastra Aozora Bunko untuk Jepang, dan 129 teks Jepang, 122 Korea, dan 124 Prancis hasil generate, dan teks mesin lintas genre. Setiap sumber dan lisensinya tercantum di [data/README.md](data/README.md).

Jumlah aturannya 197: 19 shared, 44 Inggris, 35 Indonesia, 39 Mandarin, dan 20 masing-masing untuk beta Jepang, Korea, dan Prancis. Mandarin masih beta: aturannya diuji pada 17 draf terfokus dan 3 draf kasual serta diukur pada 420 teks manusia dan 311 teks mesin (`hc3-zh`, `wiki-zh`, `news-zh`, dan `generated-zh`: jawaban HC3, 100 artikel Wikipedia, 100 artikel Wikinews, dan 91 teks hasil generate), dengan AUC held-out 0.614; daftarnya masih berkembang. Jepang, Korea, dan Prancis juga masih beta: masing-masing diukur pada 100 artikel Wikipedia manusia ditambah 100 baris manusia non-Wikipedia (jurnalisme Global Voices untuk Korea dan Prancis, sastra Aozora Bunko untuk Jepang) dan 122 sampai 129 teks hasil generate, dengan AUC held-out 0.538, 0.569, dan 0.568; lebih dari satu model dan tiga set prompt, dan belum ada tinjauan penutur asli. Referensinya terdiri dari core universal, file bahasa, panduan tipografi, dan 11 domain dengan 46 sub-medium, semuanya terdaftar di `references/manifest.json`. Pada teks held-out, skor mencapai AUC 0.806 di Inggris dan 0.920 di Indonesia. Tabel per aturan ada di [docs/evidence.md](docs/evidence.md). Suite tesnya punya 453 tes dan berjalan di Linux dan Windows lewat CI; macOS berjalan di alur kerja manual selama kapasitas runner macOS GitHub stabil. Daftar kesiapan bahasa: [docs/LANGUAGE-READINESS.md](docs/LANGUAGE-READINESS.md). Standar kualitas kode: [docs/CODE-QUALITY.md](docs/CODE-QUALITY.md).

## Rencana pengembangan

| Fase | Fokus | Status |
|---|---|---|
| 0 | Fondasi: skill, referensi, aturan, harness evaluasi | Selesai |
| 1 | Bukti dan data: perbandingan held-out, rerun detektor, celah data | Berjalan |
| 2 | Pengerasan teknik: gate, coverage, redaksi, kasus injeksi, playground | Direncanakan |
| 3 | Distribusi: npm dan install satu perintah, integrasi | Direncanakan |
| 4 | Ekspansi bahasa: beta Jepang, Korea, dan Prancis; Portugis Brasil | Paket beta aktif; Portugis Brasil ditunda di balik gate |

Rencana terperinci ada di [docs/ROADMAP.md](docs/ROADMAP.md).

## Yang tidak bisa dilakukannya

| Batas | Artinya |
|---|---|
| Tidak bisa membuktikan siapa penulis teks | Skor menghitung kebiasaan. Orang juga punya sebagian kebiasaan ini, dan teks mesin yang rapi punya sedikit. Jangan dipakai untuk menuduh siswa atau pelamar. |
| Tidak menjamin lolos detektor AI | Kami menguji detektor dan mempublikasikan temuan, tapi kami tidak menyetel skill untuk detektor. |
| Tidak tahu cerita kamu | Kalau detailnya tidak ada, ia bertanya atau meninggalkan celah. Catatan tipis menghasilkan teks pendek. |
| Tidak menggantikan bacaanmu | Bandingkan faktanya sendiri sebelum sesuatu yang penting terbit. |
| Belum terbukti di teks kasual | Teks kasual manusia yang lisensinya bisa dibagikan masih sedikit. Lihat [data/README.md](data/README.md). |
| Peringkatnya sampel kecil | Dalam perbandingan resmi 30 Desember 2026, mean rank-nya 3.5/7 di Inggris (pertama dari tujuh) dan 4.3/9 di Indonesia (ketiga dari sembilan), dari 12 draf per bahasa dan tiga reading judge. Intervalnya lebar, judge memakai keluarga model yang sama dengan editor, dan run memakai snapshot 0.23.0. |
| Aturannya heuristik yang dikurasi | 197 aturan (19 bersama, 44 Inggris, 35 Indonesia, 39 Mandarin beta, masing-masing 20 beta Jepang, Korea, dan Prancis) menangkap kebiasaan yang dikenal; setiap bahasa bisa melewatkan satu kebiasaan atau menandai kalimat yang wajar. Mandarin punya korpus yang lebih luas tetapi tetap terbatas (`hc3-zh`, `wiki-zh`, `news-zh`, dan `generated-zh`); Jepang, Korea, dan Prancis masing-masing punya 200 baris manusia (100 artikel Wikipedia ditambah 100 baris non-Wikipedia) dan 122 sampai 129 teks hasil generate; belum ada tinjauan penutur asli untuk keempat paket beta, sehingga keempatnya tetap beta. |
| Memeriksa kesetiaan, bukan kebenaran | Fact guard melaporkan apa yang berubah antara draf dan suntingannya, atau antara dua teks yang kamu berikan. Ia tidak bisa tahu apakah sumber aslinya benar. Periksa sumbernya sendiri dan pakai `paper.mjs` untuk sitasi dan lookup. |

Yang paling kuat: ketepatan. Fact guard melacak angka, satuan, jendela waktu, tanggal, nama, kutipan, tautan, sitasi, qualifier, batas, kewajiban, hedge, polaritas, penanda tense masa depan atau selesai, perubahan aktor, dan celah placeholder yang tersisa, lalu melaporkan perubahannya di keenam bahasa; beberapa cek seperti pergantian aktor adalah heuristik huruf Latin dan tetap menjadi batas. Inggris dan Indonesia punya bukti korpus dan bukti perilaku tercatat (run 105 kasus saat ini dan baris harness 61 kasus sebelumnya); Indonesia juga punya aturan untuk kebiasaan lokal yang tidak dicakup skill berbahasa Inggris. Mandarin, Jepang, Korea, dan Prancis masih beta dengan korpus kecil.

Kalau kampus atau jurnalmu meminta kamu menyatakan penggunaan AI, katakan saja. Skill ini tidak pernah menghapus catatan seperti itu.

## FAQ

**Apakah ini diuji pada teks nyata, bukan hanya demo?**
Ya. [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md) menampilkan tiga suntingan sebelum/sesudah berlisensi dengan skor slop, fakta yang berubah, dan waktu, termasuk halaman produk Inggris CC-BY-4.0 dan paragraf akademik Indonesia CC0. Perbandingan resmi memakai 24 draf held-out, dan teks yang bisa dibagikan di `data/texts/` bersifat publik. Kamu bisa menjalankan ulang kasus mana pun atau menguji teksmu sendiri dengan `node skills/not-just-x/scripts/repro.mjs before.md after.md --json`.

**Apakah saya butuh Claude Code atau Node?**
Tidak. Skill ini Markdown biasa dan bekerja tanpa Node. Skripnya butuh Node 20 atau lebih baru dan nol paket. Skill sudah diuji di Claude Code dan OpenCode serta bekerja di agen apa pun yang membaca `SKILL.md`. Demo khusus skrip yang tidak memakai model ada di [examples/script-only-demo.md](examples/script-only-demo.md).

**Apakah ini membuktikan siapa yang menulis teks, atau membantu lolos detektor AI?**
Tidak. Ini menghitung kebiasaan, dan orang juga menulis seperti ini. Skill tidak pernah menjanjikan lolos detektor dan menolak permintaan untuk menyembunyikan penggunaan AI; sebagai gantinya ia menawarkan suntingan jujur dan kalimat pengungkapan. Fact guard memeriksa kesetiaan pada drafmu, bukan apakah fakta di dalamnya benar.

**Bahasa mana yang paling kuat?**
Inggris dan Indonesia punya bukti korpus, run behaviour 105 kasus saat ini (satu run per kasus, tanpa baseline), dan referensi lengkap. Inggris punya 44 aturan khusus bahasa dan Indonesia 35, dengan 19 aturan bersama yang berjalan di keduanya. Mandarin masih beta: 39 aturan diuji pada contoh, 17 draf terfokus, dan korpus 731 teks (`hc3-zh`, `wiki-zh`, `news-zh`, `generated-zh`; 420 manusia dan 311 mesin; AUC 0.614). Jepang, Korea, dan Prancis adalah paket beta dengan 20 aturan dan empat draf terfokus masing-masing, serta korpus kecil (200 baris manusia: 100 artikel Wikipedia ditambah 100 baris non-Wikipedia, dan 122 sampai 129 teks hasil generate per bahasa; AUC held-out 0.538, 0.569, dan 0.568), belum ada tinjauan penutur asli. Fact guard adalah bagian yang paling kami andalkan di setiap bahasa.

**Seberapa bagus dibanding skill lain?**
Teratas dari 7 arm Inggris dan ketiga dari 9 arm Indonesia pada perbandingan resmi 30 Desember 2026: mean rank 3.5/7 di Inggris dan 4.3/9 di Indonesia, dengan 12 tugas per bahasa dan tiga reading judge. Fakta terdaftar dipertahankan 100% di kedua bahasa, dengan 0.1 pernyataan berubah per teks. Intervalnya lebar dan judge memakai model yang sama dengan editor; anggap angka ini sampel kecil, bukan papan peringkat. Skor pada teks pendek (di bawah sekitar 80 kata, atau 80 karakter Mandarin) ditandai tidak stabil.

**Bisakah saya memblokir publikasi kalau ada fakta yang berubah?**
Bisa. `check.mjs before.md after.md --fail-on-facts --allow-facts "40 loaves,18 April"` keluar dengan kode 3 kalau fakta `changed` di luar daftar izin. Di `.notjustx.json`, atur `failOnFacts` dan `allowFacts`; tambahkan `--strict-facts` atau `strictFacts` untuk memblokir item level `check` juga. Daftar izin menerima nilai persis (`"40,50"`) atau frasa kontekstual (`"40 loaves"`, `"18 April"`); nama kelas telanjang seperti `"date"` tidak menyetujui semua perubahan. Angka, nama, tanggal, kutipan, tautan, dan sitasi yang berubah memicu gerbang; peringatan level `check` seperti hedge yang hilang dilaporkan tanpa menggagalkannya kecuali mode strict aktif. Composite Action menerima input `fact-gate`, `strict-facts`, dan `allow-facts`, dan resep CI ada di [docs/QA-GATE.md](docs/QA-GATE.md).

**Bisakah saya menjalankan sebagian aturan saja?**
Bisa. Pilih preset seperti `caption`, `paper`, atau `code-comment`, lalu pakai `--only` atau `--skip`, atau atur `preset`, `only`, dan `skip` di `.notjustx.json`. `--list-rules` menunjukkan aturan yang berlaku dan `--json` mengembalikan `ruleHits` dengan jumlahnya. [docs/RULES.md](docs/RULES.md) menjelaskan paketnya.

**Apakah teks saya dikirim ke mana-mana?**
Tidak. Semua skrip berjalan lokal dan offline. Hanya `paper.mjs --lookup` (mengirim DOI) dan `scripts/update.mjs` (memeriksa rilis di GitHub) yang memakai jaringan.

**Apakah ini gratis?**
Ya, lisensi Apache-2.0. Kamu bisa memakainya, melakukan fork, atau mengirim proposal aturan atau data; pertanyaan lain dijawab di [docs/FAQ.md](docs/FAQ.md).

## Di repositori ini

| Folder | Isinya |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | Skill: instruksi, referensi per bahasa dan medium, aturan, script |
| [data](data/README.md) | Teks manusia dan mesin dalam bahasa Inggris, Indonesia, dan Mandarin (HC3, Wikipedia, dan teks hasil generate), dengan lisensi tiap sumber |
| [examples](examples/brand-voice-template.md) | Template suara merek siap isi untuk alur salin-tempel tanpa Node |
| [docs](docs/ROADMAP.md) | Roadmap, arsitektur, benchmark, bukti, FAQ, dan aset |
| [evals](evals/README.md) | Kasus perilaku dan trigger, perbandingan dengan skill lain, benchmark detektor |
| [tests](tests) | Cek tanpa model; tiap aturan membawa contohnya sendiri |
| [tools](tools) | Pengambilan data, generasi, pengukuran, metadata repositori, routing, update, dan pembuatan visual |
| [agents](agents/social-data-curator.md) | Alur subagent untuk mengumpulkan dan mengurasi data media sosial yang lisensinya jelas |
| [experiments](experiments/README.md) | Eksperimen classifier dan retrieval referensi, lengkap dengan script dan hasil |

## Komunitas dan masukan

Pengelola membaca kritik dan saran di berbagai platform, terutama X dan Threads, lalu mengubah yang berguna menjadi tes, aturan, dan dokumentasi. Ringkasan masukan dan rencana tindak lanjut 30 Desember 2026 ada di [docs/COMMUNITY.md](docs/COMMUNITY.md). Laporan false alarm, ide aturan, dan data berlisensi jelas diterima di [issues](https://github.com/adramelech-labs/not-just-x/issues).

**Sponsor:** [GitHub Sponsors](https://github.com/sponsors/farrashaykar) mendukung pengumpulan data berlisensi jelas, run detektor GPU, dan review bahasa oleh penutur asli. Tombol sponsor juga muncul di bagian atas repositori.

## Pemberitahuan token tidak resmi

not-just-x tidak memiliki token resmi. Token meme Solana pihak ketiga yang memakai nama proyek dan link GitHub ini diluncurkan tanpa izin dan tidak berafiliasi dengan maupun didukung proyek ini. Baca [pemberitahuan token tidak resmi](docs/TOKEN-DISCLAIMER.md) sebelum berinteraksi dengannya. Jangan membelinya sebagai donasi; gunakan [GitHub Sponsors](https://github.com/sponsors/farrashaykar) saja.

## Berkontribusi

Laporan false alarm paling membantu: kirim kalimatnya dan alasan kenapa kalimat itu baik-baik saja. Ide aturan, contoh baru, data dengan lisensi jelas, dan referensi medium baru sangat diterima. Baca [CONTRIBUTING.md](CONTRIBUTING.md) dulu. Laporan keamanan lewat [SECURITY.md](SECURITY.md).

## Lisensi dan kredit

Kode dan instruksi memakai [lisensi Apache-2.0](LICENSE). Teks di `data/` tetap memakai lisensi sumbernya. [CREDITS.md](CREDITS.md) menyebut skill, paper, dan dataset yang menjadi bahan belajar proyek ini. Metadata sitasi ada di [CITATION.cff](CITATION.cff).
