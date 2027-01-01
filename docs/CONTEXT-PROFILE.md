# Context and token profile (1 January 2027, 0.39.0 work)

This is a static size snapshot, not a tokenizer measurement. It explains why the 0.36.0 comparison used so many read tokens and what batch 5L trims. Estimates use a simple rule: non-CJK characters divided by four, plus 0.9 tokens per CJK character. Real tokenizers differ.

## Static inventory

- `skills/not-just-x/SKILL.md`: 198 lines, 24,448 bytes (about 6,117 estimated tokens).
- `references/`: 73 Markdown and JSON files, 351,686 bytes, 4,371 lines in total.
- `references/manifest.json`: 816 lines, 22,964 bytes (about 5,741 estimated tokens); it is shipped for `route.mjs`, not read whole by a careful editor.
- Largest single references: `references/core.md` 55 lines (11,409 bytes), `references/language/indonesian.md` 114 lines (9,218 bytes), `references/hardening.md` 79 lines (9,937 bytes), `references/formatting.md` 66 lines (8,056 bytes), `references/localisation.md` 83 lines (8,188 bytes), `references/language/english.md` 98 lines (8,119 bytes).

## Typical read path (one language, one medium)

Sum of `SKILL.md`, `references/core.md`, `references/hardening.md`, the medium core and one sub file (`content/newsletter.md`), plus the language file:

| Language | Files | Lines | Bytes | Estimated tokens |
|---|---:|---:|---:|---:|
| English (`en`) | 6 | 568 | 65,798 | 16,464 |
| Indonesian (`id`) | 6 | 584 | 66,897 | 16,740 |
| Mandarin (`zh`) | 6 | 557 | 66,324 | 16,792 |
| Japanese (`ja`) | 6 | 555 | 66,318 | 16,788 |
| Korean (`ko`) | 6 | 549 | 64,727 | 16,480 |
| French (`fr`) | 6 | 555 | 65,912 | 16,405 |

This is a moderate static path, not the 123,525 read tokens per English text recorded for the 0.36.0 comparison arm. The gap comes from the agent loop: loading more reference files than needed, re-reading files, and echoing large tool outputs across a long run. The official comparison numbers are in [evals/compare/RESULTS.md](../evals/compare/RESULTS.md): about 123,525 read tokens and 74 seconds per English text, against about 27,013 and 23 seconds for the lightest peer.

## Effort routes (static estimate)

`effort.mjs` picks a route from the deterministic pre-score. The table shows the static reference read for the same typical medium, not a model-run token count:

- **light:** `SKILL.md`, `references/core.md` and the language file (3 files).
- **standard:** the six-file typical path (light plus `hardening.md`, medium core and one sub file).
- **heavy:** the standard path plus `references/revision.md` (7 files).

| Language | Light files | Light estimated tokens | Standard estimated tokens | Heavy estimated tokens |
|---|---:|---:|---:|---:|
| English (`en`) | 3 | 11,002 | 16,464 | 17,480 |
| Indonesian (`id`) | 3 | 11,278 | 16,740 | 17,756 |
| Mandarin (`zh`) | 3 | 11,330 | 16,792 | 17,808 |
| Japanese (`ja`) | 3 | 11,326 | 16,788 | 17,804 |
| Korean (`ko`) | 3 | 11,018 | 16,480 | 17,496 |
| French (`fr`) | 3 | 10,943 | 16,405 | 17,421 |

The light route removes about a third of a single static read. Most of the saved cost in a real session comes from fewer loop turns and from not re-reading the same references, which is why one editing pass is the default and a saved second read is reserved for long or high-risk text.

## What 5L changes

- Score-based effort routing: clean or short texts take a light path with the fewest references; ordinary edits take the standard path; only heavy or risky edits load the full checklist.
- One editing pass by default; `references/revision.md` stays a checklist used while writing, with an optional saved reread for long or high-risk text.
- Read references once and only the selected language, domain and medium files; avoid loading all six language files or the whole manifest.
- `changes.mjs` lists sentence edits with rollback ids; `check.mjs` adds register drift and glossary protection without adding another reading pass.
- Model-run token and duration measurement against the 0.36.0 English baseline remains open until a run is isolated from the machine's globally installed skill; only the static profile above is recorded so far.

Related: [RESEARCH-2027-01-01.md](RESEARCH-2027-01-01.md), [AUTONOMOUS-PLAN.md](AUTONOMOUS-PLAN.md), [ROADMAP.md](ROADMAP.md).
