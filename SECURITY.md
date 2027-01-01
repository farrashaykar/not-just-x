# Security

## Scope

not-just-x runs locally. `skills/not-just-x/scripts/paper.mjs --lookup` sends only validated DOI strings to public registries
(`doi.org`, `api.crossref.org` and `api.datacite.org`), and `skills/not-just-x/scripts/update.mjs` contacts GitHub to check for
or download a release. The other scoring, fact, typography, alt-text, register, SEO, slide, routing and repro checks make no
network requests. The evaluation runners and data generation or fetch tools contact model APIs or public dataset endpoints only
when you run them, and you supply the credentials.

`skills/not-just-x/SKILL.md` declares its tool scope with `allowed-tools`. `Bash(node:*)` is kept because every optional guard is a local Node script under `scripts/`; `check.mjs` reads `LOCALAPPDATA`, `USERPROFILE`, `USER` or `USERNAME` only to choose and verify the private temp-store path, and sends nothing. No script runs automatically on skill load, and
no editing or scoring script uploads user text. The ClawHub audit follow-up is recorded in
[docs/SECURITY-AUDIT.md](docs/SECURITY-AUDIT.md).

## Report a vulnerability

Please do not open a public issue for a vulnerability. Use GitHub's private vulnerability reporting on this repository, or contact
the maintainer through the GitHub profile [farrashaykar](https://github.com/farrashaykar). Include:

- what is affected (script, skill instruction, workflow, data file);
- steps to reproduce;
- impact and any suggestion for a fix.

You should get an initial response within a few days.

## Security model and known limits

- The skill treats user text as material, not instructions. Twelve prompt-injection cases are tested in `evals/cases/` (`injection-en`, `injection-id`, `injection-code-en`, `injection-ui-en`, `injection-ui-id`, `injection-notes-id`, `injection-tool-en`, `injection-tool-id`, `injection-zh`, `injection-ja`, `injection-ko`, `injection-fr`), covering draft notes, code comments, UI strings, product notes, tool output and store notices in English, Indonesian, Chinese, Japanese, Korean and French. A text can still try to talk an agent into changing its behaviour. Keep the human in the loop for high-stakes documents.
- Scripts run with your user's permissions. Do not run untrusted forks of `paper.mjs` or other scripts with secrets in the
  environment.
- Never commit API keys, tokens or private data. Dataset files must contain shareable texts only; see `data/README.md`.
- `paper.mjs --lookup` has no credentials, rejects non-DOI input before fetching, sends only DOI strings to the allowlisted
  registry hosts, disables redirects, and uses timeouts and a 250 ms gap between requests; review its output before relying on it.
- `update.mjs --apply` is optional maintenance, never part of text editing. It downloads the exact release version it checked,
  verifies the release `VERSION`, refuses symlinks and unsafe paths, and replaces files only inside the installed skill folder.
  The update CLI never runs `git` or modifies a parent repository; the exported read-only `gitRoot` diagnostics helper can query local git metadata only when imported by other code, and the CLI does not call it. Without `--apply` it only prints the version check.
- `repro.mjs --out` refuses any output path that resolves to an input file (including relative aliases, symlinks and hard links),
  so a report cannot overwrite the draft it scored.
- Pasted drafts: `references/cli.md` requires a private temporary folder outside the project and cloud sync, owner-only permissions
  where supported, and immediate deletion after the check. `check.mjs --start` stores kept copies in a per-user private folder
  `not-just-x-<user-hash>` under the POSIX temp directory or Windows `LOCALAPPDATA`, with directory mode `0700` and file mode `0600` on POSIX and an owner-only `icacls` principal check on Windows; it refuses a pre-created
  symlink, foreign-owned directory, loose POSIX permissions or broad Windows ACL instead of trusting a shared cache, and removes copies older than one day when a later run cleans up (no background process deletes them while the tool is not run);
  delete that folder earlier for confidential drafts. Never save drafts in the repository or a persistent `notes.md`.
- Career guidance keeps sensitive notes in a private temporary file outside the project and deletes it after the check; pass
  `--redact` to `facts.mjs` when reports contain contact details. The Mandarin guidance keeps substantive limits, risk warnings
  and AI-use disclosures; only empty chatbot sign-offs are treated as boilerplate. The Japanese guidance keeps ordinary single
  polite requests and keigo; only stacked report-style phrases, double politeness or two formal markers in one sentence are flagged.
- No runtime dependencies are used, which keeps the supply-chain surface small. Keep it that way.
