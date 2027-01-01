# Evaluation

An anti-slop or humanizer skill can do harm quietly. It can drop a "maybe", invent a customer, or flatten a person's voice, and the text still looks
better. So every change is checked for that first, and for style second. Everything is counted per language; English and Indonesian
have full paired coverage, including paired alt-text, image-prompt, slide-deck, SEO-copy and localisation cases for the C9 prototypes, beta Chinese has three slang and abbreviation cases plus casual voice, and beta Japanese, Korean and French have four cases each: casual voice, a slang-to-formal register shift, facts and restraint.

| Question | Where | Judged by |
|---|---|---|
| Does each rule fire where it should, and stay silent where it should? | `tests/`, runs on every push | code |
| How often does a rule fire on people, and how often on machines? | `tools/measure.mjs`, results in [docs/evidence.md](../docs/evidence.md) | code |
| Does the skill start when it should, and stay out when it should not? 10 prompts each | `cases/trigger.mjs` | code |
| Does it follow the task, keep facts and hedges, match a voice, leave good text alone, cope with hard input? 105 cases (42 English, 42 Indonesian, 6 Chinese beta, 5 each Japanese, Korean and French beta); full 105-case run recorded 1 January 2027 (one run per case, no baseline) | `cases/behaviour.mjs` | code and a model |
| Do the scripts run on real files in Claude Code? | `scripts.mjs` | code |
| Is the result better than no skill, and than seven other skills? | [compare/](compare/README.md) | a model that does not know who wrote what |
| How do texts score on AI detectors, before and after? | [detectors/](detectors/README.md) | seven open detectors |

The trigger and behaviour results for each model tested so far are in [docs/MODELS.md](../docs/MODELS.md). The first complete 105-case behaviour run (1 January 2027, one run per case, no baseline, default model as editor and judge) recorded 85/105 clean runs and 826/865 checks (95.5%) with 2 runs not calling the skill; exact selectors and summary are in [behaviour-105-2027-01-01.json](results/behaviour-105-2027-01-01.json). On the same day a targeted partial probe also ran the 20-prompt trigger suite and a 12-case behaviour subset on free routes plus a two-case GLM-5.3 sanity subset; exact selectors and failures are in [model-probes-2027-01-01.json](results/model-probes-2027-01-01.json). Earlier 61-case matrix rows remain historical. On 1 January 2027, sixteen read-only reviewer subagents across available model routes produced independent reviews and usage records: raw results are in [multi-model-review-2027-01-01.json](results/multi-model-review-2027-01-01.json), with verified findings and peer comparison in [docs/REVIEWS-2027-01-01.md](../docs/REVIEWS-2027-01-01.md); the follow-up strategic research, language playbooks and re-scanned beta peer candidates are in [docs/RESEARCH-2027-01-01.md](../docs/RESEARCH-2027-01-01.md) and [evals/compare/PEERS-BETA.md](compare/PEERS-BETA.md).

## Run it

```
node --test tests/*.test.mjs                                 no model, a few seconds
node evals/run.mjs --set trigger --runs 1                    OpenCode default model when one is set in opencode.json
node evals/run.mjs --set behaviour --lang id --runs 1        also --lang en or zh
node evals/run.mjs --runner claude --set trigger             the Claude Code `claude plugin eval` path
node evals/run.mjs --model <model-selector> --judge <model-selector> --name my-model --set trigger --runs 1
node evals/summary.mjs evals/results/latest.json --answers   what failed, and what the skill wrote
node evals/summary.mjs evals/results/latest.json --against evals/baseline.json
node evals/scripts.mjs
```

When `~/.config/opencode/opencode.json` has a default `model`, the runner starts each case with `opencode run` in a temp folder that holds only
the skill, and grades the answer with deterministic regex checks plus a judge that uses the same default model. No Claude Code quota is used.
`--model` and `--judge` override the pair for a model comparison, `--name` keeps each matrix in its own result file, and `--no-baseline` skips the
run without the skill. Any model selector that OpenCode can use works for `--model` and `--judge`. Finished runs are saved in
`evals/results/<name>.json`; start the same command again after a rate limit and it continues. `--runner claude` keeps the older
`claude plugin eval` path.

`--against` compares with the last accepted version and fails if a check that used to pass got worse. After a change you are happy with, `--save
evals/baseline.json` moves the bar.

## How to read the numbers

- **A run that broke off proves nothing.** It is counted as unfinished, never as passed. The summary then says that it must not be quoted.
- **Three runs are few.** One failure in three can be chance. We look at what the answer says before we change the skill.
- **We wrote the cases.** They show that known mistakes do not come back. They do not show how the skill does on your text.
- **The judge is a model.** In the OpenCode runner it is the same model as the editor by default; in the Claude Code path it votes three times per
  question. It can share the writer's blind spots.
- **Model coverage:** Claude Code runs use `claude-sonnet-5-6`; OpenCode runs use the default model from `opencode.json` or whatever `--model`
  names. The matrix in [docs/MODELS.md](../docs/MODELS.md) lists every model tried and where it failed. No person has judged the answers yet.

## Practice and test are kept apart

`compare/practice/` holds drafts we read while we improve the skill. `compare/tasks/` is for the final comparison only. If someone tunes the skill on a
test task, that task moves to practice and a new one takes its place. Rules follow the same idea: weights are chosen on 60% of the texts and reported on the rest.
