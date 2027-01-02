# Architecture

`not-just-x` is a portable skill folder plus a small evaluation and data laboratory. The runtime needs only Node 20+ and has no
dependencies; the skill also works without Node from its Markdown references.

## The skill folder

```
skills/not-just-x/
├── SKILL.md                     decide what is asked + editing rules + handover checklist
├── references/
│   ├── cli.md                   script flags, output limits, opt-in network and folder-local update details
│   ├── core.md                  universal contract for every medium
│   ├── hardening.md             seven pre-handover checks: vocabulary, punctuation, rhythm, structure, voice, citations, final pass
│   ├── localisation.md          locale adaptation: dates, numbers, currency, units, addresses, legal wording, layout and images
│   ├── manifest.json            domains, cores, sub-mediums and when to use each
│   ├── revision.md              one-pass editing checklist, with an optional saved reread for risky text
│   ├── language/
│   │   ├── english.md           English machine habits and spoken fixes
│   │   ├── indonesian.md        Indonesian habits, register, particles, examples
│   │   ├── chinese.md           Mandarin habits, register, examples
│   │   ├── register.md          formal / neutral / relaxed / slang / chat
│   │   ├── slang-abbreviations.md slang, chat spelling, acronyms and ambiguity
│   │   └── voice.md             matching a person's voice from samples
│   └── mediums/
│       ├── content/             core.md + caption, email, long-form, ads, script
│       ├── product/             core.md + landing, listing, pricing-support, seo
│       ├── career/              core.md + cv, cover-letter, profile, reviews
│       ├── academic/            core.md + abstract, paper, citations-stats
│       ├── code/                core.md + comments, commits-pr, api-reference, readme-docs, quality, errors-logs
│       ├── ux/                  core.md + errors, microcopy, notifications-a11y, alt-text
│       ├── docs/                core.md + readme-api, runbook-adr, changelog-release, guide
│       ├── prompt/              core.md + system, tools, rag-structured, image-prompts
│       ├── data/                core.md + dashboard, charts, metrics-dictionary
│       ├── education/           core.md + feedback, rubric-lesson, quiz
│       └── formal/              core.md + letters, notices, policy-sop, speech, slides
├── rules/
│   ├── shared.mjs               19 shared, UI/UX, prompt and medium rules
│   ├── en.mjs                   44 English rules
│   ├── id.mjs                   35 Indonesian rules
│   ├── zh.mjs                   39 Mandarin Chinese rules (beta, 12 with corpus weights)
│   ├── ja.mjs                   20 beta Japanese rules
│   ├── ko.mjs                   20 beta Korean rules
│   ├── fr.mjs                   20 beta French rules
│   └── weights.json             fitted weights + bias for 89 of 197 rules (105 language slots); the rest use defaults
├── VERSION                      installed skill version, checked by update.mjs
└── scripts/
    ├── slop.mjs                 findings + score + rule selection (--preset, --only, --skip, --list-rules)
    ├── check.mjs                before/after comparison + fact diff + register drift + glossary protection + rule selection
    ├── changes.mjs              sentence-level safe/guessed change list, safe-only filter and rollback by change id
    ├── rhythm.mjs               descriptive sentence/paragraph rhythm, punctuation, script and formatting metrics
    ├── effort.mjs               light/standard/heavy editing route from the deterministic pre-score
    ├── repro.mjs                one-command JSON reproducer: score, rule frequencies, facts and timing
    ├── redact.mjs               masks emails, links, phone numbers and common token shapes in reports
    ├── facts.mjs                numbers, units, time windows, dates, names, quotes, qualifiers, duties, hedges and gaps changed
    ├── format.mjs               typography guard for CSS/HTML: font piles, tiny text, tight leading, wide measure, cramped margins
    ├── alt.mjs                  alt text guard for HTML/SVG/Markdown: missing, generic, filename, redundant, keyword-list and long alt
    ├── register.mjs             register guard: dropped casual terms, added officialese, pronoun shifts and collapsed line breaks in EN/ID
    ├── seo.mjs                  SEO metadata guard for HTML: title and meta description length, stuffing, claims, stock phrases and H1
    ├── slides.mjs               slide-deck guard for Markdown: density, titles, long lines, buzzwords, all caps, emoji bullets and closers
    ├── voice.mjs                voice profile from samples
    ├── paper.mjs                citation, p-value and percentage checks
    ├── route.mjs                suggests a domain core + sub-medium from the request (BM25 over manifest metadata)
    ├── config.mjs               loads .notjustx.json (mode or preset, lang, failOn, failOnFacts, allowFacts, strictFacts, only, skip, glossary) and defines presets
    └── update.mjs               checks GitHub for a newer release; --apply syncs only this skill folder from the exact release
```

### Request flow

1. **Decide** — check, edit, write from notes, or match a voice.
2. **Load references** — core + language + medium core + matching sub-medium (+ register / voice when relevant).
3. **Detect** — with scripts when available (`slop.mjs` / `check.mjs`) and by eye with the reference tables.
4. **Transform** — retell machine-shaped sentences; keep writer's good lines, jokes, punchlines, paragraph breaks and register.
5. **Guard** — facts, dates, qualifiers, bounds, duties, hedges, citations, register, prompt-injection resistance and limits.
6. **Output** — ready text, marked `[fill in: ...]` gaps, at most three short notes.
7. **Review** — one editing pass by default; a saved reread only for long or high-risk text or when the user asks; `check.mjs` and `changes.mjs` show facts and changes.

## Data and evidence loop

```
data/texts + data/cache
        │
        ▼
tools/measure.mjs ──► skills/not-just-x/rules/weights.json
        │            docs/evidence.md
        ▼
evals/compare (blind three-reading judge + fact check + leak test)
evals/run.mjs (trigger and behaviour suites; OpenCode default model or Claude Code)
evals/detectors (open AI-text detector calibration and before/after)
        │
        ▼
README and docs/BENCHMARKS.md tables
```

- **Tracked shareable data** lives in `data/texts/`; restricted data is downloaded to `data/cache/` (git-ignored).
- **Weights** are fitted on 60% of texts and reported on the remaining 40%, split by document hash.
- **Comparison** uses task files with facts; runs are cached by skill version, draft, prompt and model. A changed input makes an old
  run void.
- **Detectors** are calibrated on 200 human + 200 machine texts per language at 5% false alarms. Vanguard is held out. Detector
  scores are secondary evidence, not authorship proof.
- **Visuals** stay small: `tools/visuals.mjs` generates the banner and social-preview SVGs, `docs/assets/demo.png` is a real
  terminal capture, and benchmark numbers live in Markdown tables in README and docs/BENCHMARKS.md.

## Evaluation code

- `evals/compare/run.mjs` — runs each arm in an isolated temp folder with only its skill, using Claude Code or OpenCode's default
  model (same model for editor and judge unless `--model`/`--judge` names another provider model).
- `evals/compare/judge.mjs` — blinds versions, asks three readings (an order, its reverse and a mixed order) and a fact check,
  checks quotes, and optionally a leak test.
- `evals/compare/report.mjs` — mean ranks, bootstrap intervals, pair comparisons, reading agreement, domain breakdown and failure
  reasons.
- `evals/run.mjs` — trigger and behaviour checks through the OpenCode default model (resumable per case, `--model`/`--judge`
  overrides) or Claude Code `claude plugin eval` with a saved baseline. Results across models are in [MODELS.md](MODELS.md).
- `evals/detectors/` — calibration and before/after scoring scripts.
- `experiments/` — reproducible classifier and reference-retrieval experiments; retrieval is applied as the optional
  `scripts/route.mjs` helper, while the classifier stays an experiment because genre confounds limit it.

## Tool integrations

`tools/mcp-server.mjs` exposes `score_text`, `check_edit`, `facts_diff`, `voice_profile`, `paper_check` and `route_text` to MCP
clients over newline-delimited JSON-RPC on standard input and output. It imports the same script exports as the CLI, changes no files
and makes no network calls. See [MCP.md](MCP.md).

`action.yml` and `tools/action.mjs` run the deterministic rules in GitHub Actions or a local pre-commit hook, write annotations and a
job summary, and exit with code 2 when a scored file reaches the fail-on threshold. See [ACTION.md](ACTION.md).

## Medium readiness

All eleven domains are marked Ready in the six README medium tables because each one meets the same checked criteria: a domain core reference with a read-first section, worked examples and a second-pass checklist; two or more sub-medium references with `Use when:` lines and manifest routing aliases; paired English and Indonesian behaviour cases; a clear routing query in `tests/route.test.mjs`; and a row in the README medium table. `tests/mediums.test.mjs` enforces these criteria, including the English-Indonesian case pairing. Ready describes reference and test readiness; it is not a claim of per-medium corpus evidence, and beta language labels stay separate until a wider corpus and native review exist.

## Static playground

`playground/index.html` is a zero-dependency page that runs the same rule engine and fact guard locally in the browser, offline. `.github/workflows/pages.yml` deploys `playground/` to GitHub Pages at https://adramelech-labs.github.io/not-just-x/ on changes to the playground. The playground keeps that existing root URL; a static, script-free links page in `playground/site/index.html` sits beside it at https://adramelech-labs.github.io/not-just-x/site/index.html and is linked from the playground footer. `tools/links.mjs` checks local links in both published pages and requires external links to use https.
`tools/build-playground.mjs` generates `playground/engine.js` from `rules/*.mjs`, `scripts/slop.mjs`, `scripts/facts.mjs`,
`scripts/voice.mjs`, `scripts/config.mjs`, `scripts/redact.mjs` and `rules/weights.json`; `playground/app.js` only renders the
results. `tests/playground.test.mjs` fails when the generated file is stale and compares its findings, rule hits, scores and fact
diffs with the CLI on fixtures across English, Indonesian, Mandarin, code mode and rule selections.

## Zero-dependency rule

Runtime scripts use only Node built-ins (`fs`, `path`, `url`, `crypto`, `child_process` in eval only). This keeps installation to
copying a folder and keeps the supply-chain surface small. Optional dev tools must not become runtime dependencies.
