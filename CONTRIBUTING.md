# Contributing to not-just-x

Thanks for helping improve the skill. The best contributions are small, testable and honest about what they change.

## Community standards

By taking part, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md). It covers respect, evidence honesty, data privacy, attribution and how to report a concern privately. For security vulnerabilities, follow [SECURITY.md](SECURITY.md) instead.

## Ways to help

- **Report a false alarm.** Give the sentence, why it is fine, and the language and medium. This is the most useful report of all.
- **Propose a rule.** Open the rule-proposal issue template with the bad pattern, a good example, a bad-before example and which language it belongs to.
- **Improve a reference.** Clarify an example or guidance in `skills/not-just-x/references/` (language files, a medium core, or a sub-medium file) and keep `manifest.json` in sync.
- **Add data.** Open the data proposal template or a pull request with only texts that have a clear licence and can be linked and shared. See `data/README.md` for fields, privacy rules and how to refit weights.
- **Fix code or docs.** Keep the zero-dependency rule for runtime code.

## Before you open a pull request

1. Run `npm test` (or `node --test tests/*.test.mjs`). All tests must pass.
2. If you changed rules or weights, run `node tools/measure.mjs --write` and check the diff in `docs/evidence.md`.
3. If you changed `tools/visuals.mjs` or the banner/social-preview copy, run `npm run visuals` and commit the regenerated SVGs.
4. If you changed `skills/not-just-x/SKILL.md`, `references/`, or rule files, add or update examples and tests for them.
5. Keep commit messages short and specific: what changed and why, e.g. `Add UI error rule for vague 'Something went wrong'`.

For releases, follow [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md) so version files, README translations, docs and GitHub metadata move together.

## Rule guidelines

- A rule must name the reason a reader can check: a fact, a limit, a person, or a cut.
- A rule may not punish a normal habit of careful writers: passives, a single "however", em dashes, formal words, or second-language English unless they pile up.
- Every rule has both sides in its `examples`: text that should fire and text that should stay quiet.
- New domains get their own reference file, tests, examples and evaluation tasks before they are advertised in the README.

## Adding a new medium or sub-medium

1. Pick the domain folder under `skills/not-just-x/references/mediums/`. Add a focused sub-medium file `mediums/<domain>/<sub>.md` with a `#` title, `Use when`, specific checks and examples, then register it in `references/manifest.json` (`subs.<sub>.file` and `when`). For a new domain, add `mediums/<domain>/core.md`, its sub files, the manifest entry and a mode in `scripts/slop.mjs` if needed.
2. Wire it into `SKILL.md`'s domain list and frontmatter description only when the reference exists. `tests/references.test.mjs` checks the manifest, files and links.
3. Add rules to `rules/` if the pattern is mechanical; add behaviour cases to `evals/cases/`.
4. Add at least four practice tasks per language (two for English and two for Indonesian) and run the comparison.
5. Update README's medium table and `docs/ROADMAP.md` status.

## Data contributions

- Add a `.jsonl` file in `data/texts/` with `id`, `lang`, `label`, `genre`, `model`, `licence`, `ref` or `credit`, and `text`.
- Remove personal data, emails, phone numbers, handles, links to private posts and anything you do not have permission to share.
- For social media data, read [docs/DATASETS.md](docs/DATASETS.md), use the `social-data-curator` subagent in `agents/social-data-curator.md`, and filter with `tools/social-curate.mjs`. Raw unshareable files stay in `data/cache/`.
- Add the source row to `data/README.md`.
- Machine texts must say which model and prompt produced them when known.
- Run `npm test`; `tests/data.test.mjs` checks the schema, ids, encoding and curated files.

## README translations

README.md is English, README.id.md is Bahasa Indonesia, README.ms.md is Bahasa Melayu, README.es.md is Español,
README.ja.md is Japanese and README.zh.md is Simplified Chinese. Keep the language switcher at the top of each file, and
update every translation when links, commands or status change. New translations use `README.<lang>.md` next to README.md.
Language packs beyond EN/ID/ZH (French, Brazilian Portuguese and Korean) are planned in `docs/ROADMAP.md`; they wait for the
EN/ID/ZH measurement work, so please do not open a language pack or a partial README before that gate.
Run `npm run links` before pushing.

## Style

- Plain English in docs; Indonesian examples are written as Indonesian, not translated from English.
- Do not add runtime dependencies. Dev tools, if any, stay optional.
- Keep changes focused; one rule or one docs improvement per pull request is easier to review.

## Licence and sign-off

By contributing you agree your changes are released under the Apache License 2.0, and texts keep the licence named with them. Every new commit must carry a Developer Certificate of Origin 1.1 sign-off (`git commit -s`), adding `Signed-off-by: Your Name <you@example.com>` with your commit identity; see [DCO.txt](DCO.txt). Pull requests are checked by the DCO workflow, and maintainers sign off their commits too. Releases up to v0.40.0 remain under the MIT licence; contributions from 2 January 2027 are under Apache-2.0 with DCO 1.1.
