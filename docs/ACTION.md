# GitHub Action and local checks

`action.yml` is a zero-dependency composite action that runs the deterministic not-just-x rules on changed docs, UI strings and prose. It reports findings as GitHub annotations, writes a short job summary, and fails when a scored file reaches `fail-on`.

## Use in a workflow

```yaml
name: Check text
on: [pull_request, push]

jobs:
  not-just-x:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: adramelech-labs/not-just-x@v0.40.0
        with:
          fail-on: 60
```

`fetch-depth: 0` lets the action diff the pull request or push against its base. If the history is shallow or you want a fixed scope, pass files instead:

```yaml
      - uses: adramelech-labs/not-just-x@v0.40.0
        with:
          files: |
            docs/**/*.md
            src/components/*.tsx
          preset: docs
          only: en-connectors,en-inflated-words
          fail-on: 60
```

## Inputs

| Input | Default | Meaning |
|---|---|---|
| `files` | changed files | Files or globs to check, one per line. Supports `*`, `**` and `?`. Empty checks files changed in the pull request or push |
| `mode` | inferred | One of `general`, `content`, `product`, `career`, `academic`, `code`, `ux`, `docs`, `prompt`, `data`, `education`, `formal`. Empty infers `code` from code extensions and `general` otherwise |
| `preset` | empty | Job preset such as `caption`, `email`, `listing`, `cv`, `paper` or `code-comment`; picks a mode. Use instead of `mode` |
| `lang` | detected | Force `en`, `id`, `zh`, `ja`, `ko` or `fr` (`ja`, `ko` and `fr` are beta); empty detects the language automatically |
| `only` | empty | Comma-separated rule ids or trailing `*` prefixes to run exclusively. See [RULES.md](RULES.md) |
| `skip` | empty | Comma-separated rule ids or trailing `*` prefixes to leave out |
| `fact-gate` | empty | Set to `true` to compare each file with its version at `BASE_SHA` (or `HEAD~1`) and exit 3 when a fact change is outside `allow-facts` |
| `strict-facts` | empty | Set to `true` with `fact-gate` to also block check-level items such as a softened duty or lost bound |
| `allow-facts` | empty | Comma-separated exact values or contextual phrases allowed through the fact gate |
| `fail-on` | `60` | Exit with code 2 when a scored file reaches this score (0 to 100). Set empty to report without failing |

Code files get findings and no score, as in `check.mjs`; only scored text triggers `fail-on`. Files over 2 MB and binary files are skipped. The action prints at most 20 findings per file in annotations; the full list stays in the step log.

## GitHub Marketplace listing

The action metadata has a unique name (`not-just-x check`), a description under 125 characters, and `edit-3` / `purple` branding. GitHub Marketplace publication is a manual checkbox on a release and has no REST or GraphQL API. On the release page, use **Publish this Action to the GitHub Marketplace** with primary category **Code quality** and secondary category **Continuous integration**; the repository must stay public with one `action.yml` at the root.

## Run the same check locally

```bash
node tools/action.mjs --fail-on 60 docs/README.md src/ui/copy.tsx
node tools/action.mjs --preset docs --only en-connectors,en-inflated-words --fail-on 60 "docs/**/*.md"
```

The helper uses these environment variables when flags are not given: `INPUT_FILES` (one path or glob per line), `INPUT_MODE`, `INPUT_PRESET`, `INPUT_LANG`, `INPUT_ONLY`, `INPUT_SKIP`, `INPUT_FACT_GATE`, `INPUT_ALLOW_FACTS`, `INPUT_FAIL_ON`, `BASE_SHA`, `HEAD_SHA`, `GITHUB_STEP_SUMMARY`.

Exit codes: `0` clean or below the threshold, `1` usage or missing file, `2` a scored file reached the threshold, `3` the fact gate blocked a fact change outside `allow-facts`.

## Pre-commit hook example

If this repository is cloned next to your project, a local hook can reuse `tools/action.mjs`:

```bash
#!/bin/sh
# .git/hooks/pre-commit
cd "$(git rev-parse --show-toplevel)" || exit 1
git diff --cached --name-only --diff-filter=ACMR -- '*.md' '*.mdx' '*.txt' '*.rst' '*.tsx' '*.jsx' |
  xargs -r node ../not-just-x/tools/action.mjs --fail-on 60
```

The path to `tools/action.mjs` depends on where the repository is cloned. For a portable setup, use the workflow action above or install the skill as a Claude Code plugin and ask the agent to check the diff before you commit.

## Limits

The action runs the deterministic rules only. It does not call a model, edit files, check facts across an edit or upload your text anywhere. A score is not proof of authorship, and a clean run is not a guarantee of good writing. See [evals/detectors/README.md](../evals/detectors/README.md) for what the scores can and cannot say.

For a hard fact gate between two versions, set `fact-gate: true` and `allow-facts` on the action (it compares each checked file with its version at `BASE_SHA` or `HEAD~1`); add `strict-facts: true` to block check-level items too. Or call `check.mjs` in a separate step: `node skills/not-just-x/scripts/check.mjs before.md after.md --fail-on-facts --allow-facts "approved value"` exits with code 3 when a fact change is outside the allowlist; add `--strict-facts` for check-level items. Neither relies on a model. A full CI recipe and the `content-agent-kit` bridge are in [QA-GATE.md](QA-GATE.md).
