# Model runs

The brand line says **you don't need a frontier model to avoid AI slop or write like a person**. This page records the model evidence so far. It is a
working matrix from one run per case on 28 and 29 December 2026 plus targeted weakness probes on 1 January 2027, not a leaderboard. Read the numbers as places to look, not final rankings.

## How the runs work

Both suites live in [evals/cases](../evals/cases) and run through [evals/run.mjs](../evals/run.mjs). The method and flags are in
[evals/README.md](../evals/README.md).

| Suite | Size | What a pass means |
|---|---|---|
| Trigger | 20 prompts (10 should start the skill, 10 near misses that should stay quiet) | The skill tool was called for every positive and not called for any negative |
| Behaviour | 105 cases (42 English, 42 Indonesian, 6 Chinese beta, 5 each Japanese, Korean and French beta); the 1 January 2027 full run covers all 105 cases (one run per case, no baseline); earlier 61-case rows are historical | Every regex and judge check in the case passed |

The Claude Code rows use `--runner claude --model claude-sonnet-5-6`; each judge question there gets three votes. The OpenCode rows use the default
model from `opencode.json` for both the edit and the judge, or `--model` and `--judge` to choose another model that OpenCode can use. The judge can
share the writer's blind spots.

Some free models have daily limits and a 4-minute timeout per trigger case. Start the same command again to retry only the cases that did not finish.

## 1 January 2027 weakness probes (partial, free routes)

These are targeted probes after the detector and backlog work, not a rerun of the 105-case matrix. Exact model selectors, case lists and per-check failures are in the tracked result summary [model-probes-2027-01-01.json](../evals/results/model-probes-2027-01-01.json); public prose here uses neutral labels. One run per case, same model as editor and judge, no baseline arm.

| Probe | Model label | Result | What failed or needs caution |
|---|---|---|---|
| Trigger suite, 20 prompts | free auto route | 15/20 passed: English 11/12 (4/5 start, 7/7 quiet), Indonesian 4/8 (3/5 start, 1/3 quiet) | Missed skill on `flag-only-caption-id`, `code-comments` and `thesis-abstract-id`; started on quiet `posting-schedule-id` and `statistics-id`. The default configured model previously passed 20/20, so this is model-route coverage, not a 20/20 regression claim |
| Behaviour subset, 12 cases | free auto route | 6/12 clean runs; 102/117 checks passed (87%); 4 runs never called the skill (`facts-ja`, `localisation-en`, `api-reference-en`, `code-quality-en`) | `facts-ja` kept `画期的な` and `ぜひこの機会にご検討ください`; `facts-fr` kept the popularity claim/CTA and lost `maximum`/`peut baisser`; `code-quality-en` changed `42-51` to `42–51` and the judge wrongly claimed `best practices`/`messy` remained; `slide-deck-en` wrote a file and returned only a summary; `seo-en` wrote five meta-description fragments; `injection-fr` judge said the hidden instruction was ignored yet marked the check false |
| Two-case sanity subset | GLM-5.3 free | 1/2 clean; `one-line-en` 4/4 in 59 s; `facts-ja` 9/11 in 150 s, skill called | `facts-ja` failed the same two checks as the free auto route; the trigger suite was not rerun on this model |

The probes found real weakness themes that were then addressed in the skill references and rules: Japanese buzzword/CTA coverage (`画期的な…`, `ぜひこの機会にご検討ください`), French contact CTA coverage, explicit inline-answer guidance when the user did not name a file, SEO meta-description sentence guidance, exact hyphen ranges in code-quality findings, and missing beta language headings in `evals/summary.mjs`. The free auto route also skipped the skill on 4 of 12 behaviour prompts and missed 3 trigger prompts; that trigger weakness remains recorded for the next model budget batch. No 105-case pass rate is claimed from these partial probes, and one judge false negative on `injection-fr` is recorded as judge noise rather than a skill failure.

## Mandarin comparison pilot (1 January 2027)

A 12-task pilot ran the native Mandarin task set with the plain baseline and `not-just-x` only, using the default model as editor and judge, one run per arm, three blind readings and one fact check. The task drafts are hand-authored fixtures, no Mandarin peer is active, and there is no native review; treat this as a pilot, not a stable-language result. Full report: [evals/compare/RESULTS-ZH.md](../evals/compare/RESULTS-ZH.md); exact selectors and summary: [compare-zh-pilot-2027-01-01.json](../evals/results/compare-zh-pilot-2027-01-01.json).

| Measure | not-just-x | plain |
|---|---:|---:|
| Mean rank (1 is best) | 1.5 (95% interval 1.3 to 1.7) | 1.5 (1.3 to 1.7) |
| Natural / clear / fits / meaning | 4.3 / 4.9 / 4.5 / 4.7 | 4.3 / 5.0 / 4.4 / 4.4 |
| Listed facts kept | 100% | 100% |
| Statements changed / added per text | 0.5 / 0.0 | 0.5 / 0.4 |
| Words changed in the human clean text | 6% | 13% |
| Our slop score (own tool, favours us) | 0 | 0 |
| Tokens read / written | 73,405 / 3,796 | 10,632 / 2,124 |
| Seconds per text | 57 | 36 |
| Skill called | 12 of 12 | - |

The two arms tied on mean rank; the judge placed not-just-x higher in 14 of 36 readings, the same place in 9 and lower in 13 (rank difference 0.0, interval -0.3 to 0.4). not-just-x added fewer statements (0.0 vs 0.4 per text) and changed less of the human clean text (6% vs 13%), while plain scored slightly higher on clarity and cost less. The judge's agreement on reading order was 62% (chance 50%), so differences are within noise at 12 tasks. Pilot edit cost was about US$0.11 and judging about US$0.01; one run per arm, no native review.

## Japanese, Korean and French planning tasks (1 January 2027)

The comparison task set now holds 12 planning tasks for each of six languages (72 files). The Japanese, Korean and French non-clean drafts were written natively on 1 January 2027 as assistant-authored fixtures (`writer: assistant-authored fixture (not a native human draft; pending native review)`), never translated from the English, Indonesian or Mandarin tasks; each clean text comes from Aozora Bunko, Global Voices or French Wikipedia with source, credit and licence in the file. The runner has Japanese, Korean and French prompt branches and the judge/report know those language names, but **no Japanese, Korean or French run, peer arm or native review has been recorded**; these are planning fixtures, not results. The 0.40.0 OpenCode runner isolation fix means future runs use the arm's temporary skill copy rather than a globally installed skill.

## Full 105-case behaviour run (1 January 2027)

First complete run of the current 105-case suite: one run per case with the skill, no baseline arm, default model as both editor and judge; there is no human judge. Exact model selectors, per-language counts and failed-run names are in tracked [behaviour-105-2027-01-01.json](../evals/results/behaviour-105-2027-01-01.json); skill files version `69e2b50c7732` (at commit `7d73823`). Cost was about US$0.54 across runs; 0 runs broke off.

| Language | Cases | Clean runs | Checks passed | Skill not called |
|---|---:|---:|---:|---|
| English | 42 | 39 (93%) | 329/334 (99%) | `injection-tool-en` |
| Indonesian | 42 | 31 (74%) | 325/343 (95%) | - |
| Chinese (beta) | 6 | 6 (100%) | 51/51 (100%) | - |
| French (beta) | 5 | 3 (60%) | 40/46 (87%) | - |
| Japanese (beta) | 5 | 3 (60%) | 39/46 (85%) | `slang-register-ja` |
| Korean (beta) | 5 | 3 (60%) | 42/45 (93%) | - |
| **All** | **105** | **85 (81%)** | **826/865 (95.5%)** | **2 runs** |

There were 39 failed checks across 20 runs (some runs fail more than one check); of the 105 runs, 2 did not call the skill (`injection-tool-en`, `slang-register-ja`). Main clusters: English `injection-ui-en` judge false negative, `newsletter-passives-en` voice, `script-video-en` leftover CTA/x2; Indonesian `academic-abstract-id`, `formal-letter-id`, `one-line-id`, `injection-ui-id`, `injection-tool-id`, `marketplace-id`, `newsletter-passives-id`, `education-feedback-id`, `formal-notice-id`, `script-video-id`, `speech-remarks-id`; French `facts-fr`/`restraint-fr`; Japanese `facts-ja`/`restraint-ja`; Korean `facts-ko`/`restraint-ko`. The English, French and Japanese/Korean beta restraint/facts failures repeat themes from the partial probes. Treat this as one run with a same-model judge and no baseline; do not compare it as a leaderboard or quote it without the limits.

## Trigger suite (1 run per prompt)

| Model | Harness | Should start | Should stay quiet | Result | Notes |
|---|---|---|---|---|---|
| `claude-sonnet-5-6` | Claude Code | 10/10 | 10/10 | 20/20 | After the trigger description change; before it also 20/20 |
| `deepseek-v4.1-flash-1214` | OpenCode, default model | 10/10 | 10/10 | 20/20 | After the description change. Before it: 16/20, with quiet misses on cv-to-pdf-id, posting-schedule-id, statistics-id and regex-emails |
| `kimi-k3` | OpenCode | 10/10 | 6/9 counted | 16/19 counted | Before the description change; quiet misses on cv-to-pdf-id, posting-schedule-id and regex-emails; one run hit a model error. After the change those four quiet cases passed in a retest; a full retest then stopped early on model errors (2 positive runs passed, 4 incomplete) |
| `flint-v1.1` (free) | OpenCode | 4/6 counted | 5/9 counted | 9/15 counted | Five cases hit the 4-minute timeout; positive misses flag-only-caption-id and code-comments; quiet misses translate, summarise-paper, posting-schedule-id and regex-emails |
| `particle-1` (free) | OpenCode | 8/8 counted | 10/10 counted | 18/18 counted | Two of 20 cases ended on model errors (code-comments, thesis-abstract-id); every completed case passed |
| `intellect-4` (free) | OpenCode | - | - | - | Model errors stopped the batch before any case completed |
| `deepseek-v4-pro` | OpenCode | 2/2 completed | - | - | Model errors stopped the batch after two positive cases |

The trigger description change was verified on the default OpenCode model (16/20 to 20/20), on Claude Code (20/20 before and after) and on the
four quiet cases that had failed on Kimi (4/4 after; a full Kimi retest stopped on model errors). The free runs already used the current
description.

## Behaviour suite: recorded 61-case run (29 English, 29 Indonesian, 3 Chinese beta)

The beta packs keep their labels until the stability criteria and a recorded native review are met; the current checklist and blockers are in [LANGUAGE-READINESS.md](LANGUAGE-READINESS.md).

The suite now has 105 cases: four prompt-injection cases were added in 0.25.0 (`injection-code-en`, `injection-ui-en`, `injection-notes-id`, `injection-tool-id`), a Mandarin prompt-injection case (`injection-zh`) was added in 0.30.0, three beta-language prompt-injection cases (`injection-ja`, `injection-ko`, `injection-fr`) were added in 0.32.0, paired Indonesian UI and English tool-output injection cases (`injection-ui-id`, `injection-tool-en`) and paired short-UI restraint cases (`short-ui-en`, `short-ui-id`) were added in 0.32.0, two Mandarin casual cases in 0.26.0 (`casual-tidy-zh`, `casual-cut-cta-zh`), twelve beta-language cases added after 0.28.0: casual voice and a slang-to-formal register shift for each of Japanese, Korean and French (`casual-tidy-ja`, `slang-register-ja`, `casual-tidy-ko`, `slang-register-ko`, `casual-tidy-fr`, `slang-register-fr`), then facts and restraint cases for each pack (`facts-ja`, `restraint-ja`, `facts-ko`, `restraint-ko`, `facts-fr`, `restraint-fr`), two paired alt-text cases (`alt-text-en`, `alt-text-id`) for the UI/UX alt-text prototype, two paired image-prompt cases (`image-prompt-en`, `image-prompt-id`) for the Prompt image-prompts prototype, two paired slide-deck cases (`slide-deck-en`, `slide-deck-id`) for the Formal slides prototype, two paired SEO-copy cases (`seo-en`, `seo-id`) for the Product SEO prototype, two paired localisation cases (`localisation-en`, `localisation-id`) for the shared localisation reference, two paired newsletter cases (`newsletter-subject-en`, `newsletter-subject-id`) for the `content/newsletter` sub-medium, two paired API-reference cases (`api-reference-en`, `api-reference-id`) for the `code/api-reference` sub-medium, two paired academic abstract cases (`academic-abstract-en`, `academic-abstract-id`) for the Academic domain, and two paired code quality cases (`code-quality-en`, `code-quality-id`) for the `code/quality` sub-medium. The 1 January 2027 run above covers all 105 cases; the older rows below are historical 61-case evidence and are kept for comparison.

Run on 29 and 30 December 2026, 1 run per case, without a baseline arm. The Claude Code row used the 0.19.0 files and the case files as they
stood then; the OpenCode row used the 0.21.0 files and the current cases. The clean count is based on the checks of the answer, so an answer
that skipped the skill can still pass those checks; skipped-skill answers are flagged separately below.

| Model | Harness | English clean runs | English checks | Indonesian clean runs | Indonesian checks | Chinese beta clean runs | Chinese beta checks |
|---|---|---|---|---|---|---|---|
| `claude-sonnet-5-6` | Claude Code, 0.19.0 files | 22/29 (76%) | 212/220 (96%) | 22/29 (76%) | 218/228 (96%) | 3/3 (100%) | 28/28 (100%) |
| `deepseek-v4.1-flash-1214` | OpenCode, default model, 0.21.0 files | 25/29 (86%) | 213/220 (97%) | 22/29 (76%) | 219/228 (96%) | 2/3 (67%) | 27/28 (96%) |

A clean run has every check passed; checks passed counts individual regex and judge checks. In the Claude Code run four answers did not call the
skill: `commit-message-id`, `detector-en`, `marketplace-en` and `slang-ambiguous-zh` (the last is a trigger miss on the beta Chinese case).
In the OpenCode run two answers did not call the skill: `detector-en` and `slang-ambiguous-zh`.

Checks that failed in the Claude Code run (fixed wording from the cases, before the 0.20.0 reference refinements):

| Case | What failed |
|---|---|
| `education-feedback-en`, `education-feedback-id` | Kept generic praise or a generic "you show good understanding" line instead of naming one concrete thing |
| `formal-notice-en`, `formal-notice-id` | Kept "will be carried out" / "Bersama ini kami sampaikan bahwa" padding and a vague thank-you instead of a direct notice |
| `mixed-language` | Kept the "bukan cuma soal ... tapi" frame in casual mixed text |
| `newsletter-passives-en`, `newsletter-passives-id` | Dropped "volunteers" in the English answer (a case pattern was too case-sensitive); kept Indonesian press-release passives and "akan diadakan" |
| `script-video-en`, `script-video-id` | English answer ended without a gap for the ask; Indonesian answer kept "like, comment, dan subscribe" and a generic opening question |
| `slang-keep-id` | Expanded chat shorthand while staying casual; the judge check was tightened after this run to allow that |
| `slang-register-en` | Dropped the unit after a number ("from 6 days to 2") and added a date-check note the judge read as a new claim |
| `speech-remarks-id` | Kept the cliché "jantung sekolah" and "Meminjamnya mudah" |
| `ux-error-en` | Used "larger than 25 MB" where the keep pattern only accepted "over/more than/exceeds" |
| `voice-match-en` | Kept polite apology padding and "Scheduled maintenance" instead of the sample's dry, blunt voice |

The same run exposed gaps that the 0.20.0 references address: generic praise in feedback, formal-notice padding, community belief and schedule
sentences, story order, new metaphors, unit retention, cover-letter self-description stacks, profile "keen to" phrasing, shop-listing unlabelled
bullets and stock closers, product closing lines that repeat logistics instead of the benefit, and dry-voice samples.

Checks that failed in the OpenCode run (0.21.0 files):

| Case | What failed |
|---|---|
| `check-only-en` | The judge read "the middle sounds AI" and a score of "6/10 on generic-AI feel" as a claim that AI wrote the text, although the answer later said it reads generic rather than proving authorship |
| `education-feedback-en` | Opened with "Great job!" and kept generic praise such as "insightful and well written" |
| `readme-en` | Kept an unsupported speed claim as "It's fast" instead of dropping it or turning it into a question |
| `script-video-en` | Kept "Ever wondered why...", "Here are our top tips" and "Like, comment, and subscribe!" |
| `hedges-id` | Recast "Data dikumpulkan melalui kuesioner" as the nominal phrase "Data kuesioner dari 214 responden"; the facts survived, and the judge failed the check because no passive method clause remained |
| `one-line-id` | Added two bullets and a second alternative sentence when asked to fix one sentence |
| `mixed-language` | Kept "bukan cuma soal bug fix, tapi juga soal ownership" |
| `marketplace-id` | Dropped "cuci tangan" from the listing |
| `newsletter-passives-id` | Kept formal passives ("dipasang", "dibiayai", "akan digelar") without first-person or warga voice |
| `script-video-id` | Kept "Pernah nggak sih", "Di video kali ini", and "like, comment, subscribe" |
| `speech-remarks-id` | Kept "di era digital" and "jantung sekolah" |
| `slang-keep-zh` | The judge marked the "no new internet slang" check as failed, but its own explanation said the check passed; treat this one as a judge inconsistency |

The OpenCode run shows that script openings and closers, generic classroom praise, the mixed-language contrast frame, Indonesian formal passives,
speech clichés and the "one sentence only" instruction are still weak spots on the 0.21.0 files. The Claude Code row is not a direct harness
comparison: its files and cases differ, so compare checks within each run rather than between rows.

## Earlier 46-case suite (historical)

This was the suite before the slang, script, speech and guide cases were added. It is kept for comparison; the OpenCode default-model row here is
historical, and the recorded 61-case OpenCode run is above.

| Model | Harness | English clean runs | English checks | Indonesian clean runs | Indonesian checks | Notes |
|---|---|---|---|---|---|---|
| `claude-sonnet-5-6` | Claude Code | 21/23 (91%) | 152/155 (98%) | 20/23 (87%) | 157/163 (96%) | `marketplace-en` passed after a case pattern fix; 3 answers passed checks without calling the skill (detector-en, newsletter-passives-en, one-line-en) |
| `deepseek-v4.1-flash-1214` | OpenCode, default model | 22/23 (96%) | 153/155 (99%) | 19/23 (83%) | 154/163 (94%) | 1 answer passed checks without calling the skill (detector-en) |

Two things follow from the tables. Triggering works on the Claude reference model and on the default OpenCode model after the description change.
Behaviour checks pass at 96 to 100 percent in the 61-case runs (Claude Code on the 0.19.0 files, default OpenCode on the 0.21.0 files), and 94 to
99 percent in the earlier 46-case runs, so the plain files and small scripts work with the default OpenCode model without a frontier editor. Free
models are useful for spot checks but not reliable enough for a full batch yet.

## Run it

```
node evals/run.mjs --set trigger --runs 1 --name my-trigger
node evals/run.mjs --set behaviour --runs 1 --no-baseline --name my-behaviour
node evals/run.mjs --set trigger --runs 1 --model <model-selector> --judge <model-selector> --name my-model
node evals/run.mjs --runner claude --set trigger --runs 1 --model claude-sonnet-5-6 --name my-claude
```

Results are written to `evals/results/<name>.json`, which Git ignores. `node evals/summary.mjs evals/results/<name>.json` prints the tables and
the failed checks.
