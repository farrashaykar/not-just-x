# Content QA gate

Use `check.mjs --fail-on-facts` as a hard gate in CI, a pre-commit hook or a content pipeline. It compares an original text with an edited text and exits with code 3 when a `changed` fact falls outside an explicit allowlist. Add `--strict-facts` to also block `check`-level items such as a softened duty, a lost bound or a range that became separate choices. It uses only local Node scripts: no model, no API key, no network.

## One command

```
node skills/not-just-x/scripts/check.mjs before.md after.md --fail-on-facts --allow-facts "40 loaves,18 April"
```

- Exit code 0: no changed fact outside the allowlist.
- Exit code 2: the slop score reached `--fail-on`, if that flag is also used.
- Exit code 3: at least one blocked fact change is outside the allowlist.
- Exit code 1: usage or file error.

`--allow-facts` takes a comma-separated list of case-insensitive values or contextual phrases. A bare value matches an old or new value exactly (`"40"` allows that side only; `"40,50"` allows both sides). A phrase of two or more words, or a CJK phrase, matches the before/after sentence pair around the changed fact: `"40 loaves"` allows the change from `We sold 40 loaves` to `We sold 41 loaves`, and `"18 April"` allows a date change in that sentence. Bare kind names such as `"date"` no longer approve every change in a class; name the value or the phrase. The same rules apply to ISO dates and CJK date phrases.

By default the gate blocks `changed` items. Level `check` items (a dropped hedge, a softened duty, a lost bound, a moved citation) are reported as warnings without failing the gate unless you add `--strict-facts` (or `strictFacts: true` in `.notjustx.json`); with strict mode they block too and need an allowlist entry or a rewrite. Enable `--strict-facts` (or the config equivalent; in the composite Action use `strict-facts: true`).

JSON output adds a `factsGate` object when the gate is enabled:

```json
{
  "facts": { "changed": 0, "check": 2, "items": [] },
  "factsGate": { "enabled": true, "allow": ["40 loaves", "18 April"], "blocked": 0, "strict": false }
}
```

## Keep the setting in .notjustx.json

```json
{
  "preset": "docs",
  "failOnFacts": true,
  "strictFacts": false,
  "allowFacts": ["40 loaves", "18 April"]
}
```

`check.mjs before.md after.md` then applies the gate without repeating the flags. A `--allow-facts` flag replaces the config list for that run.

The composite GitHub Action in [ACTION.md](ACTION.md) exposes the same gate as inputs: set `fact-gate: true` and `allow-facts: "40 loaves,18 April"`. It compares each checked file with its version at `BASE_SHA` (or `HEAD~1` when no base SHA is set) and exits 3 on a blocked fact.

## CI step against the base version

In a pull request, compare the base version with the proposed version:

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- name: Fact gate
  env:
    ALLOW_FACTS: "40 loaves,18 April"
  run: |
    git show "origin/${{ github.base_ref }}:docs/guide.md" > before.md
    node skills/not-just-x/scripts/check.mjs before.md docs/guide.md \
      --preset docs --fail-on-facts --allow-facts "$ALLOW_FACTS"
```

The same pattern works in GitLab CI, a pre-commit hook or a release script: export the approved original, run the check, and let exit code 3 stop the job.

## Bridge to content-agent-kit

[content-agent-kit](https://github.com/farrashaykar/content-agent-kit) vendors this skill as its quality layer. In its QA stage, add the fact gate as the last check before publishing:

1. Keep the pre-edit draft supplied by the writer.
2. Run the edit or humanizing stage to produce the candidate text.
3. Run `check.mjs draft.md candidate.md --fail-on-facts --allow-facts "<approved changes>"`.
4. Send exit code 3 back to the editor with the JSON `facts` list; only a person may add an item to the allowlist.
5. Store the JSON report with the release record so the approved change is visible later.

## Glossary, register and change review

`check.mjs` also compares register in English and Indonesian and reports dropped casual terms, added officialese, pronoun shifts or collapsed line breaks. Add a `glossary` array to `.notjustx.json` (or pass `--glossary "Cedar Point,Acme"`) to watch protected terms: each term is matched literally and case-sensitively, and the report warns when it is missing or used fewer times. Glossary warnings do not change exit code 3 unless the term also appears in the fact diff; fix the draft or approve the fact explicitly.

When a reviewer wants to see or undo individual edits, run `changes.mjs before.md after.md`: it lists sentence changes with ids, marks each `safe` or `guessed`, and supports `--safe-only` and `--revert <ids>`. Safe means no detected fact item or protected glossary term changed; a new sentence is always guessed. Rollback prints the reconstructed text, it does not edit files. Read the changed sentences before trusting the label.

## What the gate does and does not do

- It checks fidelity to the draft you pass in, not whether the draft's facts are true. Verify sources separately; use `paper.mjs` for citations, p-values, reference lists and optional DOI lookup.
- It does not compare files in batch mode. Pass two versions explicitly.
- It does not block `check`-level warnings by default; add `--strict-facts` to block them, and pair it with `--fail-on` if you also want a style threshold.
- Names written in Han characters and month-less dates in Mandarin are documented limits and still need a human read; see [FAQ.md](FAQ.md).
