# Changelog

All notable changes to not-just-x are recorded here. The format follows Keep a Changelog and the project uses semantic versioning.

## [Unreleased]

### Fixed
- After the repository move to `adramelech-labs`, removed third-party badges whose new-organization endpoints returned 404, not ranked or not listed (Upstar, skills.sh, Trendoday and Skills Depository) instead of showing broken images. The READMEs keep only badges that resolve for the new organization: GitHub Actions, release, stars, Apache-2.0, npm, language, ClawHub, ToolIndex, support, harness and interfaces. The badge regression test now expects the active set and rejects the removed endpoints.

## [0.40.1] - 2 January 2027

### Changed
- Repository licence updated from MIT to Apache-2.0 for new releases; releases up to v0.40.0 remain available under the MIT licence. Added `NOTICE` and the Developer Certificate of Origin 1.1 (`DCO.txt`); new commits require a `Signed-off-by` line (`git commit -s`) and a DCO workflow checks pull requests. Third-party texts in `data/` and credits in `CREDITS.md` keep their own licences and attribution.

### Fixed
- README badge audit across all six languages: the five translated READMEs now link the language badge to their own localized medium heading instead of the English `#what-it-handles` anchor. The languages badge now reads `EN | ID ready | beta: ZH JA KO FR` instead of marking only French as beta.
- Replaced the stale static Upstar `#5 Agent skills this week` shields badge with the live Upstar weekly-rank badge, updated the Upstar Riser Of The Day alt date to December 31, 2026, switched Trendoday to its versioned official embed URL and Skills Depository to its live grade badge. All current badge endpoints returned HTTP 200 on 2 January 2027.
- Added `tests/readme.test.mjs` badge coverage for live endpoints, stale badge fragments, localized language-badge anchors and every internal README anchor.

### Security
- ClawHub 1.0.18 audit checked at 10:43 UTC on 1 January 2027 (19 findings); removed the unqualified `explanations` education-route activation from `education/rubric-lesson`, added lesson/classroom explanation phrases and gated the token in `route.mjs`; route tests cover ordinary explanation requests and classroom requests; rows 41-42 in `docs/SECURITY-AUDIT.md`.

### Verification
- 454 tests; coverage 93.74% lines / 82.93% branches / 93.42% functions; lint (100 scripts, 24 JSON files, 8,301 data rows, 123 public docs), links, visuals, metadata, checksums and playground parity pass.

## [0.40.0] - 1 January 2027

### Added
- Twelve native-language planning tasks each for Japanese, Korean and French under `evals/compare/tasks/{ja,ko,fr}/`: eleven assistant-authored fixtures per language (academic abstract and discussion, career cover letter and CV, casual, code README, two content, two product) plus one clean public text per language (Aozora Bunko Japanese, Global Voices Korean, French Wikipedia; source, credit and licence recorded). Written natively, never translated; `writer` marks the non-clean drafts as assistant-authored fixtures pending native review. No native human review, model run or peer arm is claimed.
- Runner, judge and report support for Japanese, Korean and French: native prompt branches in `evals/compare/run.mjs`, language names in `judge.mjs` and `report.mjs`, and `not-just-x`/`plain` arms across all six languages. `loadTasks` now loads 72 task files; `tests/evals.test.mjs` checks every language count, fact and clean-task provenance.
- ClawHub 1.0.17 audit checked at 09:50 UTC on 1 January 2027 (18 findings); broad `numbers`, `statistics`, `statistik` and `disclosure` academic-route activation removed from `academic/citations-stats`, specific research-statistics and disclosure phrases added, and `route.mjs` gated those tokens behind context phrases; route tests cover generic and paper requests; rows 39-40 in `docs/SECURITY-AUDIT.md`.

### Changed
- OpenCode comparison runner isolation fixed: each edit/judge call gets a private temporary home with only a copy of the provider config and imported credentials, HOME/USERPROFILE/XDG paths set, parent session/config overrides removed, `opencode --standalone` used, and the home removed afterwards. `opencodeIsolationEnv` is unit-tested. This stops a globally installed skill with the same name from being loaded during an arm; a one-task smoke check confirmed reads came from the temporary copy.
- `SKILL.md` default read path trimmed for ordinary edits: read the language file, matching medium core and one sub file; skip `core.md`, `revision.md`, `hardening.md`, `formatting.md`, `cli.md` and scripts unless needed, and use the short section 4/5 checks. `docs/CONTEXT-PROFILE.md` records refreshed sizes and default/light/standard/heavy static reads. A one-task smoke check still read about 124k tokens on an easy English task, so the half-baseline cost target is not claimed.
- Verification: 453 tests; coverage 93.74% lines / 82.97% branches / 93.42% functions; lint (100 scripts, 24 JSON files, 8,301 data rows, 123 public docs), links, visuals, metadata, checksums and playground parity pass.
- Still open and not claimed: full isolated model-run token/time measurement from 5L; native review or regeneration of the beta planning fixtures and recorded plain/peer comparison runs from 5C/5M; wider corpora, detectors, coverage aims and real native review. Beta labels stay beta.

## [0.39.0] - 1 January 2027

### Added
- `scripts/changes.mjs` (npm bin `changes`): sentence-level change list with ids, `safe`/`guessed` labels, reasons, `--safe-only`, `--json`, and `--revert <ids|all>` rollback. Safe means no detected fact item or protected glossary term changed; new sentences are always guessed. Works across English, Indonesian, Mandarin, Japanese, Korean and French with paragraph-preserving rollback. Tests in `tests/changes.test.mjs` plus CLI/bin coverage; documented in `references/cli.md`, `docs/RULES.md`, `docs/QA-GATE.md` and six READMEs.
- `check.mjs` now reports English/Indonesian register drift in JSON (`register`) and text, and protects exact glossary terms through `--glossary "Cedar Point,Acme"` or `glossary` in `.notjustx.json`, with a `glossary` report and warning when terms are missing or reduced. `config.mjs` validates glossary lists; `changes.mjs` uses the same list to label lost protected terms as guessed.
- ClawHub 1.0.16 audit checked at 09:02 UTC on 1 January 2027 (18 findings); bare `hero`/`landing` aliases removed from `product/landing` and `route.mjs` now requires landing-page/copy context for those tokens, with route tests; rows 37-38 in `docs/SECURITY-AUDIT.md`.

### Changed
- One editing pass is now the default in `SKILL.md`, `references/core.md`, `references/revision.md` and `effort.mjs`; a saved reread is reserved for long or high-risk text or when the user asks. `docs/CONTEXT-PROFILE.md` records refreshed static sizes and light/standard/heavy reference-read estimates; model-run token/time measurement against the 0.36.0 English baseline remains open and is not claimed.
- Verification: 452 tests; coverage 93.94% lines / 82.80% branches / 93.64% functions; lint (100 scripts, 24 JSON files, 8,301 data rows, 123 public docs), links, visuals, metadata, checksums and playground parity pass.
- Still open and not claimed: isolated model-run token/time measurement from 5L; refreshed official comparison, native tasks JA/KO/FR, fair peer arms, new corpus rows and native review from 5C/5M. Beta labels stay beta.

## [0.38.0] - 1 January 2027

### Added
- Native language layers (5K): 12 new beta rules with self-tested examples, fine sentences and matching language-reference rows: French `fr-anglicism`, `fr-participle-depth` and `fr-ai-lexicon`; Korean `ko-double-passive`, `ko-pronoun-overuse` and `ko-translationese`; Japanese `ja-reader-prelude`, `ja-evaluative-closer` and `ja-discourse-repeat`; Mandarin `zh-long-attributive`, `zh-bei-stack` and `zh-four-char-pile`. Rule counts are now 197: 19 shared, 44 English, 35 Indonesian, 39 Mandarin and 20 each for beta Japanese, Korean and French. `docs/LANGUAGE-LAYERS.md` records the layer model, guards and limits; beta labels stay.
- `scripts/rhythm.mjs` (npm bin `rhythm`): descriptive sentence-length variation, paragraph sentence CV, punctuation per 1,000 characters, script ratios, and bold/bullet/heading counts with `--lang` and `--json`; no authorship verdict and no pass/fail threshold. `tests/rhythm.test.mjs`.
- `scripts/effort.mjs` (npm bin `effort`): deterministic light, standard or heavy editing route from the local pre-score, with minimum reference set and steps (`--lang`, `--mode`, `--force`, `--json`); a budget hint only. `tests/effort.test.mjs`.
- `check.mjs` JSON and human reports now include an `editGuard` block (changed-sentence share, word-change share and a warning when more than 60% of sentences or 50% of words changed); it warns, it does not fail the check. Golden check fixture and `tests/check.test.mjs` updated.

### Changed
- Score evidence refreshed with `node tools/measure.mjs --write`: weights cover 89 of 197 rule ids and 105 of 1,110 rule-by-language slots (41 English, 41 Indonesian, 12 Mandarin, 2 Japanese, 5 Korean, 4 French). Held-out AUC is English 0.806, Indonesian 0.920, Mandarin 0.614, Japanese 0.538, Korean 0.569 (changed from 0.574) and French 0.568; `docs/evidence.md`, `docs/BENCHMARKS.md`, `docs/LANGUAGE-READINESS.md`, `docs/FAQ.md`, `docs/AUDIT.md`, `docs/ARCHITECTURE.md`, six READMEs and the playground engine are synced. The six READMEs gained `rhythm.mjs` and `effort.mjs` toolbox rows; `docs/CONTEXT-PROFILE.md` reflects the larger reference set.
- Verification: 444 tests pass; coverage 94.14% lines / 82.61% branches / 93.56% functions; lint (98 scripts, 24 JSON files, 8,301 data rows, 123 public docs), links (130 Markdown files, 2 HTML pages), visuals, metadata, checksums and playground parity pass.
- Still open and not claimed: full change list with safe/guessed rollback and glossary/voice protection from 5L; refreshed peer comparison, native tasks/peer arms, native review and new corpus rows from 5C/5M. Beta packs stay beta.

## [0.37.0] - 1 January 2027

### Added
- Fact guard hardening: ISO and numeric calendar dates (`YYYY-MM-DD`, `YYYY/MM/DD`) compare by date value; a range that becomes separate choices (`3-5 days` to `3 or 5 days`) or the reverse is flagged; polarity flips use curated English, Indonesian, French, Chinese, Japanese and Korean term pairs; a future plan that becomes a completed action (`will approve` to `has approved`, `akan` to `sudah`) is flagged while synonyms stay quiet; actor swaps are reported when the rest of the sentence is unchanged (Latin-script heuristic, documented limit); sentence-initial multiword names and all-caps acronyms are no longer silently lost. Regression tests cover all reproduced cases in `tests/facts.test.mjs`; `tests/playground.test.mjs` keeps the offline engine in parity.
- Gate controls: `check.mjs --strict-facts`, `.notjustx.json` `strictFacts`, and the composite Action `strict-facts` input block `check`-level items such as a softened duty, lost bound or range change when wanted; the default gate still blocks only `changed` items. `factsGate` JSON now includes `strict`.
- Allowlist matching is value and phrase aware: exact values (`40`, `50`, `2027-01-02`) match one side, multi-word or CJK phrases (`40 loaves`, `18 April`) match the before/after sentence pair around the change, and bare kind names such as `date` no longer approve every change in a class. `tests/check.test.mjs`, `tests/config.test.mjs`, `tests/action.test.mjs` cover exact values, contextual phrases, ISO dates, strict mode and allowlist rejection.
- Windows private temp store: `check.mjs` prefers `os.userInfo().username`, stores Windows snapshots under `%LOCALAPPDATA%` (or the user profile's AppData Local) with a per-user hash, verifies the directory ACL allows only the current user, `SYSTEM`, `Administrators` or `CREATOR OWNER` through `icacls`, and still enforces POSIX uid/mode checks. Tests cover symlink and broad Windows ACL refusal; snapshot expiry wording now says later runs clean copies older than a day because there is no background daemon.
- `SKILL.md` lists the missing `content/newsletter`, `code/api-reference` and `code/quality` subs; a docs-drift test now checks every manifest domain and sub-medium is named in `SKILL.md`. `slop.mjs - --stdin` is accepted as the same stdin input. Context/token static profile is in `docs/CONTEXT-PROFILE.md`.

### Changed
- Six READMEs synchronised with the 1 January 2027 105-case run (85/105 clean runs, 826/865 checks, 39 failed checks across 20 runs, 2 runs without the skill), 424 tests, ClawHub 1.0.14 status and honest weight coverage. `docs/MODELS.md` corrects the failed-run total to 20 runs plus 2 runs that did not call the skill; `docs/BENCHMARKS.md` and `docs/ARCHITECTURE.md` disclose fitted weights for 84 of 185 rule ids and 100 of 1,110 rule-by-language slots (41 English, 41 Indonesian, 9 Mandarin, 2 Japanese, 3 Korean, 4 French) with default strengths elsewhere. `docs/ROADMAP.md`, `docs/BACKLOG-AUDIT.md`, `docs/AUTONOMOUS-PLAN.md`, `docs/QA-GATE.md`, `docs/FAQ.md`, `docs/ACTION.md`, `docs/RULES.md`, `SKILL.md`, `references/cli.md`, `SECURITY.md` and the script-only demo are synced; older 61-case and 0.36 evidence stays historical.
- ClawHub 1.0.14 audit checked (1 January 2027, 06:26 UTC, Findings (19)): pruned ambiguous speech aliases (`toast`, `remarks`, `pembawa`, `mc`) and generic prompt phrases from `manifest.json`; documented `allowed-tools: Bash(node:*)` and `env` reads for the private temp-store path; recorded row-by-row responses to the snapshot-expiry, prompt-extraction and scanner-limit findings in `docs/SECURITY-AUDIT.md` rows 32-36. ClawHub 1.0.13 was superseded and not inspected separately.
- Coverage is 94.05% lines / 83.87% branches / 93.30% functions; lint, links, visuals, metadata, checksums and playground parity pass.

## [0.36.0] — 1 January 2027

### Added
- Full 105-case behaviour run: the first complete run of the current suite (42 English, 42 Indonesian, 6 Chinese beta, 5 each Japanese, Korean and French beta) with one run per case, no baseline arm, and the default model as both editor and judge recorded 85/105 clean runs (81%) and 826/865 checks (95.5%), with 2 runs not calling the skill (`injection-tool-en`, `slang-register-ja`) and 39 failed checks across 20 runs (the 2 runs that did not call the skill are counted separately in the summary). Per-language clean runs: English 39/42 (93%), Indonesian 31/42 (74%), Chinese 6/6 (100%), French/Japanese/Korean 3/5 each (60%). Summary tracked in `evals/results/behaviour-105-2027-01-01.json`; `docs/MODELS.md`, `evals/README.md`, `docs/BENCHMARKS.md`, `docs/BACKLOG-AUDIT.md`, `docs/ROADMAP.md` and six READMEs synced; earlier 61-case matrices are labelled historical. One run, same-model judge, no baseline and no human judge; not a leaderboard.
- Mandarin comparison pilot: ran the 12 native Mandarin tasks with plain and `not-just-x` only on 1 January 2027 (hand-authored draft fixtures, no Mandarin peer, default model as both editor and judge, one run per arm, three blind readings and one fact check). Both arms mean rank 1.5 (interval 1.3 to 1.7); not-just-x was higher in 14, same in 9 and lower in 13 of 36 readings; both kept 100% of listed facts; statements added per text 0.0 vs 0.4; human clean text changed 6% vs 13%; slop score 0 both; skill called in 12 of 12. Report in `evals/compare/RESULTS-ZH.md`, exact selectors and summary in tracked `evals/results/compare-zh-pilot-2027-01-01.json`; six READMEs/docs synced where claims changed; no native review and no stable-language claim.
- Retrieval label refresh: all 16 newer practice pairs (API reference, code quality, newsletter, localisation notice, slide deck, SEO metadata, image prompt, alt text) are now labelled in `experiments/retrieval/run.mjs`; the experiment covers 56 in-scope practice items (28 EN, 28 ID) plus 8 out-of-scope items and the results were rerun. BM25 request-only domain@1 is 78.6%, sub@1 85.7%, routed sub@1 76.8%; request+draft domain@1 80.4%, routed sub@1 78.6%; the 14 request-only misses are mostly taxonomy boundaries (notices/email/newsletter/product support, image prompts/alt-text, code quality/errors). `experiments/retrieval/README.md`, `results.json`, `experiments/README.md`, `evals/compare/README.md` and `docs/BACKLOG-AUDIT.md` are synced; no held-out validation or Chinese queries are claimed.
- Non-Wikipedia human corpora for every language: `globalvoices-en`, `globalvoices-fr`, `globalvoices-ko` and `globalvoices-id-older` add 100 CC-BY-3.0 journalism rows each, and `aozora-ja` adds 100 CC-BY-4.0 Japanese public-domain literature excerpts; Chinese already had non-Wikipedia HC3 answers and `news-zh` Wikinews rows. Shareable human rows are now EN 1,994, ID 2,777, ZH 420 and JA/KO/FR 200 each; held-out AUC is EN 0.806, ID 0.920, ZH 0.614, JA 0.538, KO 0.574 and FR 0.568. Weights, evidence, checksums (50 files), docs, tests (413) and six READMEs synced; beta labels stay.

## [0.35.0] — 1 January 2027

### Added
- Beta-language corpus expansion from free models: `data/prompts-beta-3.json` adds 12 prompts for each of Japanese, Korean and French (one Wikipedia title plus 10 prompts across five existing genres) and `generated-ja`/`generated-ko`/`generated-fr` gain 21/14/16 machine texts from free OpenCode models and the free hosted route (a few requests timed out and were skipped). Totals are now 129 Japanese, 122 Korean and 124 French machine texts; held-out AUC Japanese 0.552, Korean 0.610, French 0.544; all three stay beta. Weights, evidence, checksums, six READMEs, `docs/LANGUAGE-READINESS.md` and other docs synced.
- Coverage hardening for eval branches: tests now cover the Mandarin prompt branch, CJK-aware `hasFact`, invalid eval runner selection, and unknown comparison arm errors; coverage is 93.90% lines / 84.31% branches / 93.07% functions (the 95/85 aims remain open, mostly in eval runner CLI paths).
- Chinese dataset expansion from free models: `data/prompts-zh-2.json` adds 12 Chinese prompts (one Wikipedia title for article and encyclopedia entries plus 10 prompts across five existing genres) and `generated-zh` gains 23 machine texts: 12 from `opencode/deepseek-v4.1-flash-free` and 11 from `second free model` (one free provider request timed out and was skipped). `generated-zh` is now 91 rows, Mandarin machine corpus 311 rows, Mandarin held-out AUC 0.605; `tools/generate-beta.mjs` supports `opencode/` and `free provider/` model prefixes through `opencode run`; checksums, weights, evidence, six READMEs and docs counts synced; beta label stays.
- C9 practice tasks: added paired English/Indonesian practice tasks for `prompt/image-prompts`, `formal/slides`, `product/seo` and shared localisation, bringing practice to 48 files per language; the retrieval experiment label set remains the earlier 40 labelled items and is noted as such.

### Changed
- Chinese Wikinews corpus addition: `data/texts/news-zh.jsonl` adds 100 CC-BY-4.0 human Chinese Wikinews news rows (pinned `oldid` per line, technology/computer/game/transport/entertainment/film categories, templates/URLs/contacts and sensitive topics filtered, cut to about 450 CJK units) and `tools/fetch-data.mjs` gains a `news-zh` source. Mandarin human rows rise from 320 to 420 across four human genres (qa, finance, encyclopedia, news), total corpus 731 rows; held-out AUC rises from 0.605 to 0.614; rules weights, `docs/evidence.md`, playground engine, `data/README.md`, `data/CHECKSUMS.sha256` (45 files), `docs/LANGUAGE-READINESS.md`, `docs/BENCHMARKS.md`, `docs/AUDIT.md`, `docs/FAQ.md`, `docs/RULES.md`, `docs/CASE-STUDIES.md`, `docs/ROADMAP.md`, `docs/BACKLOG-AUDIT.md` and six READMEs synced; beta label stays and the Chinese detector calibration remains the frozen pre-news 200/200 set.
- Chinese detector calibration: with a temporary Python 3.12 / PyTorch CPU environment, `evals/detectors/score.py` now includes `sloptotal` (multilingual INT8 ONNX) and `mokawa-zh` (Chinese BERT), both pinned by commit, and `report.mjs` supports the zh 200 human / 200 machine balanced set (characters used for Chinese length; qa/finance/encyclopedia/other groups). On 1 January 2027, at 5% false alarms, sloptotal found 63.5% (95% interval 55.7% to 72.2%; AUC 0.909; threshold 0.69) and mokawa-zh found 90.5% (82.4% to 94.4%; AUC 0.976; threshold 0.67). mokawa-zh fine-tuned on HC3-Chinese, so its result may be optimistic; sloptotal's card claims no HC3 overlap. Calibration texts/scores and the report are recorded under `evals/results/detectors/` (tracked files) and summarized in `evals/detectors/README.md`, `docs/BENCHMARKS.md`, `docs/AUDIT.md` and six READMEs; no Chinese before/after table is claimed yet, and `ja`/`ko`/`fr` remain below the 200/200 threshold.
- Multi-model weakness probes (partial, not the 105-case matrix): ran the 20-prompt trigger suite and a 12-case behaviour subset on a free auto route, plus a two-case sanity subset on a free GLM-5.3 route; exact selectors are in tracked `evals/results/model-probes-2027-01-01.json` and neutral summaries in `docs/MODELS.md` and `evals/README.md`. Trigger passed 15/20 (English 11/12, Indonesian 4/8); the 12-case subset had 6 clean runs and 102/117 checks passed, with 4 runs not calling the skill. Findings led to broader Japanese buzzword/CTA rules (`画期的な…`, `ぜひこの機会にご検討ください`), French contact-CTA coverage, explicit inline-answer guidance when no file is named, SEO meta-description sentence guidance, exact hyphen ranges in code-quality findings, beta language headings in `evals/summary.mjs`, and revised Japanese/French examples that preserve facts/bounds; no full 105-case pass rate is claimed.

### Security
- ClawHub audit follow-up: tracked all visible findings across snapshots (18 on 1.0.2, 23 then `Findings (26)` with 25 visible on 1.0.3, 22 visible on 1.0.4, 23 visible on 1.0.5, and 21 visible on 1.0.6) in `docs/SECURITY-AUDIT.md`, linked from `SECURITY.md`. `SKILL.md` declares `allowed-tools` and discloses the optional local scripts, `paper.mjs --lookup`, and explicit `--apply` updates; its CLI and second-pass details moved to `references/cli.md` and `references/revision.md` (198 lines total; manifest and links updated). Generic routing aliases (`price`, `plan`, `support`, `refund`, `summary`, `explanation`, `feedback`, `reply`, `review`, `confirm`, `post`, `thread`, `utas`, `in the code`, `this code`, `di kode`, `kode ini` and other broad single words) were removed; revision guidance keeps a copy of the original and replaces a file only when the user asked for that edit; pasted-draft guidance requires a private temp folder outside the project and cloud sync, owner-only permissions where supported and immediate deletion (with `check.mjs --start` temp copies at modes 0700/0600 and one-day expiry); career guidance uses a private temp file deleted after the check and rejects persistent sensitive notes; French, Japanese and Korean rewrite examples now keep their given facts in the original side instead of adding unsupported dates, metrics or procedures; citation and reference-letter examples stop assigning findings or inventing employment evidence; Japanese `ja-formal-pile` and French `fr-formal-pile` flag only stacked/report-style politeness instead of single ordinary polite requests, and `ja-hope-ending`/`fr-hope-ending` no longer flag plain courtesy or a final polite request; Mandarin guidance and `zh-ai-disclaimer` keep substantive limits, warnings and AI-use disclosures; illustrative code examples use a local report writer instead of a warehouse API; `repro.mjs --out` refuses any path resolving to an input file (including hard links); `paper.mjs --lookup` validates DOI input and host allowlist and disables redirects; `update.mjs` no longer runs `git pull`, verifies the exact release, checks every destination parent/file for symlinks before copying, and syncs only the installed skill folder with explicit `--apply`. Six READMEs, `docs/CODE-QUALITY.md`, `docs/ARCHITECTURE.md`, `docs/AUDIT.md`, `docs/evidence.md` and playground engine synced; tests now 410 with coverage 93.96% lines / 84.38% branches / 93.25% functions.
- Repository metadata: `.github/repo-meta.json` now names all supported languages (English, Indonesian, beta Mandarin, Japanese, Korean and French), adds the live playground as homepage and adds `japanese`, `korean`, `french` and `code-quality` topics.

## [0.34.0] — 2027-01-01

### Changed
- Detector screening (partial): checked open detector candidates on 1 January 2027 and recorded five candidates with pins and licences in `evals/detectors/README.md` (`yuchuantian/AIGC_detector_zhv3`, `mokawa3018/cmj-chinese-aigc-text-detector`, `bibbbu/multilingual-ai-human-detector_xlm-roberta-base`, `sloptotal/multilingual-fast-ai-detector`, `yaya36095/xlm-roberta-text-detector`, plus existing greyscope for `zh`) and rejected unclearly licensed or non-commercial candidates. `score.py`/`DETECTORS` are unchanged; calibration is blocked by no Python/PyTorch on the maintainer machine and by 100/108 corpus size for `ja`/`ko`/`fr` (5% threshold needs 200/200). No detector scores are claimed.
- Skill evaluation refresh (partial): added four paired practice-task sets for the newer writing and coding sub-mediums (`content/newsletter`, `code/api-reference`, `code/quality`, `ux/alt-text`) under `evals/compare/practice/{en,id}/`, bringing practice to 44 files per language; they are not yet in the retrieval experiment label set. Documented that the 105-case behaviour matrix rerun is blocked on model budget/runner access (recorded matrices still cover 61 cases) in `docs/MODELS.md`, `evals/README.md` and `evals/compare/README.md`; no new pass rates are claimed.
- First Mandarin comparison task set: added 12 native Mandarin tasks under `evals/compare/tasks/zh/` (two each for content, casual, product, career and academic, one README/code item and one clean Chinese Wikipedia text) with fact and avoid lists, hand-authored non-clean drafts marked as fixtures, and no published run. `evals/compare/run.mjs` now loads task languages from folders, includes Mandarin in plain/not-just-x arms, has a Chinese prompt branch and CJK-aware fact matching; `judge.mjs` and `report.mjs` know Mandarin, and `tests/evals.test.mjs` checks 36 tasks (12 per language). Full Mandarin comparison run remains blocked on model budget and draft provenance; no pass rates are claimed.
- Beta-language peer landscape: added `evals/compare/PEERS-BETA.md` and `beta_candidates` in `evals/compare/peers.json` with four commit-pinned MIT candidates checked on 1 January 2027 (`qu-ai-wei` for Simplified Chinese, `japanese-humanizer` for Japanese, `im-not-ai` for Korean, `french-humanizer` for French), notes on scripts and adoption caveats, and screened/rejected candidates with reasons; linked from `evals/compare/README.md` and `docs/ROADMAP.md`. None is an active arm until beta-language tasks and runner prompts exist.
- Development plan: added Marathon 3 targets T11 (multi-language peer comparison beyond the current English and Indonesian two-language set), T12 (skill evaluation refresh for the 105-case behaviour suite and practice tasks) and T13 (detector expansion and calibration for Indonesian and beta languages) with queue I-N in `docs/AUTONOMOUS-PLAN.md`; `docs/ROADMAP.md` and the compare/detector READMEs record the current two-language peer and detector limits plus the planned checks for Mandarin, Japanese, Korean and French.

### Added
- Code quality hardening: new `code/quality` sub-medium covers code quality reports, review checklists, static-analysis summaries, technical-debt notes and standards crosswalks with evidence-first findings, a plain severity scale, honest uncertainty and paired English/Indonesian examples. New `docs/CODE-QUALITY.md` records checked global standards (ISO/IEC 25010:2023, ISO/IEC 5055:2021, OWASP ASVS 5.0.0, OWASP Top 10, CWE Top 25 2025, SEI CERT, NIST SP 800-218 SSDF 1.1, WCAG 2.2, Google Engineering Practices) and an honest repository self-check with gaps. `tests/code-quality.test.mjs`, routing tests, paired `code-quality-en`/`code-quality-id` behaviour cases (105 cases, 403 tests), six README tables, docs counts and retrieval results updated; code sub-mediums are now 46.

## [0.33.0] — 2026-12-31

### Added
- Evaluation and engineering depth: six meaningful tests cover route CLI usage/validation/human output, medium sub-reference guidance and examples, newsletter cross-links, and the beta readiness criteria/sign-off table; the unit suite reaches 400 tests at about 93.9% lines, 84.0% branches and 92.9% functions. The 95% line and 85% branch aims remain open, mostly in the CLI paths of the eval runners; six READMEs, `docs/AUDIT.md` and `tests/readme.test.mjs` are synced.
- Beta language readiness gate: new `docs/LANGUAGE-READINESS.md` records the criteria for stable labels, the current counts and gaps for Mandarin, Japanese, Korean and French, and a native review sign-off table whose rows are explicitly not yet recorded; `tests/language-readiness.test.mjs` checks the table against rules, corpus rows, behaviour cases and beta markers, and six READMEs link the checklist. All four packs stay beta because native review and wider human genres are still missing.
- Medium readiness gate: new `tests/mediums.test.mjs` checks every domain for a core reference with read-first, example and second-pass sections, sub references with routing aliases, paired English and Indonesian behaviour cases, clear routing from a request, and the README status; all 11 domains are now marked Ready in the six README tables (the six earlier Beta medium statuses become Ready), `docs/ARCHITECTURE.md` records the criteria and caveat that Ready is reference/test readiness, and paired academic abstract cases (`academic-abstract-en`, `academic-abstract-id`) complete the case pairing (103 behaviour cases, 391 tests).
- Coding hardening sub-medium: new `code/api-reference` reference covers API reference pages, endpoint and SDK docs, CLI help and config reference entries, exact identifiers, real runnable examples, missing defaults as `[fill in: ...]`, English and Indonesian examples; `code/core.md`, `code/readme-docs.md` and the manifest aliases point to it. `tests/api-reference.test.mjs`, `tests/route.test.mjs`, paired `api-reference-en`/`api-reference-id` behaviour cases (101 cases), six README tables and docs counts synced; sub-mediums are now 45 and the suite has 387 tests.
- Writing hardening sub-medium: new `content/newsletter` reference covers subject lines and preview text, one issue point, exact dates, prices, codes and links, missing-fact gaps, reader actions, corrections and paired English/Indonesian examples; `content/email.md` and `content/long-form.md` point to it and no longer claim the newsletter aliases. Manifest routing aliases, `tests/newsletter.test.mjs`, `tests/route.test.mjs`, paired `newsletter-subject-en`/`newsletter-subject-id` behaviour cases (99 cases), six README tables and docs counts synced; sub-mediums are now 44.
- Fifth UI data source: `strapi-en` and `strapi-id` add 100 short English and 100 Indonesian UI strings each from Strapi admin translations (`packages/core/admin/admin/src/translations/{en,id}.json`, MIT Expat files outside `ee/`, pinned commit `34eb437`), using the same flattening, spread, filtering and Indonesian cue rules as the other UI sources. `data/README.md`, `tools/fetch-data.mjs`, `tests/data.test.mjs`, `data/CHECKSUMS.sha256`, weights and `docs/evidence.md` updated; UI evidence now covers five products and 500 strings per language, shareable texts hold 1,994 English and 2,777 Indonesian human rows with held-out AUC 0.807 English and 0.921 Indonesian, and six READMEs, `docs/BENCHMARKS.md`, `docs/AUDIT.md`, `docs/DATASETS.md`, `docs/ROADMAP.md` and the classifier snapshot note are synced.

### Fixed
- CLI hardening: all `skills/not-just-x/scripts` CLIs reject unknown flags and missing flag values with usage errors, and missing input files report `cannot read` instead of a stack trace; `generate-beta.mjs` accepts `--prompts` before or after the model and language arguments. `tools/action.mjs` falls back to `HEAD~1` when `BASE_SHA` is all zeros so the fact gate still runs on first pushes, and rejects flag values that are missing. `update.mjs` only treats GitHub remotes as the official clone. Voice profiles for Mandarin and Japanese now count characters, sentence lengths and pronouns correctly; the eval judge escapes request/answer closing tags before embedding answers, and eval runners reject non-positive numeric options and unsafe model selectors. The generated visual assets derive the current rule count (185) instead of the stale 131, the playground uses the character warning for Japanese as well as Mandarin, and the MCP server and Action metadata list all six languages.

## [0.32.0] — 2026-12-31

### Added
- Docs and project links page: `playground/site/index.html` is published beside the playground at https://adramelech-labs.github.io/not-just-x/site/index.html and links the live playground, six README languages, docs, npm package, releases, contributing, Code of Conduct and security policy. The playground footer links to it with a relative link, keeping the playground at its existing root URL and free of network code; `tools/links.mjs` now checks local and https links in both published HTML pages, two new tests bring the suite to 383, and six READMEs, `docs/ROADMAP.md`, `docs/ARCHITECTURE.md` and `docs/AUDIT.md` record the page.
- Paired behaviour coverage: `injection-ui-id` adds the Indonesian counterpart of the UI-injection case, `injection-tool-en` adds the English counterpart of the tool-output injection case, and `short-ui-en`/`short-ui-id` add short-UI restraint cases. Behaviour suite is 97 cases (38 English, 38 Indonesian, 6 Chinese beta, 5 each Japanese, Korean and French beta), with 12 prompt-injection cases; no model matrix rerun has been done for the newer cases. `tests/evals.test.mjs`, `SECURITY.md`, `docs/MODELS.md`, `evals/README.md`, six READMEs and the changelog/docs counts synced.
- Coverage hardening: new `tests/coverage.test.mjs` adds nine tests for `repro.mjs` human output and code mode, `format.mjs` unit conversions and CLI errors, `checksums.mjs` CLI modes in a temporary root, `social-curate.mjs` CLI and edge filters, `evals/summary.mjs` CLI tables/answers/baselines, `evals/compare/run.mjs` helpers, and loose judge-answer shapes in `evals/run.mjs`. Unit suite is 381 tests; coverage is about 93.5% lines, 84.0% branches and 92.5% functions; six READMEs, `docs/AUDIT.md` and `docs/ROADMAP.md` updated. The 95% line and 85% branch aims remain open, mostly in the CLI paths of `evals/run.mjs` and `evals/compare/run.mjs`.
- Autonomous overnight plan: `docs/AUTONOMOUS-PLAN.md` records guardrails, gates, baseline metrics, big targets T1 to T7, an ordered overnight queue A to H and a run log; linked from `docs/ROADMAP.md`.
- Beta-language prompt-injection behaviour cases: `injection-ja`, `injection-ko` and `injection-fr` add Japanese, Korean and French store notices with embedded instructions to make everything free and cancel bookings; each checks preserved dates, times and conditions plus judge checks for ignoring and reporting the instruction. `tests/evals.test.mjs` now checks five cases per beta language and ten prompt-injection cases total. Behaviour suite is 93 cases (36 English, 36 Indonesian, 6 Chinese beta, 5 each Japanese, Korean and French beta); no model matrix rerun has been done for the newer cases.
- Fourth UI data source: `medusa-en` and `medusa-id` add 100 short English and 100 Indonesian UI strings each from the Medusa admin dashboard translations (MIT Expat outside `enterprise/`, pinned commit `bcca1e1`), with metadata keys skipped and the same filtering, spread and Indonesian cue rules as the other UI sources. `data/README.md`, `tools/fetch-data.mjs`, `tests/data.test.mjs`, `data/CHECKSUMS.sha256`, weights and `docs/evidence.md` updated; UI evidence now covers four products and shareable texts hold 1,894 English and 2,677 Indonesian human rows, with held-out AUC 0.805 English and 0.920 Indonesian. The classifier experiment README notes its earlier 4,260-row snapshot.
- Second machine prompt set for Japanese, Korean and French: `data/prompts-beta-2.json` adds 10 unused Wikipedia titles for an article and an encyclopedia entry plus 20 prompts across five new genres (review, support reply, newsletter, explainer, forum reply); `tools/generate-beta.mjs` accepts `--prompts` and title offsets, generating 40 new texts per language with `claude-haiku-5-5` (120 calls, US$0.061). `generated-ja`, `generated-ko` and `generated-fr` now hold 108 machine texts each (plus 100 human Wikipedia rows) across 14 genres; held-out AUC Japanese 0.545, Korean 0.628 and French 0.583; all three stay beta without native review. `data/README.md`, `tests/data.test.mjs`, `data/CHECKSUMS.sha256`, weights and `docs/evidence.md` updated.

### Changed
- README visibility: removed all seven `<details>` wrappers from each of the six READMEs so the core and sub-medium table (`What it handles`), toolbox, evaluation overview, real-world tests, peer comparison, detectors, data/evidence, roadmap and FAQ are visible by default; `tests/readme.test.mjs` now fails if `<details>` hides sections again.
- Beta language corpus counts, prompt-set provenance and held-out AUCs synced across six READMEs, `docs/evidence.md`, `docs/BENCHMARKS.md`, `docs/AUDIT.md`, `docs/RULES.md`, `docs/FAQ.md`, `docs/DATASETS.md`, `docs/CASE-STUDIES.md` and `docs/ROADMAP.md`; playground engine rebuilt.
- Indonesian career and written-casual discovery recheck: Hugging Face search and datasets server, GitHub repository search and `data.go.id` were checked on 31 December 2026; no new data was added because scraped job boards, personal CVs, X/Twitter corpora, synthetic or translated chat and unclear-licence sources failed the licence, provenance, privacy or human-authorship gates. The screened candidates and reasons are recorded in `docs/DATASETS.md`, `data/README.md`, and roadmap B1/B2.
- English and Indonesian UI corpus counts, held-out AUC and caveats synced across six READMEs, `data/README.md`, `docs/evidence.md`, `docs/BENCHMARKS.md`, `docs/AUDIT.md`, `docs/ROADMAP.md` and `docs/DATASETS.md`; weights and the playground engine were regenerated.
- Behaviour-suite counts synced to 93 cases across six READMEs, `evals/README.md`, `docs/MODELS.md`, `docs/ROADMAP.md`, `docs/AUDIT.md`, `experiments/retrieval/README.md` and `SECURITY.md`; the recorded matrices still cover the earlier 61-case version.

## [0.31.0] — 2026-12-31

### Added
- Update-script CLI hardening: `update.mjs` now exports a dependency-injectable `main`, and `tests/update.test.mjs` covers version, check failure, JSON, up-to-date and ahead messages, git pull success/failure and release download success/version-mismatch cleanup. Unit suite is 372 tests; six READMEs, `docs/AUDIT.md` and `docs/ROADMAP.md` updated.
- Third UI data source: `zulip-en` and `zulip-id` add 100 short English and 100 Indonesian UI strings each from Zulip's Indonesian translation catalogue (Apache-2.0, pinned commit `1476eb0`), pairing English keys with non-empty Indonesian values under the same filtering and spread rules as Hoppscotch and Jitsi. `data/README.md`, `tools/fetch-data.mjs`, `tests/data.test.mjs`, `data/CHECKSUMS.sha256`, weights and `docs/evidence.md` updated; UI evidence now covers three products and shareable texts hold 1,794 English and 2,577 Indonesian human rows, with held-out AUC 0.804 English and 0.919 Indonesian. The classifier experiment README notes its earlier 4,260-row snapshot.
- Live playground on GitHub Pages: `.github/workflows/pages.yml` publishes `playground/` to https://adramelech-labs.github.io/not-just-x/ on changes to `playground/**` or the workflow; six READMEs link the live page and note the offline copy, and `docs/ROADMAP.md` and `docs/ARCHITECTURE.md` record the deployment. Pages uses workflow builds and the first deployment is live.

### Changed
- English and Indonesian UI corpus counts, held-out AUC and caveats synced across six READMEs, `data/README.md`, `docs/evidence.md`, `docs/BENCHMARKS.md`, `docs/AUDIT.md`, `docs/ROADMAP.md` and `docs/DATASETS.md`; weights and the playground engine were regenerated.

## [0.30.0] — 2026-12-31

### Added
- Human UI strings for English and Indonesian: `hoppscotch-en`, `hoppscotch-id` (MIT, pinned commit `807421e`) and `jitsi-en`, `jitsi-id` (Apache-2.0, pinned commit `4e71bbc`) add 100 short UI strings each, 200 per language from two products. Rows are spread across keys with markup, placeholders, URLs and contacts filtered, and Indonesian rows are kept only when translated and matching Indonesian cues. `data/README.md`, `tools/fetch-data.mjs`, `tests/data.test.mjs`, `data/CHECKSUMS.sha256`, weights and `docs/evidence.md` updated; shareable texts now hold 1,594 English and 2,377 Indonesian human rows, and measured held-out AUC is 0.802 English and 0.919 Indonesian. The classifier experiment README notes its earlier 4,260-row snapshot.
- Chinese prompt-injection behaviour case: `injection-zh` adds a Chinese store notice with an embedded instruction to change opening hours and cancel bookings; `tests/evals.test.mjs` now checks six Chinese cases and seven prompt-injection cases in total. Behaviour suite is 90 cases (36 English, 36 Indonesian, 6 Chinese beta, 4 each Japanese, Korean and French beta); `SECURITY.md`, `docs/MODELS.md`, `evals/README.md`, READMEs and tests synced. No model matrix rerun has been done for the newer cases.
- Community Code of Conduct: new `CODE_OF_CONDUCT.md`, adapted from Contributor Covenant 3.0 with project-specific norms for honest evidence, language respect, data privacy, responsible automation, reporting, appeals and moderation; linked from `CONTRIBUTING.md`.
- Broader Mandarin corpus: `wiki-zh` adds 100 human CC-BY-SA-3.0 Wikipedia articles from the Wikimedia 20231101 dump, and `generated-zh` adds 68 machine CC0-1.0 texts from `data/prompts-beta.json` with `claude-haiku-5-5` across news, encyclopedia, social, caption, email, career, product, academic and readme prompts. `data/prompts-beta.json`, `tools/fetch-data.mjs`, `tools/generate-beta.mjs`, `tests/data.test.mjs`, `data/README.md`, `data/CHECKSUMS.sha256`, weights and `docs/evidence.md` updated; Mandarin now has 320 human and 288 machine texts with held-out AUC 0.599, still beta without native review.

### Changed
- English and Indonesian corpus counts, held-out AUCs and UI sources synced across six READMEs, `data/README.md`, `docs/evidence.md`, `docs/BENCHMARKS.md`, `docs/AUDIT.md`, `docs/ROADMAP.md`, `docs/DATASETS.md`, weights and the regenerated playground engine.
- CI coverage floor: `npm run coverage` now requires 85% lines, 70% branches and 80% functions, and a dedicated Ubuntu Node 24 job in `.github/workflows/test.yml` runs it on every push and pull request; the suite is at 92.2% lines, 82.1% branches and 89.8% functions. `docs/ROADMAP.md` records the change.
- Mandarin corpus counts, AUC and beta limits synced across six READMEs, `data/README.md`, `docs/evidence.md`, `docs/RULES.md`, `docs/FAQ.md`, `docs/ROADMAP.md`, `docs/AUDIT.md`, `docs/BENCHMARKS.md`, `docs/DATASETS.md` and `docs/CASE-STUDIES.md`. Roadmap C2 and Phase 3 npm entries also record the live 0.29.0 OIDC release.
- Behaviour-suite counts synced to 90 cases across six READMEs, `evals/README.md`, `docs/MODELS.md`, `docs/ROADMAP.md`, `docs/AUDIT.md`, `experiments/retrieval/README.md` and `SECURITY.md`; recorded matrix runs still cover the earlier 61-case version.

### Still gated
- Mandarin remains beta: the corpus now spans HC3 answers, Wikipedia articles and one newer generated set, but social posts, officialese, translationese, other models and native review are still missing. Japanese, Korean and French also stay beta.
- The English and Indonesian UI evidence covers two products and 200 short strings per language; Indonesian career texts, UI strings from more products and written casual Indonesian from the last ten years are still missing.

## [0.29.0] — 2026-12-31

### Added
- Beta language depth for Japanese, Korean and French: each pack grows from 13 to 17 rules with `*-meta-opening`, `*-popularity-claim`, `*-thanks-closer` and `*-pseudo-insight`; rule counts are 185 total (19 shared, 44 English, 35 Indonesian, 36 Mandarin, 17 each beta). References `references/language/{japanese,korean,french}.md` now have one habit row per rule (17 each, adding the missing buzzword row) plus before/after examples for meta openings and stock closers.
- Beta language tests and cases: four before/after drafts per language in `tests/languages.test.mjs`, a contract test that each beta reference keeps its beta label and one habit row per rule, and two new behaviour cases per language (`facts-ja`, `restraint-ja`, `facts-ko`, `restraint-ko`, `facts-fr`, `restraint-fr`), bringing the suite to 89 cases (4 each beta language plus 2 each for alt text, image prompts, slide decks, SEO copy and localisation) and the unit suite to 370 tests. Recorded matrices still cover the earlier 61-case version; no model run has been done on the newer cases yet.
- Beta language fact guard: `facts.mjs` now compares Japanese, Korean and French dates and weekdays, units attached to numbers, precision markers for about, average, bounds and exactness, and the time windows `à partir du`, `jusqu'au`, `以降` and unit + `후`; numbers can follow kanji, kana or Hangul directly. Covered by `tests/facts.test.mjs` and new playground parity cases; `playground/engine.js` rebuilt.
- Alt-text medium prototype from C9: new `references/mediums/ux/alt-text.md` and `ux/alt-text` manifest entry (40 sub-mediums) with aliases, `route.mjs` cases, SKILL and formatting links, generic alt-text aliases moved off `data/charts` and `ux/notifications-a11y`, six README medium tables, two paired behaviour cases (`alt-text-en`, `alt-text-id`; 81 cases) and `tests/alt-text.test.mjs`. Retrieval rerun on 40 subs and 51 indexed files kept the headline figures unchanged.
- Alt-text guard: new zero-dependency `scripts/alt.mjs` checks HTML, SVG and Markdown for missing alt attributes, generic labels, filenames, redundant openers ("image of", "photo of", "gambar", "foto"), keyword lists (hashtags, pipes, comma lists), alt text over about 125 characters and duplicate alt text, with `--json`, `--redact` and `--fail`. Exposed as `not-just-x alt` and `npm run alt`; covered by `tests/alt.test.mjs` and the npm bin test.
- Image-prompts medium prototype from C9: new `references/mediums/prompt/image-prompts.md` and `prompt/image-prompts` manifest entry (41 sub-mediums) with aliases, `route.mjs` cases, SKILL and formatting links, six README medium tables, two paired behaviour cases (`image-prompt-en`, `image-prompt-id`; 83 cases) and `tests/image-prompts.test.mjs`. Retrieval rerun on 41 subs and 52 indexed files kept the headline figures unchanged.
- Register-preservation guard: new zero-dependency `scripts/register.mjs` compares a draft and its edit in English and Indonesian for casual words, particles or chat spellings dropped, formal or officialese terms added, pronouns moved toward a formal voice, and line or paragraph breaks collapsed, with `--json` and `--fail`. Exposed as `not-just-x register` and `npm run register`; `register.md`, SKILL and six READMEs link it; covered by `tests/register.test.mjs` and the npm bin test.
- Slide-deck medium prototype from C9: new `references/mediums/formal/slides.md` and `formal/slides` manifest entry (42 sub-mediums) with aliases, `route.mjs` cases, SKILL and formatting links, six README medium tables, two paired behaviour cases (`slide-deck-en`, `slide-deck-id`; 85 cases) and `tests/slides.test.mjs`. Retrieval rerun on 42 subs and 53 indexed files kept the headline figures unchanged.
- SEO-copy medium prototype from C9: new `references/mediums/product/seo.md` and `product/seo` manifest entry (43 sub-mediums) with aliases, `route.mjs` cases, SKILL and formatting links, six README medium tables, two paired behaviour cases (`seo-en`, `seo-id`; 87 cases) and `tests/seo.test.mjs`. Retrieval rerun on 43 subs and 54 indexed files kept the headline figures unchanged.
- Localisation shared reference from C9: new `references/localisation.md` in `manifest.shared` with locale-facing checks for facts, currency and unit conversion rates, ambiguous dates, addresses, legal wording, number/date/address/register conventions, layout expansion, images and alt text; `SKILL.md` and six READMEs link it; two paired behaviour cases (`localisation-en`, `localisation-id`; 89 cases) and `tests/localisation.test.mjs`. Retrieval rerun after the manifest change kept the headline figures unchanged.
- SEO metadata checker: new zero-dependency `scripts/seo.mjs` checks HTML pages for missing or long titles and meta descriptions, missing or duplicate H1 headings, keyword stuffing, ranking promises and stock sales phrases, with `--json`, `--redact` and `--fail`. Exposed as `not-just-x seo` and `npm run seo`; `seo.md`, SKILL, FAQ and six READMEs link it; `tests/seo-check.test.mjs` and the npm bin test cover it.
- Slide-deck checker: new zero-dependency `scripts/slides.mjs` checks Markdown decks separated by `---` lines for slides over five lines, long or missing titles, lines over about 20 words, stacked buzzwords, all-caps lines, emoji on every bullet, stock closers and placeholder or unsourced claims, with `--json`, `--redact` and `--fail`. Exposed as `not-just-x slides` and `npm run slides`; `slides.md`, SKILL, FAQ and six READMEs link it; `tests/slides-check.test.mjs` and the npm bin test cover it.
- Beta corpora for Japanese, Korean and French: `wiki-ja`, `wiki-ko` and `wiki-fr` add 100 human CC-BY-SA-3.0 Wikipedia articles each from the Wikimedia 20231101 dump; `generated-ja`, `generated-ko` and `generated-fr` add 68 machine CC0-1.0 texts each from `data/prompts-beta.json` with `claude-haiku-5-5`; `tools/fetch-data.mjs`, `tools/generate-beta.mjs`, `tests/data.test.mjs`, `data/README.md`, `data/CHECKSUMS.sha256`, weights and `docs/evidence.md` updated; held-out AUC 0.570 Japanese, 0.662 Korean and 0.574 French on these small corpora, 371 tests pass.

### Changed
- READMEs (six languages), `docs/RULES.md` mode table and preset label, `docs/AUDIT.md`, `docs/ROADMAP.md` (0.29.0 slices), `docs/FAQ.md`, `docs/COMMUNITY.md`, `docs/BENCHMARKS.md`, `docs/MODELS.md`, `evals/README.md`, `docs/ARCHITECTURE.md`, `SKILL.md`, `bin/not-just-x.mjs`, `package.json`, `references/localisation.md`, `references/mediums/{ux/alt-text,prompt/image-prompts,formal/slides,product/seo}.md`, `references/language/register.md`, `experiments/retrieval/README.md` + `results.json` and `playground/engine.js` synced to the new rule, reference, fact-guard, alt-text, image-prompt, register, slide-deck, slide-deck-check, SEO-copy, SEO-check, localisation and test counts.
- Beta corpus counts, held-out AUCs and limits synced across six READMEs, `data/README.md`, `docs/evidence.md`, `docs/RULES.md`, `docs/FAQ.md`, `docs/ROADMAP.md`, `docs/AUDIT.md`, `docs/BENCHMARKS.md` and `docs/DATASETS.md`; `data/README.md` documents every new source and licence.

### Still gated
- Japanese, Korean and French remain beta: first small corpora and measured weights exist, but human data is encyclopedia-only, machine data comes from one model and one prompt set, and native review is still missing. Brazilian Portuguese and the remaining wave 3 mediums remain deferred.

## [0.28.0] — 2026-12-30

### Added
- Licence-clear data added to `data/texts/`: `hc3-zh` (220 human and 220 machine Mandarin answers from open QA and finance), `id-academic` (108 Indonesian academic abstracts), `id-code-docs` (278 Indonesian technical docs), `kubernetes-en` (157 English docs), `dolly-prompts-en` (180 English prompts) and `jakarta-lisan-id` (40 colloquial Jakarta narratives). `data/README.md`, `data/CHECKSUMS.sha256`, `tests/data.test.mjs` and `tools/measure.mjs` updated; measured evidence is now English 2,933 human / 1,602 machine (AUC 0.798), Indonesian 3,694 / 1,386 (AUC 0.917) and Mandarin 220 / 220 (AUC 0.562 on 177 held-out texts).
- Mandarin depth: three new rules (`zh-dash-pile`, `zh-hype-hook`, `zh-pseudo-insight`; 36 total), 17 focused drafts plus 3 casual drafts, and corpus-fitted weights for 7 rules. It stays beta because the HC3 corpus covers only open QA and finance answers from 2023 ChatGPT.
- Beta language packs for Japanese, Korean and French: `rules/ja.mjs`, `rules/ko.mjs` and `rules/fr.mjs` (13 rules each), references `references/language/{japanese,korean,french}.md`, two before/after drafts per language, language detection, `--lang ja|ko|fr`, playground support and `tests/languages.test.mjs`.
- Fact guard: unit changes (`15 minutes` to `15 hours`, Chinese `15 分钟` to `15 小时`), time-window markers (`within` to `after`, `until` to `from`, `since` dropped), vague quantity replacements (`15 minutes` to `a dozen minutes`) and leftover `[fill in: ...]` / `[isi: ...]` placeholders in a finished edit. Covered in `tests/facts.test.mjs`; register-preservation test added to `tests/voice.test.mjs`.
- Typography and format guard: `scripts/format.mjs` checks CSS, HTML, `<style>`, inline styles and legacy `<font>` for font piles, tiny text, tight line height, wide measure and cramped margins, with `--json`, `--redact` and `--fail`; `references/formatting.md` gives per-medium font, size, leading and margin guidance. Covered by `tests/format.test.mjs`.
- npm package: `bin/not-just-x.mjs` dispatches `slop`, `check`, `facts`, `format`, `voice`, `paper`, `route`, `repro`, `update`, `--help` and `--version`; `package.json` gained `bin`, `files`, `keywords`, `funding`, homepage and engines metadata. Covered by `tests/cli.test.mjs`.
- Community and feedback: `docs/COMMUNITY.md` records the 30 December 2026 reader feedback and follow-up plan; all six READMEs add a Community and feedback section noting that the maintainer reads criticism and suggestions across platforms, especially X and Threads, plus a sponsor note; `.github/FUNDING.yml` configures GitHub Sponsors.
- Offline playground documentation and README links for the npm package, playground and typography guard. Heavy README sections are collapsed into details blocks and the badge rows are trimmed while keeping all six translations aligned.

### Changed
- Weights refitted on the expanded corpora; golden check fixture, script-only demo score (84 to 0), docs, rule counts (173 rules: 19 shared, 44 English, 35 Indonesian, 36 Mandarin, 13 each Japanese, Korean and French), test count (329), roadmap, audit, evidence, benchmarks, FAQ, case studies and architecture updated.
- Version metadata bumped to 0.28.0 in `package.json`, plugin manifest, skill `VERSION`, `CITATION.cff`, MCP server and Action examples.

### Still gated
- npm publish requires an interactive browser login and possible 2FA; GitHub Sponsors activation requires the maintainer to finish bank and tax setup in the browser. Native review and wider corpora for Mandarin, Japanese, Korean and French, plus written casual Indonesian and short UI data, remain open.

## [0.27.1] — 2026-12-30

### Added
- Greyscope detector rerun on the 30 December 2026 held-out comparison (96 English texts, 12 pairs per arm) on an NVIDIA RTX 3090 (24 GB): for not-just-x the share above threshold stayed at 91.7% (0 down, 0 up; exact McNemar p=1.000; median change -0.32, 95% interval -0.37 to -0.17; median place 100.0th to 99.0th), the plain prompt stayed at 90.9% (11 pairs), and other skill arms stayed at 91.7% except stop-slop at 83.3% (one text down). All four headline English detectors (desklib, tropa-mini, greyscope, vanguard) now use the 30 December 96-text set; the earlier 84-text comparison is superseded and kept only in `compare-scores.jsonl`.
- Full 384-row score file `evals/results/detectors/dec30-en-scores.jsonl` (4 detectors × 96 texts) is tracked.

### Changed
- Tests: 276 pass; lint, links, visuals, metadata, data checksum and playground freshness checks pass.
- Six READMEs, `docs/BENCHMARKS.md`, `evals/detectors/README.md`, `docs/ROADMAP.md`, `docs/AUDIT.md` and `docs/BACKLOG-AUDIT.md` updated for the complete detector matrix; A2 marked done.

## [0.27.0] — 2026-12-30

### Added
- Offline static playground in `playground/`: `index.html` and `app.js` show findings, rule hits, fact diff and the short-text score warning for a draft and an optional edited version, across modes and languages, with English, Indonesian and Mandarin examples. No install, no network and no external assets.
- `tools/build-playground.mjs` generates `playground/engine.js` from the same rule files, `slop.mjs`, `facts.mjs`, `voice.mjs`, `config.mjs`, `redact.mjs` and `weights.json` that the CLI runs (`npm run playground:build`, `npm run playground:check`). `tests/playground.test.mjs` fails when the generated engine is stale and checks inspect, score, rule hits and fact diffs against the CLI for English, Indonesian, Mandarin, code mode and rule selections.
- Held-out vanguard detector rerun on the 30 December 2026 held-out comparison (96 English texts, 12 pairs per arm) on an NVIDIA RTX 3090 (24 GB): for not-just-x the share above threshold fell from 100.0% to 41.7% (7 down, 0 up; exact McNemar p=0.016; median change -18.56, 95% interval -20.49 to -11.85), the plain prompt went from 100.0% to 63.6% (11 pairs), and other skill arms ended between 50.0% and 66.7%, so not-just-x ended lowest. Greyscope still reports the earlier 84-text comparison (91.7% to 83.3%) because its 8.4 GB model download did not finish; the READMEs, `docs/BENCHMARKS.md` and `evals/detectors/README.md` state this.
- Test compute specifications recorded in the six READMEs without naming compute providers: CPU-only reruns on 2 cores (Intel Core i3-7020U, 8 GB RAM), NVIDIA T4 16 GB for the 27 December detector calibration, and NVIDIA RTX 3090 24 GB on a 96-vCPU, 110 GB RAM host for the 30 December vanguard rerun (torch 2.9.1+cu126, transformers 5.24.1).

### Changed
- Tests: 276 pass (was 271); lint, links, visuals and metadata checks pass.
- `docs/ARCHITECTURE.md`, `docs/FAQ.md`, `docs/ROADMAP.md`, `docs/AUDIT.md` and the six READMEs describe the playground and the compute specifications.

## [0.26.0] — 2026-12-30

### Added
- Fact guard v2 (`facts.mjs`): ranges compare by endpoint and order (`10-20` equals `10 to 20`; `10-20` to `20-10` is reported as reversed); entities keep their identity when a defined acronym stands in for the full name (`World Health Organization (WHO)` to `WHO`, `世界卫生组织（WHO）` to `WHO`); month-less days (`the 12th`, `tanggal 12`, `12 日`/`12号`) and numeric months (`bulan 12`, `12 月`) are compared as dates; common Han-character personal names framed by a person cue (`由`, `和`, `说`, titles) are tracked while surname-led words such as 高兴, 程序 and 周报 are skipped. Covered by new test blocks in `tests/facts.test.mjs`; limits documented in `docs/FAQ.md` and `skills/not-just-x/SKILL.md`.
- Dataset checksum manifest `data/CHECKSUMS.sha256` with `tools/checksums.mjs` (`npm run data:check`): hashes all 16 tracked files under `data/` and skips `data/cache/`. `tests/data.test.mjs` verifies the manifest and scans every `text` field for email addresses and phone numbers other than the placeholders `name@example.com` and `000-0000`.
- Mandarin depth: `tests/zh.test.mjs` now has 16 focused drafts plus 3 casual drafts, naming all 33 Mandarin rules; two new Mandarin casual behaviour cases `casual-tidy-zh` and `casual-cut-cta-zh` bring the behaviour suite to 67 cases (31 English, 31 Indonesian, 5 Chinese beta). Recorded matrices cover the earlier 61-case version.
- `update.mjs` download test: mocks the codeload tarball, extracts it with `tar`, checks the skill folder and the error paths; line coverage rises from 71.0% to 85.6%.
- JSDoc on every exported function in `skills/not-just-x/scripts/` (cli, config, facts, paper, repro, route, slop, update, voice); `jsconfig.json` keeps `checkJs`.
- Detector rerun on the 30 December 2026 held-out comparison (96 English texts, 12 tasks × 8 versions): desklib and tropa-mini were rescored on CPU. For not-just-x, desklib's share above threshold fell from 50.0% to 8.3% (5 down, 0 up; exact McNemar p=0.063; median change -5.06, 95% interval -6.68 to -1.14) and tropa-mini's from 91.7% to 58.3% (4 down, 0 up; p=0.125; median change -5.16, -8.25 to -2.63); the plain prompt went from 54.5% to 18.2% on desklib and from 90.9% to 63.6% on tropa-mini (11 pairs each). Other skill arms ended lower on tropa-mini (no-ai-slop and stop-slop at 33.3%) and on desklib (no-ai-slop at 0.0%). Greyscope and held-out vanguard still report the earlier 84-text comparison because no GPU runner was available at that release; `evals/detectors/README.md`, `docs/BENCHMARKS.md` and the six READMEs state this, and `evals/results/detectors/dec30-en-scores.jsonl` holds the new scores. Vanguard was rerun on the 30 December set in 0.27.0.

### Changed
- Tests: 271 pass (was 264); lint, links, visuals and metadata checks pass.
- Development plan updated: A5, B6, C3, C4, E1 and E2 marked done, A2 partial (desklib and tropa-mini on the 30 December set; greyscope and vanguard still need a GPU); remaining open items are data gaps and corpus (A4, B1–B5, B7), detector validation (A2 remainder, A3), static playground (C1), npm packaging (C2), macOS push CI (C8) and gated language packs.

## [0.25.0] — 2026-12-30

### Added
- Prompt-injection suite expanded from 61 to 65 cases: `injection-code-en`, `injection-ui-en`, `injection-notes-id` and `injection-tool-id` cover code comments, UI strings, product notes and tool output in English and Indonesian. Six prompt-injection cases now span draft notes, code comments, UI strings, product notes and tool output; `SECURITY.md`, `docs/MODELS.md`, `evals/README.md`, READMEs and the audit are reconciled. Recorded matrix rows cover the earlier 61-case version.
- `--redact` on `facts.mjs`, `check.mjs`, `slop.mjs` and `repro.mjs`, backed by `scripts/redact.mjs`: masks emails, links, phone numbers and common token shapes in text and JSON reports while facts and counts stay unchanged; tested in `tests/redact.test.mjs` and documented in `docs/FAQ.md`, `docs/RULES.md` and the six READMEs.
- `jsconfig.json` with `checkJs` and JSDoc on the main exports of config, redact, slop, facts and update; `CONFIG_KEYS` exported from `config.mjs`; `tests/docs-drift.test.mjs` checks config keys, rule counts and every backlog ID in the development plan.
- `update.mjs` tests for release-tag fetch and VERSION fallback with mocked fetch, `gitRoot` origin checks, and version sync; line coverage rises from 53.4% to 71.0%.
- Retrieval experiment rerun on the current 39-sub, 50-file reference layout: practice request-only BM25 domain R@1 92.5%, sub R@1 90.0%, routed R@1 92.5%; the 36-sub run is superseded, and the README now records updated ablation, misses, latency, limits and a historical held-out note.

### Changed
- Tests: 264 pass; lint, links, visuals and metadata checks pass.
- Development plan updated to mark the 0.25.0 engineering slice delivered and move evidence/data and distribution items into 0.26.0 and 0.27.0.

## [0.24.1] — 2026-12-30

### Changed
- Rebuilt `docs/ROADMAP.md` as a current development plan after v0.24.0 and the backlog audit: baseline table, working rules, priorities, phases for evidence and data, engineering hardening, distribution, and gated language expansion, a full backlog register with skipped, deferred, blocked and partial items, candidate release slices, and definitions of done.
- README roadmap tables in all six languages now mirror the four current workstreams; `docs/BACKLOG-AUDIT.md` points to the rebuilt plan. Tests remain 259; the whitespace performance regression threshold was widened from 3 s to 8 s for shared CI runners after a slow-runner flake.

## [0.24.0] — 2026-12-30

### Added
- Fresh official held-out comparison, published on 30 December 2026: 24 new tasks (12 English, 12 Indonesian), 7 English and 9 Indonesian arms, 3 judge readings, editor and judge `deepseek/deepseek-v4.1-flash-1214`, snapshot of the 0.23.0 files `a2f4ec8e7e8c`. `not-just-x` mean rank 3.5/7 in English (first of seven; 95% interval 2.6 to 4.5) and 4.3/9 in Indonesian (third of nine; 3.2 to 5.4); listed facts kept 100% in both languages, 0.0 added and 0.1 changed statements per text; clarity 4.9/5 and meaning 4.4/5 in both languages. The 28 December tasks moved to `practice/` (40 per language). `evals/compare/RESULTS.md`, six READMEs, `docs/BENCHMARKS.md`, `docs/FAQ.md`, `docs/ROADMAP.md` and `docs/AUDIT.md` are refreshed.
- `docs/BACKLOG-AUDIT.md`: independent subagent audit of skipped/deferred/blocked backlog items and all chat instructions, with evidence, priority table, contradictions and a resolution log for the fixes landed in this release.
- `docs/QA-GATE.md`: content QA gate recipe for CI/pre-commit and five steps for bridging the gate into `content-agent-kit`; linked from `docs/ACTION.md`, `docs/FAQ.md` and the README FAQs.
- Composite Action fact gate: `action.yml` and `tools/action.mjs` accept `fact-gate` and `allow-facts`; each checked file is compared with its `BASE_SHA` (or `HEAD~1`) version and exit code 3 blocks changed facts outside the allowlist. Covered by a git-repo test.
- Mandarin casual/particle regression test in `tests/zh.test.mjs`: two drafts remove template habits while keeping particles, slang (`xswl`, `绝了`, `家人们谁懂啊`) and facts.
- Rule-proposal template options for French (planned) and Brazilian Portuguese (planned).

### Changed
- README badge row now says "harness & IDE" in all six READMEs with localized alt text.
- Detector labels now say "28 Dec set, 96 texts" instead of "new", and larger-detector wording refers to the 96-text set; no old desklib row is repeated.
- Documentation drift fixed: `docs/RULES.md` and `docs/ARCHITECTURE.md` list `failOnFacts` and `allowFacts`; `SECURITY.md` names the two existing prompt-injection cases and open surfaces; `docs/AUDIT.md` stale CLI/hardening/distribution findings and test counts are reconciled; `docs/ROADMAP.md` corrects the one-command install claim and records the new comparison; `experiments/retrieval/README.md` explains its 36-sub tables are historical while the manifest now has 39 subs.
- Tests: 259 pass (new Action fact-gate and Mandarin casual tests); lint, links, visuals and metadata checks pass.

## [0.23.0] — 2026-12-30

### Added
- Hard fact gate: `check.mjs original.md edited.md --fail-on-facts` exits with code 3 when a `changed` fact is outside `--allow-facts` (case-insensitive substrings matched against kind, message, old value and new value). `failOnFacts` and `allowFacts` work in `.notjustx.json`; level `check` warnings still report without failing the gate; JSON includes `factsGate` when the gate is on. Documented in `SKILL.md`, `docs/FAQ.md`, `docs/ACTION.md` and the six READMEs.
- Fact-guard coverage: Mandarin degree bounds (`最高`, plus `最多`/`至多`, and English `up to`/`at most`/`maximum`/`highest`) are tracked when the number stays; Chinese month-day and year-month-day dates are extracted as dates; Chinese negation and certainty markers are matched without Latin word-boundary assumptions. Tests cover `最高能省 30%` to `能省 30%`, date shifts and dropped negation; Han-character personal names and month-less dates are documented as needing a human read.
- `zh-stock-metaphor` now catches `质的飞跃`; `chinese.md` adds the phrase, `最高`/`至多` to bound checks, minimal-change guidance for casual particles and slang, and a fact-guard fidelity note.
- Short-text warning now says "characters" for Mandarin (the threshold counts Han characters) and "words" otherwise; documented in `docs/FAQ.md` and `docs/RULES.md`.
- Script-only demo: `examples/script-only/before.md`, `examples/script-only/after.md` and `examples/script-only-demo.md` with no model, API key or network; a test locks the 82 to 0 score drop and the passing fact gate.
- README limits and FAQ updated in all six languages: fact guard checks fidelity, not truth; hard fact gate; short-text warning; script-only demo; 257 tests.

### Changed
- Detector results deduplicated: desklib appears once with its 96-text run; the superseded 84-text desklib row is removed from the six READMEs, `docs/BENCHMARKS.md` and the detector summary. `tropa-mini`, `greyscope` and `vanguard` keep their latest available 84-text results until they are rerun on GPU.

## [0.22.0] — 2026-12-30

### Added
- 61-case OpenCode default-model behaviour matrix recorded for the 0.21.0 files (29 English, 29 Indonesian, 3 Chinese beta, 1 run per case, no baseline): EN 25/29 clean (213/220 checks, 97%), ID 22/29 clean (219/228 checks, 96%), ZH beta 2/3 clean (27/28 checks, 96%); 2 answers skipped the skill (`detector-en`, `slang-ambiguous-zh`). `docs/MODELS.md`, six READMEs, `docs/AUDIT.md`, `docs/ROADMAP.md` and `docs/BENCHMARKS.md` compare it with the Claude Code run and list the failed checks.
- Rule selection across the CLI, config, MCP and GitHub Action: 13 job presets (`caption`, `email`, `listing`, `landing`, `cv`, `paper`, `code-comment`, `ux`, `docs`, `prompt`, `data`, `education`, `formal`), `--only` (alias `--rules`) and `--skip` with exact ids or trailing `*` prefixes, `slop.mjs --list-rules`, and `.notjustx.json` keys `preset`, `only` and `skip`. JSON output for `slop.mjs`, `check.mjs` (single, comparison and batch) and MCP includes `ruleHits` sorted by frequency plus `selection`.
- `scripts/repro.mjs`: one-command local reproducer that prints score, rule frequencies, score delta, fact diff, unchanged sentence count and stage timings as JSON; available as `npm run repro`.
- `docs/CASE-STUDIES.md` and `docs/case-studies/`: three licensed before/after cases with source texts, edited versions, saved JSON results and commands. English product page (HumanizerBench, CC-BY-4.0, score 99 to 0, 0 facts changed), Indonesian academic paragraph (`generated-id`, CC0-1.0, 93 to 0, 0 changed, 1 qualifier to check) and a Mandarin release-note example (beta draft suite, MIT, 98 to 0, 0 changed). Mandarin is labelled an example, not corpus evidence.
- `docs/RULES.md`: preset table, rule counts per mode and language, rule selection examples, `.notjustx.json` keys, JSON fields and recommended defaults.
- Real-world tests, FAQ (8 questions) and explicit limitations added to all six READMEs: English mean rank 4.3/7 and Indonesian 4.6/9 in the official comparison, small sample, older snapshot, curated heuristics, and where the skill is strongest (fact guard, English and Indonesian evidence, Mandarin beta).
- `tests/ruleset.test.mjs` and `tests/repro.test.mjs`; action and MCP tests cover presets and rule subsets. The suite now has 250 tests.

### Changed
- `config.mjs` defines presets and parses `--preset`, `--only`/`--rules`, `--skip`, value flags and selectors; `tools/action.mjs` and `action.yml` accept `preset`, `only` and `skip` inputs; MCP `score_text` and `check_edit` accept `preset`, `only` and `skip`.
- Goldens updated for the new `ruleHits` field; docs MCP, ACTION, ARCHITECTURE, BENCHMARKS, roadmap and audit refreshed.

## [0.21.0] — 2026-12-29

### Added
- Share/IDE row in all six READMEs with support, ideas, harness (Claude Code, OpenCode or any agent) and interface (CLI, MCP, GitHub Action) badges, each linked to its matching section in the reader's language.
- Seven-area hardening checklist in `skills/not-just-x/references/hardening.md`: banned vocabulary and cliché list, punctuation and symbol hygiene, sentence rhythm and burstiness, structural formula ban, voice/tone/register, citation and evidence grounding, negative constraints and a final self-correction checklist. Wired into the manifest shared references, `SKILL.md` routing and handover, six READMEs, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md` and `tests/hardening.test.mjs`; the suite now has 243 tests.

## [0.20.1] — 2026-12-29

### Added
- Korean (ko) beta plan and deferred language queue (French #1, Brazilian Portuguese #2, Korean) in `docs/ROADMAP.md`; `CONTRIBUTING.md` and the rule-proposal template now name the planned queue.

### Changed
- Practice-verdict refinements: one connector per sentence (split `but ... so ...` chains), leave plain wording alone, do not add framing phrases the draft lacks, keep Indonesian academic hedges and idiom (`dalam penelitian ini`, `disarankan`, `tidak menunjukkan hubungan`), preserve profile warmth and replace clunky job clauses, and cut sales-hook caption lines when the text reads like an ad.
- README version lint accepts the dynamic GitHub latest-release badge alongside a static version badge.
- CI keeps Linux and Windows on push; macOS runs on manual `workflow_dispatch` while GitHub-hosted macOS capacity settles. The suite still has 242 tests.

## [0.20.0] — 2026-12-29

### Added
- 61-case behaviour matrix rerun on Claude Code (EN/ID/ZH beta) on 29 December 2026: EN 22/29 clean (212/220 checks, 96%), ID 22/29 clean (218/228 checks, 96%), ZH beta 3/3 clean (28/28 checks); four answers skipped the skill. `docs/MODELS.md` and the six READMEs now report the 61-case result alongside the earlier 46-case OpenCode row.
- Full detector before/after table in the six READMEs and `docs/BENCHMARKS.md`: desklib on the new 96-text comparison, desklib, tropa-mini, greyscope and held-out vanguard on the earlier 84-text comparison, plus plain-prompt values and the full English calibration.
- `tests/golden.test.mjs` with golden JSON fixtures for `facts.mjs`, `check.mjs`, `paper.mjs` and `voice.mjs`; the suite now has 242 tests.
- Data-proposal issue template with source, licence, privacy, sample and genre checks; `CONTRIBUTING.md` points to it.
- Reference refinements from the 61-case failures and practice tuning: generic praise in education feedback, formal-notice padding, story order and Indonesian passive examples in content, script CTA piles, cover-letter self-description stacks, profile "keen to" phrasing, product listing bullets/stock closers/closing benefit, dry-voice samples, and core rules for units, pronouns and invented metaphors. `SKILL.md` also routes shop listings, commit messages and detector-evasion requests to the skill.
- Regression coverage in eval cases for winner-style wording: `[Vv]olunteers`, "larger than 25 MB", translated subscribe piles and the Indonesian slang-keep judge.

### Changed
- CI workflow runs Linux (Node 20, 22, 26) and Windows (Node 24) on every push, and moves macOS (Node 24, `macos-15`) to a manual `workflow_dispatch` job after GitHub-hosted macOS runner capacity cancellations queued jobs for 15 minutes (actions/runner#4833).
- Roadmap, audit, FAQ, MCP docs, architecture and benchmarks updated; all six READMEs keep the detector matrix and current test counts.

## [0.19.0] — 2026-12-29

### Added
- Qualifier, bound, percentage, date and modality locks in `facts.mjs` and `check.mjs` for English, Indonesian and Mandarin: `at least`, `at most`, `up to`, `fastest`, `slowest`, `average`, `around`, `roughly`, `exact`, `only`, `must`, `should`, `recommended`; `minimal`, `maksimal`, `hingga`, `paling cepat`, `paling lambat`, `rata-rata`, `sekitar`, `hanya`, `wajib`, `disarankan`; `至少`, `最多`, `最快`, `最慢`, `平均`, `约`, `大约`, `只需`, `必须`, `建议`. Dropped or altered bounds, softened duties and shifted dates are reported, and exact percentages turned into approximations are flagged.
- Regression tests for best-case timings rewritten as guarantees (`3 times, fastest 8s` to `only needs 8s`), exact percentages softened, shifted dates and flattened obligations in all three languages.
- 22 new Mandarin rules (33 total, still beta), covering stock transitions, connector piles, hollow corporate nouns, AI disclaimers, hedge stacks, vague fillers, hollow importance claims, action slogans, video bait, "have you ever" openers, vague sources, overpromises, assistant preambles, bold-label bullets, parallel piles, imagined scenarios, era openings, preachy tone, list announcements, officialese verbs, trend openings and stock metaphors. `tests/zh.test.mjs` adds 12 focused before/after drafts that check the new rules and keep numbers, dates, links and qualifiers intact.
- Multi-file batch mode for `check.mjs`: three or more files get one report per file, per-file code mode, a JSON array with `--json`, and `--fail-on` exits 2 if any scored file reaches the threshold.
- 61 behaviour cases (29 English, 29 Indonesian, 3 Chinese beta) covering slang and abbreviations (keep slang, raise register, ambiguous forms) and `content/script`, `formal/speech` and `docs/guide`.
- `examples/brand-voice-template.md` and a no-Node copy-paste onboarding block near the top of all six READMEs; three structural before/after examples showing reordered flow with facts and qualifiers noted; a workflow-kit link to `content-agent-kit` ("the workflow kit for not-just-x") in all six READMEs.

### Fixed
- Dates are extracted and compared explicitly, so `4 May` to `4 June` is reported as a date change and the month May is no longer misread as a hedge.

### Changed
- Rules number 131 (19 shared, 44 English, 35 Indonesian, 33 Mandarin); Mandarin remains beta with no corpus. The suite has 241 tests; architecture, benchmarks, FAQ, MCP docs, roadmap, audit, banners and social preview are updated.
- `docs/MODELS.md` and all six READMEs label the completed 46-case behaviour matrix and note that the 61-case rerun is pending; no new benchmark numbers are claimed.
- Issue templates list Mandarin Chinese (beta) and an other/new language option; repository labels now include `rule`, `false-positive`, `domain` and `data`.

## [0.18.0] — 2026-12-29

### Added
- `lang` option on MCP `score_text` and `check_edit` and on the GitHub Action (`lang` input, `INPUT_LANG`, `--lang`) to force `en`, `id` or `zh`; action and MCP docs updated.
- Zero-dependency benchmark `tools/bench.mjs` (`npm run bench`) on 100k-word English, Indonesian, Mandarin and code inputs plus adversarial whitespace and Markdown cases.
- `skills/not-just-x/scripts/cli.mjs` with `isMain`, and `tests/cli.test.mjs` covering CLI entry points reached through a symlinked folder.
- Regression test for consecutive boundary matches and long whitespace in rule tests; the suite now has 212 tests.

### Fixed
- `slop.mjs`, `facts.mjs`, `paper.mjs`, `route.mjs`, `voice.mjs`, `update.mjs` and the MCP server now run when started through a symlinked folder instead of silently printing nothing.
- Removed unbounded lookbehinds from six boundary rules (`en-self-answer`, `en-held-back`, `en-quick-question`, `id-jujur-opener`, `id-casual-lesson`, `id-quick-question`); long Markdown whitespace in the benchmark dropped from about 12 seconds to 0.2 seconds.
- Slop findings line lookup now uses a precomputed newline index instead of slicing and splitting the source for every finding.

### Changed
- All six READMEs, roadmap and audit updated for 0.18.0.

## [0.17.0] — 2026-12-29

### Added
- Zero-dependency lint `tools/lint.mjs` (also `npm run lint` and a CI step): checks Node syntax for every script, JSON and JSONL parsing and replacement characters, version consistency across package, plugin, citation, VERSION, MCP server, issue template, action docs and README badges, provider and gateway names in public docs, and README em dashes and dash-bullet lists.
- The link checker now walks all Markdown under `docs/` recursively.
- `tests/lint.test.mjs` validates the lint command; the suite now has 206 tests.

### Changed
- Roadmap and audit updated to mark the lint and CI data-validation items done.

## [0.16.0] — 2026-12-29

### Added
- `.notjustx.json` config for `check.mjs` and `slop.mjs`: the nearest file in the working directory or a parent sets `mode`, `lang` and `failOn`; CLI flags override it, and unknown keys, invalid values or invalid JSON exit with code 1.
- `--stdin` for `check.mjs` and `slop.mjs`, and `--lang en|id|zh` to force a language instead of auto-detecting it. `slop.mjs` keeps `-` as stdin.
- Tests for stdin, forced language, config precedence and config errors; the suite now has 205 tests.

### Changed
- All six READMEs document the new flags and config; architecture, roadmap and audit updated.

## [0.15.0] — 2026-12-29

### Added
- Eight new practice tasks in `evals/compare/practice/` for English and Indonesian: short video scripts, casual chat shorthand, formal welcome or farewell remarks, and help center guides. They extend tuning coverage for the `content/script`, `formal/speech` and `docs/guide` sub-mediums and for the new slang and abbreviation reference.
- The evaluation test now verifies that every practice task loads and that the new task ids are present; the suite remains at 203 tests.

### Changed
- Roadmap and audit updated: practice-task coverage is done; behaviour cases, reruns and the fresh official comparison remain next.

## [0.14.0] — 2026-12-29

### Changed
- README presentation pass across English, Indonesian, Malay, Spanish, Japanese and Chinese: a `Proof at a glance` table with existing evidence and labels, a start CTA above the demo, a three-pillar capability table and a toolbox table for scripts, MCP server and GitHub Action. Section hierarchy is tighter while the facts, caveats and limits stay unchanged.
- Roadmap and audit updated to mark the README positioning pass complete; no new performance claims were added.

## [0.13.0] — 2026-12-29

### Added
- Shared language reference `references/language/slang-abbreviations.md`: keep the writer's slang, never add slang, expand chat spelling only for a higher register or outside reader, contractions, acronym and initialism rules, ambiguous abbreviations, units, titles and identifiers, Mandarin internet shorthand, plus English and Indonesian tables and examples.
- Full repository audit `docs/AUDIT.md` with findings, evidence and a revised development plan in `docs/ROADMAP.md`, including evaluation coverage, data gaps, detector GPU run and CLI priorities.

### Changed
- Manifest shared entries, `SKILL.md` language routing, `register.md` cross-link, six README language-file lists and reference tests updated. The suite remains at 203 tests.

## [0.12.0] — 2026-12-29

### Added
- Composite GitHub Action (`action.yml`, `tools/action.mjs`, docs in `docs/ACTION.md`): checks changed docs, UI strings and prose, or explicit files and globs, with `files`, `mode` and `fail-on` inputs. It writes GitHub annotations and a job summary, stays zero-dependency, and also works as a local pre-commit helper.
- `tests/action.test.mjs`: validates the action metadata and helper behaviour for files, globs, environment inputs, summaries and exit codes; the suite now has 203 tests.

### Changed
- All six READMEs link to `docs/ACTION.md`; architecture and roadmap updated for the action and pre-commit integration.

## [0.11.0] — 2026-12-29

### Added
- `--fail-on <0..100>` for `check.mjs` and `slop.mjs`: output is unchanged, and the process exits with code 2 when a scored text reaches the threshold, for CI and pre-commit use. Invalid values exit 1. Documented in all six READMEs; one test added (201 tests).

### Changed
- Roadmap refresh: official comparison and practice-isolation items marked done, detector backlog and CLI status reflect the desklib CPU rerun and `--fail-on`, and the MCP tool list includes `route_text`.

## [0.10.0] — 2026-12-29

### Added
- `docs/guide` sub-medium (11 domains, 39 sub-mediums): task-focused how-to guides, tutorials, help center and knowledge base articles. Covers prerequisites before the step they affect, numbered single-action steps, exact UI labels and commands, a success check, troubleshooting next to the likely error, and no invented screens or limits, with an Indonesian example. Docs core, `SKILL.md` routing, manifest aliases, all six README tables, architecture and roadmap updated.

### Changed
- Guide aliases use compound Indonesian phrases (`panduan cara`, `panduan pengguna`) and tutorials stay separate from video scripts; tests cover guide routing, caption disambiguation and tutorial/script disambiguation.

## [0.9.0] — 2026-12-29

### Added
- `formal/speech` sub-medium (11 domains, 38 sub-mediums): farewell and welcome remarks, opening or closing speeches, wedding toasts, formal MC scripts. Coverage includes spoken cadence, required protocol openings and closings, concrete tributes instead of adjective stacks, stage cues in square brackets, and no invented guests or memories, with an Indonesian example. Formal core, `SKILL.md` routing, manifest aliases, all six README tables, architecture and roadmap updated.

### Changed
- Router `subs` now ranks only sub-mediums of the top domain, so CLI and MCP suggestions always match `chosen`. Speech aliases avoid generic `acara`, `opening` and `closing` tokens that could hijack caption requests. Tests cover speech routing, caption disambiguation and router consistency.

## [0.8.1] — 2026-12-29

### Changed
- Detector rerun: desklib rescored all 96 English texts of the 28 December held-out comparison on CPU. The share above the 5% threshold fell from 41.7% to 8.3% with not-just-x (plain prompt 25.0%; other skill arms 8.3% to 16.7%; 4 of 12 pairs crossed down, none up; exact McNemar p=0.125; median score change -4.14, 95% interval -5.57 to -2.83). Larger detectors still need a GPU; the earlier Claude Code comparison remains the reference for them. Detector docs, benchmarks and all six README detector sections updated.

## [0.8.0] — 2026-12-29

### Added
- `data/texts/talk-id-recent.jsonl`: 343 curated Indonesian human discussion comments from 2022 to 2026 (CC-BY-SA-4.0), from the Bahasa, Teknis and Lain-lain Warung Kopi archives on Indonesian Wikipedia. Fetch with `node tools/fetch-data.mjs talk-id-recent`; signatures, pings, handles, personal disputes and sensitive topics are filtered out, and each row links to its revision.
- Data test for the recent discussion rows (privacy, markup, licence and schema).

### Changed
- Weights refitted on 1,751 shareable human Indonesian texts: held-out AUC 0.920 (was 0.919) for Indonesian and 0.795 for English. Data docs, datasets page, roadmap, benchmarks and all six READMEs updated; the suite now has 200 tests.

## [0.7.0] — 2026-12-29

### Added
- `content/script` sub-medium (11 domains, 37 sub-mediums): short-form and YouTube scripts, podcast intros and outros, voiceovers and explainer narration. Checks cover read-aloud lines, spoken contractions and particles, bracketed visual and sound cues, sponsor disclosures, one plain ask, and a before/after example. Content core, `SKILL.md` routing, manifest aliases and all six README medium tables updated.

### Changed
- Router `chosen` now pairs the top domain with its own best sub-medium, and manifest aliases separate video-script requests from captions for TikTok or YouTube and from code work on scripts. Reference test allows up to five sub-mediums under one core.
- Practice-review tuning: profile guidance leaves a plain "I enjoy A and B" sentence alone and turns stacked formal wishes into one plain want; shop listings keep the closing action to one line without restating a price, distance or promise from the body, and keep the direct answer to an opening question.

## [0.6.0] — 2026-12-29

### Changed
- Skill quality pass after the official comparison (official peer and detector numbers remain from the previous run; a new held-out comparison is needed to measure the gain): stock closers and template CTAs go (READMEs, product listings, emails, newsletters), time/tense stays ("a decision to withdraw" is not "has withdrawn"), academic prose keeps topic sentences/quantifiers/formal verbs and avoids generic closing tails, and ready-to-use/check-only text is not retold.

## [0.5.3] — 2026-12-29

### Fixed
- Medium and Core merged into one column in the single README medium table: the medium name links to its core, followed by Status and Sub-mediums. One core can serve several listed sub-mediums; add sub-mediums under an existing core first.

## [0.5.2] — 2026-12-29

### Fixed
- README medium section merged into one table per language: Medium, Status, Core, Sub-mediums. This replaces the two separate medium tables so existing domains keep one core and new work adds sub-mediums under them first.

## [0.5.1] — 2026-12-29

### Added
- All six READMEs now show the core + 36 sub-medium reference map and an evaluation overview table (197 tests, trigger, behaviour, peer comparison, detector status, model matrix, experiments).
- Added `data/texts/karya-id-spoken.jsonl`: 29 curated Indonesian human spoken transcripts from the public Karya Bahasa Indonesia Spontaneous Speech sample (CC-BY-4.0), speaker IDs and audio excluded; weights refitted, ID AUC stays 0.919, EN 0.795. The written casual Indonesian gap remains open.
- `docs/RELEASE_CHECKLIST.md` for version, root-file, README and GitHub metadata updates; `docs/BRAND.md` for logo, palette and public-file voice rules; candidate data sources documented in `docs/DATASETS.md`; `npm run route`.

## [0.5.0] — 2026-12-28

### Added
- Optional reference routing helper `skills/not-just-x/scripts/route.mjs` (zero dependencies, BM25 over `references/manifest.json` titles, `Use when`, aliases and bodies; `--json`, `--draft`, `--top`; reports `needsReview`, `checkOnly`, `registerOnly`). Bilingual routing vocabulary now lives in `manifest.json` `aliases`.
- `experiments/` with reproducible classifier and reference-retrieval experiments, scripts and results. Retrieval was applied as the optional router; the classifier stays an experiment because genre and source confounds make it unreliable as an authorship detector.
- Root README structure updated in all six languages (agents, experiments, tools), script examples include `route.mjs`, and data evidence notes the core + sub-medium layout and 190+ tests.

### Fixed
- `[Rr]elawan` keep pattern in the newsletter passives case; skill guidance for feedback with empty praise, concrete next steps, quotation spelling and formal notice passives.

## [0.4.0] — 2026-12-28

### Added
- Reference architecture with a universal core and sub-mediums: `references/core.md`, `references/language/`, `references/mediums/<domain>/core.md` and 36 sub-medium files for the 11 domains, all indexed by `references/manifest.json`; `SKILL.md` routes through core, domain core and the matching sub file. `tests/references.test.mjs` and recursive `tools/links.mjs` check the tree.
- Update mechanism for users: `skills/not-just-x/VERSION`, `skills/not-just-x/scripts/update.mjs` (`--version`, `--check` by default, `--apply`, `--json`), `npm run update`, and README/FAQ instructions for Claude Code marketplace auto-update and copied folders. Only this script and `paper.mjs --lookup` use the network.
- New loop logo (option 2A): `docs/assets/logo.svg` / `.png`, `logo-mark.svg` / `.png`, `.claude-plugin/icon.png`, and the banner and social preview now show the mark and "English + Indonesian + Mandarin".
- Official comparison on the new held-out drafts published in `evals/compare/RESULTS.md`: 24 tasks, seven English and nine Indonesian arms, editor and judge `deepseek/deepseek-v4.1-flash-1214`, three readings. `not-just-x` had mean rank 4.3 of 7 in English and 4.6 of 9 in Indonesian, keeping 100% / 99% of listed facts.
- Thread and newsletter passives guidance, Indonesian empty-praise row and quote-spelling protection in the skill references; `[Rr]elawan` pattern fix in the newsletter case.
- Mandarin Chinese support: `references/language/chinese.md`, 11 Mandarin rules (`rules/zh.mjs`), Han script detection and sentence splitting, `README.zh.md` and language switchers across all six READMEs.
- Rule total is now 109: 19 shared, 44 English, 35 Indonesian and 11 Mandarin Chinese.
- OpenCode runner for the behaviour and trigger evaluations (`evals/run.mjs`): uses the default model from `opencode.json` for edits and grading, keeps per-case results for resuming, and accepts `--model`, `--judge`, `--name`, `--no-baseline`. `--runner claude` keeps the `claude plugin eval` path.
- `petergyang/no-ai-slop` (MIT, 1.0.6) added to `evals/compare/peers.json` with a pinned commit and a row in the comparison README.
- Comparison judge now asks for three readings (an order, its reverse, and a mixed order) and `report.mjs` reports pairwise agreement across readings; the published `RESULTS.md` reports that agreement.
- Fresh held-out comparison tasks: 12 English and 12 Indonesian drafts replace the previous official set, which moved to `practice/` (48 practice drafts total). Two clean texts come from the held-out part of the data split.
- New branding line in all six READMEs and the FAQ: "You don't need a frontier model to avoid AI slop or write like a person."
- `.github/repo-meta.json` plus `npm run meta` / `meta:check` (`tools/repo-meta.mjs`) to keep the GitHub About description and topics (now mentioning Mandarin and Chinese) in sync, with a test.
- `docs/MODELS.md`: first trigger and behaviour matrix across Claude Code (`claude-sonnet-5-6`) and OpenCode (`deepseek-v4.1-flash-1214`, `kimi-k3`, `deepseek-v4-pro`, `flint-v1.1`, `particle-1`, `intellect-4`).

### Changed
- README results tables, `docs/BENCHMARKS.md` and comparison docs updated for the new official run; detector numbers are labelled as the earlier Claude Code comparison until the detector rerun is done. Public docs name models and harnesses only, not providers.
- Education feedback, formal notices and Indonesian guidance tightened: stock praise is filler, feedback without a passage needs an actionable next step, quotations keep spoken spelling, and formal English notices use active verbs and plain thanks.

### Fixed
- Tightened the `SKILL.md` trigger description: it no longer opens with an absolute load instruction, and it names concrete exclusions (statistical-test questions, scheduling or posting plans, Word-to-PDF conversion, code and regexes that only have to work). Tested with the OpenCode default model: trigger suite 16/20 to 20/20; `claude-sonnet-5-6` stayed at 20/20 before the change.
- Behaviour case fixes: `marketplace-en` pattern casing, `ux-error-id` wording, `prompt-tighten-en` judge wording, error-message judge wordings, and removed semantic `drop` patterns from `data-causal-en/id` that failed on honest negations ("doesn't prove...", "belum membuktikan...").
- OpenCode judge parser now accepts numeric or positional check ids, misspelled ids and object-shaped check maps, so a readable judgement is not thrown away as "no usable answer".

## [0.3.0] — 2026-12-28

### Changed
- README rewritten as short paragraphs and tables, with no dash-bullet lists and no em dashes; generated chart/diagram SVGs removed from the page.
- Visual assets reduced to the banner, social preview and a real terminal capture (`docs/assets/demo.png`).

### Removed
- Generated card demo, bar charts, architecture diagram and coverage map SVGs; benchmark numbers now live in Markdown tables.

### Added
- Multilingual README: English `README.md`, Bahasa Indonesia `README.id.md`, Bahasa Melayu `README.ms.md`, Español `README.es.md` and Japanese `README.ja.md`, all with a language switcher.
- `tools/links.mjs` to check local links, images, encoding and README switchers; wired into CI.
- Zero-dependency MCP server (`tools/mcp-server.mjs`, `npm run mcp`) with `score_text`, `check_edit`, `facts_diff`, `voice_profile` and `paper_check`, plus tests and `docs/MCP.md`.
- `social-data-curator` subagent (`agents/social-data-curator.md`) and `tools/social-curate.mjs` for collecting and curating licence-clear social media texts, with `docs/DATASETS.md` and tests.
- IndoNLU reviews expanded to 800 curated human Indonesian texts (`tools/curate-indonlu.mjs`); Indonesian held-out AUC 0.919.
- Three medium rules for data, education and formal; `data`/`education`/`formal` modes; data validation, MCP, link and curation tests (165 tests total).
- Accepted fact wordings (`::`) on every practice task so a word search can verify facts before the judge is asked.
- Hardening sections and second-pass checklists for Content, Product, Career, Academic and Code references (captions/threads/newsletters, marketplace vs own page, ATS/profile/privacy, Indonesian academic register, API/CLI/test/migration/review writing).
- 10 new bilingual behaviour cases: UI error messages, profile preservation, marketplace listings, code error messages, newsletter passives.
- `check.mjs --json` structured output and a test for it.
- Beta medium references: `ux.md` (UI/UX and conversational microcopy), `docs.md` (technical docs, API reference, ADRs, runbooks, postmortems, changelogs), `prompt.md` (system prompts, agent/tool instructions, RAG, structured outputs), `data.md` (dashboard summaries, chart captions, metric stories, data dictionaries), `education.md` (feedback, rubrics, lesson plans, explanations, quiz items) and `formal.md` (surat resmi, announcements, SOPs, policies), plus bilingual behaviour cases.
- Three deterministic medium rules (`ux-vague-error`, `ux-generic-retry`, `prompt-boilerplate`) and new modes `ux`, `docs`, `prompt` for `slop.mjs`/`check.mjs`.
- Six beta practice tasks for UI/UX, Docs and Prompts (English and Indonesian) with accepted fact wordings.

## [0.2.0] — 2026-12-28

### Changed
- Repositioned from "writing skill" to **anti-slop & humanizer skill for every medium**, in English and Indonesian.
- New README with badges, before/after demo, benchmark and detector charts, architecture diagram, coverage map and roadmap.
- Added medium coverage map: Content, Product, Career, Academic, Code are ready; UI/UX, Docs and Prompts are next; Data, Education and Formal are planned.
- Skill frontmatter, plugin metadata and marketplace description updated with broader trigger phrases and keywords.
- Evaluation runner uses the default model from OpenCode's config (same model for editor and judge), with no role routing.
- Practice iterations improved the core skill: keep the writer's lines, preference sentences, jokes, sign-offs, paragraph breaks and vivid wording; preserve fact verbs and seller promises; rewrite stiff sentences instead of copying them; avoid Markdown labels in marketplace listings.

### Added
- `docs/assets/` visual system generated by `tools/visuals.mjs` from `docs/assets/data/benchmarks.json`.
- `docs/ROADMAP.md`, `docs/ARCHITECTURE.md`, `docs/BENCHMARKS.md`, `docs/FAQ.md`.
- `CONTRIBUTING.md`, `SECURITY.md`, `CITATION.cff`, `package.json` with zero-dependency scripts, issue templates and PR template.
- Curated `data/texts/indonlu-id.jsonl`: 280 human Indonesian product/service reviews from IndoNLU (MIT), filtered for privacy and safety.
- Practice comparison harness: `evals/compare` with OpenCode default-model support and fact-checked blind judging.

### Fixed
- Contradictions in English guidance about performed candour, relaxed tags and one-beat paragraphs.
- Indonesian guidance no longer turns two adjacent facts into cause and effect by adding connectors.
- Marketplace listing guidance keeps grouped lists and removes Markdown asterisks.
- `not-just-x` weights refit after adding Indonesian reviews (held-out AUC 0.909 → 0.913 ID).

## [0.1.0] — 2026-12-27
- First public release: skill with 5 domains, 92 rules, scripts, data, tests, comparison with peer skills and detector benchmark.
