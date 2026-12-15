// Merge en.json + translations.json (+ optional sections.json) into data/<lang>.json.
// Run: node tools/build.mjs   (from repo root)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";

const en = JSON.parse(readFileSync("data/en.json", "utf8"));
const tr = JSON.parse(readFileSync("data/translations.json", "utf8"));
const sec = JSON.parse(readFileSync("data/sections.json", "utf8").toString());

const UI = {
  en: {
    tagline: "The words that get AI to build what you mean",
    intro: "731 design, game and code terms, each with a moving picture and a one-sentence explanation. Search, filter, and copy them into your prompt.",
    all: "All", searchPh: "Search terms", clear: "Clear search", copy: "Copy", add: "Add to prompt", added: "Added", copied: "Copied",
    empty: "No terms match. Try a shorter word or a different one.",
    trayTxt: "{n} term in your prompt", review: "Review", copyPrompt: "Copy prompt",
    yourPrompt: "Your prompt", close: "Close", firstLine: "Optional first line",
    useTerms: "Use these terms where they fit:", emptyPrompt: "Add terms to build a prompt.",
    foot: "{n} terms in {s} sections. Copy one, or build a prompt from many.",
    attr: 'Data from <a href="https://claude.ai/artifact/AzfJumo9HQb6DoJxcRtky9">Vibe Coding Vocabulary</a> by <a href="https://x.com/kloss_xyz">@kloss_xyz</a>. Unofficial replica; definitions and animations remain the original author\'s work.',
  },
  "zh-Hans": {
    tagline: "让 AI 听懂的设计、游戏与代码词汇",
    intro: "731 个设计、游戏与代码术语，每个配有循环动画和一句话释义。搜索、筛选后复制进你的提示词。",
    all: "全部", searchPh: "搜索术语", clear: "清除搜索", copy: "复制", add: "加入提示词", added: "已加入", copied: "已复制",
    empty: "没有匹配的术语，换个更短或更不同的词试试。",
    trayTxt: "{n} 个术语在提示词中", review: "查看", copyPrompt: "复制提示词",
    yourPrompt: "你的提示词", close: "关闭", firstLine: "可选首行",
    useTerms: "在合适的地方使用这些术语：", emptyPrompt: "加入术语以生成提示词。",
    foot: "{n} 个术语，{s} 个主题。复制一条，或从许多条生成提示词。",
    attr: '数据来自 <a href="https://claude.ai/artifact/AzfJumo9HQb6DoJxcRtky9">Vibe Coding Vocabulary</a>（作者 <a href="https://x.com/kloss_xyz">@kloss_xyz</a>）。非官方复刻；释义与动画仍为原作者作品。',
  },
  "zh-Hant": {
    tagline: "讓 AI 聽懂的設計、遊戲與程式詞彙",
    intro: "731 個設計、遊戲與程式術語，每個配有循環動畫和一句話釋義。搜尋、篩選後複製進你的提示詞。",
    all: "全部", searchPh: "搜尋術語", clear: "清除搜尋", copy: "複製", add: "加入提示詞", added: "已加入", copied: "已複製",
    empty: "沒有符合的術語，換個更短或更不同的詞試試。",
    trayTxt: "{n} 個術語在提示詞中", review: "檢視", copyPrompt: "複製提示詞",
    yourPrompt: "你的提示詞", close: "關閉", firstLine: "可選首行",
    useTerms: "在合適的地方使用這些術語：", emptyPrompt: "加入術語以生成提示詞。",
    foot: "{n} 個術語，{s} 個主題。複製一條，或從許多條生成提示詞。",
    attr: '資料來自 <a href="https://claude.ai/artifact/AzfJumo9HQb6DoJxcRtky9">Vibe Coding Vocabulary</a>（作者 <a href="https://x.com/kloss_xyz">@kloss_xyz</a>）。非官方複刻；釋義與動畫仍為原作者作品。',
  },
  ja: {
    tagline: "AI に「やりたいこと」を伝える言葉",
    intro: "731 個のデザイン・ゲーム・コーディング用語。各用語に動く図と一文の説明付き。検索・絞り込みしてプロンプトにコピーできます。",
    all: "すべて", searchPh: "用語を検索", clear: "検索を解除", copy: "コピー", add: "プロンプトに追加", added: "追加済み", copied: "コピーしました",
    empty: "一致する用語がありません。別の言葉を試してください。",
    trayTxt: "プロンプトに {n} 個の用語", review: "確認", copyPrompt: "プロンプトをコピー",
    yourPrompt: "あなたのプロンプト", close: "閉じる", firstLine: "先頭行（任意）",
    useTerms: "当てはまる箇所でこれらの用語を使う：", emptyPrompt: "用語を追加してプロンプトを生成します。",
    foot: "{n} 個の用語、{s} セクション。1 つをコピーするか、多くからプロンプトを作る。",
    attr: 'データ出典: <a href="https://claude.ai/artifact/AzfJumo9HQb6DoJxcRtky9">Vibe Coding Vocabulary</a>（作者 <a href="https://x.com/kloss_xyz">@kloss_xyz</a>）。非公式複刻。説明とアニメーションは原作者の作品です。',
  },
};

const langs = { en: {}, "zh-Hans": tr, "zh-Hant": tr, ja: tr };
for (const [lang, map] of Object.entries(langs)) {
  const key = { "zh-Hans": "zhHans", "zh-Hant": "zhHant" }[lang] || lang;
  const t = id => map[id]?.[key];
  const sections = en.sections.map(s => ({
    id: s.id, g: s.g,
    name: lang === "en" ? s.name : (sec[lang]?.[s.id] || s.name),
    terms: s.terms.map(e => ({
      id: e.id, t: lang === "en" ? e.t : (t(e.id)?.split(" — ")[0] || e.t),
      d: lang === "en" ? e.d : (t(e.id)?.split(" — ").slice(1).join(" — ") || e.d),
      m: e.m, v: e.v,
    })),
  }));
  const groups = en.groups.map(g => ({ id: g.id, name: lang === "en" ? g.name : (sec[lang]?.[g.id] || g.name) }));
  writeFileSync(`data/${lang}.json`, JSON.stringify({
    ui: UI[lang], groups, sections, total: en.sections.reduce((a, s) => a + s.terms.length, 0),
  }));
  const missing = sections.flatMap(s => s.terms.filter(e => lang !== "en" && (!e.t || !e.d || e.t === e.d)).map(e => e.id));
  console.log(`${lang}: ${sections.length} sections, ${sections.reduce((a, s) => a + s.terms.length, 0)} terms, missing: ${missing.length}${missing.length ? " " + missing.slice(0, 5).join(",") : ""}`);
}

// Static site output for Cloudflare Pages (git-connected build uses destination dir "dist").
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
for (const f of ["index.html", "app.js", "art.js", "style.css"]) copyFileSync(f, `dist/${f}`);
mkdirSync("dist/data", { recursive: true });
for (const l of ["en", "zh-Hans", "zh-Hant", "ja"]) copyFileSync(`data/${l}.json`, `dist/data/${l}.json`);
console.log("dist: static site written");
