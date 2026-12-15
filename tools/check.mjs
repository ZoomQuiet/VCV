// Final QA: counts, motif coverage, palette, no Find-my-terms UI, JSON shape.
// Run: node tools/check.mjs   (from repo root)
import { readFileSync } from "node:fs";

const ok = new Set("002b36 073642 586e75 657b83 839496 eee8d5 93a1a1 fdf6e3 b58900 cb4b16 dc3226 d33682 6c71c4 268bd2 2aa198 859900".split(" "));
const hexRe = /#[0-9a-fA-F]{3,8}\b/g, rgbRe = /rgba?\([^)]*\)/g, hslRe = /hsl\([^)]*\)/g;
const norm = h => h.length === 3 ? h.split("").map(c => c + c).join("") : h.length < 6 ? h.slice(0, 3).split("").map(c => c + c).join("") : h.slice(0, 6);

const artSrc = readFileSync("art.js", "utf8");
const sb = {}; new Function("globalThis", artSrc + "\n;globalThis.__M=M;")(sb);
const M2 = sb.__M;

const en = JSON.parse(readFileSync("data/en.json", "utf8"));
let fails = 0;
const fail = (m, extra) => { fails++; console.log("FAIL " + m + (extra ? " " + extra : "")); };

if (en.sections.length !== 46) fail("sections != 46", en.sections.length);
if (en.sections.reduce((a, s) => a + s.terms.length, 0) !== 731) fail("terms != 731");
if (en.groups.length !== 6) fail("groups != 6");

const allTerms = en.sections.flatMap(s => s.terms);
const EN0 = new Map(allTerms.map(e => [e.id, e]));
const ids = new Set(allTerms.map(e => e.id));
if (ids.size !== 731) fail("duplicate ids", 731 - ids.size);

for (const lang of ["en", "zh-Hans", "zh-Hant", "ja"]) {
  const d = JSON.parse(readFileSync(`data/${lang}.json`, "utf8"));
  if (d.sections.length !== 46) fail(`${lang}: sections`);
  const n = d.sections.reduce((a, s) => a + s.terms.length, 0);
  if (n !== 731) fail(`${lang}: terms ${n}`);
  for (const s of d.sections) {
    if (!s.name?.trim()) fail(`${lang}: empty section name ${s.id}`);
    for (const e of s.terms) {
      if (!e.t?.trim() || !e.d?.trim()) fail(`${lang}: empty text ${e.id}`);
      if (typeof M2[e.m] !== "function") fail(`${lang}: motif missing ${e.m}`);
      if (lang !== "en" && e.t === e.d) fail(`${lang}: term==def ${e.id}`);
      if (lang !== "en") {
        const en0 = EN0.get(e.id).t;
        const properName = en0.split(/[\s/]+/).every(w => /^[A-Z(]/.test(w));
        if (e.t === en0 && !properName) fail(`${lang}: untranslated term ${e.id}`);
        if (lang.startsWith("zh") && !/[一-鿿]/.test(e.t) && !properName) fail(`${lang}: no hanzi in term ${e.id} "${e.t}"`);
        if (lang === "ja" && !/[ぁ-ゟ゠-ヿ一-鿿]/.test(e.t) && !properName) fail(`${lang}: latin-only ja term ${e.id} "${e.t}"`);
      }
    }
  }
  const ui = JSON.stringify(d.ui);
  if (/find/i.test(ui) || /Find my terms/i.test(ui)) fail(`${lang}: Find my terms leaked into UI`);
  const svg = allTerms.map(e => { try { return M2[e.m](e.v || 0, () => 0.5); } catch { return ""; } });
  for (const s of svg) {
    for (const t of s.match(hexRe) || []) if (!ok.has(norm(t.slice(1)))) fail(`${lang}: off-palette ${t}`);
    for (const t of s.match(rgbRe) || []) if (!/rgba?\((0|43|54|88|101|123|131|144|161|238|232|213|253|246|230)[,)]/.test(t) && !/rgba?\(0,43,54/.test(t)) fail(`${lang}: suspicious rgb ${t}`);
    if (hslRe.test(s)) fail(`${lang}: hsl color in art`);
  }
  if (!d.ui.tagline || !d.ui.attr?.includes("kloss_xyz")) fail(`${lang}: missing attribution`);
}
const artColors = [...artSrc.matchAll(hexRe)].map(m => m[0]);
for (const c of artColors) if (!ok.has(norm(c.slice(1)))) fail(`art.js: off-palette ${c}`);
for (const c of artSrc.match(rgbRe)) if (!/rgba?\((0|43|54|88|101|123|131|144|161|238|232|213|253|246|230)[,)]/.test(c)) fail(`art.js: suspicious rgb ${c}`);
if (hslRe.test(artSrc)) fail("art.js: hsl color");

const html = readFileSync("index.html", "utf8");
if (/Find my terms|what are you building/i.test(html)) fail("index.html: Find-my-terms UI present");
const css = readFileSync("style.css", "utf8");
for (const c of css.match(hexRe) || []) if (!ok.has(norm(c.slice(1)))) fail(`style.css: off-palette ${c}`);
for (const c of css.match(rgbRe) || []) if (!/rgba?\((0|43|54|88|101|123|131|144|161|238|232|213|253|246|230)[,)]/.test(c)) fail(`style.css: suspicious rgb ${c}`);

console.log(fails ? `FAILED: ${fails} issue(s)` : "all checks passed");
process.exitCode = fails ? 1 : 0;
