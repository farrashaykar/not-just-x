import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const meta = JSON.parse(readFileSync(join(import.meta.dirname, "..", ".github", "repo-meta.json"), "utf8"));
test("GitHub repository metadata names the supported languages and stays within GitHub limits", () => {
  assert.match(meta.description, /English/);
  assert.match(meta.description, /Indonesian/);
  assert.match(meta.description, /Mandarin/);
  assert.match(meta.description, /Japanese/);
  assert.match(meta.description, /Korean/);
  assert.match(meta.description, /French/);
  assert.equal(meta.homepage, "https://adramelech-labs.github.io/not-just-x/");
  assert.ok(meta.description.length <= 350, `description is ${meta.description.length} chars`);
  assert.ok(Array.isArray(meta.topics) && meta.topics.length <= 20);
  for (const t of ["indonesian", "chinese", "mandarin", "japanese", "korean", "french", "anti-slop", "humanizer", "code-quality"]) assert.ok(meta.topics.includes(t), `topic ${t}`);
  assert.equal(new Set(meta.topics).size, meta.topics.length);
  for (const t of meta.topics) assert.match(t, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, t);
});
