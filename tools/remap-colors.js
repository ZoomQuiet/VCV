#!/usr/bin/env node
// Remap every literal color in art.js onto the Solarized 16-color palette.
// CSS classes and var(--acc) are untouched; they are themed in style.css.
import { readFileSync, writeFileSync } from "node:fs";

const P = "002b36 073642 586e75 657b83 839496 eee8d5 93a1a1 fdf6e3 b58900 cb4b16 dc3226 d33682 6c71c4 268bd2 2aa198 859900".split(" ");
const ok = new Set(P);

// hex (3,4,6,8 digit) -> solarized hex, alpha digits preserved
const HEX = {
  "fff": "eee8d5", "ffffff": "eee8d5", "000": "002b36", "0e0d0d": "002b36",
  "f6f3ee": "eee8d5", "2a2624": "073642", "f5b342": "b58900", "e5484d": "dc3226",
  "f0418f": "d33682", "5fc9d0": "2aa198", "22c55e": "859900", "e0566b": "d33682",
  "7b3fb8": "6c71c4", "3a3430": "073642", "b8b0a8": "93a1a1", "fff6ea": "eee8d5",
  "fff1e0": "eee8d5", "ffb46b": "cb4b16", "f0d8b0": "93a1a1", "f08a60": "cb4b16",
  "c98aa8": "d33682", "c8a070": "93a1a1", "a8b8c8": "93a1a1", "a8a09a": "93a1a1",
  "a07040": "586e75", "9cc4ff": "268bd2", "9ad0e0": "2aa198", "7a8ca8": "586e75",
  "5a1a10": "073642", "555": "586e75", "4a4440": "073642", "4a2a3a": "073642",
  "3a2010": "073642", "3a0f1c": "073642", "34302e": "073642", "2a1622": "073642",
  "262323": "073642", "20404a": "073642", "202830": "073642",   "1a1818": "002b36", "8c8580": "93a1a1", "2f7cf6": "268bd2", "222020": "073642",
  "2e2a2a": "073642", "3a3634": "073642",
  "1a1816": "002b36", "171616": "002b36",
};
// 4-digit #RGBA: map RGB to the nearest solarized base, keep alpha
const RGBA4 = { "9671": "586e75", "9633": "586e75", "955": "586e75", "8866": "586e75", "8727": "073642", "8709": "073642", "8594": "859900" };

const HSL = {
  "hsl(60 90% 50%)": "b58900", "hsl(40 12% 50%)": "586e75", "hsl(330 95% 60%)": "d33682",
  "hsl(300 90% 55%)": "6c71c4", "hsl(30 8% 22%)": "073642", "hsl(30 14% 70%)": "93a1a1",
  "hsl(260 10% 45%)": "586e75", "hsl(240 90% 60%)": "268bd2", "hsl(200 10% 45%)": "586e75",
  "hsl(20 12% 40%)": "586e75", "hsl(180 90% 45%)": "2aa198", "hsl(150 10% 40%)": "586e75",
  "hsl(120 90% 45%)": "859900", "hsl(0 90% 55%)": "dc3226",
};
const HSL_ANY = /hsl\([^)]*\)/g;

let art = readFileSync(new URL("../art.js", import.meta.url), "utf8");
// match whole hex tokens only, longest first: "#fff" must not touch "1000" or "#ffffff"
const hexRe = from => new RegExp("#" + from + "(?:[0-9a-fA-F]{2})?(?![0-9a-fA-F])", "g");
for (const [from, to] of Object.entries(HEX).sort((a, b) => b[0].length - a[0].length))
  art = art.replace(hexRe(from), m => "#" + to + m.slice(1 + from.length));
for (const [from, to] of Object.entries(RGBA4))
  art = art.replace(hexRe(from), m => from.length === 3 ? "#" + to : "#" + to + m.slice(1 + from.length));
art = art.replaceAll("rgba(255,255,255,.45)", "rgba(238,232,213,.45)");
art = art.replaceAll("rgba(246,243,238,.3)", "rgba(238,232,213,.3)");
art = art.replaceAll("rgba(246,243,238,.25)", "rgba(238,232,213,.25)");
art = art.replaceAll("rgba(246,243,238,${.1+k*.08})", "rgba(238,232,213,${.1+k*.08})");
for (const [from, to] of Object.entries(HSL)) art = art.split(from).join("#" + to);
art = art.replace(HSL_ANY, "#073642");
// bare hex inside array literals, e.g. fill="#${['222020','2e2a2a','3a3634'][k]}"
for (const c of ["222020", "2e2a2a", "3a3634"]) art = art.split("'" + c + "'").join("'073642'");

writeFileSync(new URL("../art.js", import.meta.url), art);

// verify: render every motif, collect color tokens, assert palette-only
const sb = {};
new Function("globalThis", art + "\n;globalThis.__M=M;")(sb);
const en = JSON.parse(readFileSync(new URL("../data/en.json", import.meta.url), "utf8"));
const found = new Map();
const token = /(#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsl\([^)]*\)|var\(--[a-z0-9]+\))/g;
for (const s of en.sections) for (const e of s.terms) {
  const svg = sb.__M[e.m](e.v || 0, () => 0.5);
  for (const m of svg.match(token) || []) found.set(m, (found.get(m) || 0) + 1);
}
const norm = h => h.length === 3 ? h.split("").map(c => c + c).join("") : h.length < 6 ? h.slice(0, 3).split("").map(c => c + c).join("") : h.slice(0, 6);
const bad = [...found.keys()].filter(t => {
  if (t.startsWith("var(--")) return false;
  if (t.startsWith("#")) return !ok.has(norm(t.slice(1)));
  return false;
});
console.log(`distinct tokens: ${found.size}; off-palette: ${bad.length}`);
if (bad.length) console.log(bad.join("\n"));
