// Vibe Coding Vocabulary — multilingual replica (en / zh-Hans / zh-Hant / ja).
// No framework: one page, two JSON fetches, native DOM.
const LANGS = {
  en: { label: "English", html: "en" },
  "zh-Hans": { label: "简体中文", html: "zh-Hans" },
  "zh-Hant": { label: "繁體中文", html: "zh-Hant" },
  ja: { label: "日本語", html: "ja" },
};
const GC = {
  game: ["#cb4b16", "#dc3226"], graphics: ["#b58900", "#6c71c4"], interface: ["#d33682", "#cb4b16"],
  product: ["#859900", "#b58900"], engineering: ["#2aa198", "#268bd2"], theory: ["#6c71c4", "#268bd2"],
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = s => { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const $ = s => document.querySelector(s);

let lang = new URLSearchParams(location.search).get("lang");
if (!LANGS[lang]) { try { lang = localStorage.getItem("vcv-lang") || ""; } catch {} }
if (!LANGS[lang]) lang = ["zh-Hant", "zh-Hans", "ja"].includes(navigator.language) ? navigator.language : "en";
let DATA, EN, picked = new Set(), group = "all", query = "", reduce = matchMedia("(prefers-reduced-motion:reduce)");

const artStyle = (e, g) => { const [c1, c2] = GC[g]; const h = hash(e.id); return `--c1:${c1};--c2:${c2};--acc:${c1};--x:${15 + h % 55}%;--y:${10 + (h >> 8) % 50}%`; };
const artSVG = e => { const f = M[e.m]; let s = ""; try { s = f ? f(e.v || 0, rng(e.id)) : ""; } catch {} if (!/<animate/.test(s)) s = `<g><animateTransform attributeName="transform" type="translate" values="0 1.5;0 -1.5;0 1.5" dur="6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>${s}</g>`; return `<svg viewBox="0 0 200 100" aria-hidden="true" focusable="false">${s}</svg>`; };

function cardHTML(e, g) {
  const on = picked.has(e.id);
  const t = DATA.terms.get(e.id);
  return `<article class="card${on ? " on" : ""}" data-id="${e.id}" data-g="${g}">
<div class="art" data-g="${g}" style="${artStyle(e, g)}"><i class="gw"></i></div>
<div class="body"><h3>${esc(t.t)}${lang !== "en" ? `<span class="en">${esc(EN.terms.get(e.id).t)}</span>` : ""}</h3><p>${esc(t.d)}</p>
<div class="acts"><button class="btn copy" type="button" data-a="copy">${esc(DATA.ui.copy)}</button>
<button class="btn add" type="button" data-a="add" aria-pressed="${on}">${on ? esc(DATA.ui.added) : esc(DATA.ui.add)}</button></div></div></article>`;
}

const secHead = s => `${esc(s.name)} <span class="n">${s.terms.length}</span>`;

function renderLib() {
  const lib = $("#lib");
  const secs = DATA.sections.filter(s => group === "all" || s.g === group);
  const hit = s => query && s.terms.some(e => (EN.terms.get(e.id).t + " " + EN.terms.get(e.id).d + " " + (DATA.terms.get(e.id).t || "") + " " + (DATA.terms.get(e.id).d || "")).toLowerCase().includes(query));
  const shown = secs.filter(s => !query || hit(s));
  lib.innerHTML = shown.length ? shown.map(s => `<section class="sec" id="${s.id}" data-g="${s.g}"><h2>${secHead(s)}</h2><div class="grid">${s.terms.map(t => cardHTML(t, s.g)).join("")}</div></section>`).join("") : `<p class="empty">${DATA.ui.empty}</p>`;
  $("#empty")?.remove();
  observe();
}

let artQ = [], built = new WeakSet(), playing = new IntersectionObserver(ents => {
  for (const en of ents) { const art = en.target, svg = art.querySelector("svg"); if (!svg) continue;
    try { en.isIntersecting && !reduce.matches ? svg.unpauseAnimations() : svg.pauseAnimations(); } catch {} }
}, { rootMargin: "120px 0px" });
function observe() {
  const builder = new IntersectionObserver(ents => {
    for (const en of ents) { const art = en.target; if (!built.has(art)) { built.add(art); const e = DATA.byId[art.parentNode.dataset.id]; art.insertAdjacentHTML("beforeend", artSVG(e)); playing.observe(art); } }
  }, { rootMargin: "240px 0px" });
  document.querySelectorAll(".art").forEach(a => builder.observe(a));
}

function renderPills() {
  $("#langs").innerHTML = Object.entries(LANGS).map(([id, l]) => `<button type="button" data-lang="${id}" aria-pressed="${id === lang}">${l.label}</button>`).join("");
  const counts = {};
  DATA.sections.forEach(s => counts[s.g] = (counts[s.g] || 0) + s.terms.length);
  $("#gwrap").innerHTML = [["all", `<span>${DATA.ui.all}</span><span class="n">${DATA.total}</span>`]].concat(
    DATA.groups.map(x => [x.id, `<span>${esc(x.name)}</span><span class="n">${counts[x.id]}</span>`])
  ).map(([id, inner], i) => `<button class="pill" type="button" data-group="${id}" aria-pressed="${group === id}">${inner}</button>`).join("");
  const secs = group === "all" ? DATA.sections : DATA.sections.filter(s => s.g === group);
  $("#swrap").innerHTML = secs.map(s => `<button class="pill" type="button" data-sec="${s.id}" aria-pressed="false">${esc(s.name)}</button>`).join("");
}

const line = e => `${DATA.terms.get(e.id).t}: ${DATA.terms.get(e.id).d}`;
const promptText = () => {
  const first = $("#first").value.trim();
  const ls = [...picked].map(id => "- " + line(DATA.byId[id]));
  return [first, ls.length ? `${DATA.ui.useTerms}${"\n"}${ls.join("\n")}` : ""].filter(Boolean).join("\n");
};
const copy = async text => { try { await navigator.clipboard.writeText(text); } catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); } toast(DATA.ui.copied); };

function toast(msg) { let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); } t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1600); }

function syncTray() {
  const n = picked.size, tray = $("#tray");
  tray.hidden = n === 0; tray.classList.toggle("show", n > 0);
  $("#num").textContent = n;
  $("#trayTxt").textContent = DATA.ui.trayTxt.replace("{n}", n);
}
function setPicked(id, on) {
  if (on) picked.add(id); else picked.delete(id);
  const c = document.querySelector(`.card[data-id="${id}"]`);
  if (c) { c.classList.toggle("on", on); const b = c.querySelector(".add"); b.setAttribute("aria-pressed", on); b.lastChild.textContent = on ? "Added" : "Add to prompt"; }
  syncTray();
}
function renderDialog() {
  $("#agents").innerHTML = agentLinks();
  $("#dlgNum").textContent = picked.size || "";
  $("#dlgTitle").textContent = DATA.ui.yourPrompt;
  $("#picked").innerHTML = [...picked].map(id => { const e = DATA.byId[id], g = DATA.groups.find(x => x.id === e.g), t = DATA.terms.get(id);
    return `<li><span class="sw" style="--c1:${GC[e.g][0]};--c2:${GC[e.g][1]}"></span><span class="tx">${esc(t.t)}<small>${esc(e.t)}</small></span><button class="ib" type="button" data-rm="${id}" aria-label="Remove">✕</button></li>`; }).join("");
  $("#preview").textContent = promptText() || DATA.ui.emptyPrompt;
}
const AG = { oClaude: "https://claude.ai/new?q=", oCodex: "codex://new?prompt=", oCursor: "https://cursor.com/link/prompt?text=", oGrok: "https://grok.com/?q=" };
function agentLinks() {
  const u = encodeURIComponent(promptText());
  return Object.entries(AG).map(([id, base]) => `<a class="btn" target="_blank" rel="noopener" href="${base}${u.slice(0, 6000)}">${id.slice(1)}</a>`).join("");
}

function applyLang() {
  document.documentElement.lang = LANGS[lang].html;
  $("#tagline").textContent = DATA.ui.tagline;
  $("#intro").textContent = DATA.ui.intro;
  $("#q").placeholder = DATA.ui.searchPh;
  $("#clear").textContent = DATA.ui.clear;
  $("#review").textContent = DATA.ui.review;
  $("#copyPrompt").textContent = DATA.ui.copyPrompt;
  $("#copyPrompt2").textContent = DATA.ui.copyPrompt;
  $("#dlgClose").setAttribute("aria-label", DATA.ui.close);
  $("#lblFirst").textContent = DATA.ui.firstLine;
  $("#foot").textContent = DATA.ui.foot.replace("{n}", DATA.total).replace("{s}", DATA.sections.length);
  $("#attr").innerHTML = DATA.ui.attr;
  $("#trayTxt").textContent = DATA.ui.trayTxt.replace("{n}", picked.size);
}

async function boot() {
  const [en, tr] = await Promise.all([fetch("data/en.json").then(r => r.json()), fetch(`data/${lang}.json`).then(r => r.json())]);
  EN = { terms: new Map(en.sections.flatMap(s => s.terms.map(e => [e.id, e]))), byId: en.sections.flatMap(s => s.terms) };
  DATA = { ui: tr.ui, groups: tr.groups, sections: tr.sections, total: tr.total, terms: new Map(tr.sections.flatMap(s => s.terms.map(e => [e.id, e]))), byId: {} };
  DATA.sections.forEach(s => s.terms.forEach(e => DATA.byId[e.id] = { ...e, g: s.g }));
  renderPills(); renderLib(); applyLang(); syncTray();
}
boot().catch(e => { $("#lib").innerHTML = `<p class="empty">${esc(String(e))}</p>`; });

document.addEventListener("click", e => {
  const t = e.target.closest("[data-lang],[data-group],[data-sec],[data-a],[data-rm],button,a");
  if (!t) return;
  if (t.dataset.lang) { lang = t.dataset.lang; try { localStorage.setItem("vcv-lang", lang); } catch {} const u = new URL(location); u.searchParams.set("lang", lang); history.replaceState({}, "", u); boot(); return; }
  if (t.dataset.group) { group = t.dataset.group; renderPills(); renderLib(); return; }
  if (t.dataset.sec) { document.getElementById(t.dataset.sec)?.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth" }); return; }
  if (t.dataset.rm) { setPicked(t.dataset.rm, false); renderDialog(); return; }
  if (t.dataset.a === "copy") { const e = DATA.byId[t.closest(".card").dataset.id]; copy(`${DATA.terms.get(e.id).t}: ${DATA.terms.get(e.id).d}`); return; }
  if (t.dataset.a === "add") { const id = t.closest(".card").dataset.id; setPicked(id, !picked.has(id)); return; }
  if (t.id === "review" || t.id === "dlgClose") { renderDialog(); $("#dlg").showModal(); return; }
  if (t.id === "copyPrompt" || t.id === "copyPrompt2") return copy(promptText());
  if (t.id === "clear") { $("#q").value = ""; query = ""; $("#clear").hidden = true; renderLib(); return; }
  if (t.tagName === "A" && t.classList.contains("btn")) return; // agent links navigate
});
$("#q").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); $("#clear").hidden = !query; renderLib(); });
$("#dlg").addEventListener("click", e => { if (e.target.classList.contains("scrim")) $("#dlg").close(); });
$("#first").addEventListener("input", renderDialog);
