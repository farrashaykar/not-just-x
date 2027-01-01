# Context and token profile (1 January 2027, 0.37.0)

This is a static size snapshot taken during batch 5B, not a tokenizer measurement. It explains why the 0.36.0 comparison used so many read tokens and what batch 5L must trim. Estimates use a simple rule: non-CJK characters divided by four, plus 0.9 tokens per CJK character. Real tokenizers differ.

## Static inventory

- `skills/not-just-x/SKILL.md`: 198 lines, 24,378 bytes (about 6,100 estimated tokens).
- `references/`: 73 Markdown and JSON files, 350,413 bytes, 4,368 lines in total.
- `references/manifest.json`: 815 lines, 22,915 bytes (about 5,700 estimated tokens); it is shipped for `route.mjs`, not read whole by a careful editor.
- Largest single references: `references/core.md` 55 lines (11,323 bytes), `references/language/indonesian.md` 114 lines (9,218 bytes), `references/hardening.md` 79 lines (9,937 bytes), `references/formatting.md` 66 lines (8,056 bytes), `references/localisation.md` 83 lines (8,188 bytes), `references/language/english.md` 98 lines (8,119 bytes).

## Typical read path (one language, one medium)

Sum of `SKILL.md`, `references/core.md`, `references/hardening.md`, the medium core and one sub file (`content/newsletter.md`), plus the language file:

| Language | Files | Lines | Bytes | Estimated tokens |
|---|---:|---:|---:|---:|
| English (`en`) | 6 | 568 | 65,642 | 16,426 |
| Indonesian (`id`) | 6 | 584 | 66,741 | 16,702 |
| Mandarin (`zh`) | 6 | 557 | 66,168 | 16,754 |
| Japanese (`ja`) | 6 | 555 | 66,162 | 16,750 |
| Korean (`ko`) | 6 | 549 | 64,571 | 16,442 |
| French (`fr`) | 6 | 555 | 65,756 | 16,367 |

This is a moderate static path, not the 123k read tokens recorded for the 0.36.0 English comparison arm. The gap comes from the agent loop: loading more reference files than needed, re-reading files, and echoing large tool outputs across a long run. The official comparison numbers are in [evals/compare/RESULTS.md](../evals/compare/RESULTS.md): about 123,500 read tokens and 74 seconds per English text, against about 27,000 and 23 seconds for the lightest peer.

## What 5L should change

- Score-based effort routing: clean or short texts take a light path with the fewest references; ordinary edits take the standard path; only heavy or risky edits load the full checklist.
- Read references once and only the selected language, domain and medium files; avoid loading all six language files or the whole manifest.
- Keep the default edit single-pass and measure median tokens and duration before and after on the same texts, without losing recorded checks.

Related: [RESEARCH-2027-01-01.md](RESEARCH-2027-01-01.md), [AUTONOMOUS-PLAN.md](AUTONOMOUS-PLAN.md), [ROADMAP.md](ROADMAP.md).
