#!/usr/bin/env node
// Minimal zero-dependency MCP server over stdio (newline-delimited JSON-RPC 2.0) for not-just-x.
// Tools: score_text, check_edit, facts_diff, voice_profile, paper_check, route_text. Run: node tools/mcp-server.mjs
import { createInterface } from "node:readline";
import { isMain } from "../skills/not-just-x/scripts/cli.mjs";
import { inspect, report, resolveSelection, MODES } from "../skills/not-just-x/scripts/slop.mjs";
import { LANGUAGES, PRESETS } from "../skills/not-just-x/scripts/config.mjs";
import { compare } from "../skills/not-just-x/scripts/facts.mjs";
import { profile, differences } from "../skills/not-just-x/scripts/voice.mjs";
import { check } from "../skills/not-just-x/scripts/paper.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const VERSION = "0.40.0";
const LANG_HELP = "Force en, id, zh, ja, ko or fr instead of auto-detecting (ja, ko and fr are beta).";
const TOOLS = [
  { name: "score_text", description: "Score text for machine-made habits (0-100) and list findings with reasons, rule frequencies and optional rule subset. Read-only; changes nothing.", inputSchema: { type: "object", properties: { text: { type: "string" }, mode: { type: "string", enum: MODES, description: "General, medium or code mode." }, preset: { type: "string", enum: Object.keys(PRESETS), description: "Job preset; use instead of mode." }, lang: { type: "string", enum: LANGUAGES, description: LANG_HELP }, only: { type: "array", items: { type: "string" }, description: "Run only these rule ids or trailing-* prefixes." }, skip: { type: "array", items: { type: "string" }, description: "Leave out these rule ids or trailing-* prefixes." } }, required: ["text"], additionalProperties: false } },
  { name: "check_edit", description: "Compare a draft and an edited version: slop score and findings before and after, rule frequencies, new patterns and changed facts.", inputSchema: { type: "object", properties: { before: { type: "string" }, after: { type: "string" }, mode: { type: "string", enum: MODES }, preset: { type: "string", enum: Object.keys(PRESETS), description: "Job preset; use instead of mode." }, lang: { type: "string", enum: LANGUAGES, description: LANG_HELP }, only: { type: "array", items: { type: "string" }, description: "Run only these rule ids or trailing-* prefixes." }, skip: { type: "array", items: { type: "string" }, description: "Leave out these rule ids or trailing-* prefixes." } }, required: ["before", "after"], additionalProperties: false } },
  { name: "facts_diff", description: "Compare two texts for changed numbers, units, dates, names, quotes, links, citations, qualifiers, bounds, duties and hedges.", inputSchema: { type: "object", properties: { before: { type: "string" }, after: { type: "string" } }, required: ["before", "after"], additionalProperties: false } },
  { name: "voice_profile", description: "Measure a writer's voice from samples and compare a draft to it when given.", inputSchema: { type: "object", properties: { samples: { type: "array", items: { type: "string" }, minItems: 1 }, draft: { type: "string" } }, required: ["samples"], additionalProperties: false } },
  { name: "paper_check", description: "Offline checks on a paper or thesis: citations against references, p-values, percentages and the abstract against the body. No network.", inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"], additionalProperties: false } },
  { name: "route_text", description: "Suggest which reference domain core and sub-medium fit a request or draft using a small BM25 index over the reference manifest. A suggestion, not a gate; read-only and offline.", inputSchema: { type: "object", properties: { text: { type: "string" }, draft: { type: "string" }, top: { type: "integer", minimum: 1, maximum: 5 } }, required: ["text"], additionalProperties: false } },
];

const brief = (r) => ({ language: r.language, mode: r.mode, ...(r.selection ? { selection: r.selection } : {}), words: r.words, score: r.score, findings: r.findings, ruleHits: r.ruleHits });
const asText = (value) => typeof value === "string" ? value : JSON.stringify(value, null, 2);
function requireString(args, key) {
  if (typeof args?.[key] !== "string" || !args[key].trim()) throw { code: -32602, message: `Invalid params: ${key} must be a non-empty string` };
  return args[key];
}
function optionalMode(args) {
  if (args?.mode === undefined) return "general";
  if (!MODES.includes(args.mode)) throw { code: -32602, message: `Invalid params: mode must be one of ${MODES.join(", ")}` };
  return args.mode;
}
function optionalLang(args) {
  if (args?.lang === undefined) return undefined;
  if (!LANGUAGES.includes(args.lang)) throw { code: -32602, message: `Invalid params: lang must be one of ${LANGUAGES.join(", ")}` };
  return args.lang;
}
function optionalRuleOptions(args) {
  if (args?.mode !== undefined && args?.preset !== undefined) throw { code: -32602, message: "Invalid params: use either mode or preset, not both" };
  if (args?.preset !== undefined && !(args.preset in PRESETS)) throw { code: -32602, message: `Invalid params: preset must be one of ${Object.keys(PRESETS).join(", ")}` };
  const mode = args?.mode !== undefined ? optionalMode(args) : args?.preset !== undefined ? PRESETS[args.preset].mode : "general";
  const pick = (key) => {
    const v = args?.[key];
    if (v === undefined) return undefined;
    if (!(typeof v === "string" || (Array.isArray(v) && v.every((x) => typeof x === "string")))) throw { code: -32602, message: `Invalid params: ${key} must be a string or an array of strings` };
    return v;
  };
  const only = pick("only"), skip = pick("skip");
  try { resolveSelection({ only, skip }); } catch (e) { throw { code: -32602, message: `Invalid params: ${e.message}` }; }
  return { mode, only, skip };
}

function callTool(name, args = {}) {
  if (name === "score_text") {
    const { mode, only, skip } = optionalRuleOptions(args), lang = optionalLang(args);
    const r = inspect(requireString(args, "text"), { mode, lang, only, skip });
    return { brief: brief(r), report: report(r) };
  }
  if (name === "check_edit") {
    const { mode, only, skip } = optionalRuleOptions(args), lang = optionalLang(args), before = requireString(args, "before"), after = requireString(args, "after");
    const a = inspect(before, { mode, lang, only, skip }), b = inspect(after, { mode, lang, only, skip }), facts = compare(before, after);
    const had = a.features, fresh = [...new Set(b.findings.map((f) => f.rule))].filter((rule) => (b.features[rule] ?? 0) > (had[rule] ?? 0));
    return { mode, before: brief(a), after: brief(b), newPatterns: fresh, facts };
  }
  if (name === "facts_diff") return compare(requireString(args, "before"), requireString(args, "after"));
  if (name === "voice_profile") {
    if (!Array.isArray(args.samples) || !args.samples.length || args.samples.some((s) => typeof s !== "string")) throw { code: -32602, message: "Invalid params: samples must be a non-empty array of strings" };
    const sample = profile(args.samples), result = { sample };
    if (typeof args.draft === "string") { result.draft = profile([args.draft]); result.differences = differences(sample, result.draft); }
    if (sample.words < 300) result.warning = `Only ${sample.words} ${["zh", "ja"].includes(sample.language) ? "characters" : "words"} of samples. Below about 300 the numbers are unreliable.`;
    return result;
  }
  if (name === "paper_check") return check(requireString(args, "text"));
  if (name === "route_text") {
    const text = requireString(args, "text"), opts = { top: Number.isInteger(args.top) ? Math.min(5, Math.max(1, args.top)) : 3 };
    if (typeof args.draft === "string") opts.drafts = [args.draft];
    return routeQuery(text, opts);
  }
  throw { code: -32601, message: `Unknown tool: ${name}` };
}

function handle(msg) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return { error: { code: -32600, message: "Invalid Request" } };
  const { id, method, params } = msg;
  const ok = (result) => (id === undefined ? null : { jsonrpc: "2.0", id, result });
  const fail = (error) => ({ jsonrpc: "2.0", id: id ?? null, error: { code: error.code ?? -32603, message: error.message ?? String(error) } });
  try {
    if (method === "initialize") return ok({ protocolVersion: params?.protocolVersion ?? "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "not-just-x", version: VERSION } });
    if (method === "notifications/initialized" || method === "notifications/cancelled") return null;
    if (method === "ping") return ok({});
    if (method === "tools/list") return ok({ tools: TOOLS });
    if (method === "tools/call") {
      if (!params || typeof params.name !== "string") return fail({ code: -32602, message: "Invalid params: tool name is required" });
      try {
        const result = callTool(params.name, params.arguments ?? {});
        return ok({ content: [{ type: "text", text: asText(result) }], isError: false });
      } catch (e) {
        if (e?.code) return fail(e);
        return ok({ content: [{ type: "text", text: String(e?.message ?? e) }], isError: true });
      }
    }
    return fail({ code: -32601, message: `Method not found: ${method}` });
  } catch (e) {
    return fail(e);
  }
}

if (isMain(import.meta.url)) {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", (line) => {
    if (!line.trim()) return;
    let msg;
    try { msg = JSON.parse(line); } catch { process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n"); return; }
    const response = handle(msg);
    if (response) process.stdout.write(JSON.stringify(response) + "\n");
  });
}

export { TOOLS, handle, callTool };
