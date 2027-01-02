import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { download, gitRoot, latestVersion, localVersion, main, newer, parseVersion, REPO, syncDir } from "../skills/not-just-x/scripts/update.mjs";

const ROOT = join(import.meta.dirname, "..");
test("version comparison follows semantic order", () => {
  assert.deepEqual(parseVersion("v0.4.0"), [0, 4, 0]);
  assert.deepEqual(parseVersion("0.3.9"), [0, 3, 9]);
  assert.equal(parseVersion("not a version"), null);
  assert.equal(newer("0.4.0", "0.3.9"), true);
  assert.equal(newer("0.3.9", "0.4.0"), false);
  assert.equal(newer("0.4.0", "0.4.0"), false);
});
test("the update script copies new files and removes stale ones", () => {
  const a = join(tmpdir(), `njx-upd-a-${process.pid}`), b = join(tmpdir(), `njx-upd-b-${process.pid}`);
  try {
    mkdirSync(join(a, "scripts"), { recursive: true }); mkdirSync(join(b, "scripts"), { recursive: true }); mkdirSync(join(b, "old"), { recursive: true });
    writeFileSync(join(a, "VERSION"), "0.4.0\n"); writeFileSync(join(a, "scripts", "x.mjs"), "new");
    writeFileSync(join(b, "VERSION"), "0.3.0\n"); writeFileSync(join(b, "scripts", "x.mjs"), "old"); writeFileSync(join(b, "old", "stale.txt"), "x");
    syncDir(a, b);
    assert.equal(readFileSync(join(b, "VERSION"), "utf8").trim(), "0.4.0");
    assert.equal(readFileSync(join(b, "scripts", "x.mjs"), "utf8"), "new");
    assert.equal(existsSync(join(b, "old")), false);
  } finally { rmSync(a, { recursive: true, force: true }); rmSync(b, { recursive: true, force: true }); }
});
test("update refuses symlinks in the release or target so it stays folder-local", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-upd-link-"));
  try {
    const from = join(dir, "from"), to = join(dir, "to"), outside = join(dir, "outside");
    mkdirSync(from); mkdirSync(to); mkdirSync(outside);
    writeFileSync(join(from, "VERSION"), "1.2.0\n"); writeFileSync(join(to, "keep.txt"), "keep");
    const kind = process.platform === "win32" ? "junction" : "dir";
    symlinkSync(outside, join(from, "linked"), kind);
    assert.throws(() => syncDir(from, to), /refusing symlink in update/);
    rmSync(join(from, "linked"), { recursive: true, force: true });
    const toLink = join(dir, "to-link");
    symlinkSync(to, toLink, kind);
    assert.throws(() => syncDir(from, toLink), /refusing unsafe skill folder/);
    assert.equal(readFileSync(join(to, "keep.txt"), "utf8"), "keep");
    const from2 = join(dir, "from2"), target2 = join(dir, "target2");
    mkdirSync(join(from2, "scripts"), { recursive: true }); mkdirSync(target2);
    writeFileSync(join(from2, "scripts", "x.mjs"), "new");
    symlinkSync(outside, join(target2, "scripts"), kind);
    assert.throws(() => syncDir(from2, target2), /refusing unsafe target path in update/);
    assert.equal(existsSync(join(outside, "x.mjs")), false);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test("latestVersion reads the release tag and falls back to VERSION", async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async (url) => {
      assert.match(String(url), /api\.github\.com\/repos\/adramelech-labs\/not-just-x\/releases\/latest/);
      return { ok: true, status: 200, text: async () => JSON.stringify({ tag_name: "v9.9.9" }) };
    };
    assert.deepEqual(await latestVersion(), { version: "9.9.9", tag: "v9.9.9" });

    globalThis.fetch = async (url) => String(url).includes("api.github.com")
      ? { ok: false, status: 403, text: async () => "rate limited" }
      : { ok: true, status: 200, text: async () => "v8.7.6\n" };
    assert.deepEqual(await latestVersion(), { version: "8.7.6", tag: "v8.7.6" });

    globalThis.fetch = async () => ({ ok: false, status: 500, text: async () => "down" });
    await assert.rejects(latestVersion(), /GitHub returned 500/);
  } finally {
    globalThis.fetch = original;
  }
});

test("download extracts a release tarball and rejects one without the skill folder", async () => {
  const original = globalThis.fetch, stage = mkdtempSync(join(tmpdir(), "njx-release-"));
  try {
    const top = "adramelech-labs-not-just-x-abc123";
    mkdirSync(join(stage, top, "skills", "not-just-x", "scripts"), { recursive: true });
    writeFileSync(join(stage, top, "skills", "not-just-x", "VERSION"), "9.9.9\n");
    writeFileSync(join(stage, top, "skills", "not-just-x", "scripts", "x.mjs"), "export {};\n");
    const archive = join(stage, "release.tar.gz");
    execFileSync("tar", ["-czf", archive, "-C", stage, top]);
    const bytes = readFileSync(archive);
    globalThis.fetch = async (url) => {
      assert.match(String(url), /codeload\.github\.com\/adramelech-labs\/not-just-x\/tar\.gz\/refs\/tags\/v9\.9\.9$/);
      return { ok: true, status: 200, arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) };
    };
    const { tmp, skill } = await download("v9.9.9");
    try {
      assert.equal(localVersion(skill), "9.9.9");
      assert.equal(readFileSync(join(skill, "scripts", "x.mjs"), "utf8"), "export {};\n");
    } finally { rmSync(tmp, { recursive: true, force: true }); }

    const badTop = "empty-release";
    mkdirSync(join(stage, badTop), { recursive: true });
    writeFileSync(join(stage, badTop, "README.md"), "x\n");
    const bad = join(stage, "bad.tar.gz");
    execFileSync("tar", ["-czf", bad, "-C", stage, badTop]);
    const badBytes = readFileSync(bad);
    globalThis.fetch = async () => ({ ok: true, status: 200, arrayBuffer: async () => badBytes.buffer.slice(badBytes.byteOffset, badBytes.byteOffset + badBytes.byteLength) });
    await assert.rejects(download("v9.9.9"), /has no skills\/not-just-x folder/);

    globalThis.fetch = async () => ({ ok: false, status: 404, arrayBuffer: async () => new ArrayBuffer(0) });
    await assert.rejects(download("v9.9.9"), /GitHub returned 404/);
  } finally {
    globalThis.fetch = original;
    rmSync(stage, { recursive: true, force: true });
  }
});

test("gitRoot only accepts a clone whose origin is this repository", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-update-git-"));
  try {
    const git = (...args) => execFileSync("git", args, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    git("init");
    assert.equal(gitRoot(dir), null);
    git("remote", "add", "origin", "https://github.com/other/not-just-x.git");
    assert.equal(gitRoot(dir), null);
    git("remote", "set-url", "origin", "https://github.com/adramelech-labs/not-just-x.git");
    assert.equal(realpathSync.native(gitRoot(dir)).replaceAll("\\", "/").toLowerCase(), realpathSync.native(dir).replaceAll("\\", "/").toLowerCase());
    git("remote", "set-url", "origin", "https://evil.example/adramelech-labs/not-just-x.git");
    assert.equal(gitRoot(dir), null);
    git("remote", "set-url", "origin", "git@evil.example:adramelech-labs/not-just-x.git");
    assert.equal(gitRoot(dir), null);
    git("remote", "set-url", "origin", "git@github.com:adramelech-labs/not-just-x.git");
    assert.notEqual(gitRoot(dir), null);
    assert.equal(gitRoot(join(dir, "missing-folder")), null);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("update script main handles check, JSON, availability and folder-local download modes", async () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-main-"));
  const skill = join(dir, "skill"), target = join(dir, "target");
  mkdirSync(skill, { recursive: true }); mkdirSync(target, { recursive: true });
  writeFileSync(join(skill, "VERSION"), "1.0.0\n"); writeFileSync(join(target, "VERSION"), "1.0.0\n");
  const lines = [], log = (line) => lines.push(String(line)), error = (line) => lines.push(String(line));
  try {
    assert.equal(await main(["--version"], { root: skill, log, error }), 0);
    assert.deepEqual(lines.splice(0), ["1.0.0"]);
    await assert.rejects(main(["--bogus"], { root: skill, log, error }), /Unknown flag: --bogus/);
    assert.equal(await main([], { root: skill, log, error, check: async () => { throw new Error("offline"); } }), 1);
    assert.match(lines.splice(0)[0], /Could not check GitHub: offline/);

    const latest = async () => ({ version: "1.1.0", tag: "v1.1.0" });
    assert.equal(await main(["--json"], { root: skill, log, error, check: latest }), 0);
    assert.deepEqual(JSON.parse(lines.splice(0)[0]), { installed: "1.0.0", latest: "1.1.0", updateAvailable: true, localAhead: false, repo: REPO });
    assert.equal(await main([], { root: skill, log, error, check: latest }), 0);
    assert.match(lines.splice(0)[0], /1\.1\.0 is available \(installed 1\.0\.0\).*update\.mjs.*--apply/);

    const same = async () => ({ version: "1.0.0", tag: "v1.0.0" });
    assert.equal(await main([], { root: skill, log, error, check: same }), 0);
    assert.match(lines.splice(0)[0], /up to date/);
    assert.equal(await main([], { root: skill, log, error, check: async () => ({ version: "0.9.0", tag: "v0.9.0" }) }), 0);
    assert.match(lines.splice(0)[0], /ahead of the latest release 0\.9\.0/);

    const tmp = join(dir, "release"); const release = join(tmp, "skills", "not-just-x");
    mkdirSync(join(release, "scripts"), { recursive: true });
    writeFileSync(join(release, "VERSION"), "1.1.0\n"); writeFileSync(join(release, "scripts", "x.mjs"), "new");
    writeFileSync(join(target, "old.txt"), "stale"); writeFileSync(join(dir, "sibling.txt"), "keep");
    assert.equal(await main(["--apply"], {
      root: target, log, error, check: latest,
      fetchRelease: async () => ({ tmp, skill: release }),
    }), 0);
    assert.match(lines.splice(0)[0], /Updated not-just-x 1\.0\.0 -> 1\.1\.0/);
    assert.equal(readFileSync(join(target, "VERSION"), "utf8").trim(), "1.1.0");
    assert.equal(readFileSync(join(target, "scripts", "x.mjs"), "utf8"), "new");
    assert.equal(existsSync(join(target, "old.txt")), false);
    assert.equal(existsSync(tmp), false);
    assert.equal(readFileSync(join(dir, "sibling.txt"), "utf8"), "keep");

    writeFileSync(join(target, "VERSION"), "1.0.0\n");
    const badTmp = join(dir, "bad-release"); mkdirSync(join(badTmp, "skills", "not-just-x"), { recursive: true });
    writeFileSync(join(badTmp, "skills", "not-just-x", "VERSION"), "1.1.0\n");
    await assert.rejects(main(["--apply"], {
      root: target, log, error, check: async () => ({ version: "1.2.0", tag: "v1.2.0" }),
      fetchRelease: async () => ({ tmp: badTmp, skill: join(badTmp, "skills", "not-just-x") }),
    }), /does not contain version 1\.2\.0/);
    assert.equal(existsSync(badTmp), false);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("VERSION, package.json, plugin.json, citation and MCP server agree", () => {
  const version = localVersion();
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version, version);
  assert.equal(JSON.parse(readFileSync(join(ROOT, ".claude-plugin/plugin.json"), "utf8")).version, version);
  assert.match(readFileSync(join(ROOT, "CITATION.cff"), "utf8"), new RegExp(`^version: ${version.replaceAll(".", "\\.")}$`, "m"));
  assert.match(readFileSync(join(ROOT, "tools/mcp-server.mjs"), "utf8"), new RegExp(`const VERSION = "${version.replaceAll(".", "\\.")}"`));
  const cli = spawnSync(process.execPath, [join(ROOT, "skills/not-just-x/scripts/update.mjs"), "--version"], { encoding: "utf8" });
  assert.equal(cli.status, 0);
  assert.equal(cli.stdout.trim(), version);
});
