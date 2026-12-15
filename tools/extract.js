#!/usr/bin/env node
// One-shot extraction from the vendored artifact script:
//   data/en.json  - terms/groups/sections (English source of truth)
//   art.js        - motif renderers (SVG/SMIL), colors still original
// Re-run after editing tools/vendor/artifact-data.js.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const src = readFileSync(new URL("./vendor/artifact-data.js", import.meta.url), "utf8")
  .replace(/^<script>\n/, "")
  .replace(/\n<\/script>\s*$/, "\n");

const cut = src.indexOf("/* Visual motifs, part 1");
if (cut < 0) throw new Error("motif slice marker not found");
const motifSrc = "/* Extracted from the Vibe Coding Vocabulary artifact by tools/extract.js. Colors remapped to Solarized by tools/remap-colors.js. */\n" + src.slice(cut);

const sandbox = {};
new Function("globalThis", src + "\n;globalThis.__x={GROUPS,SECTIONS,M};")(sandbox);
const { GROUPS, SECTIONS, M } = sandbox.__x;

// term ids: stable slug from the term text
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const seen = new Map();
const sections = SECTIONS.map(([name, g, terms], si) => ({
  id: "s" + si,
  name,
  g,
  terms: terms.map(([t, d, m, v]) => {
    let id = slug(t);
    while (seen.has(id)) id = id + "-" + (seen.get(id)++);
    seen.set(id, 1);
    return { id, t, d, m, v: v || "" };
  }),
}));

const total = sections.reduce((a, s) => a + s.terms.length, 0);
if (total !== 731 || sections.length !== 46 || GROUPS.length !== 6) {
  throw new Error(`data mismatch: ${total} terms, ${sections.length} sections, ${GROUPS.length} groups`);
}
for (const s of sections) for (const e of s.terms) {
  if (typeof M[e.m] !== "function") throw new Error(`missing motif ${e.m} for ${e.t}`);
}

mkdirSync(new URL("../data/", import.meta.url), { recursive: true });
writeFileSync(new URL("../data/en.json", import.meta.url), JSON.stringify({
  source: "https://claude.ai/artifact/AzfJumo9HQb6DoJxcRtky9 by @kloss_xyz",
  groups: GROUPS,
  sections,
}, null, 0));
writeFileSync(new URL("../art.js", import.meta.url), motifSrc);
console.log(`extracted ${total} terms / ${sections.length} sections / ${GROUPS.length} groups; art.js ${(motifSrc.length / 1024).toFixed(0)} KB`);
