# Rule guide

`not-just-x` ships 197 rules: 19 shared, 44 English, 35 Indonesian, 39 Mandarin and 20 each for beta Japanese, Korean and French. Rules are grouped by language and by mode; a preset is a friendly name for a mode. This page explains how to pick a smaller pack so you only see rules that matter to the text in front of you.

## Start with a mode or preset

Use the default `general` mode when you do not know the text type. Pick a preset (or the matching `--mode`) for a specific job. The preset sets the mode; it does not change your files.

| Preset | Mode | Use for |
|---|---|---|
| `caption` | `content` | social captions, threads and short posts |
| `email` | `content` | emails, updates and replies |
| `listing` | `product` | marketplace and shop listings |
| `landing` | `product` | landing pages and sales copy |
| `cv` | `career` | CVs, profiles and cover letters |
| `paper` | `academic` | papers, theses and abstracts |
| `code-comment` | `code` | code comments, commits and READMEs |
| `ux` | `ux` | UI microcopy, errors and alt text |
| `docs` | `docs` | technical docs, guides and changelogs |
| `prompt` | `prompt` | prompts, tool descriptions and RAG answers |
| `data` | `data` | dashboards, charts and metrics |
| `education` | `education` | feedback, rubrics and lessons |
| `formal` | `formal` | notices, SOPs and speeches |

```
node skills/not-just-x/scripts/slop.mjs draft.md --preset caption
node skills/not-just-x/scripts/check.mjs --start draft.md --preset email
node skills/not-just-x/scripts/slop.mjs --list-rules --preset paper --lang en
```

## How many rules apply to each mode

Counts below already apply the mode filters (`onlyIn` and `notIn`) and the language filter. The `any` column counts every rule that can apply in at least one language before the text language is detected. Rules that apply to every language are shared rules; a language column adds that language's own rules.

| Mode | English | Indonesian | Mandarin | Japanese | Korean | French | Any |
|---|---|---|---|---|---|---|---|
| `general` | 45 | 42 | 46 | 27 | 27 | 27 | 164 |
| `content` | 49 | 43 | 47 | 28 | 28 | 28 | 168 |
| `product` | 45 | 41 | 46 | 27 | 27 | 27 | 163 |
| `career` | 40 | 34 | 41 | 22 | 22 | 22 | 141 |
| `academic` | 32 | 31 | 40 | 21 | 21 | 21 | 131 |
| `code` | 31 | 25 | 39 | 20 | 20 | 20 | 125 |
| `ux` | 42 | 37 | 43 | 24 | 24 | 24 | 144 |
| `docs` | 40 | 35 | 41 | 22 | 22 | 22 | 142 |
| `prompt` | 41 | 36 | 42 | 23 | 23 | 23 | 143 |
| `data` | 41 | 36 | 42 | 23 | 23 | 23 | 143 |
| `education` | 41 | 36 | 42 | 23 | 23 | 23 | 143 |
| `formal` | 41 | 36 | 42 | 23 | 23 | 23 | 143 |

The counts are smaller than 197 because career rules do not run on a caption, code rules do not run in an academic paper, and a Mandarin rule does not run on English text. Mandarin is beta with 420 human and 311 machine texts (`hc3-zh`, `wiki-zh`, `news-zh` and `generated-zh`; held-out AUC 0.614). Japanese, Korean and French are beta packs with 17 language rules each; they have small measured corpora (200 human rows from Wikipedia plus Global Voices journalism or Aozora Bunko literature, and 122 to 129 generated texts each; held-out AUC 0.538, 0.574 and 0.568). None of the four has native review, so they are not counted as stable evidence yet. Use `--list-rules` to see the actual ids, strengths and reasons for your mode and language.

## Narrow a pack with --only and --skip

`--only` (or its alias `--rules`) runs only matching rules. `--skip` removes matching rules from whatever is left. Both take a comma-separated list. A selector is an exact rule id such as `en-contrast-frame`, or a prefix ending in `*` such as `en-post-*` or `id-*`. An unknown selector, or a selection that leaves no rules, stops with an error.

```
node skills/not-just-x/scripts/slop.mjs draft.md --only en-contrast-frame,en-inflated-words
node skills/not-just-x/scripts/slop.mjs draft.md --preset caption --skip en-title-case-headings
node skills/not-just-x/scripts/check.mjs original.md edited.md --only en-*
```

Things to know:

- `--only` is an allowlist, so `--only en-*` leaves out shared rules too. Add them by id or prefix when you want them; for a tight pack, list the exact ids you care about.
- A subset score counts only the selected rules. It is useful for a focused check, and it is not comparable with a full-mode score. `--fail-on` uses that subset score.
- A selector prefix without `*` is treated as an exact id. `--only en` is an error; use `--only en-*` for every English rule.
- `--mode` and `--preset` cannot be combined. `--only`/`--skip` work with either one.

## Put the choice in .notjustx.json

A `.notjustx.json` file in the working directory or a parent applies to `slop.mjs`, `check.mjs` and `repro.mjs`. CLI flags override the same keys in the file.

```json
{
  "preset": "paper",
  "lang": "en",
  "failOn": 40,
  "only": ["en-contrast-frame", "en-inflated-words", "en-post-*"],
  "skip": ["en-plain-adjectives"],
  "glossary": ["Cedar Point", "Acme, Inc."]
}
```

Allowed keys are `mode`, `preset`, `lang`, `failOn`, `failOnFacts`, `allowFacts`, `strictFacts`, `only`, `skip` and `glossary`. Use either `mode` or `preset`, not both. `only` and `skip` accept an array of selectors or one comma-separated string. `failOnFacts` and `strictFacts` are booleans and `allowFacts` is a string or array for the hard fact gate in [QA-GATE.md](QA-GATE.md). `glossary` is an array of exact, case-sensitive terms that `check.mjs` and `changes.mjs` protect; an array entry may contain a comma. In `changes.mjs`, losing a listed term makes that change guessed instead of safe. Missing terms in `check.mjs` are warnings, not a hard gate.

## Read rule ids and frequencies in JSON

`--json` on `slop.mjs`, `check.mjs` and `repro.mjs` includes `ruleHits`, sorted by count and then by id. Each entry has the rule id, how many times it fired, its strength (1 to 3) and whether it is scored in this language.

```json
{
  "ruleHits": [
    { "id": "en-inflated-words", "count": 3, "strength": 2, "scored": true },
    { "id": "triads", "count": 2, "strength": 1, "scored": true }
  ],
  "selection": { "only": [], "skip": ["en-plain-adjectives"] }
}
```

`features` is kept as the older map from rule id to count. `findings` still has every quote, line and fix. When a selection is active, JSON includes `selection` with the resolved selectors; human reports print a `Rules limited` line. Add `--redact` to `slop.mjs`, `check.mjs`, `facts.mjs` or `repro.mjs` to mask emails, links, phone numbers and common token shapes in reports.

## Recommended defaults

1. Run `general` for an unknown draft, then pick a preset once you know the medium. It is the fastest way to drop rules that cannot apply.
2. Start with the full pack for that mode. Use `--skip` to quiet rules that do not fit your house style (common choices: `en-plain-adjectives`, `triads` and `even-rhythm` for short marketing copy).
3. Use `--only` for a deliberate small pack in a pipeline, for example `en-contrast-frame,en-inflated-words,en-stock-opening` or an Indonesian checker on a fixed set of business clichés.
4. For code, the mode has no score; read findings and rule ids. For Mandarin, treat the pack as beta and pair it with a human read: `hc3-zh` covers open QA and finance answers from 2023, and `wiki-zh`, `news-zh` and `generated-zh` add Wikipedia articles, Wikinews news and one newer generated set (420 human, 311 machine, AUC 0.614), still without native review. Japanese, Korean and French are beta packs with 17 rules each, 200 human rows plus 122 to 129 generated texts, and held-out AUC 0.538, 0.574 and 0.568, but no native review, so use them as a checklist rather than a score you trust.
5. Scores below about 80 words, or 80 Chinese characters, include a short-text warning. Read the findings instead of trusting the number on captions and headings.

Per-rule hit rates on the corpora are in [docs/evidence.md](evidence.md). The full rule source with examples is in `skills/not-just-x/rules/`.
