# Detector benchmark

This folder measures how texts score on open AI-text detectors, before and after an edit.

Detector scores show how the text looks to these tools at this date. They do not prove who wrote it.

It is a secondary measure. Meaning, facts and a human reader come first. A lower score is not a goal, and this project promises no pass rate.

## Results

Calibration on 27 December 2026, on 200 human and 200 machine texts per language (the 60 English learner texts were scored too but stay out of the threshold):

| Language | Detector | Machine texts found at 5% false alarms (95% interval) | AUC |
|---|---|---|---|
| English | greyscope | 96.0% (90.9 to 99.0) | 0.991 |
| English | tropa-mini | 80.0% (72.9 to 88.9) | 0.945 |
| English | desklib | 56.5% (48.5 to 68.3) | 0.870 |
| English | fast-detectgpt | 12.0% (4.4 to 17.3) | 0.533 |
| English | vanguard | held out, see below | |
| Indonesian | indobert-platina | 39.5% (27.0 to 47.7) | |
| Indonesian | saksara | 27.0% (18.9 to 40.4) | |
| Chinese | sloptotal | 63.5% (55.7 to 72.2) | 0.909 |
| Chinese | mokawa-zh | 90.5% (82.4 to 94.4) | 0.976 |

Chinese calibration was added on 1 January 2027: 200 human and 200 machine texts balanced across the `qa`, `finance`, `encyclopedia` and generated `other` groups from `data/texts/hc3-zh.jsonl`, `wiki-zh.jsonl` and `generated-zh.jsonl` (no test-half restriction because the calibration corpus had 320 human and 311 machine rows before the later `news-zh` addition; the exact 400 texts are frozen in `evals/results/detectors/zh-calibration-texts.jsonl`). Chinese length uses characters, not whitespace words: all selected texts are at least 50 characters. `sloptotal` and `mokawa-zh` ran on a 4-logical-core CPU with torch 2.16.0+cpu, transformers 5.24.1 and onnxruntime; `sloptotal` used the INT8 ONNX weight (pinned revision) and `mokawa-zh` the PyTorch BERT weights. `mokawa-zh` reports 11.0% human flagged at its maker's 0.5 threshold and 92.0% machine found there; its card says it fine-tuned on HC3-Chinese, so overlap with our HC3 rows may make its result optimistic. `sloptotal` reports 0.0% human flagged and 33.5% machine found at its card's score-55 band (logit 1.2109) and its card claims no HC3 overlap; both calibrated 5%-false-alarm rows are shown above with their caveats. No Chinese before/after comparison table is claimed yet.

`node evals/detectors/report.mjs calibrate` prints these numbers with the maker's threshold, the genre and length tables, and `--final` adds vanguard.
For Indonesian neither detector reaches the 50% bar, so no validated open detector is used there and no before/after table is shown for it.
For English, fast-detectgpt finds less than half of the machine texts and is left out of the before/after tables.

On 30 December 2026, desklib and tropa-mini were rescored on CPU and greyscope and vanguard on an NVIDIA RTX 3090 (24 GB) on the 96 English texts of the 30 December 2026 held-out comparison (12 tasks, 8 versions each; 12 pairs per arm; texts in `evals/results/detectors/new-dec30-texts.jsonl`). For not-just-x the share above the threshold fell from 50.0% to 8.3% on desklib (5 texts crossed down, 0 up; exact McNemar p=0.063) and from 91.7% to 58.3% on tropa-mini (4 down, 0 up; p=0.125), and stayed at 91.7% on greyscope (0 down, 0 up; p=1.000; median change -0.32, 95% interval -0.37 to -0.17). Held-out vanguard fell from 100.0% to 41.7% (7 down, 0 up; p=0.016; median change -18.56, -20.49 to -11.85). The plain prompt went from 54.5% to 18.2% on desklib and from 90.9% to 63.6% on tropa-mini (11 pairs each; one plain version was under 50 words); on greyscope it stayed at 90.9% (11 pairs) and on vanguard it went from 100.0% to 63.6% (11 pairs; 4 down, 0 up). Other skill arms ended between 0.0% and 16.7% on desklib and between 33.3% and 66.7% on tropa-mini; on tropa-mini no-ai-slop and stop-slop ended lower than not-just-x (33.3%), and on desklib no-ai-slop ended at 0.0%. On greyscope all arms stayed at 91.7% except stop-slop at 83.3% (1 down), and on vanguard not-just-x ended lowest (other arms 50.0% to 66.7%). The median score change for not-just-x was -5.06 (-6.68 to -1.14) on desklib, moving the median text from the 95.8th to the 76.5th percentile of human texts, -5.16 (-8.25 to -2.63) on tropa-mini (100.0th to 97.2nd), -0.32 (-0.37 to -0.17) on greyscope (100.0th to 99.0th) and -18.56 (-20.49 to -11.85) on vanguard (100.0th to 95.0th). `node evals/detectors/report.mjs pairs evals/results/detectors/dec30-en-scores.jsonl --final` prints all arms.

All four headline English detectors are now rescored on the 30 December 96-text comparison. The earlier comparison on 84 English texts of the [comparison with other skills](../compare/README.md) is superseded and kept only as history (`node evals/detectors/report.mjs pairs evals/results/detectors/compare-scores.jsonl --final`). With 12 pairs per arm the intervals are wide.

## The detectors

| Name | Model and commit | Licence | Language | Run on 27 December 2026 |
|---|---|---|---|---|
| desklib | [desklib/ai-text-detector-v1.01](https://huggingface.co/desklib/ai-text-detector-v1.01) `5fdea974` | MIT | English | yes, CPU and T4 GPU |
| tropa-mini | [wasitaigeneratedcom/tropa-mini-ai-text-detector](https://huggingface.co/wasitaigeneratedcom/tropa-mini-ai-text-detector) `10fecd08` | Apache-2.0 | English | yes, T4 GPU |
| vanguard | [ShantanuT01/vanguard-ai-text-detector](https://huggingface.co/ShantanuT01/vanguard-ai-text-detector) `823061be` | MIT | English | yes, CPU |
| greyscope | [yaoandy107/greyscope-v2-qwen3.5-4b](https://huggingface.co/yaoandy107/greyscope-v2-qwen3.5-4b) `93e895d4` | Apache-2.0, code MIT | English, Japanese, Chinese | yes, T4 GPU |
| fast-detectgpt | [EleutherAI/gpt-neo-2.7B](https://huggingface.co/EleutherAI/gpt-neo-2.7B) `e24fa291` with the formula of [fast-detect-gpt](https://github.com/baoguangsheng/fast-detect-gpt) `971b0520` | MIT, code MIT | English | yes, T4 GPU |
| indobert-platina | [PlatinaSB/indobert-ai-text-classification](https://huggingface.co/PlatinaSB/indobert-ai-text-classification) `d296ab63` | MIT | Indonesian | yes, CPU |
| saksara | [saksara/ai-text-detector-onnx](https://huggingface.co/saksara/ai-text-detector-onnx) `5d957203` | Apache-2.0 | Indonesian, English | yes, CPU |
| sloptotal | [sloptotal/multilingual-fast-ai-detector](https://huggingface.co/sloptotal/multilingual-fast-ai-detector) `c097a4ca` | MIT | Chinese (calibrated), card lists 14 languages | yes, CPU INT8 ONNX |
| mokawa-zh | [mokawa3018/cmj-chinese-aigc-text-detector](https://huggingface.co/mokawa3018/cmj-chinese-aigc-text-detector) `ade5833a` | Apache-2.0 | Chinese | yes, CPU |

The calibration run used rented cloud machines, with torch 2.14.1 and transformers 5.24.1. A 2-core CPU machine scored vanguard, indobert-platina, saksara and the first 357 desklib texts. An NVIDIA T4 GPU (16 GB) finished desklib and scored tropa-mini, greyscope and fast-detectgpt. The 30 December CPU reruns of desklib and tropa-mini ran on an Intel Core i3-7020U (2 cores, 8 GB RAM) at 2.7 and 2.6 seconds per text; the greyscope and vanguard reruns used an NVIDIA RTX 3090 (24 GB) on a 96-vCPU, 110 GB RAM host with torch 2.9.1+cu126 and transformers 5.24.1. The 1 January Chinese calibration ran on a 4-logical-core Windows CPU with torch 2.16.0+cpu, transformers 5.24.1 and onnxruntime; `sloptotal` took about 0.4 s per text and `mokawa-zh` about 1.4 s per text.
fast-detectgpt ran in float16, the precision its authors use for gpt-neo-2.7B (`float16_models` in their `model.py`).

tropa-mini is a further training of Desklib. Their results are related and do not count as two opinions. Vanguard has another base model and other training data, so it is the detector held out (see below).

## How the threshold is set

A score means nothing without human texts scored by the same tool. Each detector gets its own threshold: the score that 5% of our human texts exceed.
We then count how many machine texts lie above it. A detector that finds less than half of them is not used for before and after tables. For Indonesian it gets no table at all.

- `report.mjs set` picks 200 human and 200 machine texts per language, the same ones every time from the same data. For English and Indonesian they come from the part of the data that no rule was tuned on; for Chinese the 200/200 set is balanced across the qa, finance, encyclopedia and other groups because the full zh calibration corpus is 320 human / 311 machine (frozen before `news-zh`), so there is no test-half split.
- Each English/Indonesian machine text is matched with a human text of the same length, and of the same genre where we have one. Chinese uses character length for its length floor and bands.
- 60 English texts by learners are scored too. They stay out of the threshold and show what happens to second-language writers.
- Intervals are 95% bootstrap intervals over 2,000 rounds. Texts from one source are drawn together, and the threshold is set again in each round.
- `calibration.jsonl` holds the scores, without the texts. Some of the texts may be measured but not passed on.

## Run it

On a GPU machine, with a T4-class GPU for the large models:

```
node evals/detectors/report.mjs set texts.jsonl
pip install -q transformers==5.24.1 accelerate emoji onnxruntime
python score.py texts.jsonl scores.jsonl
node evals/detectors/report.mjs calibrate scores.jsonl
```

The first and last lines run on your own machine. Copy `texts.jsonl` and `score.py` to the GPU machine and bring `scores.jsonl` back. Then delete the texts there and stop the machine.
On 2 cores the small detectors take about 3 to 5 seconds per text. On a T4 GPU, desklib, tropa-mini and fast-detectgpt take about 0.1 to 0.2 seconds per text, and greyscope a few seconds. A stopped run continues where it ended.

The 30 December 2026 comparison texts are already exported at `evals/results/detectors/new-dec30-texts.jsonl` (216 rows: 96 English and 120 Indonesian; English detectors skip the Indonesian rows), and all four headline English detectors are scored in `evals/results/detectors/dec30-en-scores.jsonl`. To rerun one of them on another GPU, run `python score.py evals/results/detectors/new-dec30-texts.jsonl evals/results/detectors/dec30-en-scores.jsonl --only greyscope,vanguard` from the repository root and bring the extra score lines back. Then run `node evals/detectors/report.mjs pairs evals/results/detectors/dec30-en-scores.jsonl --final`.

## Compare before and after

Write one line per source text. `after` holds one edited text per skill or prompt, under any name except `before`:

```json
{"id": "cover-letter-1", "lang": "en", "genre": "career", "before": "Original text", "after": {"not-just-x": "Edited text", "plain-prompt": "Edited text"}}
```

```
node evals/detectors/report.mjs texts compare.jsonl texts.jsonl
python score.py texts.jsonl scores.jsonl
node evals/detectors/report.mjs pairs scores.jsonl
```

`pairs` prints one table per edited version and language: the share above the threshold before and after, how many texts crossed it each way with an exact McNemar test,
the median change with its interval, and the place of the median text among the human texts. Pairs with a version under 50 words are left out and counted.

Vanguard is held out. Its result stays hidden until you add `--final`. Do that once the rules are fixed, never while changing them. A score that rules were chosen by no longer measures anything.

Two comparisons keep the result honest. Put a plain "rewrite this" prompt next to the skill, and run human texts through the skill as well. The second shows whether editing makes human writing look like machine writing.

## Planned detector expansion

Calibration rows now exist for English (four headline detectors), Indonesian (two candidates below the 50% bar) and Chinese (two detectors, above). greyscope lists English, Japanese and Chinese support, but only English has been calibrated for it. There are no calibrated Japanese, Korean or French detector rows yet.

The next plan (T13/T15 in [docs/AUTONOMOUS-PLAN.md](../../docs/AUTONOMOUS-PLAN.md)) checks additional open detectors for Indonesian and the four beta languages: licence, pinned commit, language support, model size and reproducible scoring are recorded before a detector enters the table or `score.py`. A calibration row is added only where at least 200 human and 200 machine texts of that language exist, because the 5% threshold needs that sample. Mandarin now has 420 human and 311 machine texts in `data/texts/` (after `news-zh`) and has calibrated `sloptotal` and `mokawa-zh` rows on the frozen 200/200 set; Japanese, Korean and French now have 200 human rows each (Wikipedia plus Global Voices journalism or Aozora Bunko literature) but only 129/122/124 machine texts, so machine corpus expansion and native review come first for those three. Screened candidates that fail licence, language or sample requirements are recorded with reasons, and no score is quoted from a detector that was not run.

## Screened detector candidates (1 January 2027)

The planned expansion was checked against the Hugging Face models API and model cards on 1 January 2027. Python 3.12 and PyTorch CPU were downloaded into a temporary environment on 1 January 2027; Chinese calibration was then run on balanced 200/200 zh texts. Japanese, Korean and French now have 200 human rows each across two genres (encyclopedia plus journalism or literature) but only 129/122/124 machine texts, still below the 200/200 sample needed for a 5% threshold, and all beta languages still lack native review. Candidate entries below are **not** in `DETECTORS` or `score.py` yet and have no calibration row. The two Chinese detectors that were run are in the table above.

| Language fit | Candidate | Pinned revision | Licence | Checked notes | Decision |
|---|---|---|---|---|---|
| Chinese (`zh`) | [yuchuantian/AIGC_detector_zhv3](https://huggingface.co/yuchuantian/AIGC_detector_zhv3) | `47695ff451b32c225dd938f4f478f7fdc6aa6bb0` | Apache-2.0 | 11,096 downloads; model card has only the licence header; it is the upstream of `mokawa-zh` | Not calibrated in this batch; upstream candidate for a future comparison |
| Chinese (`zh`) | [bibbbu/multilingual-ai-human-detector_xlm-roberta-base](https://huggingface.co/bibbbu/multilingual-ai-human-detector_xlm-roberta-base) | `b4aa2e06d8428b4d27f2ef625267044d74b2eeb8` | MIT | XLM-RoBERTa base; card lists English, Chinese and Vietnamese; trained on HC3, HC3-Chinese and Vietnamese Reddit data | Candidate for `zh`; overlap with HC3 likely, not run yet |
| Multilingual (`zh`, `fr`, `ja`, `ko`, not `id`) | [sloptotal/multilingual-fast-ai-detector](https://huggingface.co/sloptotal/multilingual-fast-ai-detector) | `c097a4ca9f515ab6df517685765437ba5d97e03e` | MIT | mmBERT base, card lists `en, es, zh, fr, de, ru, pt, it, nl, ja, ko, ar, hi, pl, tr`; card claims no HC3 overlap | Promoted to `DETECTORS` for calibrated Chinese; `fr`/`ja`/`ko` blocked by corpus size |
| Multilingual (languages not specified) | [yaya36095/xlm-roberta-text-detector](https://huggingface.co/yaya36095/xlm-roberta-text-detector) | `67be71eab5c49f8ec2c1b8e0e224db48e50e91f3` | MIT | Card calls it multilingual XLM-RoBERTa but does not list supported languages | Candidate only after language coverage is verified |
| Existing coverage | greyscope | `93e895d425d5e7738a347a0f1036494778707a19` | Apache-2.0 | Card lists English, Japanese and Chinese; only English has a calibration row here | Candidate to calibrate on Chinese; Japanese still needs more machine rows and native review first |

Rejected or not added in this pass:

- [Hello-SimpleAI/chatgpt-detector-roberta-chinese](https://huggingface.co/Hello-SimpleAI/chatgpt-detector-roberta-chinese): no licence field in the repository metadata; rejected until a clear licence is recorded.
- [IntelligencesOuvertes/teneur-french-ai-detector-1.0-S](https://huggingface.co/IntelligencesOuvertes/teneur-french-ai-detector-1.0-S): CC-BY-NC-4.0, non-commercial; rejected for this open benchmark without explicit permission.
- [Faraysz/indobert_ai_detector](https://huggingface.co/Faraysz/indobert_ai_detector) and the `ads2009/*-indomai` detector family: no licence field in repository metadata; rejected as unclear licence.
- No new permissively licensed Indonesian detector was found beyond `indobert-platina` and `saksara`, both already below the 50% bar; no dedicated Japanese or Korean detector with a clear permissive licence was found beyond the multilingual candidates above.

Chinese calibration is complete for `sloptotal` and `mokawa-zh`; `mokawa-zh` was trained on HC3-Chinese and its 90.5% result may be optimistic because our human/machine selection includes HC3 rows, while `sloptotal` claims no HC3 overlap. Calibration for `ja`/`ko`/`fr` remains blocked by machine corpus size: each has 200 human rows across two genres in `data/texts/` but only 129/122/124 machine rows (the 5% threshold needs at least 200/200), and native review is still missing. No score is quoted from a detector that was not run.

## Limits

- A change in score is not evidence about who wrote a text. [Professional human editing moves these scores too](https://arxiv.org/html/2608.26710).
- The thresholds hold for texts like ours: 50 to about 450 words, mostly public English and Indonesian prose, and at least 50 characters for Chinese. Other genres need their own human texts.
- Chinese calibration mixes `qa`, `finance`, `encyclopedia` and generated `other` texts from the frozen 320/311 calibration corpus (before `news-zh`); `sloptotal` found 0/14 machine texts at 50-99 characters, so short Chinese text remains weak. `mokawa-zh` was trained on HC3-Chinese and may be optimistic on our HC3 rows.
- With 200 human texts a 5% threshold is as fine as the sample allows. No claim about 1% false alarms can be made from it.
- Machine texts often contain Markdown and human texts rarely do. The texts are scored as they are, so part of the difference may come from that.
- Some public texts may have been in the training data of a detector. The makers of tropa-mini also publish one of our sources, `wasit-en`.
- English detectors are never run on Indonesian text. `score.py` skips such texts.

## Check a few texts by hand

GPTZero, Winston AI and Pangram do not have open models. A person can paste a few texts into their web pages with their own account.

1. Pick about 15 pairs before looking at any score. Use texts of 100 words or more.
2. Paste each version by hand. The terms of these sites forbid scripts, and an agent that drives the page counts as one.
3. Note the date, the version if the page shows one, the score and the label. Do this for every text, also when the result got worse.
4. Publish your own numbers, not screenshots. Ask the vendor before you publish results under its name.

| Tool | Indonesian | Free use when checked on 27 December 2026 |
|---|---|---|
| [GPTZero](https://gptzero.me) | listed as supported | 10,000 words a month |
| [Winston AI](https://gowinston.ai) | listed as supported | a small trial, 2,000 or 2,500 credits at one credit per word |
| [Pangram](https://www.pangram.com) | not listed, so mark it "unsupported language" | about 2,000 words a day |

We found no published false alarm rate for Indonesian from any of the three. Check a few human Indonesian texts first.

Originality.ai is left out. Its [terms](https://originality.ai/terms-and-conditions) forbid public benchmarks and the use of its results to test a writing assistant without written consent.
