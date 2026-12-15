// LLM translation pass: English data -> zh-Hans / zh-Hant / ja.
// Run inside the eval kernel (%load tools/translate.mjs); writes data/translations.json incrementally.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const en = JSON.parse(readFileSync("data/en.json", "utf8"));
const terms = en.sections.flatMap(s => s.terms);
let store = {};
try { store = JSON.parse(readFileSync("data/translations.json", "utf8")); } catch {}
mkdirSync("data/", { recursive: true });

const ANCHORS = `Coyote time→郊狼时间; Jump buffering→跳跃缓冲; Input buffering→输入缓冲; Hitstop→顿帧; Impact frame→冲击帧; Screen shake / trauma→屏幕震动 / 创伤值; Camera lead / look-ahead→摄像机前瞻; Camera damping→摄像机阻尼; Acceleration curves→加速曲线; Deceleration / friction→减速 / 摩擦; Air control→空中控制; Variable jump height→可变跳跃高度; Apex hang→顶点悬停; Fast fall→快速下落; Corner correction→边角修正; Ledge forgiveness→边缘宽容; Step-up / step offset→台阶跨越 / 台阶偏移; Slope handling→斜坡处理; Animation cancelling→动画取消; Squash and stretch→挤压与拉伸; Root motion→根运动; Motion matching→动作匹配; Inverse kinematics / foot planting→反向动力学 / 脚部锁定; Procedural animation→程序化动画; Ragdoll / active ragdoll→布娃娃 / 主动布娃娃; Juice→果汁感; Feedback layering→反馈叠加; Adaptive triggers→自适应扳机; Aim assist / magnetism→瞄准辅助 / 瞄准吸附; Dead zones / response curves→死区 / 响应曲线; Sensitivity / turn rate curves→灵敏度 / 转向速率曲线; Perceived latency→感知延迟; Response time limits→响应时间界限; Doherty threshold→多尔蒂阈值; Optimistic UI→乐观 UI; Skeleton screens→骨架屏; Frame budget→帧预算; Frame pacing→帧节奏; Percentile frame times (1% lows)→百分位帧时间; Hitches / stutter→卡顿 / 顿挫`;

const SYSTEM = `You translate UX/game-dev terminology. For each term, translate BOTH the term name and its one-sentence definition into:
- zhHans: Simplified Chinese (大陆用语, 简体字)
- zhHant: Traditional Chinese (繁體字, 台湾/香港用语)
- ja: Japanese (自然な技術者用語)
Use established community translations where they exist (see anchors below). Keep well-known English loanwords as-is when standard (UI, fps, IK, MDA). Keep the definition to ONE concise sentence, same information as the source. Term names must be short noun phrases. Respond with a JSON array only, each element {"id":"<the id from input, verbatim>","zhHans":"<term> — <definition>","zhHant":"<term> — <definition>","ja":"<term> — <definition>"}."
Anchors (en → zhHans): ${ANCHORS}`;

const BATCH = 25;
const jobs = [];
for (let i = 0; i < terms.length; i += BATCH) {
  const batch = terms.slice(i, i + BATCH)
    .map(e => `${e.id}\t${e.t}\n${e.d}`).join("\n");
  jobs.push(completion(`Translate these ${terms.slice(i, i + BATCH).length} terms:\n${batch}`, {
    system: SYSTEM, model: "default",
  }));
}
const parse = s => JSON.parse(String(s).replace(/^```json\s*|\s*```$/g, "").trim());
let ok = Object.keys(store).length, bad = [];
const WAVE = 6;
for (let w = 0; w * WAVE < jobs.length; w++) {
  const wave = await Promise.all(jobs.slice(w * WAVE, (w + 1) * WAVE).map(h => h.wait()));
  for (let i = 0; i < wave.length; i++) {
    const base = w * WAVE + i;
    let arr = null;
    for (let try_ = 0; try_ < 3 && !arr; try_++) {
      try { const a = parse(wave[i]); if (Array.isArray(a)) arr = a; } catch {}
      if (!arr) { await new Promise(r => setTimeout(r, 2000)); wave[i] = await (await completion(`Translate these terms:\n${terms.slice(base * BATCH, base * BATCH + BATCH).map(e => `${e.id}\t${e.t}\n${e.d}`).join("\n")}`, { system: SYSTEM, model: "default" })).wait(); }
    }
    if (!arr) { bad.push(base); continue; }
    for (const row of arr) {
      if (!row || !row.id || !row.zhHans || !row.zhHant || !row.ja || !terms.find(e => e.id === row.id)) { bad.push(row?.id || base); continue; }
      store[row.id] = { zhHans: row.zhHans, zhHant: row.zhHant, ja: row.ja };
      ok++;
    }
    writeFileSync("data/translations.json", JSON.stringify(store));
    print(`batch ${base + 1}/${jobs.length}: total ${ok}`);
  }
}
const missing = terms.filter(e => !store[e.id]);
print(`done: ${ok} translated, ${missing.length} missing, ${bad.length} bad rows`);
if (missing.length) print("missing: " + missing.slice(0, 20).map(e => e.id).join(", "));
