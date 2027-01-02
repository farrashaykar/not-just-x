# FAQ

### Is not-just-x a writing skill or an anti-slop/humanizer skill?

It is an **anti-slop & humanizer skill for every medium**. "Writing" describes only one use. It checks, edits, rewrites and
generates text artifacts across content, product, career, academic and code, with UI/UX, docs, prompts, data, education and
formal in beta. See [ROADMAP.md](ROADMAP.md).

### Does it guarantee a text passes an AI detector?

No. Detectors are noisy and change often. We publish detector results as secondary evidence and do not tune rules to a detector.
People write some of these habits too, so a score is never proof of authorship.

### Can it humanize a thesis or assignment?

It can do an honest edit: improve wording and structure, keep the facts, and flag awkward phrasing. It will not invent data,
results, references or experience, hide AI use, or write most of a thesis for a student to sign. Where a school or journal asks
for disclosure, the skill keeps that note and offers wording.

### Does it work outside Claude Code?

Yes. `skills/not-just-x` is a folder with `SKILL.md`, Markdown references and Node scripts. Copy it to the skills folder of any
agent that reads skills; the scripts can also be run directly with Node 20+. Without Node, paste `SKILL.md` into TypingMind,
ChatGPT, Claude Web or any chat that accepts Markdown, and use `examples/brand-voice-template.md` to capture a personal or
team voice from two or three samples.

### How does it choose a medium?

The skill reads `references/core.md`, the domain core and the matching sub-medium listed in `references/manifest.json`. When Node is
available, `node skills/not-just-x/scripts/route.mjs "<request or draft>"` suggests a domain and sub-medium with a small BM25 index
over titles, `Use when` lines and aliases. It flags `needsReview` when the medium cue is weak and notes check-only or register-only
requests; the result is a suggestion, not a gate, and the model still reads the chosen files.

### Does it cover alt text?

Yes, as a prototype under UI/UX. `references/mediums/ux/alt-text.md` covers image roles, decorative `alt=""`, product photos, portraits, screenshots, functional image labels and chart alt text, and `route.mjs` suggests `ux/alt-text` for image description requests. Two paired behaviour cases exist, and `alt.mjs page.html` (also `.svg` and `.md`, through the CLI as `not-just-x alt page.html`) flags missing, generic, filename, redundant, keyword-list and long alt text with `--json`, `--redact` and `--fail`. It reports suggestions from the file alone and cannot know whether an image is decorative, so `alt=""` is never flagged.

### Does it cover image prompts?

Yes, as a prototype under Prompt. `references/mediums/prompt/image-prompts.md` covers text-to-image prompts, image editing and inpainting, product scenes, covers and thumbnails: it keeps the notes' facts, asks for concrete subject, framing, light and aspect ratio, and replaces empty quality stacks ("masterpiece", "8k", "ultra-detailed") with visual direction. `route.mjs` suggests `prompt/image-prompts` for image prompt requests, and two paired behaviour cases exist. It does not call an image generator or promise a particular output.

### Does it check that an edit keeps the draft's register?

Yes, as a pattern check for English and Indonesian. `node skills/not-just-x/scripts/register.mjs draft.md edited.md` (also `not-just-x register draft.md edited.md`) flags casual words, particles or chat spellings dropped from the draft, formal or officialese terms added, pronouns moved toward a formal voice, and line or paragraph breaks collapsed, with `--json` and `--fail` (exit 2 on findings). It reports patterns, not a verdict: keep a change when the writer asked for a higher register, and use `voice.mjs` when you have writing samples. Other languages still need a human read against [register.md](../skills/not-just-x/references/language/register.md).

### Does it cover slide decks?

Yes, as a prototype under Formal. `references/mediums/formal/slides.md` covers slide decks, pitch decks, talk slides, title and closing slides and speaker notes: one idea per slide, point-first titles, short slide text, exact facts and quotes, a decision slide, bracket placeholders for visuals and no stock "Thank you!" closer. `route.mjs` suggests `formal/slides` for slide and deck requests, and two paired behaviour cases exist. `node skills/not-just-x/scripts/slides.mjs deck.md` (also `not-just-x slides deck.md`) checks a Markdown deck separated by `---` lines for slides over five lines, long or missing titles, lines over about 20 words, stacked buzzwords, all-caps lines, emoji on every bullet, stock closers and placeholder or unsourced claims, with `--json`, `--redact` and `--fail` (exit 2 on findings); `Notes:` or `Catatan:` paragraphs are ignored as speaker notes. It does not render slides or check whether facts are true; for type sizes and spacing see [formatting.md](../skills/not-just-x/references/formatting.md), and for image descriptions see [alt-text.md](../skills/not-just-x/references/mediums/ux/alt-text.md).

### Does it cover SEO copy?

Yes, as a prototype under Product. `references/mediums/product/seo.md` covers SEO titles, meta descriptions, URL slugs, heading order, internal link text and local search copy: it gives useful title and description length targets, keeps names, prices, hours and locations exact, bans keyword stuffing and fake urgency, and refuses ranking or search-volume promises. `route.mjs` suggests `product/seo` for meta title and description requests, and two paired behaviour cases exist. `node skills/not-just-x/scripts/seo.mjs page.html` (also `not-just-x seo page.html`) checks an HTML page's title, meta description and H1 for missing or long fields, keyword stuffing, ranking claims, stock phrases and duplicate H1s, with `--json`, `--redact` and `--fail` (exit 2 on findings). It does not do keyword research or promise a ranking.

### Does it cover localisation?

Yes, as a shared reference prototype. `references/localisation.md` covers adapting copy for another locale or market: keeping amounts, dates and names traceable, never converting currency or units without a supplied rate, asking instead of guessing ambiguous dates like `3/4/2026`, locale number/date/address/register conventions, layout expansion, images, alt text and legal wording that needs local confirmation. Two paired behaviour cases exist. It is not a translation service, does not cover right-to-left layouts, and still needs a local reviewer for legal, tax, shipping and market claims.

### Has it been tested on real text, not only a demo?

Yes. [CASE-STUDIES.md](CASE-STUDIES.md) holds three licensed before/after cases with source texts, edits, saved JSON, slop scores, fact diffs and timings: an English product page from HumanizerBench (CC-BY-4.0), an Indonesian academic paragraph from the CC0 `generated-id` corpus and a realistic Mandarin release-note example (the beta Mandarin corpus is still narrow, so the example is not corpus evidence). The official comparison used 24 held-out drafts and the shareable texts are in `data/texts/`. Run `node skills/not-just-x/scripts/repro.mjs before.md after.md --json` to reproduce a case or test your own text locally.

### Can I run only some rules or pick a pack for my medium?

Yes. `--preset` (or `--mode`) picks a job profile such as `caption`, `email`, `paper` or `code-comment`; `--only` (alias `--rules`) and `--skip` narrow it with exact rule ids or trailing `*` prefixes; `slop.mjs --list-rules` shows what applies. Put `preset`, `only` and `skip` in `.notjustx.json` to keep the choice. `--json` returns `ruleHits` with each rule id and count, and [RULES.md](RULES.md) has the counts per mode and recommended defaults.

### Does the fact guard check whether a fact is true?

No. The fact guard checks fidelity to the text it was given. It reports numbers, units, dates, names, quotes, links, citations, qualifiers, bounds, duties, hedges and negation that differ between two versions, or between a source you pass in and a draft. It cannot tell whether the source itself is right. Check the original source for truth, and use `paper.mjs` for citations, p-values, reference lists and optional DOI lookup. Ranges compare by endpoint and order (`10-20` equals `10 to 20`; `10-20` to `20-10` is reported), an entity keeps its identity when a defined acronym stands in for its full name (`World Health Organization (WHO)` to `WHO`), and month-less days (`the 12th`, `tanggal 12`, `12 日`) stay distinct from numeric months (`bulan 12`, `12 月`). In Mandarin it tracks numbers, degree bounds such as 最高, 最多 and 至多, month and day dates, negation, Latin-script names and common Han-character names framed by a person cue such as 由, 和 or 说. The Han-name check is a heuristic: uncommon names, names with no cue and free-form details still need a human read. For Japanese, Korean and French it also compares dates and weekdays (`4月15日`, `4월 15일`, `15 avril`, `lundi`), units attached to numbers (`15分`, `15분`) and precision markers such as 約, 最大, 以上, 약, 최대, 이상, environ, au moins and maximum. Unusual counters, paraphrased bounds and idioms still need a human read.

For example, changing `这款套餐最高能省 30%，活动到 9 月 12 日，且不含隐藏费用。` into `这款套餐能省 30%，活动到 9 月 13 日，且含隐藏费用。` reports:

```
2 changed, 2 to check
  [changed] date is gone or altered: "9 月 12 日"
  [changed] date was not in the original: "9 月 13 日"
  [check] the number of negations changed: "1" -> "0"
  [check] a qualifier or precision marker is gone: "最高"
```

The same number 30 stays in place, but the lost 最高, the shifted date and the dropped negation are all flagged.

### Can I block a CI run or pre-commit hook when a fact changes?

Yes. `node skills/not-just-x/scripts/check.mjs before.md after.md --fail-on-facts --allow-facts "40 loaves,18 April"` exits with code 3 when a `changed` fact is outside the allowlist. The allowlist is a comma-separated list of case-insensitive values or phrases: a bare value matches an old or new value exactly (`"40,50"`), and a multi-word or CJK phrase matches the before/after sentence pair around the change (`"40 loaves"`, `"18 April"`); a bare kind such as `"date"` does not approve every date change. Items at level `check` (a removed hedge, a softened duty, a lost bound) are reported as warnings by default; add `--strict-facts` (or `"strictFacts": true` in `.notjustx.json`) to block them too. Put `"failOnFacts": true` and `"allowFacts": [...]` in `.notjustx.json` to keep the setting. The gate needs two versions to compare; it works in CI or a hook that keeps the original and the edit. A copy-paste CI step and the `content-agent-kit` QA recipe are in [QA-GATE.md](QA-GATE.md).

### Can I share a report without leaking emails, links or secrets?

Yes. Add `--redact` to `facts.mjs`, `check.mjs`, `slop.mjs` or `repro.mjs`. Emails, URLs, phone numbers and common token shapes are replaced with `[email]`, `[link]`, `[phone]` and `[secret]` in human and JSON output, while facts and counts stay unchanged. It is a pattern mask, not a full anonymiser: check names and free-form details before sharing.

### Does the score work on short texts?

Below about 80 words, or 80 Chinese characters, `slop.mjs` prints a short-text warning and asks you to inspect the findings instead of trusting the score. The score is a heuristic and short captions or headings are often unstable. Longer text gives a more stable number.

### How can I try it without any model at all?

Run the script-only demo in [examples/script-only-demo.md](../examples/script-only-demo.md). It uses `slop.mjs`, `check.mjs`, `repro.mjs` and two local files with no model, no API key and no network, and shows the score drop, the fact diff and the hard fact gate. For a zero-install try, open [playground/index.html](../playground/index.html) in a browser: it runs the same rule engine and fact guard locally, offline, and shows findings, rule hits, the fact diff and the short-text warning.

### How do I keep it updated?

In Claude Code, turn on auto-update for the `not-just-x` marketplace in `/plugin` (Marketplaces), or run
`claude plugin marketplace update not-just-x` and then `claude plugin update not-just-x`. In a copied skill folder,
`node scripts/update.mjs` checks GitHub for a newer release and `--apply` updates it in place; in a git clone,
`git pull` works too. Releases are listed in [CHANGELOG.md](../CHANGELOG.md).

### Why are there no dependencies?

The skill should be a folder you can copy and run. Scripts use only Node built-ins. CI and data tools are plain Node too.

### Do I need a frontier model?

No. **You don't need a frontier model to avoid AI slop or write like a person.** Rules, checks and rewrite guidance live in
plain files and small scripts, so they run alongside whichever model you use. The eval suites run through OpenCode or Claude
Code and accept `--model` and `--judge`, so different models can be measured without changing the skill.

### What languages are supported?

English, Indonesian and Mandarin Chinese (beta), plus beta packs for Japanese, Korean and French. English and Indonesian include casual Indonesian, `gue/nggak`, mixed
Indonesian–English and formal Indonesian; all three are written separately, not translated from one another. Mandarin has a
reference file, 39 rules, a 731-text corpus (`hc3-zh`, `wiki-zh`, `news-zh` and `generated-zh`: 420 human, 311 machine) and tests; the corpus is broader but still narrow, so it stays beta. Japanese, Korean and French have beta packs with 20 rules, references, four drafts and four behaviour cases each; each has a measured corpus of 200 human rows (Wikipedia plus Global Voices journalism or Aozora Bunko literature) and 122 to 129 generated texts from more than one model and three prompt sets (held-out AUC 0.538, 0.569 and 0.568), still without native review. More languages may come later; do not claim one is stable before a wider corpus and native review exist.

### Why does not-just-x keep some phrases that look like AI habits?

Because real writers use them: a joke, a sign-off, "that's a real cost", "not a trivial one", short caption lines. Removing every
distinctive phrase leaves a tidy but lifeless text. Rules are a starting point; the skill checks context and voices first.

### Can I contribute a rule, a medium or data?

Yes. Read [CONTRIBUTING.md](../CONTRIBUTING.md). Data must have a clear licence and be shareable; false-alarm reports are the most
valuable contribution.

### Where do the benchmark numbers come from?

From [evals/compare/RESULTS.md](../evals/compare/RESULTS.md) (24 held-out drafts from the 30 December 2026 set, blind judge, 0.23.0 snapshot `a2f4ec8e7e8c`; `not-just-x` mean rank 3.5/7 in English and 4.3/9 in Indonesian) and
[evals/detectors/README.md](../evals/detectors/README.md) (7 open detectors). They appear as tables in README and
[docs/BENCHMARKS.md](BENCHMARKS.md). `tools/visuals.mjs` generates only the banner and social preview; the terminal demo is a real capture.

### Is this affiliated with a vendor or detector maker?

No. It is an independent Apache-2.0-licensed project.
