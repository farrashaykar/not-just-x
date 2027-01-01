import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { isMain } from "../skills/not-just-x/scripts/cli.mjs";

const ROOT = realpathSync(join(import.meta.dirname, ".."));

function withTempDir(fn) {
  const dir = mkdtempSync(join(tmpdir(), "not-just-x-cli-"));
  try { return fn(dir); } finally { rmSync(dir, { recursive: true, force: true }); }
}

test("isMain accepts the real path and rejects other files", () => {
  const script = join(ROOT, "skills/not-just-x/scripts/cli.mjs"), url = pathToFileURL(script).href;
  assert.equal(isMain(url, script), true);
  assert.equal(isMain(url, join(ROOT, "package.json")), false);
  assert.equal(isMain(url, ""), false);
});

test("the npm bin dispatches commands, checks typography and prints its version", () => withTempDir((dir) => {
  const bin = join(ROOT, "bin/not-just-x.mjs"), draft = join(dir, "draft.md"), page = join(dir, "page.html");
  writeFileSync(draft, "It's not just a tool, it's a mindset. We shipped the update on Monday.");
  writeFileSync(page, "<div style=\"font-family: Poppins, Inter, Roboto; font-size: 9px; line-height: 1.05; margin: 2px; width: 1600px\">Tiny</div>");
  const version = spawnSync(process.execPath, [bin, "--version"], { encoding: "utf8" });
  assert.equal(version.status, 0, version.stderr);
  assert.equal(version.stdout.trim(), readFileSync(join(ROOT, "skills/not-just-x/VERSION"), "utf8").trim());
  const help = spawnSync(process.execPath, [bin, "--help"], { encoding: "utf8" });
  assert.match(help.stdout, /not-just-x slop draft\.md --mode general/);
  const slop = spawnSync(process.execPath, [bin, "slop", draft, "--json"], { encoding: "utf8" });
  assert.equal(slop.status, 0, slop.stderr);
  assert.equal(JSON.parse(slop.stdout).language, "en");
  const format = spawnSync(process.execPath, [bin, "format", page, "--json"], { encoding: "utf8" });
  assert.equal(format.status, 0, format.stderr);
  assert.ok(JSON.parse(format.stdout).findings.some((f) => f.rule === "format-tiny-text"));
  const altPage = join(dir, "alt.html");
  writeFileSync(altPage, "<img src=\"bike.jpg\">");
  const alt = spawnSync(process.execPath, [bin, "alt", altPage, "--json"], { encoding: "utf8" });
  assert.equal(alt.status, 0, alt.stderr);
  assert.ok(JSON.parse(alt.stdout).findings.some((f) => f.rule === "alt-missing"));
  const regBefore = join(dir, "before.md"), regAfter = join(dir, "after.md");
  writeFileSync(regBefore, "Gue tadi ke kantor pagi banget dan nggak bisa masuk.");
  writeFileSync(regAfter, "Saya datang ke kantor pada pagi hari dan tidak dapat masuk.");
  const register = spawnSync(process.execPath, [bin, "register", regBefore, regAfter, "--json"], { encoding: "utf8" });
  assert.equal(register.status, 0, register.stderr);
  assert.ok(JSON.parse(register.stdout).findings.some((f) => f.rule === "register-pronoun-shift"));
  const seoPage = join(dir, "seo.html");
  writeFileSync(seoPage, "<title>No.1 Coffee | Bandung</title>");
  const seo = spawnSync(process.execPath, [bin, "seo", seoPage, "--json"], { encoding: "utf8" });
  assert.equal(seo.status, 0, seo.stderr);
  assert.ok(JSON.parse(seo.stdout).findings.some((f) => f.rule === "seo-ranking-claim"));
  const slideDeck = join(dir, "deck.md");
  writeFileSync(slideDeck, "# Roadmap\n- Leveraging synergy in every team\n");
  const slides = spawnSync(process.execPath, [bin, "slides", slideDeck, "--json"], { encoding: "utf8" });
  assert.equal(slides.status, 0, slides.stderr);
  assert.ok(JSON.parse(slides.stdout).findings.some((f) => f.rule === "slides-buzzword"));
  const unknown = spawnSync(process.execPath, [bin, "nope"], { encoding: "utf8" });
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown command: nope/);
  const scripts = join(ROOT, "skills/not-just-x/scripts");
  for (const script of ["slop.mjs", "check.mjs", "changes.mjs", "facts.mjs", "voice.mjs", "rhythm.mjs", "effort.mjs", "paper.mjs", "route.mjs", "repro.mjs", "format.mjs", "alt.mjs", "register.mjs", "seo.mjs", "slides.mjs", "update.mjs"]) {
    const flagged = spawnSync(process.execPath, [join(scripts, script), "--bogus"], { encoding: "utf8" });
    assert.equal(flagged.status, 1, `${script}: ${flagged.stderr}`);
    assert.match(flagged.stderr, /Unknown flag: --bogus/, script);
  }
  const missing = join(dir, "missing-input.md");
  for (const [script, args] of [["slop.mjs", [missing]], ["changes.mjs", [missing, missing]], ["facts.mjs", [missing, missing]], ["voice.mjs", [missing]], ["rhythm.mjs", [missing]], ["effort.mjs", [missing]], ["paper.mjs", [missing]], ["route.mjs", ["caption", "--draft", missing]]]) {
    const failed = spawnSync(process.execPath, [join(scripts, script), ...args], { encoding: "utf8" });
    assert.equal(failed.status, 1, `${script}: ${failed.stderr}`);
    assert.match(failed.stderr, /cannot read/, script);
  }
}));

for (const [script, args, expected] of [
  ["slop.mjs", ["draft.md"], /slop score \d+ of 100/],
  ["facts.mjs", ["draft.md", "draft.md"], /No fact changed|changed/],
  ["voice.mjs", ["draft.md"], /words|sentences/],
  ["paper.mjs", ["draft.md"], /Nothing found|citation|p-value|abstract/],
]) {
  test(`${script} prints output when reached through a symlinked folder`, () => withTempDir((dir) => {
    const link = join(dir, "linked-repo");
    symlinkSync(ROOT, link, process.platform === "win32" ? "junction" : "dir");
    writeFileSync(join(dir, "draft.md"), "It's not just a tool, it's a mindset. We shipped the update on Monday.");
    const r = spawnSync(process.execPath, [join(link, "skills/not-just-x/scripts", script), ...args.map((a) => join(dir, a))], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.ok(r.stdout.trim().length > 0, `${script} printed nothing`);
    assert.match(r.stdout, expected);
  }));
}
