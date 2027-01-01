# Code quality and global standards

Checked 31 December 2026; updated 1 January 2027. This page records the global standards used to strengthen the `code` medium, and an honest self-check of this repository against them. It is a working checklist, not a certification, audit report or claim of compliance with any standard.

## Standards checked

| Standard or guide | Version / status checked | What it gives this project | Official link |
|---|---|---|---|
| ISO/IEC 25010 | 2023 edition (published 15 November 2023), nine product quality characteristics | A shared checklist for quality requirements, findings and trade-offs | https://www.iso.org/standard/78176.html |
| ISO/IEC 5055 | 2021 edition; automated source code quality measures | Four structural quality views: security, reliability, performance efficiency and maintainability, built from severe CWE weaknesses | https://www.iso.org/standard/80623.html |
| OWASP ASVS | 5.0.0 stable (published 30 May 2025) | Verifiable web application security requirements when a project has a web surface | https://asvs.owasp.org/ |
| OWASP Top 10 | Current OWASP Top 10 project list | Awareness categories for web application risk; not a complete assurance standard | https://owasp.org/www-project-top-ten/ |
| CWE Top 25 | 2025 list (released December 2025); CWE-79, CWE-89 and CWE-352 lead the list | Common weakness IDs for finding reports and review checklists | https://cwe.mitre.org/top25/archive/2025/2025_cwe_top25.html |
| SEI CERT Secure Coding Standards | C, C++, Java, Perl and Android standards hosted by SEI | Language-specific secure coding rules with stable IDs | https://cmu-sei.github.io/secure-coding-standards/ |
| NIST SP 800-218 SSDF | Version 1.1 final (February 2022) | Secure development practices in four groups: prepare the organization, protect the software, produce well-secured software and respond to vulnerabilities | https://csrc.nist.gov/pubs/sp/800/218/final |
| W3C WCAG | 2.2 W3C Recommendation (October 2023; updated December 2024) | Accessibility success criteria for web content, the playground and UI copy | https://www.w3.org/TR/WCAG22/ |
| Google Engineering Practices and Style Guides | Current public guides | Practical code review criteria (design, functionality, complexity, tests, naming, comments, style, documentation) and language conventions; project habits still win | https://google.github.io/eng-practices/ and https://google.github.io/styleguide/ |

How to cite them in review text and quality findings:

- Name the standard, edition and requirement ID only when the team has the source open. Do not invent clause or requirement numbers.
- A mapping points a reviewer to a check. It does not prove security, accessibility, quality or compliance.
- Use CWE IDs for weakness classes, ISO/IEC 25010 characteristics for quality attributes, ASVS requirement IDs for web controls, and WCAG success criteria for accessibility. Leave unknowns as `[fill in: source or requirement ID?]`.

## How the `code` medium uses the standards

The `code/quality` reference applies these lenses when editing quality reports, review checklists, technical-debt notes and secure-coding guidance: evidence and location first, a plain severity scale, facts separated from risks and preferences, small testable fixes, and no "best practice" or "fully compliant" hand-waving. The other code references keep their existing jobs: `comments.md`, `commits-pr.md`, `api-reference.md`, `readme-docs.md` and `errors-logs.md`.

## Repository self-check against ISO/IEC 25010:2023

| Characteristic | Current evidence in this repository | Gaps or caution |
|---|---|---|
| Functional suitability | 413 unit tests, deterministic golden CLI outputs, playground parity with the CLI, 105 behaviour cases, 12 prompt-injection cases | First full 105-case behaviour run is recorded (one run per case, no baseline, same model editor/judge); earlier 61-case rows are historical |
| Performance efficiency | Zero runtime dependencies, small Node scripts, `tools/bench.mjs`, browser playground runs locally | No formal performance budget or memory profile; eval and classifier scripts are not production services |
| Compatibility | Node 20+ engines; CI on Ubuntu 20, 22 and 26 and Windows 24; static playground | macOS CI is manual while hosted capacity settles; browser UI is not tested across a browser matrix |
| Interaction capability | Accessible playground markup, light/dark system colours, keyboard submit shortcut, alt-text guard and guidance | No formal WCAG 2.2 audit, screen-reader test or browser accessibility scan |
| Reliability | Data checksum manifest, PII/contact scan test, deterministic tests, coverage job, CI on every push | Coverage is about 93.9% lines and 84.4% branches, below the 95/85 aims; no fuzzing beyond the ReDoS regression |
| Security | No runtime dependencies, `SECURITY.md`, prompt-injection cases, `--redact` for reports, dependency-free scripts, least-privilege workflow permissions, npm OIDC provenance; ClawHub audit follow-up in `docs/SECURITY-AUDIT.md`, `allowed-tools` scope, folder-local updater refusing symlinks, safe `repro --out` input-overwrite guard and opt-in DOI lookup allowlist | No third-party SAST/DAST run, no independent security audit, no formal threat model, no signed-commit enforcement |
| Maintainability | Small modules, JSDoc on exports, `jsconfig.json`, custom lint/links/visuals/meta checks, six READMEs and docs-drift tests | No automated type checker is bundled because the repo stays zero-dependency; historical roadmap sections are long |
| Flexibility | MIT licence, portable skill folder, npm CLI, Claude Code plugin, OpenCode skill, static browser page | No packaged plugin for other agent harnesses; data sources stay gated by licence and platform terms |
| Safety | Fact guard preserves numbers, names, dates, qualifiers and units; gaps are written as `[fill in: ...]`; beta labels stay until native review; no invented data or results | High-stakes text still needs a human to check facts; native review for the four beta languages is missing |

## Repository self-check against selected practices

| Standard or practice | Where this repository maps it | Honest gap |
|---|---|---|
| ISO/IEC 5055 structural measures | Zero-dependency Node scripts keep the codebase small; tests and lint cover CLI, parser and guard paths; CWE IDs are used in code-quality guidance | No static analyser measures the four ISO/IEC 5055 factors or produces a weakness density |
| NIST SSDF 1.1 | PO: security policy, release checks and roles are documented in `SECURITY.md`, `CONTRIBUTING.md`, `docs/RELEASE_CHECKLIST.md`; PS: tags, releases and npm OIDC provenance; PW: tests, lint, links, format guard and prompt-injection checks; RV: vulnerability reporting in `SECURITY.md` | No formal threat model, no periodic external scan, no signed archives beyond npm provenance and GitHub release tags |
| OWASP ASVS 5.0.0 / OWASP Top 10 | The project is a local CLI, skill and static page with no login, database or server session; CLI flags are validated, input files report errors and the playground makes no network request | Not a web application, so most ASVS controls are not applicable; no claim of ASVS conformance; prompt-injection defence is tested on cases, not proven for every input |
| CWE Top 25 (2025) | The codebase has no browser rendering, SQL database, authentication or remote server; relevant local risks are handled by CLI flag validation, missing-file errors, redaction, input-overwrite refusal, symlink/path checks in the updater and prompt-injection cases | The project still executes local Node code and tar tooling in maintenance scripts; no dedicated command-injection or path-traversal audit beyond review and tests |
| SEI CERT secure coding standards | The project is JavaScript/Node, not C, C++, Java, Perl or Android; the useful ideas (validate input, check errors, do not ignore exceptions, keep errors clear) are reflected in CLI validation, tests and guidance | No CERT language standard applies directly to the JavaScript sources; no formal mapping table per rule |
| WCAG 2.2 | Playground uses semantic headings, form labels, buttons, text contrast variables and a short-text warning; alt-text guidance and `alt.mjs` cover image descriptions | No WCAG 2.2 conformance audit or automated accessibility test in CI |
| Google Engineering Practices and Style Guides | Pull requests, commits, review comments and code review replies are guided by `commits-pr.md`; project style is consistent across the existing tree; reviews separate blockers from nits | No enforced JavaScript formatter or language style-guide lint beyond `tools/lint.mjs`; no reviewer checklist automation |

## What would change this assessment

- Add optional local static analysis or type checking without adding runtime dependencies, and record the results here.
- Raise coverage to the 95% line and 85% branch aims, especially the CLI paths of `evals/run.mjs` and `evals/compare/run.mjs`.
- Run an independent security review and an accessibility audit for the static playground, and record findings without inflating them.
- Record real native review for the beta language packs; until then those labels stay beta.
- Re-run the behaviour matrices after the newer cases before quoting pass rates.
