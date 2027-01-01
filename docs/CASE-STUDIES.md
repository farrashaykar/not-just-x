# Case studies: real texts, before and after

This page answers one question with files you can rerun: does not-just-x work on real text, and what happens to the facts? Each case is a licensed source text, a hand edit, a saved JSON result and the command that produces it. The scores are the deterministic `slop.mjs` score for the mode shown, the fact diff comes from `facts.mjs`, and the timings were measured once on the maintainer laptop (Windows, Node 26.15.1).

| Case | Language | Mode | Source and licence | Words | Slop score | Facts changed | Facts to check | Total time |
|---|---|---|---|---|---|---|---|---|
| [English product page](#english-product-page) | English | product (`listing`) | [HumanizerBench](https://huggingface.co/datasets/HumanizerBench/humanizerbench), model `gemini-3-8-flash`, CC-BY-4.0 | 183 to 88 | 99 to 0 | 0 | 0 | 196.8 ms |
| [Indonesian academic paragraph](#indonesian-academic-paragraph) | Indonesian | academic (`paper`) | `generated-id` corpus, model `claude-haiku-5-5`, CC0-1.0 | 207 to 149 | 93 to 0 | 0 | 1 | 216.0 ms |
| [Mandarin release note](#mandarin-release-note-beta-example) | Mandarin (beta) | general | Realistic example from the beta draft suite, MIT; beta corpus still narrow | 63 to 30 | 98 to 0 | 0 | 0 | 301.4 ms |

The JSON files next to the texts are `*.result.json`. Every number in the table comes from those files. `facts.mjs` reports two levels: `changed` means a value, name, date, quote, link or citation was altered or invented; `check` means a wording signal such as a removed qualifier or hedge that a person should confirm.

## English product page

- Before: [case-studies/en-ruler.before.md](case-studies/en-ruler.before.md), from [HumanizerBench](https://huggingface.co/datasets/HumanizerBench/humanizerbench) id `016f2e6e-4882-4799-92d8-7c50e4601986` (model `gemini-3-8-flash`, CC-BY-4.0).
- After: [case-studies/en-ruler.after.md](case-studies/en-ruler.after.md), edited by hand for this case.
- Result: [case-studies/en-ruler.result.json](case-studies/en-ruler.result.json).
- What the edit removed: 3 hits of `en-inflated-words`, 2 `triads`, and 1 each of `en-participle-tail`, `en-post-insight` and `even-rhythm`.
- Facts kept: the product name "Precision-Milled Stainless-Steel Ruler"; tempered stainless steel; corrosion and warping resistance; CNC-milled edges; imperial and metric graduations; laser-etched markings; satin-chrome glare resistance under studio lights and sunlight; true-zero edge; flush measurement against vertical surfaces; weight and slippage resistance on wood, paper, fabric and metal; built to last a lifetime.
- Fact diff: 0 changed, 0 to check.

The prose was mostly puff and three-part lists around a small set of real product claims. The edit kept every claim and put it in plain sentences.

Command:

```
node skills/not-just-x/scripts/repro.mjs docs/case-studies/en-ruler.before.md docs/case-studies/en-ruler.after.md --preset listing --lang en --json
```

## Indonesian academic paragraph

- Before: [case-studies/id-plastic.before.md](case-studies/id-plastic.before.md), from the `generated-id` corpus in this repository (prompt suite for eight genres, model `claude-haiku-5-5`, CC0-1.0).
- After: [case-studies/id-plastic.after.md](case-studies/id-plastic.after.md), edited by hand for this case.
- Result: [case-studies/id-plastic.result.json](case-studies/id-plastic.result.json).
- What the edit removed: `id-report-words`, `id-word-pairs` and 2 `triads`.
- Facts kept: plastic waste as an urgent problem in Indonesia; plastic is light, cheap and durable but slow to decompose and stays in the environment for hundreds of years; Indonesia is among the largest sources of ocean plastic waste; most waste comes from domestic and institutional activity; campuses are a significant source; academic activities, organisations, canteens and catering services produce single-use packaging, bottles and plastic cups daily; campuses shape young people's habits; current practice focuses on hauling and final disposal rather than reduction and sorting at source; sorting facilities and recycling are limited; participation is low; a campus study is still needed. The claim that campuses can become a model for the wider public is kept with the modal "dapat", not upgraded to a certainty.
- Fact diff: 0 changed, 1 to check. The check is `hanya, hingga`: the "tidak hanya ... tetapi juga" frame and the "mulai dari ... hingga" list were rewritten, so those two qualifier tokens no longer appear. No number, name, citation or polarity changed.

This is the case where a careless edit would drop the hedge or turn "dapat menjadi contoh" into "menjadi contoh". The fact guard left one flag for a person to confirm and no changed facts.

Command:

```
node skills/not-just-x/scripts/repro.mjs docs/case-studies/id-plastic.before.md docs/case-studies/id-plastic.after.md --preset paper --lang id --json
```

## Mandarin release note (beta example)

- Before: [case-studies/zh-app-release.before.md](case-studies/zh-app-release.before.md), a realistic release-note draft from the focused draft suite in `tests/zh.test.mjs` (MIT, written for this repository). The beta Mandarin corpus remains narrow, so this release-note example is not corpus evidence.
- After: [case-studies/zh-app-release.after.md](case-studies/zh-app-release.after.md), edited by hand for this case.
- Result: [case-studies/zh-app-release.result.json](case-studies/zh-app-release.result.json).
- What the edit removed: 2 hits of `zh-stock-metaphor`, and 1 each of `zh-buzzword-stack`, `zh-era-opening`, `zh-hollow-importance` and `zh-officialese-verbs`.
- Facts kept: version installer size 18 MB, Android 8 and above, PDF export 3 seconds faster, performance optimisation. The edit did not add a new feature claim or a new number.
- Fact diff: 0 changed, 0 to check.

Command:

```
node skills/not-just-x/scripts/repro.mjs docs/case-studies/zh-app-release.before.md docs/case-studies/zh-app-release.after.md --lang zh --json
```

## Run it on your own text

`repro.mjs` works on any text and writes the same fields as the saved results:

```
node skills/not-just-x/scripts/repro.mjs draft.md --json
node skills/not-just-x/scripts/repro.mjs before.md after.md --json --out my-case.json
node skills/not-just-x/scripts/repro.mjs before.md after.md --preset caption --only en-contrast-frame,en-inflated-words --json
```

For a single text you get the score, findings, `ruleHits` and timing. For a pair you also get the score delta, rules removed or added, unchanged sentence count, the full fact diff and stage timings. To list the rules that apply to a mode or preset first, run `node skills/not-just-x/scripts/slop.mjs --list-rules --preset paper --lang en`. Rule packs and presets are explained in [RULES.md](RULES.md).

## What these cases do not prove

- The source texts are real and licensed, but the edits were written by the maintainers of this repository. They show that the scripts and rules can produce these results, not that every writer or model will get the same edit.
- The slop score is our own rule detector. It is useful for a before/after comparison and is not a neutral quality measure. The official peer comparison uses a blind judge and is the place to look for quality claims.
- `facts.mjs` checks numbers, units, dates, names, quotes, links, citations, qualifiers, bounds, duties and hedges. It does not prove every sentence keeps its full meaning; read the diff.
- One text per language is a small sample. English and Indonesian readers can explore the full corpora in `data/texts/`; Mandarin now has 420 human and 311 machine texts (`hc3-zh`, `wiki-zh`, `news-zh`, `generated-zh`; held-out AUC 0.614) but remains beta without native review. Japanese, Korean and French now have a 200-human-row corpus each (Wikipedia plus Global Voices journalism or Aozora Bunko literature, and 122 to 129 generated texts; held-out AUC 0.538, 0.574 and 0.568) but no native review, so they remain beta.
- Timings are single runs on one machine and include module load inside the process, not disk or browser time. Your numbers will differ.
