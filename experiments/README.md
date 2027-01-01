# Experiments

Reproducible, zero-dependency experiments that test whether an idea deserves a place in the skill. Each folder has a runnable script and
saved results. These are development-set checks; read each README for limits before quoting a number.

| Experiment | Question | Result | Decision |
|---|---|---|---|
| [Reference retrieval](retrieval/README.md) | Can a tiny BM25 index pick the right domain core and sub-medium from a request? | Development sets (56 practice items, 25 behaviour prompts): BM25 request-only domain R@1 78.6%, sub R@1 85.7%, routed sub R@1 76.8%; request+draft domain R@1 80.4%, routed sub R@1 78.6%; a held-out check on 18 official task requests gave domain R@1 88.9%, R@3 100% | Applied as the optional helper [`skills/not-just-x/scripts/route.mjs`](../skills/not-just-x/scripts/route.mjs), with aliases stored in `references/manifest.json`; it is a suggestion, not a gate |
| [Classifier](classifier/README.md) | Can a small hashed TF-IDF logistic regression beat the rule score at human vs machine? | Held-out rows: classifier AUC 0.981 English and 0.999 Indonesian against rule AUC 0.788 and 0.898, but genre/source confounds and rare-token memorisation inflate it | Not applied as a detector; kept as an experiment and a warning about authorship claims |

Run them from the repository root:

```
node experiments/retrieval/run.mjs
node experiments/classifier/run.mjs
```

The retrieval router was applied with additional guardrails: its bilingual vocabulary lives in `manifest.json` `aliases`, and
`route.mjs` reports `needsReview`, `checkOnly` and `registerOnly` instead of forcing a domain.
