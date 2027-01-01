#!/usr/bin/env node
// Command line entry for the npm package: `not-just-x <command> [args...]`.
// Every command runs the same script that ships in skills/not-just-x/scripts.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPTS = join(ROOT, "skills", "not-just-x", "scripts");
const COMMANDS = {
  slop: "slop.mjs",
  check: "check.mjs",
  changes: "changes.mjs",
  facts: "facts.mjs",
  voice: "voice.mjs",
  rhythm: "rhythm.mjs",
  effort: "effort.mjs",
  paper: "paper.mjs",
  route: "route.mjs",
  repro: "repro.mjs",
  update: "update.mjs",
  format: "format.mjs",
  alt: "alt.mjs",
  register: "register.mjs",
  seo: "seo.mjs",
  slides: "slides.mjs",
};

const version = readFileSync(join(ROOT, "skills", "not-just-x", "VERSION"), "utf8").trim();
const help = `not-just-x ${version} - anti-slop and humanizer skill CLI

Usage:
  not-just-x <command> [arguments]

Commands:
  slop      findings and 0-100 score for one or two files
  check     compare a draft and an edit, including facts and rule selection
  changes   list safe and guessed sentence changes, and roll back by change id
  facts     compare two texts for changed numbers, names, dates and claims
  format    check CSS/HTML typography: font families, font sizes, spacing and margins
  alt       check image alt text in HTML, SVG and Markdown: missing, generic, filename, redundant, keyword and long alt
  register  compare a draft and edit for lost casual register or added officialese in English and Indonesian
  seo       check HTML SEO title, meta description and H1 for length, stuffing, claims and stock phrases
  slides    check Markdown slide decks for dense slides, long or missing titles, buzzwords, emoji bullets and stock closers
  voice     voice profile from samples and differences in a draft
  rhythm    descriptive sentence rhythm, punctuation, script and formatting metrics
  effort    suggest a light, standard or heavy editing path from a deterministic pre-score
  paper     citation, statistics and percentage checks for research drafts
  route     suggest a domain core and sub-medium from a request
  repro     one-command JSON reproducer with score, facts and timing
  update    check for or apply a newer release

Global help:
  not-just-x --help
  not-just-x --version

Examples:
  not-just-x slop draft.md --mode general
  not-just-x check before.md after.md --fail-on-facts
  not-just-x changes before.md after.md --safe-only
  not-just-x format styles.css
  not-just-x alt page.html
  not-just-x register draft.md edited.md
  not-just-x seo page.html
  not-just-x slides deck.md

All commands run locally. Only paper --lookup and update use the network.
`;

const argv = process.argv.slice(2);
const first = argv[0];
if (!first || first === "help" || first === "--help" || first === "-h") {
  console.log(help);
  process.exit(0);
}
if (first === "--version" || first === "-v") {
  console.log(version);
  process.exit(0);
}
if (!Object.hasOwn(COMMANDS, first)) {
  console.error(`Unknown command: ${first}\n\n${help}`);
  process.exit(1);
}

const result = spawnSync(process.execPath, [join(SCRIPTS, COMMANDS[first]), ...argv.slice(1)], { stdio: "inherit" });
if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}
process.exit(result.status ?? 1);
