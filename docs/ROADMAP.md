# Development plan

Updated 1 January 2027. The released baseline is v0.35.0; the 0.35.0, 0.34.0, 0.33.0, 0.32.0, 0.31.0, 0.30.0 and 0.29.0 batches are recorded below. The autonomous overnight queue and big targets are in [AUTONOMOUS-PLAN.md](AUTONOMOUS-PLAN.md); the backlog audit is in [BACKLOG-AUDIT.md](BACKLOG-AUDIT.md).

`not-just-x` is an anti-slop and humanizer skill for every medium, in English and Indonesian, with Mandarin Chinese in beta and beta packs for Japanese, Korean and French. It detects machine-made habits, rewrites text while keeping voice and facts, and guards numbers, units, time windows, names, dates, quotes, citations, qualifiers, duties, layout and register. Three pillars: **Detect**, **Transform**, **Guard**.

This page replaces the earlier phase notes with a current plan. It includes the work that was skipped, deferred or blocked, so nothing drops out of view. Completed release history lives in [CHANGELOG.md](../CHANGELOG.md); the evidence snapshot is in [AUDIT.md](AUDIT.md) and [BACKLOG-AUDIT.md](BACKLOG-AUDIT.md).

## Current state (1 January 2027, post-v0.35.0)

The live backlog map is at the top of [BACKLOG-AUDIT.md](BACKLOG-AUDIT.md); the active queue is Marathon 4 in [AUTONOMOUS-PLAN.md](AUTONOMOUS-PLAN.md). Current facts: 412 tests and coverage 93.96/84.17/93.25; 11 domains, 46 sub-mediums, 185 rules and 6 languages; official comparison is still EN/ID only (24 drafts, rank 3.5/7 and 4.3/9, facts 100%); Mandarin has 12 native tasks as hand-authored fixtures with no recorded run, and ja/ko/fr peers are pinned candidates without active arms. Shareable corpora: EN 1,994/1,592 human/machine, ID 2,777/232, zh 420/311, ja 200/129, ko 200/122, fr 200/124; non-Wikipedia human sources now include Global Voices journalism for EN/ID/FR/KO and Aozora Bunko literature for JA. Detector rows exist for English (4 headline) and two Indonesian candidates below the bar; Chinese calibration is complete (sloptotal 63.5% found at 5% false alarms, AUC 0.909; mokawa-zh 90.5%, AUC 0.976 with HC3 overlap caveat), while ja/ko/fr remain below the 200/200 threshold and native review is still missing for all beta packs. The latest release is 0.35.0; remaining work stays listed in the backlog map and Marathon 4 queue.

## Baseline at v0.28.0

| Area | Current state |
|---|---|
| Skill surface | 11 domains, 39 sub-mediums, 12 modes and 13 job presets; universal core, language files, register, voice, formatting and hardening checklist; npm CLI dispatcher |
| Rules | 173 rules: 19 shared, 44 English, 35 Indonesian, 36 Mandarin, 13 Japanese, 13 Korean, 13 French (the last three beta) |
| Tests and CI | 329 tests pass; lint, links, visuals and metadata checks pass; Linux Node 20/22/26 and Windows Node 24 on push; macOS on manual workflow |
| Official comparison | 30 December 2026 held-out run, 0.23.0 snapshot `a2f4ec8e7e8c`: `not-just-x` mean rank 3.5/7 English (first of seven) and 4.3/9 Indonesian (third of nine); listed facts kept 100% in both languages; clarity 4.9/5 and meaning 4.4/5 |
| Behaviour matrices | 73 cases today (31 English, 31 Indonesian, 5 Chinese beta, 2 each Japanese, Korean and French beta); recorded matrices cover the earlier 61-case version: OpenCode default model on 0.21.0 files 25/29 clean English, 22/29 Indonesian, 2/3 Chinese beta; Claude Code on 0.19.0 files 22/29, 22/29, 3/3. The beta-language cases still need a model run |
| Trigger suite | 20/20 on Claude Code and the default OpenCode model |
| Detectors | Calibration on 200 human and 200 machine texts per language; all four headline English detectors on the 30 December 96-text set: desklib went from 50.0% to 8.3%, tropa-mini from 91.7% to 58.3%, vanguard from 100.0% to 41.7% and greyscope stayed at 91.7% above threshold (12 pairs each); no validated open Indonesian detector |
| Data | 1,394 human and 1,592 machine English texts; 2,177 human and 232 machine Indonesian texts; 220 human and 220 machine Mandarin texts (`hc3-zh`); held-out AUC 0.798 English, 0.917 Indonesian, 0.562 Mandarin |
| Practice tasks | 40 English and 40 Indonesian retired/tuning drafts; official tasks are frozen at 12 per language |
| Tooling | CLI (`slop`, `check`, `facts`, `voice`, `paper`, `route`, `repro`, `format`), npm bin dispatcher, rule presets and subsets, JSON `ruleHits`, fact gate with exit 3, unit/time-window/gap checks, `--redact` report masking, offline static playground, data checksum manifest and PII scan test, MCP server, composite GitHub Action with fact-gate inputs, static docs, case studies and script-only demo |

## 0.29.0 release work

The first two batches deepen the beta languages without changing their labels; the third prototypes alt text under UI/UX, the fourth adds its deterministic check helper, the fifth prototypes image prompts under Prompt, the sixth adds a register-preservation guard, the seventh prototypes slide decks under Formal, the eighth prototypes SEO copy under Product, the ninth adds the shared localisation reference, the tenth adds a deterministic SEO metadata checker, the eleventh adds a slide-deck checker and the twelfth collects the first measured corpora for the beta languages. Batches 1 to 12 are committed:

| Area | State |
|---|---|
| Beta rules (batch 1) | 17 rules each (up from 13): new meta-opening, popularity-claim, thanks-closer and pseudo-insight rules alongside the existing 13 habits; 185 rules in total (19 shared, 44 English, 35 Indonesian, 36 Mandarin, 17 each beta) |
| References (batch 1) | `references/language/{japanese,korean,french}.md` each carry 17 habit rows, one per rule, including the previously unlisted buzzword row, plus before/after examples for meta openings and stock closers |
| Drafts and tests (batch 1) | Four before/after drafts per language in `tests/languages.test.mjs` (was two), one rule test per new rule, and a contract test that each beta reference keeps its beta label and one habit row per rule |
| Behaviour suite (batch 1) | 79 cases: four per beta language, adding a facts case and a restraint case; recorded matrices still cover the earlier 61-case version and no model run has been done on the beta cases yet |
| Beta fact guard (batch 2) | Japanese, Korean and French dates and weekdays (`4月15日`, `4월 15일`, `15 avril`, `lundi`), units attached to numbers (`15分`, `15분`) and common precision markers (`約`, `最大`, `40%以上`, `약`, `최대`, `5명 이상`, `environ`, `au moins`, `40 % maximum`) are compared; numbers can follow kanji, kana or Hangul directly. Covered by `tests/facts.test.mjs` and playground parity cases |
| Alt-text prototype (batch 3) | New `ux/alt-text` sub-medium (11 domains, 40 sub-mediums): image-role checks, decorative `alt=""`, no redundant "image of" or filename alt, concise length and exact facts, examples in English and Indonesian, cross-links to charts and accessibility text; manifest aliases and route cases, SKILL and formatting references, six README tables, two paired behaviour cases (`alt-text-en`, `alt-text-id`; 81 cases) and `tests/alt-text.test.mjs`. Retrieval rerun on 40 subs and 51 indexed files kept the headline figures |
| Alt-text guard (batch 4) | New zero-dependency `scripts/alt.mjs`, npm bin command `alt` and `npm run alt` for HTML, SVG and Markdown: missing alt, generic labels, filenames, redundant openers, keyword lists, long descriptions and duplicates, with `--json`, `--redact` and `--fail`; reference, SKILL and six READMEs link it; `tests/alt.test.mjs` and bin test cover it |
| Image-prompts prototype (batch 5) | New `prompt/image-prompts` sub-medium (11 domains, 41 sub-mediums): text-to-image and edit/inpainting checks, framing, light, aspect ratio and text space, quality-buzzword bans, fact preservation, English/Indonesian examples and cross-link to alt text; manifest aliases and route cases, SKILL and formatting links, six README tables, two paired behaviour cases (`image-prompt-en`, `image-prompt-id`; 83 cases) and `tests/image-prompts.test.mjs`. Retrieval rerun on 41 subs and 52 indexed files kept the headline figures |
| Register guard (batch 6) | New zero-dependency `scripts/register.mjs` and npm bin command `register`: compares a draft and edit for casual terms dropped, formal or officialese terms added, pronouns moved toward formal and line or paragraph breaks collapsed in English and Indonesian, with `--json` and `--fail`; `register.md`, SKILL and six READMEs link it; `tests/register.test.mjs` and the bin test cover it |
| Slide-deck prototype (batch 7) | New `formal/slides` sub-medium (11 domains, 42 sub-mediums): one idea per slide, point-first titles, short slide text, exact facts and quotes, decision slide, speaker notes, bracket placeholders for visuals, no stock "Thank you!" closers, English/Indonesian examples and cross-links to alt text, speech and formatting; manifest aliases and route cases, SKILL and formatting links, six README tables, two paired behaviour cases (`slide-deck-en`, `slide-deck-id`; 85 cases) and `tests/slides.test.mjs`. Retrieval rerun on 42 subs and 53 indexed files kept the headline figures |
| SEO-copy prototype (batch 8) | New `product/seo` sub-medium (11 domains, 43 sub-mediums): title and meta description lengths, exact facts, search-intent wording, slugs and canonical links, heading order, internal link text, local SEO facts, no keyword stuffing or ranking promises, English/Indonesian examples and cross-links to alt text and landing copy; manifest aliases and route cases, SKILL and formatting links, six README tables, two paired behaviour cases (`seo-en`, `seo-id`; 87 cases) and `tests/seo.test.mjs`. Retrieval rerun on 43 subs and 54 indexed files kept the headline figures |
| Localisation reference (batch 9) | New shared `references/localisation.md` in the manifest (shared files are not routed or counted as sub-mediums): locale facts, no currency or unit conversion without a supplied rate, ambiguous dates, local addresses/phones/legal wording, locale number/date/address/register conventions, layout expansion, images and alt text, no RTL guessing, English/Indonesian examples and cross-links to register, alt text, charts and SEO; SKILL and six READMEs link it; two paired behaviour cases (`localisation-en`, `localisation-id`; 89 cases) and `tests/localisation.test.mjs`. Retrieval rerun after the manifest change kept the headline figures; 361 tests pass |
| SEO metadata checker (batch 10) | New zero-dependency `scripts/seo.mjs`, npm bin command `seo` and `npm run seo`: checks HTML pages for missing or long title and meta description, missing or duplicate H1, keyword stuffing, ranking promises and stock sales phrases, with `--json`, `--redact` and `--fail`; `seo.md`, SKILL, FAQ and six READMEs link it; `tests/seo-check.test.mjs` and the bin test cover it |
| Slide-deck checker (batch 11) | New zero-dependency `scripts/slides.mjs`, npm bin command `slides` and `npm run slides`: checks Markdown decks separated by `---` for slides over five lines, long or missing titles, lines over about 20 words, stacked buzzwords, all-caps lines, emoji on every bullet, stock closers and placeholder or unsourced claims, with `--json`, `--redact` and `--fail`; `slides.md`, SKILL, FAQ and six READMEs link it; `tests/slides-check.test.mjs` and the bin test cover it; 370 tests passed at this batch |
| Beta corpora (batch 12) | `data/texts/` adds `wiki-ja`, `wiki-ko` and `wiki-fr` (100 human CC-BY-SA-3.0 Wikipedia articles each from the Wikimedia 20231101 dump) and `generated-ja`, `generated-ko` and `generated-fr` (68 machine CC0-1.0 texts each from `data/prompts-beta.json` and `claude-haiku-5-5`); `data/prompts-beta.json`, `tools/fetch-data.mjs`, `tools/generate-beta.mjs`, `tests/data.test.mjs`, `data/README.md`, weights and `docs/evidence.md` updated; held-out AUC 0.570 Japanese, 0.662 Korean and 0.574 French on small corpora; 371 tests pass |
| Still gated | First measured corpora exist for Japanese, Korean and French, but they are small (one human genre, one machine model and prompt set) and there is no native review, so all three stay beta; Brazilian Portuguese (D3) remains deferred; all five wave 3 prototypes are references only, with no wider data or native review |

## 0.30.0 release work

Five batches broaden the evidence and community foundations without changing any beta label:

| Area | State |
|---|---|
| Mandarin corpus expansion | `wiki-zh` adds 100 human CC-BY-SA-3.0 Wikipedia articles and `generated-zh` adds 68 machine CC0-1.0 texts from `prompts-beta.json` and `claude-haiku-5-5`; Mandarin now has 320 human and 288 machine texts with held-out AUC 0.599, still beta without native review |
| Human UI strings | `hoppscotch-en` and `hoppscotch-id` (MIT, commit `807421e`) and `jitsi-en` and `jitsi-id` (Apache-2.0, commit `4e71bbc`) add 200 short UI strings per language from two products; shareable texts reach 1,594 English and 2,377 Indonesian human rows, with held-out AUC 0.802 English and 0.919 Indonesian |
| Chinese prompt-injection case | `injection-zh` adds a Chinese store notice with an embedded instruction; behaviour suite is 90 cases (36 English, 36 Indonesian, 6 Chinese beta, 4 each Japanese, Korean and French beta) and prompt-injection coverage is seven cases; recorded matrices still cover the earlier 61-case version |
| CI coverage floor | `npm run coverage` enforces 85% lines, 70% branches and 80% functions; a dedicated Ubuntu Node 24 job in `.github/workflows/test.yml` runs it; suite is at about 93.8% lines, 83.4% branches and 92.6% functions |
| Community Code of Conduct | `CODE_OF_CONDUCT.md` adapted from Contributor Covenant 3.0 with project-specific rules for honest evidence, language respect, data privacy, responsible automation, reporting, appeals and moderation; linked from `CONTRIBUTING.md` |
| Still gated | Mandarin, Japanese, Korean and French remain beta: corpora are small and native review is missing. UI evidence covers two products, Indonesian career texts and written casual Indonesian remain thin, and Brazilian Portuguese (D3) stays deferred behind the gate |

## Post-0.35.0 work

| Area | State |
|---|---|
| Non-Wikipedia human corpora | `globalvoices-en`, `globalvoices-fr`, `globalvoices-ko` and `globalvoices-id-older` (CC-BY-3.0, 100 rows each) plus `aozora-ja` (CC-BY-4.0, 100 literature rows) added; shareable human rows now EN 1,994, ID 2,777, ZH 420, JA/KO/FR 200 each; evidence totals EN 3,533/1,602, ID 4,294/1,386, JA 200/129, KO 200/122, FR 200/124; held-out AUC EN 0.806, ID 0.920, ZH 0.614, JA 0.538, KO 0.574, FR 0.568; beta labels stay |
| Retrieval labels and rerun | All 16 newer practice pairs labelled (56 in-scope items, 28 EN/28 ID, plus 8 out-of-scope); BM25 request-only domain@1 78.6%, sub@1 85.7%, routed@1 76.8%; request+draft domain@1 80.4%, routed@1 78.6%; baseline 66.1% / 78.6% / 60.7%; `experiments/retrieval/README.md` and `results.json` synced; misses now mostly taxonomy boundaries |

## 0.35.0 release work

| Area | State |
|---|---|
| Chinese free-model data | `data/prompts-zh-2.json` plus two free models (`opencode/deepseek-v4.1-flash-free` 12 texts, a second free model 11 texts; exact IDs in `data/texts/generated-zh.jsonl`) bring `generated-zh` to 91 rows and Mandarin machine corpus to 311 rows; `news-zh` adds 100 Chinese Wikinews human news rows (CC-BY-4.0), so Mandarin has 420 human and 311 machine rows and held-out AUC 0.614; beta label stays |
| C9 practice tasks | Added paired English/Indonesian practice tasks for image prompts, slide decks, SEO copy and localisation (shared reference); practice is 48 files per language; retrieval label set stays at 40 |
| Beta free-model data | `prompts-beta-3.json` and free models add 21 Japanese, 14 Korean and 16 French machine texts (129/122/124 total); held-out AUC 0.552/0.610/0.544; beta labels stay |
| ClawHub audit follow-up | Visible findings across snapshots (18 on 1.0.2; 23/26 on 1.0.3; 22 on 1.0.4; 23 on 1.0.5; 21 on 1.0.6) addressed or documented in `docs/SECURITY-AUDIT.md`: `allowed-tools` scope and frontmatter disclosure of optional scripts, 198-line `SKILL.md` with `references/cli.md` and `references/revision.md`, pasted-draft privacy/retention and owner-only temp-copy guidance, French/Japanese/Korean example facts restored to originals, citation and reference-letter examples no longer invented, Japanese/French ordinary politeness preserved while stacked styles, single polite endings and `Bonne journée` are not flagged, generic aliases (including `feedback`, `reply`, `review`, `confirm`, `post`, `thread`, `utas`, `in the code`, `this code`, `di kode`, `kode ini`) removed, revision guidance preserves the original before overwriting a user file, career privacy temp-file guidance, Mandarin caveat preservation, safe `repro --out`, DOI lookup allowlist, updater temp-folder wording fixed, nested-symlink checks before updater copies, literal regexes in `ja.mjs` instead of dynamic construction, and folder-local updater without `git pull`; 411 tests, coverage 93.96/84.39/93.25 |
| Repository metadata | `.github/repo-meta.json` description names English, Indonesian and beta Mandarin/Japanese/Korean/French; homepage set to live playground; topics add `japanese`, `korean`, `french` and `code-quality` (20 topics) |
| Chinese detector calibration | Python 3.12/PyTorch CPU temporary environment; `sloptotal` and `mokawa-zh` added to `score.py`; balanced 200/200 zh calibration (characters for length) yields sloptotal 63.5% (AUC 0.909) and mokawa-zh 90.5% (AUC 0.976, HC3 overlap caveat) at 5% false alarms; `evals/detectors/README.md`, `docs/BENCHMARKS.md`, `docs/AUDIT.md` and six READMEs synced; ja/ko/fr remain uncalibrated |
| Weakness probes and fixes | 20-prompt trigger suite on free auto route 15/20 (EN 11/12, ID 4/8); 12-case behaviour subset 6 clean runs, 102/117 checks, 4 runs without skill; GLM-5.3 free sanity subset 1/2; findings fixed in ja/fr rules+guides, inline-answer SKILL rule, SEO/quality guidance and summary beta headings; no 105-case pass rate claimed |
| Corpus addition: zh news | `news-zh` adds 100 CC-BY-4.0 Chinese Wikinews human news rows (pinned oldid per line; tech/computer/game/transport/entertainment/film categories, sensitive topics filtered); Mandarin human corpus grows 320 to 420 across four genres, total 731; evidence/weights/playground/checksums (45 files) and six READMEs synced; beta label stays; detector calibration tracked set remains the earlier 200/200 frozen before this addition |
| Backlog map and plan | Current backlog map added to `docs/BACKLOG-AUDIT.md`; Marathon 4 targets T14-T16 and queue A-H added to `docs/AUTONOMOUS-PLAN.md` |

## 0.34.0 release work

| Area | State |
|---|---|
| Code quality medium | New `code/quality` sub-medium (46 sub-mediums) covers quality reports, review checklists, static-analysis summaries, technical debt and standards crosswalks; paired `code-quality-en`/`code-quality-id` cases bring the behaviour suite to 105 cases |
| Global standards check | New `docs/CODE-QUALITY.md` records official links and checked editions for ISO/IEC 25010:2023, ISO/IEC 5055:2021, OWASP ASVS 5.0.0, OWASP Top 10, CWE Top 25 2025, SEI CERT, NIST SP 800-218 SSDF 1.1, WCAG 2.2 and Google Engineering Practices, plus an honest repository self-check; it is a checklist, not a certification |
| Beta peer landscape | New `evals/compare/PEERS-BETA.md` and `beta_candidates` in `peers.json` pin four MIT candidates checked 1 January 2027 (`qu-ai-wei` zh, `japanese-humanizer` ja, `im-not-ai` ko, `french-humanizer` fr) with caveats and screened/rejected candidates; none is an active arm until tasks and runner prompts support the beta languages |
| Mandarin task support | 12 native Mandarin comparison tasks added under `evals/compare/tasks/zh/` as hand-authored planning fixtures (clean EZ mini from `wiki-zh`); runner loads task folders, has a Chinese prompt branch, CJK fact matching, and judge/report language names; `tests/evals.test.mjs` covers 36 tasks; full 12-task comparison not run (24 runs open) |
| Skill evaluation refresh (partial) | Four paired practice-task sets added for `content/newsletter`, `code/api-reference`, `code/quality` and `ux/alt-text` (44 practice files per language; 40 remain in the retrieval label set); the 105-case behaviour matrix rerun is blocked on model budget/access and no pass rates are claimed |
| Detector screening and Chinese calibration | Five open detector candidates pinned and screened; sloptotal and mokawa-zh calibrated on balanced 200/200 zh texts (sloptotal 63.5%, AUC 0.909; mokawa-zh 90.5%, AUC 0.976 with HC3 overlap caveat); `ja`/`ko`/`fr` remain below 200/200 and uncalibrated |
| Still gated | Indonesian career texts and written casual Indonesian remain missing; Mandarin, Japanese, Korean and French stay beta without native review; coverage 95/85 aims remain open; no third-party SAST/DAST or independent security audit |

## Next plan (added 1 January 2027)

The current peer comparison is only English and Indonesian, the recorded skill matrix predates the 105-case suite, and detectors are calibrated only for English plus two Indonesian candidates that miss the bar. The next work maps to T11, T12 and T13 in [AUTONOMOUS-PLAN.md](AUTONOMOUS-PLAN.md):

| Area | Current limit | Next step |
|---|---|---|
| Peer comparison | Published run has 24 drafts (12 English, 12 Indonesian); five English-made peer skills and two Indonesian peer skills. Tasks now also include 12 native Mandarin drafts (hand-authored fixtures, not yet run); Japanese, Korean and French tasks and peers are not ready; four beta peer candidates are pinned in `PEERS-BETA.md` | Check and pin language-fit peers for `zh`, `ja`, `ko`, `fr` (MIT/Apache-2.0/BSD/CC only); run the first Mandarin comparison within model budget or record it blocked; write 12 native-language tasks for Japanese, Korean and French, never translated; use a plain-prompt baseline where no fair peer exists |
| Skill evaluation | 105 behaviour cases but recorded matrices cover the 61-case version; practice tasks do not yet cover all newer mediums/sub-mediums; eval runner CLI coverage is low | Rerun the behaviour matrix on the 105 cases or record it blocked; add practice tasks for newsletter, API reference, quality and the C9 mediums; add eval CLI/helper tests; sync MODELS, RESULTS, evals README and six READMEs without unrun pass claims |
| Detectors | 4 English headline detectors; indobert-platina (39.5%) and saksara (27.0%) miss the 50% bar; greyscope supports English, Japanese and Chinese but only English was calibrated; no Japanese, Korean or French calibration row | Check open detectors for Indonesian and the four beta languages with licence, pinned commit and reproducible scoring; add qualifying entries to the detector table and score script; calibrate only where at least 200 human and 200 machine texts exist (Mandarin now has 420/311 and two calibrated detectors; Japanese, Korean and French have 100/129, 100/122 and 100/124, so corpus expansion comes first); record blocked candidates honestly |

## 0.33.0 release work

The 0.33.0 slice includes the post-0.32.0 work and marathon 2:

| Area | State |
|---|---|
| CLI, fact and eval hardening | Unknown flags and missing flag values are rejected with usage errors, missing input files report clean errors, the Action fact gate falls back to `HEAD~1` on zero `BASE_SHA`, `update.mjs` only treats GitHub remotes as the official clone, CJK voice metrics count characters, eval judge tags are escaped and numeric options validated, visuals derive the 185 rule count, the playground warns on short Japanese text, and MCP and Action metadata list all six languages |
| Fifth UI source | `strapi-en` and `strapi-id` add 100 short English and 100 Indonesian UI strings each from the Strapi admin translations (MIT Expat files outside `ee/`, pinned commit `34eb437`), bringing UI evidence to five products and 500 strings per language; shareable texts hold 1,994 English and 2,777 Indonesian human rows with held-out AUC 0.807 English and 0.921 Indonesian |
| Writing hardening: newsletter | New `content/newsletter` sub-medium with subject-line and preview guidance, exact-fact rules, examples in English and Indonesian, manifest aliases, routing tests and paired `newsletter-subject-en`/`newsletter-subject-id` behaviour cases; six README tables |
| Coding hardening: API reference | New `code/api-reference` sub-medium (45 sub-mediums) with endpoint, SDK, CLI help and config reference guidance, real examples and missing-fact gaps, manifest aliases, routing tests, paired `api-reference-en`/`api-reference-id` behaviour cases (101 cases then, 103 after the academic pair) and six README tables |
| Medium readiness gate | `tests/mediums.test.mjs` enforces a core reference with read-first, examples and second-pass guidance, sub references with routing aliases, paired English/Indonesian behaviour cases, clear domain routing and the README status; all 11 domains are marked Ready in the six READMEs, and `docs/ARCHITECTURE.md` records that Ready means reference and test readiness, not corpus proof |
| Beta language readiness gate | New `docs/LANGUAGE-READINESS.md` records stability criteria, current corpus/rules/cases/AUC counts and the native review sign-off table for Mandarin, Japanese, Korean and French; `tests/language-readiness.test.mjs` checks the counts, beta markers and missing-review gate; all four packs stay beta because native review and wider human genres are still missing |
| Evaluation and engineering depth | Six meaningful tests for route CLI branches, sub-reference guidance, newsletter cross-links and readiness criteria bring the suite to 400 tests; coverage is about 93.9% lines, 84.0% branches and 92.9% functions; 103 behaviour cases; the 95% line and 85% branch aims remain open, mostly in eval runner CLI paths |
| Still gated | Indonesian career texts and written casual Indonesian from 2016 to 2026 remain missing; Mandarin, Japanese, Korean and French stay beta without native review; Brazilian Portuguese stays deferred; newer behaviour cases have no model matrix rerun |

## 0.32.0 release work

The 0.32.0 slice deepens the evidence and engineering queues after 0.31.0, with no change to beta labels:

| Area | State |
|---|---|
| Fourth UI source | `medusa-en` and `medusa-id` add 100 short UI strings each from the Medusa admin dashboard translations (MIT Expat outside `enterprise/`, pinned commit `bcca1e1`), bringing UI evidence to four products and 400 strings per language; shareable texts hold 1,894 English and 2,677 Indonesian human rows with held-out AUC 0.805 English and 0.920 Indonesian |
| Beta corpus depth | `prompts-beta-2.json` adds 10 Wikipedia titles and 20 prompts across five new genres; 40 new texts per language from `claude-haiku-5-5` (120 calls, US$0.061) bring `generated-ja`, `generated-ko` and `generated-fr` to 108 machine rows each beside 100 human Wikipedia rows and 14 genres; held-out AUC 0.545 Japanese, 0.628 Korean, 0.583 French; all three stay beta |
| Behaviour coverage | `injection-ui-id` and `injection-tool-en` complete paired UI and tool-output injection coverage; `short-ui-en` and `short-ui-id` add short-UI restraint; 97 behaviour cases (38 English, 38 Indonesian, 6 Chinese beta, 5 each beta pack) and 12 injection cases; recorded matrices still cover the earlier 61-case version |
| Engineering quality | `tests/coverage.test.mjs` adds nine targeted CLI/helper tests; CI keeps floors at 85% lines, 70% branches and 80% functions; the suite has 383 tests at about 93.5% lines, 84% branches and 92.5% functions |
| Docs and playground | The playground keeps its GitHub Pages root URL; a static script-free links page at https://farrashaykar.github.io/not-just-x/site/index.html links the playground, six READMEs, docs, npm, releases, contributing, Code of Conduct and security policy; `tools/links.mjs` checks published HTML links; READMEs show all sections without `<details>` wrappers |
| Still gated | Indonesian career texts and written casual Indonesian from 2016 to 2026 remain missing after the 31 December 2026 recheck; Mandarin, Japanese, Korean and French stay beta without native review; Brazilian Portuguese stays deferred; newer behaviour cases have no model matrix rerun |

## 0.31.0 release work

Three batches extend distribution, UI evidence and updater confidence:

| Area | State |
|---|---|
| Live playground | `.github/workflows/pages.yml` publishes `playground/` to https://farrashaykar.github.io/not-just-x/ on playground or workflow changes; six READMEs link the live page and note the offline copy; GitHub Pages is enabled with workflow builds |
| Third UI source | `zulip-en` and `zulip-id` (Apache-2.0, pinned commit `1476eb0`) add 100 English and 100 Indonesian UI strings each; UI evidence now covers Hoppscotch, Jitsi Meet and Zulip, 300 strings per language, shareable texts 1,794 English and 2,577 Indonesian human rows, held-out AUC 0.804 English and 0.919 Indonesian |
| Updater tests | `update.mjs` exports a dependency-injectable `main`; `tests/update.test.mjs` covers check failures, JSON, availability messages, git pull success/failure and download apply/version mismatch cleanup; unit suite is 372 tests |
| Still gated | Mandarin, Japanese, Korean and French remain beta without native review; UI evidence covers three products, Indonesian career texts and written casual Indonesian remain thin, and Brazilian Portuguese (D3) stays deferred behind the gate |

## Working rules

1. Nothing is advertised in a README before its reference, rules or tests, and evaluation tasks exist.
2. The official comparison uses only `evals/compare/tasks/`. Tuning and retired sets stay in `practice/` and are never published as results.
3. After a skill change, old official tasks are no longer a held-out test. Move them to `practice/` and freeze a fresh set before claiming new gains.
4. Every dataset has a clear licence, provenance and privacy check. Every dataset change runs `node tools/measure.mjs --write` and updates `docs/evidence.md`.
5. Zero runtime dependencies. Scripts use Node built-ins only.
6. Public docs name only models and harnesses, never providers or gateways. All six READMEs stay in sync, without em dashes or dash-bullet lists.
7. A release is not done until `npm test`, lint, links, visuals check and meta check pass, CI is green, the tag and release exist, and the local plugin is updated.
8. Scores and ranks are evidence, not proof of authorship. Limitations stay in the READMEs and FAQ.

## Priorities at a glance

| Priority | Workstream | Status | Exit condition |
|---|---|---|---|
| P0 | Fresh held-out comparison and proof refresh | Done in 0.24.0 | `RESULTS.md`, six READMEs, benchmarks, FAQ, roadmap and audit updated |
| P0 | Audit fixes: IDE badge, Action fact gate, QA gate bridge, Mandarin casual test, template options, docs drift | Done in 0.24.0 | Tests and docs merged; resolution log in BACKLOG-AUDIT |
| P1 | GPU rerun of larger English detectors on the 96-text set | Done in 0.27.1 | desklib, tropa-mini, greyscope and vanguard are all rescored on the 30 December 96-text set |
| P1 | Validated Indonesian detector | Blocked | An open detector clears the 50% bar at 5% false alarms, or a documented hand check is published |
| P1 | Data for real gaps: Indonesian casual, Indonesian academic/career/code, English docs/UI/prompts, Mandarin corpus | Open | Licence-clear data added, measured and reflected in evidence and false-alarm notes |
| P2 | Fact guard v2: range and entity normalisation, Han names, month-less dates | Done in 0.26.0 | Range order, defined-acronym aliases, Han names with person cues, month-less days and numeric months are compared and tested; limits documented |
| P2 | Prompt-injection breadth across code comments, UI strings, notes and tool output | Done in 0.25.0; Chinese case added in 0.30.0; beta and paired UI/tool cases in 0.32.0 | Twelve injection cases (EN/ID/ZH/JA/KO/FR) cover draft notes, code comments, UI strings, product notes, tool output and store notices in six languages; recorded matrices cover the earlier 61-case version |
| P2 | `update.mjs` coverage, JSDoc/jsconfig, PII/secret redaction, docs drift check | Done in 0.26.0 | `--redact` tested on four CLIs; all exported script functions have JSDoc and `jsconfig.json` is present; `update.mjs` download/tar tests added (85.6% lines); config keys and backlog IDs covered by `tests/docs-drift.test.mjs` |
| P2 | Static playground | Done in 0.27.0; live on GitHub Pages; docs links page added in 0.32.0 | Zero-dependency page runs the generated rule engine and fact guard locally, shows findings, rule hits, fact diff and score warning; generated engine compared with the CLI in tests; live at https://farrashaykar.github.io/not-just-x/ with a static docs and project links page at https://farrashaykar.github.io/not-just-x/site/index.html |
| P3 | npm package, one-command install, retrieval rerun, macOS CI restore | Partial | Retrieval rerun on 39 subs done in 0.25.0; npm package live since 0.28.0 with trusted OIDC publishing from 0.29.0; macOS back on push when capacity allows |
| P3 | Wave 3 mediums and language packs (Korean, French, Brazilian Portuguese) | Partial | All five wave 3 prototypes (C9: alt text and guard, image prompts, slides, SEO copy, localisation reference) landed in 0.29.0; pt-BR remains deferred behind the data and coverage gates below |

## Phase 1: Evidence and data (P1, next)

### 1.1 GPU rerun for the larger English detectors

Done in 0.27.1: desklib and tropa-mini were rescored on CPU and greyscope and held-out vanguard on an NVIDIA RTX 3090 (24 GB) on the 96 English texts of the 30 December 2026 held-out comparison (12 tasks, 8 versions each; 12 pairs per arm), superseding every earlier row; for not-just-x, desklib fell from 50.0% to 8.3% above threshold, tropa-mini from 91.7% to 58.3%, vanguard from 100.0% to 41.7%, and greyscope stayed at 91.7% (median score change -0.32). All four headline English detectors now use the same 96-text set; the earlier 84-text comparison is superseded and kept only as history.

Exit condition: every English detector row names the same 30 December 96-text set, or explicitly states why it could not be run.

### 1.2 Indonesian detector check

Why it is open: no open Indonesian detector reaches the 50% bar (indobert-platina 39.5%, saksara 27.0% at 5% false alarms), and the three web tools checked have no published Indonesian false-alarm rate.

Steps: search for newer open models; if none clears the bar, run the documented hand check on about 15 pairs through web accounts, record date, version, score and label, and publish our own numbers with caveats. Do not quote vendor scores as validated before that.

### 1.3 Data sprint for the gaps

Why it is open: rules for several genres are calibrated on adjacent genres only. This is the main evidence risk after the comparison refresh.

| Gap | Target | Candidate sources | Acceptance |
|---|---|---|---|
| Everyday Indonesian casual, 2016 to 2026 | 300 to 500 licence-clear texts | Consented social posts, public forum or chat exports, Mozilla Data Collective podcast transcripts if access is granted, Tatoeba and other leads in `docs/DATASETS.md` | Source and licence per row in `data/README.md`; false-alarm note by genre; no private data |
| Human Indonesian academic, career and code | 100 to 200 per genre | Open theses, open journals, public code documentation with clear licences | Schema and duplicate checks pass; measure and evidence refreshed |
| Human English docs, UI and prompts | At least 100 per genre where possible | MIT or CC docs repositories, attributed StackExchange/UI strings | Licence and attribution recorded; false-alarm note by genre |
| Mandarin corpus | Small human and machine set with provenance | Licence-clear public texts plus generated machine set with recorded prompts | Mandarin rule weights can be measured; beta label stays until then |
| Shareable social dataset (blocked) | Consented or licensed set | `agents/social-data-curator.md` and `tools/social-curate.mjs` | Stop on any licence doubt; no PII |
| Reproducible fetch and PII scan (done in 0.26.0, B6) | Checksum manifest plus scan test | `tools/checksums.mjs`; tracked `data/` | Every tracked data file hashed in `data/CHECKSUMS.sha256`; `tests/data.test.mjs` scans every `text` field for emails and phone numbers beyond the placeholders |

Also open: add newer machine samples periodically and keep spoken Indonesian (29 Karya transcripts) as a supplement, not a substitute for typed casual text. Triage candidate leads in `docs/DATASETS.md` before collecting.

### 1.4 Fact guard v2

Done in 0.26.0 (A5): range order, defined-acronym aliases, Han-character personal names framed by person cues and month-less days versus numeric months are compared and tested in `tests/facts.test.mjs`; the fidelity-not-truth boundary and limits stay documented in `docs/FAQ.md` and `SKILL.md`.

### 1.5 Multi-language peer comparison and skill evaluation refresh

The published comparison in `evals/compare/` is English and Indonesian only because the current active peer set is five English-made skills plus two Indonesian skills. Peer candidates for Mandarin, Japanese, Korean and French have since been checked and pinned in `evals/compare/PEERS-BETA.md`, and 12 native Mandarin tasks plus a Chinese runner prompt branch now exist as a hand-authored pilot set; the first Mandarin comparison has not been run. The next plan completes those native-language tasks (not translations), records one comparison per language where model budget allows, and uses a documented plain-prompt fallback where no fair peer exists. In parallel, rerun the behaviour matrix on the current 105 cases (recorded matrices still cover 61), add practice tasks for newer mediums, and keep every pass-rate claim tied to a recorded run.

### 1.6 Detector expansion and calibration

The detector benchmark currently lists seven open detectors: four English headline detectors, two Indonesian candidates that miss the 50% bar at 5% false alarms, and greyscope, which lists English, Japanese and Chinese support but has only been calibrated on English. The next plan checks new open detectors for Indonesian and the four beta languages, records licence, commit, language support and hardware, and adds a calibration row only where at least 200 human and 200 machine texts of that language exist. Mandarin has 420 human and 311 machine texts with calibrated Chinese detectors, while Japanese, Korean and French have 100 human and 129/122/124 machine texts, so corpus expansion is a prerequisite for calibrating those three.

## Phase 2: Engineering hardening (P2, delivered 0.25.0 to 0.26.0)

Delivered: prompt-injection breadth, six cases in 0.25.0, `injection-zh` in 0.30.0, `injection-ja`, `injection-ko` and `injection-fr` in 0.32.0, and paired UI/tool cases `injection-ui-id` and `injection-tool-en` plus short-UI restraint cases in 0.32.0 (A6); `update.mjs` tests including mocked release download and tar extraction, 85.6% lines (C3); `jsconfig.json` and JSDoc on every exported function in `skills/not-just-x/scripts/` (C4); `--redact` on four CLIs (C5); `tests/docs-drift.test.mjs` checking config keys, rule counts and backlog IDs (C7); golden CLI tests, `tools/bench.mjs` and the ReDoS regression kept in the suite.

The CI coverage job enforces floors of 85% lines, 70% branches and 80% functions on the full suite (currently about 93.8% lines, 83.4% branches and 92.6% functions). `update.mjs` `main` is tested through injected dependencies, and `tests/coverage.test.mjs` covers the remaining gaps in `repro`, `format`, `checksums`, `social-curate`, `evals/summary`, `evals/compare/run` helpers and judge-answer shapes. The largest remaining gaps are the CLI paths of `evals/run.mjs` and `evals/compare/run.mjs`; the 95% line and 85% branch aims stay open. No automated type checker is bundled because the repo stays zero-dependency.

## Phase 3: Distribution and productisation (P2/P3)

1. **Static playground.** Done in 0.27.0 (C1): `playground/index.html` runs the generated rule engine and fact guard offline, and `tests/playground.test.mjs` checks freshness and CLI parity. `.github/workflows/pages.yml` deploys `playground/` to GitHub Pages at https://farrashaykar.github.io/not-just-x/; the playground keeps that existing root URL and a static docs and project links page sits beside it at https://farrashaykar.github.io/not-just-x/site/index.html, linked from the playground footer and six READMEs.
2. **npm package or one-command install.** Done in 0.28.0 (C2): `not-just-x` is published with a `bin` entry and documented in all six READMEs alongside the Claude Code plugin path; trusted OIDC publishing went live with 0.29.0.
3. **QA gate integration follow-through.** Recipe is in [QA-GATE.md](QA-GATE.md); the downstream change in `content-agent-kit` is still open (C10) and lives in another repository.
4. **Retrieval experiment rerun.** Done in 0.25.0 (A7): rerun on 39 subs and 50 indexed files, with tables and limits updated.
5. **macOS CI.** Blocked (C8): keep macOS on manual dispatch while GitHub-hosted capacity cancels queued jobs; restore it to the push matrix when capacity is stable.
6. **Release tooling.** Keep the semver runbook: changelog, version sync, tag, release, local plugin update.

## Phase 4: Medium and language expansion (P3, gated)

Alt text ships in 0.29.0 as the `ux/alt-text` sub-medium with its own reference, routing, guard, two paired behaviour cases and tests, image prompts ship as `prompt/image-prompts` with its own reference, routing, two paired behaviour cases and tests, slide decks ship as `formal/slides` with reference, routing, two paired cases and tests, SEO copy ships as `product/seo` with reference, routing, two paired cases and tests, and localisation ships as the shared `references/localisation.md` reference with two paired cases and tests. All five C9 prototypes remain references and cases only; wider data and native review remain gated.

Language packs follow the same gate: a fresh held-out comparison (done 30 December 2026), a documented data position, and no open P0 quality gap. Japanese, Korean and French opened as beta packs in 0.28.0 and are deepened in the 0.29.0 slice (17 rules each, four drafts and four behaviour cases per language, plus first measured corpora) with no change to their beta label. The remaining data items are still open:

1. **Korean (ko) beta.** Opened in 0.28.0; 17 rules, reference, four drafts, four behaviour cases and language tests; `wiki-ko` and `generated-ko` add 100 human Wikipedia articles and 108 machine texts from two prompt sets (held-out AUC 0.628); no native review and only one machine model, so it stays beta.
2. **French (fr) beta, issue #1.** Opened in 0.28.0 with the contributor seed pairs preserved; 17 rules, reference, four drafts, four behaviour cases and language tests; `wiki-fr` and `generated-fr` add 100 human Wikipedia articles and 108 machine texts from two prompt sets (held-out AUC 0.583); no native review and only one machine model, so it stays beta.
3. **Brazilian Portuguese (pt-BR) beta, issue #2.** Deferred: invite native review of the contributor seed rows before opening; same full pack and README bar.

The rule-proposal template lists the planned languages. Keep the Brazilian Portuguese issue warm without advertising a pack before its files exist.

## Backlog register

Every skipped, deferred, blocked or partial item is listed here so the plan includes the backlog that was previously passed over. Evidence and history are in [BACKLOG-AUDIT.md](BACKLOG-AUDIT.md).

| ID | Item | Priority | Status | Why it was skipped or blocked | Next action and release slice |
|---|---|---|---|---|---|
| A1 | Fresh held-out comparison and proof refresh | P0 | Done in 0.24.0 | Was frozen on the 0.5.2 snapshot | Keep 30 December tasks frozen; future tuning uses `practice/` |
| A2 | GPU rerun of tropa-mini, greyscope, vanguard on 96 texts | P1 | Done in 0.27.1 | Cloud GPU startup and slow model downloads blocked the first attempts | greyscope and vanguard rescored on an NVIDIA RTX 3090 on the 30 December 96-text set; desklib and tropa-mini on CPU; desklib 50.0% to 8.3%, tropa-mini 91.7% to 58.3%, greyscope 91.7% to 91.7%, vanguard 100.0% to 41.7% above threshold; all four tables share one set |
| A3 | Validated Indonesian detector | P1 | Blocked | No open model clears 50% at 5% false alarms; two newer undocumented HuggingFace candidates lack a licence and model card | Phase 1.2; next evidence release, or documented hand check |
| A4 | Mandarin corpus | P2 | Expanded in 0.30.0 | `hc3-zh` adds 220 human and 220 machine open QA and finance answers (2023 ChatGPT); social posts, officialese, translationese and other models remain uncovered | `wiki-zh` and `generated-zh` add 100 human Wikipedia articles and 91 machine texts from three models and two prompt sets; 320 human and 311 machine, held-out AUC 0.605; expand human genres further, then decide stable label with native review |
| A5 | Fact guard v2: ranges, entities, Han names, month-less dates | P2 | Done in 0.26.0 | Heuristics need care to avoid false alarms | Range order, acronym aliases, Han names with person cues, month-less days and numeric months covered by tests in `tests/facts.test.mjs`; common surname-led words are skipped and the heuristic limit is documented |
| A6 | Prompt-injection breadth | P2 | Done in 0.25.0; Chinese case added in 0.30.0; beta and paired UI/tool cases in 0.32.0 | Was limited to two draft-note cases | Four more cases added in 0.25.0: code comment, UI string, product notes, tool output; `injection-zh` added a Chinese store notice in 0.30.0; `injection-ja`, `injection-ko` and `injection-fr` add Japanese, Korean and French store notices in 0.32.0; `injection-ui-id` and `injection-tool-en` complete the paired UI and tool-output coverage, with `short-ui-en` and `short-ui-id` adding short-UI restraint cases; SECURITY, MODELS, AUDIT, READMEs and plan reconciled |
| A7 | Retrieval experiment rerun on 39 subs | P3 | Done in 0.25.0 | Earlier 36-sub run was not repeated after manifest changes | Rerun on 39 subs and 50 indexed files; README, results and limits updated |
| B1 | Everyday Indonesian casual data | P1 | Partial in 0.28.0; recheck blocked | 40 Jakarta Lisan spoken narratives added; written casual posts from the last ten years are still short of the 300 to 500 target; 31 December 2026 recheck found only platform tethered, synthetic or translated chat candidates, see `docs/DATASETS.md` | Keep looking for licence-clear written casual Indonesian |
| B2 | Human Indonesian academic, career, code data | P1 | Partial in 0.28.0; UI added in 0.30.0 and broadened in 0.32.0 and after; career recheck blocked | 108 academic abstracts, 278 technical docs and 100 each from Hoppscotch, Jitsi Meet, Zulip, Medusa and Strapi Indonesian UI strings added; human career texts remain missing after the 31 December 2026 recheck rejected scraped job boards and personal CVs (see `docs/DATASETS.md`) | Collect licensed career and more UI texts from other products |
| B3 | Human English docs, UI, prompt data | P1 | Partial in 0.28.0; UI added in 0.30.0 and broadened in 0.32.0 and after | 157 Kubernetes docs, 180 Dolly prompts and 100 each from Hoppscotch, Jitsi Meet, Zulip, Medusa and Strapi English UI strings added; more short UI strings from other products would help | Collect licensed short UI strings from other products |
| B4 | Shareable social dataset | P2 | Blocked | No consented or licensed set; platform terms | Curator tooling ready; run only on clear licence |
| B5 | Candidate data leads (Mozilla podcast, Tatoeba, id.wiktionary, Ubuntu IRC) | P2 | Open | Leads only; licences need rechecking | Triage cheapest source in Phase 1.3 |
| B6 | Dataset checksum manifest and automated PII scan | P2 | Done in 0.26.0 | Fetch scripts hash some ids and mask contacts; no repo-wide manifest or scan | `data/CHECKSUMS.sha256` hashes every tracked data file via `tools/checksums.mjs`; `tests/data.test.mjs` checks hashes and scans every `text` field for contacts beyond `name@example.com` and `000-0000` |
| B7 | Spoken Indonesian supplement and newer machine texts | P3 | Ongoing | Spoken sample is small and not typed casual | Add newer machine samples periodically |
| C1 | Static playground and docs site | P2 | Playground done in 0.27.0; live on GitHub Pages after 0.30.0; docs and project links page added in 0.32.0 | Repeatedly deferred behind evaluation work | `playground/index.html`, `playground/app.js` and generated `playground/engine.js`; `tools/build-playground.mjs` (also `--check`) rebuilds from CLI sources; `tests/playground.test.mjs` checks freshness and CLI parity across EN/ID/ZH/code/selections; works offline from `file://`; `.github/workflows/pages.yml` publishes it to GitHub Pages; `playground/site/index.html` links the playground, six README languages, docs, npm, releases, contributing and security policy while the playground keeps its root URL, and `tools/links.mjs` checks published HTML links |
| C2 | npm package, one-command install, CLI cleanup | P3 | Done in 0.28.0; OIDC publish live in 0.29.0 | `not-just-x@0.29.0` is live on npm with a `bin` dispatcher and OIDC provenance; trusted publisher setup and one-click release workflow are in place | Done |
| C3 | `update.mjs` coverage 53.4% | P2 | Done in 0.26.0; CI coverage floor added in 0.30.0; CLI `main` covered after 0.30.0 | Earlier tests covered version fetch, gitRoot and sync only | Mocked release download, tar extraction and injected-dependency tests for `main` cover check failures, JSON, availability messages, git pull and download apply branches; CI runs `npm run coverage` with floors of 85% lines, 70% branches and 80% functions (suite at about 93.8% lines, 83.4% branches, 92.6% functions) |
| C4 | JSDoc and jsconfig | P2 | Done in 0.26.0 | JSDoc was missing on many exports | Every exported function in `skills/not-just-x/scripts/` has JSDoc; `jsconfig.json` has `checkJs`; no automated type checker is bundled because the repo stays zero-dependency |
| C5 | PII and secret redaction in reports | P2 | Done in 0.25.0 | Was open; reports could leak emails, links, phone numbers and tokens | `--redact` on facts, check, slop and repro with tests and docs; names and free-form details still need a human check |
| C6 | Composite Action fact gate | P2 | Done in 0.24.0 | Was only documented as a separate CLI step | `fact-gate` and `allow-facts` inputs covered by test |
| C7 | Config and docs drift | P3 | Done in 0.25.0 | Docs were updated by hand | `CONFIG_KEYS` exported from config; `tests/docs-drift.test.mjs` checks docs, rule counts and backlog IDs |
| C8 | macOS CI on push | P3 | Blocked | Hosted macOS capacity cancellations (`actions/runner#4833`) | Monitor; Phase 3.5 |
| C9 | Wave 3 mediums: slides, alt text, image prompts, marketing/SEO, localisation | P3 | All five prototypes in 0.29.0: alt-text prototype and guard, image-prompts prototype, slide-deck prototype, SEO-copy prototype and localisation reference | References and cases only; wider data, corpus and native review remain gated | `ux/alt-text` sub-medium with reference, routing aliases, two paired behaviour cases, README tables, `tests/alt-text.test.mjs` and the `alt.mjs` guard with `tests/alt.test.mjs`; `prompt/image-prompts` sub-medium with reference, routing aliases, two paired cases, README tables and `tests/image-prompts.test.mjs`; `formal/slides` sub-medium with reference, routing aliases, two paired cases, README tables, `tests/slides.test.mjs` and the `slides.mjs` guard with `tests/slides-check.test.mjs`; `product/seo` sub-medium with reference, routing aliases, two paired cases, README tables, `tests/seo.test.mjs` and the `seo.mjs` guard with `tests/seo-check.test.mjs`; shared `localisation.md` reference with two paired cases and `tests/localisation.test.mjs` |
| C10 | `content-agent-kit` QA gate bridge | P2 | Recipe done in 0.24.0; downstream change open | Kit lives in another repository | Phase 3.3; apply and record commit |
| D1 | Korean (ko) beta pack | P3 | Beta in 0.28.0; deepened in 0.29.0 | Gate: fresh comparison, documented data position, no open P0 gap | 17 rules, reference with 17 habit rows and examples, four drafts, four behaviour cases and language tests landed in 0.29.0; `wiki-ko` and `generated-ko` add 100 human Wikipedia articles and 108 machine texts from two prompt sets (held-out AUC 0.628); no native review and one machine model, so it stays beta |
| D2 | French (fr) pack, issue #1 | P3 | Beta in 0.28.0; deepened in 0.29.0 | Same gate; seed examples preserved in issue | 17 rules, reference with 17 habit rows and examples, four drafts, four behaviour cases and language tests landed in 0.29.0; `wiki-fr` and `generated-fr` add 100 human Wikipedia articles and 108 machine texts from two prompt sets (held-out AUC 0.583); no native review and one machine model, so it stays beta |
| D3 | Brazilian Portuguese (pt-BR) pack, issue #2 | P3 | Deferred | Same gate; seed rows need native review | Phase 4; full pack only after gate |
| D4 | Rule-proposal template language options | P3 | Done in 0.24.0 | French and pt-BR options were missing | None |
| D5 | Japanese (ja) beta pack | P3 | Beta in 0.28.0; deepened in 0.29.0 | Opened with the 0.28.0 language set | 17 rules, reference with 17 habit rows and examples, four drafts, four behaviour cases and language tests landed in 0.29.0; `wiki-ja` and `generated-ja` add 100 human Wikipedia articles and 108 machine texts from two prompt sets (held-out AUC 0.545); no native review and one machine model, so it stays beta |
| E1 | Mandarin rule and eval depth | P2 | Done in 0.26.0; corpus added in 0.28.0 and expanded in 0.30.0 | Was 33 rules and 12 focused drafts, no corpus | 36 rules, 17 focused and 3 casual drafts; `hc3-zh`, `wiki-zh` and `generated-zh` give 320 human and 311 machine texts (AUC 0.605); beta limit stays until a wider corpus and native review exist |
| E2 | Mandarin casual/particle voice coverage | P2 | Done in 0.26.0 | Was guidance and a two-draft regression test | Third casual draft added to `tests/zh.test.mjs` and two Mandarin casual behaviour cases (`casual-tidy-zh`, `casual-cut-cta-zh`) added to the 67-case suite; recorded matrices cover the earlier 61-case version |

Done after the audit in 0.24.0: harness and IDE badge wording, composite Action fact gate, QA gate recipe, Mandarin casual regression test, rule-proposal template options, config key documentation, detector labels, test count reconciliation, security wording, install definition and retrieval README history note. See the resolution log in [BACKLOG-AUDIT.md](BACKLOG-AUDIT.md).

## Release slices (candidate order)

| Slice | Theme | Main items | Done when |
|---|---|---|---|
| 0.25.0 | Engineering hardening (delivered) | A6, A7, C3, C4, C5, C7 | Six injection cases, retrieval rerun, `--redact`, jsconfig/JSDoc, docs-drift test, update.mjs coverage at 71.0% |
| 0.26.0 | Evidence, engineering and Mandarin (delivered) | A2 (partial), A5, B6, C3, C4, E1, E2 | Fact guard v2, checksums and PII scan, Mandarin drafts and cases, `update.mjs` 85.6% lines, JSDoc on all script exports; desklib and tropa-mini rescored on the 30 December 96-text set; greyscope and vanguard still need a GPU |
| 0.27.0 | Playground, compute and detector rerun (delivered) | C1, A2 (partial), C2, C10 | Offline playground built from the CLI sources and tested against them; vanguard updated on the 30 December 96-text set with compute specifications recorded in the READMEs; npm packaging and the kit bridge stay with their owners |
| 0.27.1 | Complete English detector matrix (delivered) | A2 | greyscope rescored on the 30 December 96-text set; all four headline English detectors on the same set |
| 0.28.0 | Data, languages, typography and community (delivered) | A4, D1, D2, fact guard units, formatting guard, npm CLI, community follow-up | Licence-clear gap texts and Mandarin HC3 corpus measured; zh 36 rules; ja/ko/fr beta packs; format.mjs and formatting.md; npm package; community feedback plan and sponsor config |
| 0.29.0 | Beta language depth, fact guard, beta corpora, alt-text prototype and guard, image-prompts prototype, register guard, slide-deck prototype and guard, SEO-copy prototype and guard, localisation reference (delivered) | D1, D2, D5 deepening; beta fact guard; beta corpora; C9 alt-text prototype and guard, image-prompts prototype, slide-deck prototype and guard, SEO-copy prototype and guard, localisation reference; register protection | ja/ko/fr at 17 rules, 17 reference habit rows, four drafts and four behaviour cases each; first measured corpora of 100 human Wikipedia articles and 68 generated texts per language (held-out AUC 0.570, 0.662, 0.574); fact guard compares dates, weekdays, attached units and precision markers for all three; `ux/alt-text` sub-medium with reference, routing, two paired cases and tests; `alt.mjs` checks HTML/SVG/Markdown alt text with `--json`, `--redact` and `--fail`; `prompt/image-prompts` sub-medium with reference, routing, two paired cases and tests; `register.mjs` checks lost casual register or added officialese in English and Indonesian with `--json` and `--fail`; `formal/slides` sub-medium with reference, routing, two paired cases and tests plus `slides.mjs` Markdown deck checks with `--json`, `--redact` and `--fail`; `product/seo` sub-medium with reference, routing, two paired cases and tests plus `seo.mjs` HTML title, description and H1 checks with `--json`, `--redact` and `--fail`; shared `localisation.md` reference with two paired cases and tests; 43 sub-mediums, 185 rules, 371 tests and 89 behaviour cases; beta labels stay until wider corpus and native review |
| 0.30.0 | Mandarin and UI evidence, Chinese injection case, coverage floor, Code of Conduct (delivered) | A4, A6, B2, B3, C3, community | Broader Mandarin corpus (320 human, 288 machine, AUC 0.599); Hoppscotch and Jitsi UI strings (200 per language, AUC 0.802 English and 0.919 Indonesian); `injection-zh` brings behaviour suite to 90 cases; CI coverage floors at 85/70/80; `CODE_OF_CONDUCT.md` adapted from Contributor Covenant 3.0; beta labels stay until wider corpus and native review |
| 0.31.0 | Live playground, third UI source, updater CLI tests (delivered) | C1, B2, B3, C3 | `playground/` live on GitHub Pages at https://farrashaykar.github.io/not-just-x/; `zulip-en` and `zulip-id` bring UI evidence to three products and 300 strings per language, shareable texts 1,794 English and 2,577 Indonesian human rows with held-out AUC 0.804 English and 0.919 Indonesian; `update.mjs` main branches covered, 372 tests |
| 0.32.0 | Fourth UI source, beta corpus depth, paired behaviour coverage, coverage hardening, docs links page (delivered) | A, B, D, E, F; C recheck blocked, C1, C3, B2, B3 | `medusa-en` and `medusa-id` bring UI evidence to four products and 400 strings per language with shareable texts 1,894 English and 2,677 Indonesian human rows and held-out AUC 0.805 English and 0.920 Indonesian; `prompts-beta-2.json` brings `generated-ja`, `generated-ko` and `generated-fr` to 108 machine rows each across 14 genres with held-out AUC 0.545, 0.628 and 0.583; behaviour suite is 97 cases with 12 injection cases and no model rerun for the newer cases; 383 tests; static docs links page at https://farrashaykar.github.io/not-just-x/site/index.html; all beta labels stay |
| 0.33.0 | Fifth UI source, newsletter and API-reference sub-mediums, medium readiness, beta readiness checklist, 400 tests (delivered) | T1, T4, T8, T9, T10 | 5 UI products and 500 strings per language (shareable texts 1,994 English and 2,777 Indonesian human rows, AUC 0.807/0.921); 45 sub-mediums and all 11 domains marked Ready under `tests/mediums.test.mjs`; newsletter and API-reference references and paired cases; 103 behaviour cases; 400 tests; beta readiness doc and test keep all four beta labels pending native review; coverage about 93.9/84.0/92.9 with 95/85 aims open |
| 0.34.0 | Code quality medium and standards, beta peer landscape, Mandarin task support, practice/detector screening, eval cleanup (delivered) | T4, T6, T7, T10, T11, T12, T13 | `code/quality` sub-medium and `docs/CODE-QUALITY.md` with global standards check; PR #4 eval temp/session cleanup merged; 12 native Mandarin tasks + runner/judge/report support (run not executed); four new practice pairs; detector candidates screened; 46 sub-mediums, 105 cases, 403 tests, coverage about 94/84/93; beta labels stay; no unrun pass rates or detector scores |
| 0.35.0 | Chinese detector calibration, multi-model weakness probes and fixes, Chinese Wikinews corpus (delivered) | T14, T15, T16 | Backlog map and Marathon 4 plan; Chinese detector calibration on balanced 200/200 zh texts (sloptotal 63.5% found at 5% false alarms, AUC 0.909; mokawa-zh 90.5%, AUC 0.976 with HC3 overlap caveat); 20-prompt trigger suite on a free auto route 15/20 and 12-case behaviour subset 6 clean runs/102 of 117 checks with 4 runs not calling the skill, plus GLM-5.3 free sanity subset 1/2, failures fixed in ja/fr rules, guidance and SKILL; `news-zh` adds 100 CC-BY-4.0 Chinese Wikinews human news rows, bringing Mandarin to 420 human / 311 machine (731 total) with held-out AUC 0.614; 411 tests, coverage 93.96/84.39/93.25; beta labels stay; no full 105-case pass rate claimed |
| 0.36.0+ | Medium and language expansion | C9, D3, native review | Only after data and coverage gates; one pack at a time with native review |

Versions are targets, not promises. If a slice grows, split it and keep the evidence claims honest.

## Definition of done for any change

- Rule or reference change: examples and tests, all six READMEs where counts or claims change, changelog and version bump in the same release.
- Data change: licence and provenance, privacy check, `tools/measure.mjs --write`, `docs/evidence.md`, and a false-alarm note by genre.
- Tooling change: tests, `--help` and README-functional docs, zero new runtime dependencies, JSON shape documented.
- Release: full tests, lint, links, visuals check, meta check, green CI, tag, release, local plugin update.
- Claims: dated snapshot, honest limits, no mid-pack or top-rank claim without the interval and sample size beside it.

## References

- [BACKLOG-AUDIT.md](BACKLOG-AUDIT.md): skipped backlog and chat instruction audit, contradictions, resolution log.
- [AUDIT.md](AUDIT.md): full audit findings and current status.
- [BENCHMARKS.md](BENCHMARKS.md), [RESULTS.md](../evals/compare/RESULTS.md), [MODELS.md](MODELS.md), [detectors](../evals/detectors/README.md): current evidence.
- [RULES.md](RULES.md), [CASE-STUDIES.md](CASE-STUDIES.md), [QA-GATE.md](QA-GATE.md): rule packs, real-text cases and CI gate recipe.
- [CHANGELOG.md](../CHANGELOG.md): release history.
