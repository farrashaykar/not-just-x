# Language readiness

This page is the stability checklist for the beta language packs: Mandarin (`zh`), Japanese (`ja`), Korean (`ko`) and French (`fr`). It exists because the maintainer asked the autonomous marathon to move the beta packs toward stable. The labels stay **beta** until every criterion below is met and a real native review is recorded. No readiness claim is made from corpus size or a machine score alone.

## Criteria before any stable label

1. **Wider licensed corpus.** At least 300 human texts across at least four human genres and at least 150 machine texts from at least two models or prompt sets, with licence, provenance, privacy scan and checksums recorded in [data/README.md](../data/README.md).
2. **Rules, reference and drafts.** Rule count and language reference are complete, with habit rows, examples in the language, focused drafts and paired behaviour cases, plus a passing fact guard.
3. **Measured evidence.** Held-out AUC and per-rule tables are published in [docs/evidence.md](evidence.md) with corpus limits and false-alarm notes by genre. Recorded model runs are refreshed after behaviour cases change.
4. **Native review.** A named reviewer or organisation, variety or regional scope, reviewed files and prompts, date, findings and follow-up issues are recorded in the sign-off table below. Reviews by the author or by an AI model do not count as native review.
5. **Docs and release.** Six READMEs, [docs/MODELS.md](MODELS.md), [docs/DATASETS.md](DATASETS.md), [docs/FAQ.md](FAQ.md), `docs/ROADMAP.md` and `CHANGELOG.md` agree with the label. Stable labels are a separate release decision.

## Current status (1 January 2027)

| Language | Label | Rules | Human rows | Machine rows | Machine sources | Behaviour cases | Held-out AUC | Native review | Main gaps |
|---|---|---:|---:|---:|---|---:|---:|---|---|
| Mandarin (`zh`) | beta | 36 | 420 | 311 | 4 (`chatgpt` HC3, `claude-haiku-5-5` generated-zh, `opencode/deepseek-v4.1-flash-free` 12, second free model 11; exact IDs in the data rows), 2 prompt sets | 6 | 0.614 | not recorded | Human genres are qa, finance, encyclopedia and news (100 Wikinews rows added 1 January 2027); native review not recorded; casual/social machine genres still limited |
| Japanese (`ja`) | beta | 17 | 200 | 129 | 3 (`claude-haiku-5-5`, `opencode/deepseek-v4.1-flash-free`, `opencode/flint-v1.1-free`, plus free hosted route), 3 prompt sets | 5 | 0.538 | not recorded | Human rows are 100 encyclopedia (Wikipedia) and 100 literature (Aozora Bunko); still below 300 rows and four genres; native review |
| Korean (`ko`) | beta | 17 | 200 | 122 | 2 (`claude-haiku-5-5`, `opencode/deepseek-v4.1-flash-free`, plus free hosted route), 3 prompt sets | 5 | 0.574 | not recorded | Human rows are 100 encyclopedia (Wikipedia) and 100 journalism (Global Voices); still below 300 rows and four genres; native review |
| French (`fr`) | beta | 17 | 200 | 124 | 2 (`claude-haiku-5-5`, `opencode/deepseek-v4.1-flash-free`, plus free hosted route), 3 prompt sets | 5 | 0.568 | not recorded | Human rows are 100 encyclopedia (Wikipedia) and 100 journalism (Global Voices); still below 300 rows and four genres; native review |

Rows and labels must match `data/texts/`, `skills/not-just-x/rules/*.mjs`, `skills/not-just-x/references/language/*.md`, `evals/cases/behaviour.mjs` and [docs/evidence.md](evidence.md); `tests/language-readiness.test.mjs` checks the table and the beta labels.

## Native review sign-off

Record a review here before changing a pack label. One row per reviewer and variant.

| Language | Reviewer or organisation | Variant or scope | Files, prompts and cases reviewed | Date | Outcome | Follow-up |
|---|---|---|---|---|---|---|
| Mandarin (`zh`) | not yet recorded | - | - | - | blocked pending native review | Record review or keep beta |
| Japanese (`ja`) | not yet recorded | - | - | - | blocked pending native review | Record review or keep beta |
| Korean (`ko`) | not yet recorded | - | - | - | blocked pending native review | Record review or keep beta |
| French (`fr`) | not yet recorded | - | - | - | blocked pending native review | Record review or keep beta |

## What the current beta labels mean

- The rules and references are usable and tested, with beta labels in the language files and READMEs.
- The corpora are still small: Japanese, Korean and French have 200 human rows each (Wikipedia encyclopedia plus Global Voices journalism or Aozora Bunko literature), 122 to 129 machine rows, and no recorded native review; they remain below the 300-human four-genre readiness gate.
- Mandarin now has 420 human rows across qa, finance, encyclopedia and news plus 311 machine rows from four sources, but it still has no recorded native review and its human genres remain mostly formal.
- No pack will be renamed stable by an autonomous batch. The blocker is a human review, not a missing file or a failing test.
