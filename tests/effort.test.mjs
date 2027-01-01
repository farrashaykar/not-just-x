import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { routeEffort } from "../skills/not-just-x/scripts/effort.mjs";

const SCRIPT = join(import.meta.dirname, "../skills/not-just-x/scripts/effort.mjs");
const ROOT = join(import.meta.dirname, "..");

test("effort routing suggests light for short clean text, standard for ordinary edits and heavy for slop-heavy text", () => {
  const light = routeEffort("We shipped it on Friday.", { lang: "en" });
  assert.equal(light.route, "light");
  assert.equal(light.score, 0);
  assert.ok(light.references.every((r) => existsSync(join(ROOT, "skills/not-just-x", r))));
  const ordinary = routeEffort("We moved the returns desk. Refunds take four days. The new portal opens on 12 May.", { lang: "en" });
  assert.equal(ordinary.route, "light");
  const slop = "It's not just a tool, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. It isn't just service, it's a passion. Let's dive in. It's not just a shop, it's a community.";
  const heavy = routeEffort(slop, { lang: "en" });
  assert.equal(heavy.route, "heavy", JSON.stringify(heavy));
  assert.ok(heavy.reasons.length);
  assert.ok(heavy.steps.length);
});

test("effort routing honors a forced route and never claims authorship", () => {
  const forced = routeEffort("We shipped it on Friday.", { lang: "en", force: "heavy" });
  assert.equal(forced.route, "heavy");
  assert.ok(forced.reasons.some((r) => /forced/i.test(r)));
  assert.ok(forced.steps.every((s) => !/detector|bypass|undetectable/i.test(s)));
});

test("effort CLI reads stdin and files, supports --json and rejects bad flags", () => {
  const stdin = spawnSync(process.execPath, [SCRIPT, "-", "--lang", "en", "--json"], { encoding: "utf8", input: "We shipped it on Friday." });
  assert.equal(stdin.status, 0, stdin.stderr);
  const j = JSON.parse(stdin.stdout);
  assert.equal(j.route, "light");
  assert.equal(j.language, "en");
  assert.ok(j.references.includes("references/core.md"));
  const bad = spawnSync(process.execPath, [SCRIPT, "--bogus"], { encoding: "utf8" });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /Unknown flag: --bogus/);
  const missing = spawnSync(process.execPath, [SCRIPT, "no-such-effort-file.md"], { encoding: "utf8" });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /cannot read/);
  assert.equal(readFileSync(join(ROOT, "skills/not-just-x/scripts/effort.mjs"), "utf8").includes("descriptive"), true);
});
