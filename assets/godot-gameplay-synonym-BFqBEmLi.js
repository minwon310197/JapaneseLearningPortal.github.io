import { g as getJapaneseHiragana } from "./japanese-learning-support-B9mdRpg-.js";
import { W as vocabKey } from "./index-CuFKGxhw.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const pairs = [
  ["大きい", "小さい", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["新しい", "古い", ["大きい", "小さい", "明るい", "暗い", "強い", "弱い"]],
  ["長い", "短い", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["多い", "少ない", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["強い", "弱い", ["新しい", "古い", "長い", "短い", "明るい", "暗い"]],
  ["明るい", "暗い", ["新しい", "古い", "長い", "短い", "強い", "弱い"]],
  ["太い", "細い", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["近い", "遠い", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["広い", "狭い", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["重い", "軽い", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["厚い", "薄い", ["新しい", "古い", "明るい", "暗い", "強い", "弱い"]],
  ["上", "下", ["海", "山", "川", "学校", "電車"]],
  ["右", "左", ["海", "山", "川", "学校", "電車"]]
];
const rows = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi").replace(/\s+/gu, " ");
function shuffle(items, random) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.max(0, Math.floor(random() * (i + 1))));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function buildSynonymConfig(source = {}, options = {}) {
  var _a, _b, _c;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  let pool = rows(source.vocab).flatMap((group) => {
    var _a2;
    return Array.isArray(group == null ? void 0 : group.entries) ? sectionId == null || String(sectionId) === String(group.id) ? group.entries : [] : sectionId == null || String(sectionId) === String((_a2 = group == null ? void 0 : group.sectionId) != null ? _a2 : group == null ? void 0 : group._section) ? [group] : [];
  });
  const cap = Number((_b = options.lessonCap) != null ? _b : source.lessonCap), start = Math.max(1, Number((_c = options.lessonStart) != null ? _c : source.lessonStart) || 1);
  if (cap > 0) {
    if (!source.minna || typeof source.minna !== "object") return { mode: "synonym-quiz", rounds: [], unavailable: true };
    const allowed = new Set(Object.entries(source.minna).filter(([id]) => Number(id) >= start && Number(id) <= Math.min(cap, 50)).flatMap(([, lesson]) => rows(lesson == null ? void 0 : lesson.vocab).map((item) => item.word)));
    pool = pool.filter((item) => allowed.has(item == null ? void 0 : item.word));
  }
  const words = /* @__PURE__ */ new Map();
  for (const item of pool) {
    const word = text(item == null ? void 0 : item.word), meaning = text(item == null ? void 0 : item.meaning);
    if (word && meaning && !words.has(word)) words.set(word, { word, meaning, reading: text(item.reading), itemKey: vocabKey(word) });
  }
  const valid = pairs.filter(([a, b]) => words.has(a) && words.has(b));
  const random = typeof options.random === "function" ? options.random : Math.random;
  const rounds = [];
  for (const [a, b, distractors] of shuffle(valid, random)) {
    const [prompt, answer] = random() > 0.5 ? [words.get(a), words.get(b)] : [words.get(b), words.get(a)];
    const wrong = shuffle(distractors.flatMap((word) => words.has(word) ? [words.get(word)] : []), random);
    const seen = /* @__PURE__ */ new Set([key(answer.meaning)]), choices = [];
    for (const w of wrong) if (!seen.has(key(w.meaning))) {
      seen.add(key(w.meaning));
      choices.push(w);
      if (choices.length === 3) break;
    }
    if (choices.length < 3) continue;
    const options2 = shuffle([answer, ...choices], random);
    const hiragana = getJapaneseHiragana(prompt.word, prompt.reading);
    rounds.push({
      ...prompt,
      prompt: prompt.word,
      type: "antonym",
      answerWord: answer.word,
      options: options2.map((w) => `${w.word} · ${w.meaning}`),
      correctIndex: options2.indexOf(answer),
      support: { ...hiragana ? { hiragana } : {}, translation: prompt.meaning, speechText: prompt.word }
    });
    if (rounds.length === 10) break;
  }
  return { mode: "synonym-quiz", rounds, unavailable: rounds.length < 5 };
}
export {
  buildSynonymConfig
};
