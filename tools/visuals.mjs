#!/usr/bin/env node
// Generates the static SVG assets in docs/assets: banner.svg and social-preview.svg. Zero dependencies, no scripts inside the SVGs.
//   node tools/visuals.mjs            write docs/assets/*.svg
//   node tools/visuals.mjs --check    fail if an asset is out of date
// The PNG exports (banner.png, social-preview.png) and the real terminal screenshot (demo.png) are committed static files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RULES } from "../skills/not-just-x/scripts/slop.mjs";

const ROOT = join(import.meta.dirname, ".."), ASSETS = join(ROOT, "docs/assets"), RULE_COUNT = RULES.length;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const svg = (w, h, title, desc, body, bg = "#0f172a") => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">${esc(desc)}</desc>
  <rect width="${w}" height="${h}" fill="${bg}"/>
${body}
</svg>
`;

// The official mark is the tilted gradient loop used in docs/assets/logo.svg.
const loop = (cx, cy, scale, id) => `<g transform="translate(${cx} ${cy}) rotate(-8) scale(${scale}) translate(-512 -430)"><path d="M 512 430 C 444 338, 316 350, 316 430 C 316 510, 444 522, 512 430 C 580 338, 708 350, 708 430 C 708 510, 580 522, 512 430" fill="none" stroke="url(#${id})" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const loopDefs = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c3aed"/><stop offset="0.5" stop-color="#a855f7"/><stop offset="1" stop-color="#ec4899"/></linearGradient>`;

// ---- Banner ----
function banner() {
  const body = `<defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#a78bfa" stop-opacity="0.35"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>
    ${loopDefs("loop")}
  </defs>
  <rect width="1280" height="320" fill="url(#g)"/>
  <circle cx="1120" cy="60" r="260" fill="url(#glow)"/>
  <circle cx="1010" cy="300" r="150" fill="#7c3aed" opacity="0.12"/>
  <rect x="64" y="70" width="92" height="92" rx="22" fill="#f8fafc"/>
  ${loop(110, 116, 0.17, "loop")}
  <text x="178" y="148" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-weight:800;font-size:78px;letter-spacing:-2px;fill:#ffffff">not-just-x</text>
  <text x="180" y="194" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:26px;fill:#e9d5ff">Anti-slop &amp; humanizer for every medium</text>
  <text x="180" y="226" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;fill:#a5b4fc">6 languages · ${RULE_COUNT} rules · blind evals · open data · zero dependencies</text>
  <g style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <rect x="180" y="250" width="84" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="222" y="270" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Detect</text>
    <rect x="274" y="250" width="104" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="326" y="270" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Transform</text>
    <rect x="388" y="250" width="78" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="427" y="270" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Guard</text>
  </g>
  <g style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <rect x="900" y="70" width="320" height="180" rx="22" fill="#ffffff" fill-opacity="0.08" stroke="#c4b5fd" stroke-opacity="0.4"/>
    <text x="932" y="131" style="font-size:21px;fill:#c4b5fd">It's not just X, it's Y.</text>
    <line x1="930" y1="124" x2="1180" y2="124" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"/>
    <text x="932" y="176" style="font-size:19px;fill:#ffffff">Cut the slop.</text>
    <text x="932" y="205" style="font-size:19px;fill:#ffffff">Keep the facts.</text>
    <text x="932" y="229" style="font-size:13px;fill:#a5b4fc">Keep the voice.</text>
  </g>`;
  return svg(1280, 320, "not-just-x — anti-slop and humanizer for every medium", "Dark violet banner with the loop logo mark, the project name, tagline and three pillars: Detect, Transform, Guard.", body);
}

// ---- Social preview (1280 x 640) ----
function socialPreview() {
  const body = `<defs>
    <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
    <radialGradient id="sglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#a78bfa" stop-opacity="0.35"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>
    ${loopDefs("sloop")}
  </defs>
  <rect width="1280" height="640" fill="url(#sg)"/>
  <circle cx="1180" cy="90" r="360" fill="url(#sglow)"/>
  <rect x="72" y="84" width="88" height="88" rx="22" fill="#f8fafc"/>
  ${loop(116, 128, 0.165, "sloop")}
  <text x="184" y="172" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:92px;font-weight:800;letter-spacing:-3px;fill:#ffffff">not-just-x</text>
  <text x="186" y="228" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:25px;fill:#e9d5ff">Anti-slop &amp; humanizer for every medium</text>
  <text x="186" y="266" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;fill:#a5b4fc">6 languages · ${RULE_COUNT} rules · blind evals</text>
  <text x="186" y="288" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;fill:#a5b4fc">open data · zero dependencies</text>
  <g style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <rect x="186" y="316" width="88" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="230" y="338" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Detect</text>
    <rect x="284" y="316" width="116" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="342" y="338" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Transform</text>
    <rect x="410" y="316" width="84" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="452" y="338" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Guard</text>
  </g>
  <rect x="720" y="86" width="488" height="410" rx="24" fill="#ffffff" fill-opacity="0.08" stroke="#c4b5fd" stroke-opacity="0.35"/>
  <rect x="754" y="122" width="92" height="28" rx="14" fill="#ffffff" fill-opacity="0.12"/>
  <text x="800" y="141" text-anchor="middle" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;fill:#cbd5e1">BEFORE</text>
  <text x="754" y="190" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:23px;fill:#cbd5e1">Failure isn't the opposite of success,</text>
  <line x1="752" y1="182" x2="1020" y2="182" stroke="#f472b6" stroke-width="2"/>
  <text x="754" y="223" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:23px;fill:#cbd5e1">it's part of it.</text>
  <line x1="752" y1="215" x2="888" y2="215" stroke="#f472b6" stroke-width="2"/>
  <rect x="754" y="270" width="92" height="28" rx="14" fill="#d1fae5"/>
  <text x="800" y="289" text-anchor="middle" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;fill:#065f46">AFTER</text>
  <text x="754" y="340" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:26px;font-weight:700;fill:#ffffff">Last year I launched a course and</text>
  <text x="754" y="376" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:26px;font-weight:700;fill:#ffffff">sold 7 seats.</text>
  <text x="754" y="424" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:21px;fill:#e9d5ff">I should have listened to my audience first.</text>
  <text x="754" y="458" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:19px;fill:#c4b5fd">[fill in: what they told you afterwards]</text>
  <text x="72" y="582" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:23px;font-weight:600;fill:#ffffff">Cut the slop. Keep the facts. Keep the voice.</text>
  <text x="1208" y="582" text-anchor="end" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:18px;fill:#a5b4fc">github.com/adramelech-labs/not-just-x</text>`;
  return svg(1280, 640, "not-just-x — anti-slop and humanizer for every medium", "Social preview card: loop logo mark, not-just-x title, tagline, Detect Transform Guard pills, and a before/after example.", body);
}

const files = { "banner.svg": banner(), "social-preview.svg": socialPreview() };
if (!existsSync(ASSETS)) mkdirSync(ASSETS, { recursive: true });
let stale = 0;
for (const [name, content] of Object.entries(files)) {
  const p = join(ASSETS, name);
  if (process.argv.includes("--check")) { if (!existsSync(p) || readFileSync(p, "utf8") !== content) { console.log(`out of date: docs/assets/${name}`); stale++; } }
  else { writeFileSync(p, content); console.log(`wrote docs/assets/${name} (${content.length} bytes)`); }
}
if (process.argv.includes("--check")) { if (stale) process.exit(1); console.log("visuals up to date"); }
