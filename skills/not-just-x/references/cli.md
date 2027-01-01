# Scripts, flags and network limits

The skill works without Node by reading the reference files. If Node 20 or newer is available, these scripts print one local report per file you pass and then exit. They never watch files, schedule background work or generate text on their own. The frontmatter `allowed-tools` scope in `SKILL.md` is the intended tool set: file reading and editing, search, and `node` commands only.

## Main check

```bash
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" --start draft.md --mode content     # before you edit; keeps a copy of the original
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" draft.md --mode content             # after you edit; compares with that copy
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" a.md b.md c.md                      # one report per file
node "${CLAUDE_SKILL_DIR}/scripts/check.mjs" draft.md                            # check without an edit
```

The first call lists what sounds machine-made and keeps a copy of the original in the system temp folder for one day. The second compares score before and after, patterns that are left or new, and every number, name, date, quote, link, citation, qualifier, bound, duty marker or hedge that changed. Modes: `general`, `content`, `product`, `career`, `academic`, `code`, `ux`, `docs`, `prompt`, `data`, `education`, `formal`. If your agent does not fill in `${CLAUDE_SKILL_DIR}`, use the folder this file is in.

**Pasted drafts and privacy.** Prefer passing files the user already has. If you must save pasted originals and edits to compare them, use a private temporary folder outside the project, repository and cloud-synced storage, with owner-only permissions where the OS supports them, save only the two versions needed, and delete both files immediately after the check. Do not leave confidential personal, academic or business drafts in a shared folder, repository, backup path or persistent `notes.md`. `check.mjs --start` stores its copy in a per-user private system temp folder `not-just-x-<user-hash>` with directory mode `0700` and file mode `0600` where the OS supports POSIX permissions; it refuses a pre-created symlink, foreign-owned directory or loose permissions instead of trusting a shared cache, and removes copies older than one day the next time it runs. Delete that temp folder after the check if you want them gone sooner.

- In CI or a pre-commit hook, `check.mjs --fail-on-facts` exits with code 3 when a fact changed outside the `--allow-facts` whitelist. Approve a line by adding its value or phrase to the whitelist; do not widen the whitelist to hide an accident.
- `--json`, `--redact`, `--fail-on`, `--only`/`--rules`, `--skip`, `--preset`, `--lang` and `.notjustx.json` are documented in the repository's `docs/RULES.md` and `--help` output.

## Other guards

- `paper.mjs` checks citations, p-values and DOI formats; see `references/mediums/academic/core.md`. Only `paper.mjs --lookup` uses the network.
- `scripts/alt.mjs page.html` checks HTML, SVG or Markdown image alt text with `--json`, `--redact` and `--fail`; see `references/mediums/ux/alt-text.md`.
- `scripts/register.mjs draft.md edited.md` checks casual terms, line breaks and officialese in English or Indonesian with `--json` and `--fail`; see `references/language/register.md`.
- `scripts/seo.mjs page.html` checks the SEO title, meta description and H1 with `--json`, `--redact` and `--fail`; see `references/mediums/product/seo.md`.
- `scripts/slides.mjs deck.md` checks slides separated by `---` with `--json`, `--redact` and `--fail`; see `references/mediums/formal/slides.md`.
- `scripts/repro.mjs` writes a JSON reproducer with `--json` or `--out file`. It refuses an `--out` path that resolves to an input file (including hard links and symlinks), so it cannot overwrite drafts.
- `scripts/facts.mjs --redact` masks emails, links, phone numbers and common tokens in its report; use it when a draft contains contact details.

## Output limits

Each command reads only the files or standard input you pass, prints one bounded report per input, and exits. There is no daemon, file watcher, recursive generator or automatic retry loop. `check.mjs --start` keeps one copy of one input for at most one day in the system temp folder with owner-only permissions where supported and deletes expired copies on later runs. `update.mjs` removes its temporary download folder in a `finally` block. Reports grow with the size of the text you provide, so cap input size in automated jobs and set command timeouts as you would for any local linter.

## Network: opt-in only

No editing or scoring script sends your text anywhere. Only two optional commands make network requests:

- `paper.mjs --lookup` sends only validated DOI strings (never draft text) to `doi.org`, `api.crossref.org` and `api.datacite.org`, with a 15-second timeout per request, a 250 ms gap between DOIs and redirects disabled. Without `--lookup`, `paper.mjs` is fully offline.
- `update.mjs` contacts `api.github.com` (and `raw.githubusercontent.com` or `codeload.github.com` as fallback/download) to compare versions or fetch a release. It sends no user data. Without `--apply` it only prints a version check. With `--apply` it writes and extracts a temporary release folder under the OS temp directory (removed in a `finally` block), verifies the release `VERSION`, refuses symlinks in the release and target, and syncs files only inside the installed skill folder; the update CLI never runs `git` or edits parent folders. The exported read-only `gitRoot` diagnostics helper can query local `git rev-parse` only when imported and is not called by the CLI. Review the command by hand before applying an update.

The evaluation and data-generation scripts in the repository are separate from the skill and use the network only when a maintainer runs them with their own credentials.
