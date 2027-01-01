# Benchmarks

This page summarises the published measurements. Details and method live next to the code.

## Skill comparison (official run)

- Source: [evals/compare/RESULTS.md](../evals/compare/RESULTS.md)
- Method: [evals/compare/README.md](../evals/compare/README.md)
- Date: 30 December 2026
- Snapshot: not-just-x 0.23.0 files, hash `a2f4ec8e7e8c`
- Editor: `deepseek/deepseek-v4.1-flash-1214`; judge: `deepseek/deepseek-v4.1-flash-1214` (same model, three readings)
- Tasks: 24 held-out drafts (12 English, 12 Indonesian) from the set written on 30 December 2026; the 28 December set moved to `practice/`
- Arms: plain prompt, not-just-x and seven peer skills, including `petergyang/no-ai-slop`

### Mean rank (rank 1 is best)

| English (7 arms) | Mean rank | | Indonesian (9 arms) | Mean rank |
|---|---|---|---|---|
| **not-just-x** | **3.5** | | avoid-ai-writing | 4.0 |
| no-ai-slop | 3.7 | | humanizer-indonesia | 4.2 |
| anti-slop | 4.0 | | **not-just-x** | **4.3** |
| avoid-ai-writing | 4.1 | | anti-slop | 4.4 |
| stop-slop | 4.2 | | plain | 4.7 |
| plain | 4.2 | | no-ai-slop | 5.4 |
| humanizer | 4.4 | | humanizer-id | 5.8 |
| | | | stop-slop | 5.8 |
| | | | humanizer | 6.4 |

`not-just-x` kept **100%** of listed facts in English and Indonesian, with 0.0 statements added per text and 0.1 changed statements
per text in both languages. Its strongest scores were clarity (4.9/5 in both languages) and keeping the meaning (4.4/5 in both). It
ranked first of seven arms in English (mean 3.5, 95% interval 2.6 to 4.5) and third of nine in Indonesian (mean 4.3, 3.2 to 5.4).
The intervals are wide and the judge was the same model as the editor. Full intervals and per-task reasons are in `RESULTS.md`.

These are the 0.23.0 files at the time of the run. Later tuning happens on a separate practice set; practice numbers are never
published as final results.

### Mandarin pilot (1 January 2027, not a full comparison)

- Source: [evals/compare/RESULTS-ZH.md](../evals/compare/RESULTS-ZH.md); exact selectors and summary in [compare-zh-pilot-2027-01-01.json](../evals/results/compare-zh-pilot-2027-01-01.json)
- Scope: 12 native Mandarin tasks with hand-authored draft fixtures, plain baseline plus `not-just-x` only (no Mandarin peer), same model as editor and judge, one run per arm, three blind readings and one fact check; no native review
- Result: both arms mean rank 1.5 (95% interval 1.3 to 1.7; not-just-x higher in 14, same in 9, lower in 13 of 36 readings); both kept 100% of listed facts; statements added per text 0.0 for not-just-x vs 0.4 for plain; changed statements 0.5 each; words changed in the human clean text 6% vs 13%; slop score 0 both; not-just-x called in 12 of 12. Treat as a noisy pilot, not a stable-language result.

## Detector benchmark

- Source: [evals/detectors/README.md](../evals/detectors/README.md)
- Calibration: 200 human + 200 machine texts per language, threshold set at 5% false alarms on human texts.
- English calibration: greyscope 96.0% found (AUC 0.991), tropa-mini 80.0% (0.945), vanguard 69.5% (0.896, held out), desklib 56.5% (0.870), fast-detectgpt 12.0%
  (0.533, excluded from before/after).
- Indonesian calibration: indobert-platina 39.5%, saksara 27.0% at 5% false alarms, neither reached the 50% bar, so no Indonesian before/after table.
- Chinese calibration (1 January 2027, balanced 200 human + 200 machine texts from `hc3-zh`, `wiki-zh` and `generated-zh`; characters used for length): `sloptotal` 63.5% found at 5% false alarms (95% interval 55.7% to 72.2%, AUC 0.909, threshold 0.69; 0.0% human flagged / 33.5% machine found at the card threshold); `mokawa-zh` 90.5% found (82.4% to 94.4%, AUC 0.976, threshold 0.67; 11.0% human flagged / 92.0% machine found at the card threshold). `mokawa-zh` fine-tuned on HC3-Chinese, so overlap with our HC3 rows may make its result optimistic; `sloptotal`'s card claims no HC3 overlap. No Chinese before/after comparison table is claimed yet.
- Test compute: CPU-only reruns on 2 cores (Intel Core i3-7020U, 8 GB RAM); detector calibration on an NVIDIA T4 16 GB; 30 December greyscope and vanguard rerun on an NVIDIA RTX 3090 24 GB with a 96-vCPU, 110 GB RAM host; Chinese calibration on a 4-logical-core Windows CPU with torch 2.16.0+cpu and onnxruntime (about 0.4 s/text for sloptotal INT8 and 1.4 s/text for mokawa-zh).

On 30 December 2026, desklib and tropa-mini were rescored on CPU and greyscope and held-out vanguard on an NVIDIA RTX 3090 (24 GB) on the 96 English texts of the 30 December 2026 held-out comparison (12 pairs per arm):

| Detector | Before above threshold | After not-just-x | Plain prompt |
|---|---|---|---|
| desklib | 50.0% | 8.3% | 18.2% (11 pairs) |
| tropa-mini | 91.7% | 58.3% | 63.6% (11 pairs) |
| greyscope | 91.7% | 91.7% | 90.9% (11 pairs) |
| vanguard (held out) | 100.0% | 41.7% | 63.6% (11 pairs) |

For not-just-x, desklib had five texts cross down and none cross up (exact McNemar p=0.063; median change -5.06, 95% interval -6.68 to -1.14), tropa-mini had four down and none up (p=0.125; median change -5.16, -8.25 to -2.63), greyscope had none cross either way (p=1.000; median change -0.32, -0.37 to -0.17) and vanguard had seven down and none up (p=0.016; median change -18.56, -20.49 to -11.85). One plain-prompt version was under 50 words, so the plain column has 11 pairs. Other skill arms ended between 0.0% and 16.7% on desklib, between 33.3% and 66.7% on tropa-mini, at 91.7% on greyscope except stop-slop at 83.3%, and between 50.0% and 66.7% on vanguard. On tropa-mini no-ai-slop and stop-slop ended lower than not-just-x (33.3%), on desklib no-ai-slop ended at 0.0%, and on vanguard not-just-x ended lowest. Full arm tables are in [evals/detectors/README.md](../evals/detectors/README.md). All four headline English detectors now use the 30 December 96-text set; the earlier 84-text comparison is superseded.

Detector scores show how text looks to these tools at this date; they do not prove who wrote it, and the skill does not promise a pass rate.

## Rule evidence

- Source: [docs/evidence.md](evidence.md), generated by `node tools/measure.mjs --write`.
- Texts: English 3,533 human + 1,602 machine; Indonesian 4,294 human + 1,386 machine; Mandarin 420 human + 311 machine (HC3 answers, `wiki-zh` articles, `news-zh` Wikinews articles and `generated-zh` texts); Japanese, Korean and French 200 human + 129 Japanese / 122 Korean / 124 French machine each (`wiki-*`, `globalvoices-ko`, `globalvoices-fr`, `aozora-ja` and `generated-*`; English and Indonesian journalism also includes the new Global Voices rows).
- Held-out AUC: English 0.806, Indonesian 0.920, Mandarin 0.614 (beta corpus: `hc3-zh`, `wiki-zh`, `news-zh` and `generated-zh`), Japanese 0.538, Korean 0.569 and French 0.568 (small corpora: 200 human rows each, mixing Wikipedia with Global Voices journalism or Aozora Bunko literature, and 122 to 129 generated texts from more than one model and three prompt sets, no native review).
- 197 rules: 19 shared, 44 English, 35 Indonesian, 39 Mandarin Chinese, 20 each for beta Japanese, Korean and French. Weights are fitted for 89 of the 197 rule ids (105 of the 1,110 rule-by-language slots: 41 English, 41 Indonesian, 12 Mandarin, 2 Japanese, 5 Korean and 4 French); the remaining rules use default strengths. All four beta packs stay labelled beta: Mandarin is measured on `hc3-zh`, `wiki-zh` and `generated-zh`, and Japanese, Korean and French on their first small corpora, until wider data and native review exist.

## Model runs

Trigger and behaviour results for the models tested so far in Claude Code (`claude-sonnet-5-6`) and OpenCode (`deepseek-v4.1-flash-1214`,
`kimi-k3`, `deepseek-v4-pro`, `flint-v1.1`, `particle-1`, `intellect-4`) are in [docs/MODELS.md](MODELS.md). They are single-run checks on
28 to 30 December 2026 and do not replace the official comparison above. A 1 January 2027 targeted probe added partial evidence for two free routes: the trigger suite on the free auto route passed 15/20 (English 11/12, Indonesian 4/8), and a 12-case behaviour subset had 6 clean runs and 102/117 checks passing; those are partial probes and no 105-case pass rate is claimed. A separate 12-task Mandarin comparison pilot against the plain baseline is recorded in [evals/compare/RESULTS-ZH.md](../evals/compare/RESULTS-ZH.md). On 1 January 2027 the first complete 105-case behaviour run (one run per case, no baseline, default model as editor and judge) recorded 85/105 clean runs (81%) and 826/865 checks (95.5%), with 2 runs not calling the skill; summary in [behaviour-105-2027-01-01.json](../evals/results/behaviour-105-2027-01-01.json), details in [docs/MODELS.md](MODELS.md). Exact selectors and failures are in [model-probes-2027-01-01.json](../evals/results/model-probes-2027-01-01.json) and [docs/MODELS.md](MODELS.md).

## How to refresh the visuals

```
node tools/measure.mjs --write                  # if data or weights changed
node tools/visuals.mjs                          # regenerate banner and social preview SVGs
node tools/visuals.mjs --check                  # CI check
```

Update the benchmark tables in README and this file when official results change. `docs/assets/demo.png` is a real terminal capture of `check.mjs`; replace it only with output from an actual run.
