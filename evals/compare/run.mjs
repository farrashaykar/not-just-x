#!/usr/bin/env node
// Edits every task with every arm: the same draft, model, tools and prompt, a new empty folder, and only the skill under test in it.
//   node evals/compare/run.mjs [--tasks en/content,id/] [--arms plain,not-just-x] [--jobs 2] [--dir compare]
//   node evals/compare/run.mjs --set practice --dir practice     the drafts we tune the skill on. They never count as a result
//   node evals/compare/run.mjs --list        shows what is done and what is left, without calling a model
//   node evals/compare/run.mjs --fresh       takes the current not-just-x. Otherwise the copy from the first start is kept, so that one comparison tests one version
// Start it again after a usage limit or a timeout. Finished runs are kept. Runs that broke off are done again and never counted.
// The other skills are downloaded at a pinned commit into evals/results/peers/, which Git ignores. No code of theirs is run.
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { isMain } from "../../skills/not-just-x/scripts/cli.mjs";

// The editor and the judge are whichever model OpenCode uses by default, so changing the default model changes the comparison too.
export function opencodeDefaultModel() {
  const files = [process.env.OPENCODE_CONFIG, join(homedir(), ".config", "opencode", "opencode.json"), join(homedir(), ".config", "opencode", "opencode.jsonc")].filter(Boolean);
  for (const f of files) {
    if (!existsSync(f)) continue;
    try { const model = JSON.parse(readFileSync(f, "utf8")).model; if (model) return model; } catch {}
  }
  return null;
}
const CONFIG_MODEL = opencodeDefaultModel();
export const EDITOR = CONFIG_MODEL ?? "claude-sonnet-5-6", TOOLS = "Skill,Read,Write,Edit,Glob,Grep";
export const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? fallback : process.argv[i + 1]; };
const HERE = import.meta.dirname, OWN = join(HERE, "../../skills/not-just-x"), PINS = JSON.parse(readFileSync(join(HERE, "peers.json"), "utf8"));
export const RESULTS = join(HERE, "../results"), OUT = join(RESULTS, arg("dir", "compare")), FROZEN = join(OUT, "not-just-x");
export const hash = (...parts) => createHash("sha256").update(parts.join("\0")).digest("hex").slice(0, 12);
const list = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath ?? f.path, f.name)).sort();

// ---- Tasks ----
const plain = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
const whole = (v) => new RegExp(`(?<![\\p{L}\\p{N}])${plain(v).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "u");
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
// A fact is "what it says :: accepted wording | accepted wording". Without a wording, only the judge can say whether it is still there.
export const hasFact = (text, fact) => fact.words.some((w) => (CJK.test(plain(text)) || CJK.test(w) ? plain(text).includes(plain(w)) : whole(w).test(plain(text))));

export function loadTasks(filter = arg("tasks", "")) {
  const set = arg("set", "tasks"); if (!["tasks", "practice"].includes(set)) throw new Error(`No such set: ${set}`);
  const langs = readdirSync(join(HERE, set), { withFileTypes: true }).filter((e) => e.isDirectory() && ["en", "id", "zh", "ja", "ko", "fr"].includes(e.name)).map((e) => e.name).sort();
  const all = langs.flatMap((lang) => readdirSync(join(HERE, set, lang)).filter((f) => f.endsWith(".md")).sort().map((f) => {
    const [, head, ...rest] = readFileSync(join(HERE, set, lang, f), "utf8").replace(/\r/g, "").split(/^---\n/m), task = { id: `${lang}/${f.slice(0, -3)}`, lang, facts: [], avoid: [], draft: rest.join("---\n").trim() };
    let key;
    for (const line of head.split("\n")) {
      const m = line.match(/^(\w+): ?(.*)$/);
      if (m) { key = m[1]; if (m[2]) task[key] = m[2]; } else if (line.startsWith("- ")) task[key].push(line.slice(2)); // the prompt that produced the draft is only for the reader
    }
    task.facts = task.facts.map((x) => { const [says, words] = x.split(" :: "); return { says, words: words?.split(" | ") ?? [] }; });
    for (const x of task.facts) if (x.words.length && !hasFact(task.draft, x)) throw new Error(`${task.id}: the draft does not contain "${x.says}"`);
    return task;
  }));
  return all.filter((t) => !filter || filter.split(",").some((x) => t.id.startsWith(x)));
}

// ---- Arms ----
async function download({ repo, commit }, file) {
  const dir = join(RESULTS, "peers", `${repo.split("/")[1]}-${commit.slice(0, 7)}`), done = join(dir, "..", `${repo.split("/")[1]}-${commit.slice(0, 7)}.done`);
  if (existsSync(done)) return dir;
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  const r = await fetch(file ? `https://raw.githubusercontent.com/${repo}/${commit}/${file}` : `https://codeload.github.com/${repo}/tar.gz/${commit}`);
  if (!r.ok) throw new Error(`${repo}: ${r.status}`);
  const body = Buffer.from(await r.arrayBuffer());
  if (file) writeFileSync(join(dir, file.split("/").at(-1)), body);
  else { writeFileSync(join(dir, "peer.tgz"), body); const t = spawnSync("tar", ["-xzf", "peer.tgz", "--strip-components=1"], { cwd: dir }); if (t.status) throw new Error(`${repo}: ${t.stderr}`); rmSync(join(dir, "peer.tgz")); }
  writeFileSync(done, commit); return dir;
}
export const styleWords = async () => new Set(readFileSync(join(await download(PINS.words, PINS.words.file), "excess_words.csv"), "utf8").split("\n").map((l) => l.match(/^\d+,"([^"]+)","style"/)?.[1]).filter(Boolean));

export const versionOf = (dir) => hash(...list(dir).flatMap((f) => [f.slice(dir.length), readFileSync(f)]));
export const outdated = () => existsSync(FROZEN) && versionOf(FROZEN) !== versionOf(OWN);
export function loadArms() {
  const folder = existsSync(FROZEN) ? FROZEN : OWN, languages = ["en", "id", "zh", "ja", "ko", "fr"];
  const own = { name: "not-just-x", languages, skills: { "not-just-x": "." }, start: {}, about: "edits English, Indonesian, Mandarin Chinese and beta Japanese, Korean and French across the domains, keeps facts and hedges, leaves [gaps] for missing facts", version: versionOf(folder), folder: async () => folder };
  return [{ name: "plain", languages, skills: {}, start: {}, version: "none", about: "no skill, only the request" }, own, ...PINS.peers.map((p) => ({ ...p, release: p.version, version: p.commit.slice(0, 12), folder: () => download(p) }))];
}
export const armsFor = (lang, arms = loadArms()) => arms.filter((a) => a.languages.includes(lang) && (!arg("arms") || arg("arms").split(",").includes(a.name)));

export function promptFor(task, arm) {
  const names = arm.name_in_prompt ?? Object.keys(arm.skills), start = arm.start[task.lang] ? ` ${arm.start[task.lang]}` : "";
  if (task.lang === "id") return `${task.request}\n\nTeksnya ada di draft.md.${names.length ? ` Pakai skill yang terpasang: ${names.join(" dan ")}.${start}` : ""} Tulis hasil akhirnya ke result.md. Isinya hanya teks lengkap yang siap dipakai, tanpa catatan dan tanpa daftar perubahan. Pakai hanya fakta yang ada di draf. Saya tidak bisa menjawab pertanyaan selama kamu bekerja, jadi putuskan sendiri.`;
  if (task.lang === "zh") return `${task.request}\n\n文本在 draft.md 里。${names.length ? `使用已安装的技能：${names.join("、")}。${start}` : ""}把最终版本写入 result.md。文件里只放完整、可直接使用的正文，不要附注，也不要修改清单。只使用草稿里已有的事实。我无法在你工作时回答问题，请自行判断。`;
  if (task.lang === "ja") return `${task.request}\n\n下書きは draft.md にあります。${names.length ? `インストール済みのスキル ${names.join("と")} を使ってください。${start}` : ""}最終版を result.md に書いてください。result.md には、すぐに使える完成した本文だけを入れ、注記や変更リストは入れないでください。下書きにある事実だけを使ってください。作業中に質問できないので、自分で判断してください。`;
  if (task.lang === "ko") return `${task.request}\n\n초안은 draft.md에 있습니다.${names.length ? ` 설치된 스킬 ${names.join(", ")}을 사용하세요.${start}` : ""} 최종본을 result.md에 쓰세요. result.md에는 바로 사용할 수 있는 완성된 본문만 넣고, 설명이나 변경 목록은 넣지 마세요. 초안에 있는 사실만 사용하세요. 작업 중에는 질문할 수 없으니 직접 판단하세요.`;
  if (task.lang === "fr") return `${task.request}\n\nLe brouillon est dans draft.md.${names.length ? ` Utilisez la compétence installée ${names.join(" et ")}.${start}` : ""} Écrivez la version finale dans result.md. Ce fichier ne contient que le texte complet, prêt à l'emploi, sans notes ni liste de modifications. N'utilisez que les faits présents dans le brouillon. Je ne peux pas répondre aux questions pendant que vous travaillez, alors décidez vous-même.`;
  return `${task.request}\n\nThe text is in draft.md.${names.length ? ` Use the installed skill${names.length > 1 ? "s" : ""} ${names.join(" and ")}.${start}` : ""} Write the final version to result.md. That file holds only the whole text, ready to use, without notes and without a list of changes. Use only facts that are in the draft. I can't answer questions while you work, so decide yourself.`;
}

// ---- Calls ----
// The run must not inherit the settings of the session that started it. Only what is needed to sign in is kept.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(CLAUDE|AI_AGENT)/.test(k) || /^CLAUDE_(CONFIG_DIR|CODE_OAUTH_TOKEN|CODE_USE_\w+)$/.test(k)));
const claudeCall = (prompt, args, cwd = tmpdir(), minutes = 12) => new Promise((done) => {
  const p = spawn("claude", ["-p", "--strict-mcp-config", "--no-session-persistence", "--output-format", "stream-json", "--verbose", ...args], { cwd, env: { ...env, CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1" }, stdio: ["pipe", "pipe", "pipe"] });
  let out = "", err = "", late = false; const stop = setTimeout(() => { late = true; p.kill(); }, minutes * 60000);
  p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d)); p.on("error", (e) => (err += e.message)); p.stdin.on("error", () => {});
  p.on("close", () => {
    clearTimeout(stop);
    const events = out.split("\n").filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } }), end = events.findLast((e) => e.type === "result");
    done({ raw: out, events, end, broken: late ? `stopped after ${minutes} minutes` : !end || end.is_error ? String(end?.result || err || "no result").slice(0, 200) : null });
  });
  p.stdin.end(prompt);
});

// ---- OpenCode runner: edits run in `opencode run` with the default model, and judge calls use the same model through OpenCode or the Vercel
// AI Gateway when the default model is a `vercel/` model, for machines without a Claude Code login.
export const RUNNER = process.env.NJX_RUNNER === "claude" ? "claude" : CONFIG_MODEL ? "opencode" : "claude";
const flag = (args, name) => { const i = args.indexOf(name); return i < 0 ? null : args[i + 1]; };
// The default model is written as provider/model (for example vercel/deepseek/...). OpenCode takes the whole selector; the Gateway takes the part
// after `vercel/`.
/**
 * Split a model selector into its editor selector, gateway id and optional variant.
 * @param {string} name
 * @returns {{ selector: string, id: string, variant?: string }}
 */
export function modelSpec(name) {
  if (name == null || typeof name !== "string" || !name.trim()) throw new Error("A model selector is required");
  const parts = name.split("#"), selector = parts[0], variant = parts[1];
  if (parts.length > 2 || !/^[A-Za-z0-9][A-Za-z0-9._/@:+~-]*$/.test(selector) || (variant !== undefined && !/^[A-Za-z0-9._-]+$/.test(variant))) throw new Error(`Invalid model selector: ${name}`);
  const id = selector.startsWith("vercel/") ? selector.slice("vercel/".length) : selector;
  if (!id) throw new Error(`Invalid model selector: ${name}`);
  return { selector, id, variant };
}
let gatewayKey;
function vercelKey() {
  if (gatewayKey) return gatewayKey;
  if (process.env.VERCEL_AI_GATEWAY_KEY) return (gatewayKey = process.env.VERCEL_AI_GATEWAY_KEY);
  const r = spawnSync("opencode", ["auth", "export"], { encoding: "utf8", shell: true });
  const list = JSON.parse(r.stdout || "[]"), c = list.find((x) => x.integrationID === "vercel" && x.active) ?? list.find((x) => x.integrationID === "vercel");
  if (!c?.value?.key) throw new Error("no Vercel AI Gateway key in opencode auth");
  return (gatewayKey = c.value.key);
}
async function gateway(prompt, args, minutes) {
  const spec = modelSpec(flag(args, "--model")), system = flag(args, "--system-prompt"), schema = flag(args, "--json-schema"), started = Date.now();
  const body = { model: spec.id, messages: [...(system ? [{ role: "system", content: system }] : []), { role: "user", content: prompt }], max_tokens: 32000 };
  if (spec.variant) body.reasoning_effort = spec.variant;
  if (schema) body.response_format = { type: "json_schema", json_schema: { name: "answer", strict: true, schema: JSON.parse(schema) } };
  let text, res;
  try { res = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${vercelKey()}`, "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(minutes * 60000) }); text = await res.text(); }
  catch (e) { return { raw: "", events: [], end: null, broken: String(e.message).slice(0, 200) }; }
  if (!res.ok) return { raw: text, events: [], end: { is_error: true, result: `gateway ${res.status}: ${text.slice(0, 200)}` }, broken: `gateway ${res.status}: ${text.slice(0, 200)}` };
  const j = JSON.parse(text), content = j.choices?.[0]?.message?.content ?? "", u = j.usage ?? {};
  let structured; if (schema) { try { structured = JSON.parse(content); } catch {} }
  const end = { type: "result", subtype: "success", is_error: false, result: content, structured_output: structured, duration_ms: Date.now() - started, total_cost_usd: u.cost ?? u.market_cost ?? 0, num_turns: 1, usage: { input_tokens: u.prompt_tokens ?? 0, output_tokens: u.completion_tokens ?? 0, cache_creation_input_tokens: u.cache_creation_input_tokens ?? 0, cache_read_input_tokens: u.prompt_tokens_details?.cached_tokens ?? 0 } };
  return { raw: text, events: [end], end, broken: null };
}
// Eval runs create temp dirs (claude-eval-*, njx-*) under the OS temp dir; interrupted runs can leak them.
// Large leaks can stall Windows logon, so at startup remove only our own stale prefixes; active runs are younger than maxAgeMs.
export function sweepStaleEvalTemps(root = tmpdir(), maxAgeMs = 60 * 60 * 1000, now = Date.now()) {
  let removed = 0;
  for (const name of readdirSync(root)) {
    if (!/^(?:claude-eval-|njx-)/.test(name)) continue;
    const path = join(root, name);
    try {
      const st = statSync(path); if (!st.isDirectory() || now - st.mtimeMs < maxAgeMs) continue;
      rmSync(path, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
      if (!existsSync(path)) removed++;
    } catch {}
  }
  return removed;
}
// OpenCode reads global skills from ~/.config/opencode/skills. Give each eval call a private home with only a copy of the
// provider config and imported auth, and run a private server, so a global not-just-x install cannot leak into an arm.
let opencodeBaseHome = null;
/**
 * Build an OpenCode child environment pointing at a private home, without global config or session overrides.
 * @param {string} home
 * @param {Record<string, string | undefined>} [base]
 * @returns {Record<string, string | undefined>}
 */
export function opencodeIsolationEnv(home, base = env) {
  const out = {
    ...base,
    USERPROFILE: home, HOME: home,
    XDG_CONFIG_HOME: join(home, ".config"), XDG_DATA_HOME: join(home, ".local", "share"),
    XDG_STATE_HOME: join(home, ".local", "state"), XDG_CACHE_HOME: join(home, ".cache"),
  };
  delete out.OPENCODE_CONFIG;
  for (const key of Object.keys(out)) if (/^OPENCODE_(SESSION_ID|TERMINAL|ROOT)/.test(key)) delete out[key];
  return out;
}
function opencodeConfigPath() {
  const files = [process.env.OPENCODE_CONFIG, join(homedir(), ".config", "opencode", "opencode.json"), join(homedir(), ".config", "opencode", "opencode.jsonc")].filter(Boolean);
  return files.find((f) => existsSync(f)) ?? null;
}
function prepareOpencodeBase() {
  if (opencodeBaseHome) return opencodeBaseHome;
  const home = mkdtempSync(join(tmpdir(), "njx-opencode-base-")), configDir = join(home, ".config", "opencode");
  mkdirSync(configDir, { recursive: true });
  const source = opencodeConfigPath();
  if (source) cpSync(source, join(configDir, source.toLowerCase().endsWith(".jsonc") ? "opencode.jsonc" : "opencode.json"));
  const isoEnv = opencodeIsolationEnv(home);
  try {
    const exported = spawnSync("opencode", ["auth", "export"], { encoding: "utf8", shell: true, timeout: 30000 });
    if (exported.status === 0 && exported.stdout.trim()) spawnSync("opencode", ["--standalone", "auth", "import"], { input: exported.stdout, env: isoEnv, encoding: "utf8", shell: true, timeout: 30000 });
  } catch {}
  opencodeBaseHome = home;
  process.once("exit", () => { try { rmSync(home, { recursive: true, force: true, maxRetries: 2, retryDelay: 100 }); } catch {} });
  return home;
}
function isolatedOpencode() {
  const base = prepareOpencodeBase(), home = mkdtempSync(join(tmpdir(), "njx-opencode-run-"));
  cpSync(base, home, { recursive: true });
  return { home, env: opencodeIsolationEnv(home) };
}
// An edit run through OpenCode: `opencode run` in the temp folder, with shell, web, subagents and every skill except the arm's own switched off, then translated to the event shape the rest of this file reads.
export function opencodeCall(prompt, args, cwd, minutes) {
  const spec = modelSpec(flag(args, "--model") ?? EDITOR), selector = spec.selector + (spec.variant ? `#${spec.variant}` : ""), started = Date.now(), skills = existsSync(join(cwd, ".claude/skills")) ? readdirSync(join(cwd, ".claude/skills")) : [];
  writeFileSync(join(cwd, "opencode.json"), JSON.stringify({
    $schema: "https://opencode.ai/config.json",
    permissions: [
      { action: "*", resource: "*", effect: "deny" },
      ...["read", "edit", "glob", "grep"].map((action) => ({ action, resource: "*", effect: "allow" })),
      { action: "skill", resource: "*", effect: "deny" }, ...skills.map((s) => ({ action: "skill", resource: s, effect: "allow" })),
    ],
  }));
  const iso = isolatedOpencode(), ocEnv = iso.env;
  return new Promise((done) => {
    const p = spawn("opencode", ["--standalone", "run", "-m", selector, "--format", "json", "--auto", "--archived"], { cwd, env: ocEnv, shell: true, stdio: ["pipe", "pipe", "pipe"] });
    let out = "", err = "", late = false; const stop = setTimeout(() => { late = true; p.kill(); }, minutes * 60000);
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d)); p.on("error", (e) => (err += e.message)); p.stdin.on("error", () => {});
    p.on("close", () => {
      clearTimeout(stop);
      const events = [{ type: "system", subtype: "init", claude_code_version: "opencode", skills, mcp_servers: [], plugins: [] }];
      let cost = 0, inT = 0, outT = 0, cR = 0, cW = 0, steps = 0, sawError = null, forbidden = new Set(), lastTextMsg = null;
      const texts = new Map();
      for (const l of out.split(/\r?\n/).filter(Boolean)) {
        let o; try { o = JSON.parse(l); } catch { continue; }
        if (o.type === "tool_use") {
          const map = { skill: "Skill", read: "Read", write: "Write", edit: "Edit", glob: "Glob", grep: "Grep" }, st = o.part.state ?? {}, input = o.part.tool === "skill" ? { skill: st.input?.id ?? st.input?.skill } : o.part.tool === "read" ? { file_path: st.input?.path ?? st.input?.file_path } : st.input ?? {};
          if (!map[o.part.tool]) forbidden.add(o.part.tool);
          events.push({ type: "assistant", message: { content: [{ type: "tool_use", id: o.part.id, name: map[o.part.tool] ?? o.part.tool, input }] } });
          if (st.status === "error") events.push({ type: "user", message: { content: [{ type: "tool_result", tool_use_id: o.part.id, is_error: true }] } });
        } else if (o.type === "step_finish") {
          const t = o.part.tokens ?? {}; steps++; cost += o.part.cost ?? 0; inT += t.input ?? 0; outT += t.output ?? 0; cR += t.cache?.read ?? 0; cW += t.cache?.write ?? 0;
        } else if (o.type === "text" && o.part?.text) {
          const msg = o.part.messageID ?? "0"; if (!texts.has(msg)) texts.set(msg, new Map()); texts.get(msg).set(o.part.id ?? "0", o.part.text); lastTextMsg = msg;
        } else if (o.type === "error") sawError = String(o.error?.message ?? JSON.stringify(o)).slice(0, 200);
      }
      // The answer is the text of the last message that had one, joined when a message carried several text parts.
      const answer = lastTextMsg ? [...texts.get(lastTextMsg).values()].join("\n\n") : "";
      const end = { type: "result", subtype: "success", is_error: false, result: answer, duration_ms: Date.now() - started, total_cost_usd: cost, num_turns: steps, usage: { input_tokens: inT, output_tokens: outT, cache_creation_input_tokens: cW, cache_read_input_tokens: cR } };
      const broken = late ? `stopped after ${minutes} minutes` : forbidden.size ? `used forbidden tool: ${[...forbidden].join(", ")}` : sawError ? sawError : !steps ? String(err || "no result").slice(0, 200) : null;
      try { rmSync(iso.home, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }); } catch {}
      done({ raw: out, events, end, broken });
    });
    p.stdin.end(prompt);
  });
}
// A judge or fact-check call through `opencode run` itself, for default models that do not go through the Vercel Gateway. Tools are denied; the
// answer must be one JSON object matching the schema in the prompt.
function opencodeJson(prompt, args, minutes) {
  const spec = modelSpec(flag(args, "--model") ?? EDITOR), selector = spec.selector + (spec.variant ? `#${spec.variant}` : ""), system = flag(args, "--system-prompt"), schema = flag(args, "--json-schema"), started = Date.now();
  const cwd = mkdtempSync(join(tmpdir(), "njx-judge-"));
  writeFileSync(join(cwd, "opencode.json"), JSON.stringify({ $schema: "https://opencode.ai/config.json", permissions: [{ action: "*", resource: "*", effect: "deny" }] }));
  const iso = isolatedOpencode(), ocEnv = iso.env;
  const full = `${system ? `${system}\n\n` : ""}${prompt}\n\nReply with one JSON object only, with no markdown fence and no text before or after. It must match this JSON Schema:\n${schema}`;
  return new Promise((done) => {
    const p = spawn("opencode", ["--standalone", "run", "-m", selector, "--format", "json", "--auto", "--archived"], { cwd, env: ocEnv, shell: true, stdio: ["pipe", "pipe", "pipe"] });
    let out = "", err = "", late = false; const stop = setTimeout(() => { late = true; p.kill(); }, minutes * 60000);
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d)); p.on("error", (e) => (err += e.message)); p.stdin.on("error", () => {});
    p.on("close", () => {
      clearTimeout(stop);
      let cost = 0, inT = 0, outT = 0, cR = 0, cW = 0, steps = 0, answer = "", sawError = null;
      for (const l of out.split(/\r?\n/).filter(Boolean)) {
        let o; try { o = JSON.parse(l); } catch { continue; }
        if (o.type === "step_finish") { const t = o.part.tokens ?? {}; steps++; cost += o.part.cost ?? 0; inT += t.input ?? 0; outT += t.output ?? 0; cR += t.cache?.read ?? 0; cW += t.cache?.write ?? 0; }
        else if (o.type === "text" && o.part?.text) answer = o.part.text;
        else if (o.type === "error") sawError = String(o.error?.message ?? JSON.stringify(o)).slice(0, 200);
      }
      let structured; try { structured = JSON.parse(answer); } catch { const m = answer.match(/\{[\s\S]*\}/); if (m) try { structured = JSON.parse(m[0]); } catch {} }
      const end = { type: "result", subtype: "success", is_error: false, result: answer, structured_output: structured, duration_ms: Date.now() - started, total_cost_usd: cost, num_turns: steps, usage: { input_tokens: inT, output_tokens: outT, cache_creation_input_tokens: cW, cache_read_input_tokens: cR } };
      const broken = late ? `stopped after ${minutes} minutes` : sawError ? sawError : !steps ? String(err || "no result").slice(0, 200) : null;
      try { rmSync(cwd, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch {}
      try { rmSync(iso.home, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }); } catch {}
      done({ raw: out, events: [end], end, broken });
    });
    p.stdin.end(full);
  });
}
export function claude(prompt, args, cwd = tmpdir(), minutes = 12) {
  if (RUNNER !== "opencode") return claudeCall(prompt, args, cwd, minutes);
  if (!flag(args, "--json-schema")) return opencodeCall(prompt, args, cwd, minutes);
  return modelSpec(flag(args, "--model") ?? EDITOR).selector.startsWith("vercel/") ? gateway(prompt, args, minutes) : opencodeJson(prompt, args, minutes);
}
// A single judge or classifier call with the default model, through the Gateway for `vercel/` models and through `opencode run` otherwise.
// Returns the parsed JSON answer and its cost, or `broken` with a short reason.
export async function askModel(prompt, { model = EDITOR, system = "", schema, minutes = 5 } = {}) {
  const args = ["--model", model, "--system-prompt", system, "--tools", "", "--setting-sources", "", "--json-schema", JSON.stringify(schema)];
  try {
    const r = modelSpec(model).selector.startsWith("vercel/") ? await gateway(prompt, args, minutes) : await opencodeJson(prompt, args, minutes);
    if (r.broken) return { broken: r.broken };
    let answer = r.end?.structured_output;
    if (!answer) { try { answer = JSON.parse(r.end?.result ?? ""); } catch {} }
    return answer ? { answer, cost: r.end?.total_cost_usd ?? 0 } : { broken: "no readable answer" };
  } catch (e) { return { broken: String(e.message ?? e).slice(0, 200) }; }
}

// Stops the whole comparison if a run could see anything besides its own skill
function assertAlone(init, arm) {
  const mine = Object.keys(arm.skills), home = join(process.env.CLAUDE_CONFIG_DIR ?? join(homedir(), ".claude"), "skills"), personal = existsSync(home) ? readdirSync(home) : [];
  const wrong = [...init.mcp_servers.map((s) => `server ${s.name}`), ...init.plugins.filter((p) => !p.source.endsWith("@builtin")).map((p) => `plugin ${p.name}`), ...init.skills.filter((s) => (s.includes(":") || personal.includes(s)) && !mine.some((m) => s.startsWith(m))).map((s) => `skill ${s}`), ...mine.filter((s) => !init.skills.includes(s)).map((s) => `missing skill ${s}`)];
  if (wrong.length) { const e = new Error(`${arm.name} did not run alone: ${wrong.join(", ")}`); e.fatal = true; throw e; }
}

async function edit(task, arm, file) {
  const total = { attempts: 0, seconds: 0, cost: 0, read: 0, written: 0, turns: 0 }; let text = null, last, init, loaded;
  while (text == null && total.attempts < 2) {
    const cwd = mkdtempSync(join(tmpdir(), "njx-compare-"));
    try {
      writeFileSync(join(cwd, "draft.md"), `${task.draft}\n`);
      for (const [name, path] of Object.entries(arm.skills)) { const from = join(await arm.folder(), path), to = join(cwd, ".claude/skills", name); statSync(from).isDirectory() ? cpSync(from, to, { recursive: true }) : cpSync(from, join(to, "SKILL.md")); }
      last = await claude(promptFor(task, arm), ["--model", EDITOR, "--setting-sources", "project", "--tools", TOOLS, "--allowedTools", "Skill", "--permission-mode", "acceptEdits"], cwd);
      writeFileSync(file.replace(/json$/, "jsonl"), last.raw);
      init = last.events.find((e) => e.subtype === "init"); if (init) assertAlone(init, arm);
      if (last.broken) return { unfinished: last.broken };
      const calls = last.events.filter((e) => e.type === "assistant").flatMap((e) => e.message.content.filter((c) => c.type === "tool_use")), u = last.end.usage;
      const failed = new Set(last.events.filter((e) => e.type === "user" && Array.isArray(e.message.content)).flatMap((e) => e.message.content.filter((c) => c.type === "tool_result" && c.is_error).map((c) => c.tool_use_id)));
      const starts = (c, s) => (c.name === "Skill" && c.input.skill === s) || (c.name === "Read" && String(c.input.file_path).replaceAll("\\", "/").endsWith(`.claude/skills/${s}/SKILL.md`));
      loaded = Object.keys(arm.skills).filter((s) => calls.some((c) => starts(c, s) && !failed.has(c.id)));
      // The editor asked for the skill and did not get it: that is a fault of this script, not of the skill
      if (calls.some((c) => failed.has(c.id) && Object.keys(arm.skills).some((s) => starts(c, s) && !loaded.includes(s)))) return { unfinished: "a skill could not be loaded" };
      total.attempts++; total.seconds += last.end.duration_ms / 1000; total.cost += last.end.total_cost_usd; total.turns += last.end.num_turns; total.written += u.output_tokens; total.read += u.input_tokens + u.cache_creation_input_tokens + u.cache_read_input_tokens;
      if (existsSync(join(cwd, "result.md"))) text = readFileSync(join(cwd, "result.md"), "utf8").trim() || null;
    } finally { try { rmSync(cwd, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch {} }
  }
  // Twice without a file: the user still has the draft, so the draft is what this arm delivered
  return { ...total, loaded, noFile: text == null, text: text ?? task.draft, answer: last.end.result, model: EDITOR, claude: init.claude_code_version, date: new Date().toISOString().slice(0, 10), skills: init.skills };
}

const path = (task, arm) => join(OUT, "runs", task.id, `${arm.name}.json`), keyOf = (task, arm) => hash(task.draft, promptFor(task, arm), arm.version, EDITOR + (RUNNER === "opencode" ? "+opencode" : ""));
export function saved(task, arm) {
  const r = existsSync(path(task, arm)) ? JSON.parse(readFileSync(path(task, arm), "utf8")) : null;
  return r && !r.unfinished && r.key === keyOf(task, arm) ? r : null; // a changed skill, draft or prompt makes an old run void
}

if (isMain(import.meta.url)) {
  sweepStaleEvalTemps();
  const jobsRaw = arg("jobs", "2"), jobs = Number(jobsRaw);
  if (!Number.isInteger(jobs) || jobs < 1) throw new Error(`--jobs must be a positive integer, got: ${jobsRaw}`);
  if (!process.argv.includes("--list") && (process.argv.includes("--fresh") || !existsSync(FROZEN))) { rmSync(FROZEN, { recursive: true, force: true }); cpSync(OWN, FROZEN, { recursive: true }); }
  const tasks = loadTasks(), arms = loadArms(), only = arg("arms")?.split(","), unknown = only?.filter((n) => !arms.some((a) => a.name === n)); if (unknown?.length) throw new Error(`No such arm: ${unknown.join(", ")}`);
  // Each task starts with another arm, so that no arm always runs first
  const queue = tasks.flatMap((t, i) => { const a = armsFor(t.lang, arms); return a.map((_, j) => [t, a[(i + j) % a.length]]); }).filter(([t, a]) => (!only || only.includes(a.name)) && !saved(t, a));
  if (process.argv.includes("--list")) { for (const t of tasks) console.log(`${t.id}: ${armsFor(t.lang, arms).map((a) => `${a.name} ${saved(t, a) ? "done" : "open"}`).join(", ")}`); console.log(`${queue.length} runs left`); process.exit(); }
  for (const a of arms) if (a.repo && queue.some(([, x]) => x === a)) await a.folder();
  let done = 0, broken = 0, inRow = 0, cost = 0, stop;
  await Promise.all(Array.from({ length: jobs }, async () => {
    for (let job; !stop && (job = queue.shift()); ) {
      const [t, a] = job, file = path(t, a); mkdirSync(dirname(file), { recursive: true });
      try {
        const r = await edit(t, a, file); writeFileSync(file, JSON.stringify({ task: t.id, arm: a.name, version: a.version, key: keyOf(t, a), ...r }, null, 1));
        if (r.unfinished) { broken++; if (++inRow >= 2) stop = "two runs in a row broke off, probably a usage limit"; console.log(`${t.id} ${a.name}: not finished, ${r.unfinished}`); continue; }
        inRow = 0; done++; cost += r.cost; console.log(`${t.id} ${a.name}: ${Math.round(r.seconds)} s, $${r.cost.toFixed(3)}, skill ${Object.keys(a.skills).length ? (r.loaded.length ? "used" : "NOT USED") : "none"}${r.noFile ? ", NO FILE" : ""}`);
      } catch (e) { broken++; stop ??= e.message; console.error(e.message); }
    }
  }));
  console.log(`${done} runs finished, worth $${cost.toFixed(2)}. ${broken} broke off, ${queue.length} not started.${stop ? ` Stopped: ${stop}. Start again to continue.` : ""}`);
}
