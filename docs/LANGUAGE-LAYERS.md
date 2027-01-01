# Native language layers and rhythm metrics (0.38.0)

This page records the 5K native-language work in 0.38.0. It is a hypothesis-and-test layer, not a claim of native review or stable quality. All four beta packs keep their beta labels.

## Layer model

Each beta pack now has four kinds of native guidance instead of only translated habit names:

1. **Orthography and typography** in the language reference (for example French chevrons and apostrophes, Japanese punctuation and business register, Korean spacing and ending habits, Chinese punctuation and passive constructions).
2. **Native lexicon** from the public research and our own examples, not translated English word lists.
3. **Structure and discourse** patterns specific to the language (French `-ant` chains, Korean translationese and double passives, Japanese reader preludes and evaluative closers, Chinese long attributives, passive chains and four-character piles).
4. **Descriptive rhythm metrics** in `scripts/rhythm.mjs` for sentence-length variation, paragraph rhythm, punctuation density, script ratios and formatting. The metrics are descriptive, never an authorship test and never a pass/fail gate.

## New rules in this slice

The rules live in the existing language files with self-tested examples and explicit fine sentences. They are not fitted claims from a new corpus; `node tools/measure.mjs --write` refitted the score after the additions and the fitted table now covers 89 of 197 rule ids (105 of 1,110 rule-by-language slots). New rules that fired rarely stay on default strengths.

| Language | New rule | What it catches | False-positive guard |
|---|---|---|---|
| French | `fr-anglicism` | `faire du sens`, `adresser un problème`, `basiquement`, `stratégie holistique`, `implémenter une stratégie` and similar calques | Tech uses such as `implémenter l'API` stay quiet |
| French | `fr-participle-depth` | Two or more stacked `-ant` clauses in one sentence | One ordinary participial clause stays quiet |
| French | `fr-ai-lexicon` | Three or more abstract superlatives such as `crucial`, `essentiel`, `clé`, `incontournable` or `dans le paysage` | One legitimate use stays quiet |
| Korean | `ko-double-passive` | `되어진다`, `되어지는`, `되어졌다`, `되어질` and similar double passives | Plain passive and active forms stay quiet |
| Korean | `ko-pronoun-overuse` | Three or more `그는/그가/그의/그녀는...` subjects in one text | One or two uses stay quiet |
| Korean | `ko-translationese` | Three or more stiff calques such as `의 경우`, `에 있어서`, `~를 통해`, `~에 의해` | Isolated ordinary uses stay quiet |
| Japanese | `ja-reader-prelude` | Stock reader preludes such as `主なポイントを整理しておきます` or `方法を3つ紹介しておきます` | Ordinary actions such as `先に在庫を確認しておきます` stay quiet |
| Japanese | `ja-evaluative-closer` | Evaluative endings such as `〜といえます` or `高い水準で実現されています` | Neutral factual endings stay quiet |
| Japanese | `ja-discourse-repeat` | Three or more sentence openings with `一方、` or `つまり、` | A single ordinary use stays quiet |
| Mandarin | `zh-long-attributive` | Three or more stacked `的` modifiers in one clause chain | Ordinary two-modifier phrases stay quiet |
| Mandarin | `zh-bei-stack` | Two `被` constructions in one sentence | A single passive stays quiet |
| Mandarin | `zh-four-char-pile` | Three or more four-character slogans in a row | Ordinary lists and shorter phrases stay quiet |

The language references (`references/language/{chinese,japanese,korean,french}.md`) have matching rows and examples. Japanese, Korean and French references keep one habit row per rule, checked by `tests/languages.test.mjs`; the rule examples and fine cases are checked by `tests/rules.test.mjs`.

## Rhythm and effort tools

- `scripts/rhythm.mjs` prints sentence count, mean length, standard deviation, coefficient of variation, min/max, paragraph sentence CV, punctuation per 1,000 characters, script ratios and bold/bullet/heading counts. It strips headings, code and list markers from the prose rhythm but reports formatting separately. Tests are in `tests/rhythm.test.mjs`.
- `scripts/effort.mjs` suggests `light`, `standard` or `heavy` from the deterministic pre-score and prints the minimum reference set and steps. It is a budget hint only; the fact guard always applies. Tests are in `tests/effort.test.mjs`.
- `check.mjs --json` now includes an `editGuard` block with changed-sentence share, word-change share and a warning when more than 60% of sentences or 50% of words changed. It reports a warning, not a hard failure; tests are in `tests/check.test.mjs`.

## Evidence and limits

- `node tools/measure.mjs --write` refitted weights and regenerated `docs/evidence.md`: English AUC 0.806, Indonesian 0.920, Mandarin 0.614, Japanese 0.538, Korean 0.569 and French 0.568 on the held-out splits. The Korean change from 0.574 is recorded rather than hidden.
- The new rules are research-guided heuristics with tests, not native-reviewed rules. No new corpus rows, native review, peer run or stable label is claimed.
- Next: collect wider multi-genre corpora, run native review, review the Japanese, Korean and French planning task fixtures, compare with fair peers, and rerun the official comparison. See [ROADMAP.md](ROADMAP.md), [BACKLOG-AUDIT.md](BACKLOG-AUDIT.md), [RESEARCH-2027-01-01.md](RESEARCH-2027-01-01.md) and [REVIEWS-2027-01-01.md](REVIEWS-2027-01-01.md).
