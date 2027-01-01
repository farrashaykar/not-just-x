# Context and token profile (1 January 2027, 0.40.0 work)

This is a static size snapshot, not a tokenizer measurement. It explains why the 0.36.0 comparison used so many read tokens and what batch 5L trims. Estimates use a simple rule: non-CJK characters divided by four, plus 0.9 tokens per CJK character. Real tokenizers differ.

## Static inventory

- `skills/not-just-x/SKILL.md`: 199 lines, 25,544 bytes (about 6,391 estimated tokens).
- `references/`: 73 Markdown and JSON files, 351,911 bytes, 4,376 lines in total.
- `references/manifest.json`: 821 lines, 23,189 bytes (about 5,797 estimated tokens); it is shipped for `route.mjs`, not read whole by a careful editor.
- Largest single references: `references/core.md` 55 lines (11,409 bytes), `references/language/indonesian.md` 114 lines (9,218 bytes), `references/hardening.md` 79 lines (9,937 bytes), `references/formatting.md` 66 lines (8,056 bytes), `references/localisation.md` 83 lines (8,188 bytes), `references/language/english.md` 98 lines (8,119 bytes).

## Typical read path (one language, one medium)

Sum of `SKILL.md`, `references/core.md`, `references/hardening.md`, the medium core and one sub file (`content/newsletter.md`), plus the language file:

| Language | Files | Lines | Bytes | Estimated tokens |
|---|---:|---:|---:|---:|
| English (`en`) | 6 | 569 | 66,894 | 16,738 |
| Indonesian (`id`) | 6 | 585 | 67,993 | 17,014 |
| Mandarin (`zh`) | 6 | 558 | 67,420 | 17,066 |
| Japanese (`ja`) | 6 | 556 | 67,414 | 17,062 |
| Korean (`ko`) | 6 | 550 | 65,823 | 16,754 |
| French (`fr`) | 6 | 556 | 67,008 | 16,679 |

This is a moderate static path, not the 123,525 read tokens per English text recorded for the 0.36.0 comparison arm. The gap comes from the agent loop: loading more reference files than needed, re-reading files, and echoing large tool outputs across a long run. The official comparison numbers are in [evals/compare/RESULTS.md](../evals/compare/RESULTS.md): about 123,525 read tokens and 74 seconds per English text, against about 27,013 and 23 seconds for the lightest peer.

## Read paths (static estimate)

`SKILL.md` now tells an ordinary edit to read the language file, the matching medium core and one sub file, and to skip `core.md`, `revision.md`, `hardening.md`, `formatting.md`, `cli.md` and the scripts unless the job or a long/high-risk text needs them. `effort.mjs` adds a light, standard or heavy budget hint from the deterministic pre-score. The table shows static reference reads for the same typical medium, not a model-run token count:

- **Default text edit:** `SKILL.md`, the language file, medium core and one sub file (4 files).
- **Light:** `SKILL.md`, `references/core.md` and the language file (3 files).
- **Standard:** the six-file typical path (light plus `hardening.md`, medium core and one sub file).
- **Heavy:** the standard path plus `references/revision.md` (7 files).

| Language | Default edit (4 files) | Light (3 files) | Standard (6 files) | Heavy (7 files) |
|---|---:|---:|---:|---:|
| English (`en`) | 11,389 | 11,276 | 16,738 | 17,754 |
| Indonesian (`id`) | 11,665 | 11,552 | 17,014 | 18,030 |
| Mandarin (`zh`) | 11,717 | 11,604 | 17,066 | 18,082 |
| Japanese (`ja`) | 11,713 | 11,600 | 17,062 | 18,078 |
| Korean (`ko`) | 11,405 | 11,292 | 16,754 | 17,770 |
| French (`fr`) | 11,330 | 11,217 | 16,679 | 17,695 |

The default and light paths remove about a third of a single static read. Most of the saved cost in a real session would come from fewer loop turns and from not re-reading the same references, which is why one editing pass is the default and a saved second read is reserved for long or high-risk text.

## What 5L changes

- Score-based effort routing: clean or short texts take a light path with the fewest references; ordinary edits take the standard path; only heavy or risky edits load the full checklist.
- One editing pass by default; `references/revision.md` stays a checklist used while writing, with an optional saved reread for long or high-risk text.
- Read references once and only the selected language, domain and medium files; avoid loading all six language files or the whole manifest.
- `changes.mjs` lists sentence edits with rollback ids; `check.mjs` adds register drift and glossary protection without adding another reading pass.
- The OpenCode comparison runner now gives each call a private temporary home with a copy of the provider config and imported credentials and runs `opencode --standalone`, so a globally installed skill with the same name cannot leak into an arm. A single-task smoke check confirmed the skill files were read from the temporary copy; it is not a cost result.
- Model-run token and duration measurement against the 0.36.0 English baseline remains open. No median token/time reduction is claimed until a full isolated comparison is recorded; the one-task smoke check still read about 124k tokens on an easy English task, so the target is not met.

Related: [RESEARCH-2027-01-01.md](RESEARCH-2027-01-01.md), [AUTONOMOUS-PLAN.md](AUTONOMOUS-PLAN.md), [ROADMAP.md](ROADMAP.md).
