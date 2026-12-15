// Translate the 46 section names + 6 group names into zh-Hans / zh-Hant / ja.
// Run inside the eval kernel (%load tools/sections.mjs).
import { writeFileSync } from "node:fs";

const en = JSON.parse(readFileSync("data/en.json", "utf8"));
const names = [
  ...en.groups.map(g => ({ id: g.id, t: g.name, kind: "group" })),
  ...en.sections.map(s => ({ id: s.id, t: s.name, kind: "section" })),
];

const SYSTEM = `You translate UI labels for a game/UX terminology site. For each id, translate its English label into zhHans (Simplified Chinese), zhHant (Traditional Chinese) and ja (Japanese). Use established short translations. Output a JSON object only, keys exactly the ids, values {"zhHans":"...","zhHant":"...","ja":"..."}.`;

const out = await completion(JSON.stringify(names), { system: SYSTEM, model: "default" });
const store = JSON.parse(String(out).replace(/^```json\s*|\s*```$/g, "").trim());
const missing = names.filter(n => !store[n.id]?.[ "zhHans"] || !store[n.id].zhHant || !store[n.id].ja);
writeFileSync("data/sections.json", JSON.stringify(store));
console.log(`sections: ${names.length} translated, ${missing.length} missing`);
if (missing.length) console.log("missing: " + missing.map(m => m.id).join(", "));
