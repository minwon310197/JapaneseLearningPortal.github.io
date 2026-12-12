import { W as vocabKey } from "./index-CuFKGxhw.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const PAIRS = [
  ["開く", "あく", "開ける", "あける"],
  ["閉まる", "しまる", "閉める", "しめる"],
  ["入る", "はいる", "入れる", "いれる"],
  ["出る", "でる", "出す", "だす"],
  ["つく", "つく", "つける", "つける"],
  ["消える", "きえる", "消す", "けす"],
  ["壊れる", "こわれる", "壊す", "こわす"],
  ["割れる", "われる", "割る", "わる"],
  ["落ちる", "おちる", "落とす", "おとす"],
  ["起きる", "おきる", "起こす", "おこす"],
  ["始まる", "はじまる", "始める", "はじめる"],
  ["止まる", "とまる", "止める", "とめる"],
  ["動く", "うごく", "動かす", "うごかす"],
  ["乗る", "のる", "乗せる", "のせる"],
  ["並ぶ", "ならぶ", "並べる", "ならべる"],
  ["集まる", "あつまる", "集める", "あつめる"],
  ["見つかる", "みつかる", "見つける", "みつける"],
  ["変わる", "かわる", "変える", "かえる"],
  ["決まる", "きまる", "決める", "きめる"],
  ["汚れる", "よごれる", "汚す", "よごす"],
  ["折れる", "おれる", "折る", "おる"],
  ["焼ける", "やける", "焼く", "やく"],
  ["冷める", "さめる", "冷ます", "さます"],
  ["増える", "ふえる", "増やす", "ふやす"],
  ["減る", "へる", "減らす", "へらす"]
];
const rows = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const surface = (value) => text(value).normalize("NFKC").replace(/\s*\([ぁ-ゖァ-ヺー\s]+\)$/u, "").trim();
function shuffle(values, random) {
  const out = [...values];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.max(0, Math.floor(random() * (i + 1))));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function buildTransIntransConfig(source = {}, options = {}) {
  var _a, _b, _c, _d, _e;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  const records = rows(source.vocab).flatMap((group) => {
    var _a2;
    if (!group || typeof group !== "object") return [];
    if (Array.isArray(group.entries)) return sectionId == null || String(group.id) === String(sectionId) ? group.entries : [];
    return sectionId == null || String((_a2 = group.sectionId) != null ? _a2 : group._section) === String(sectionId) ? [group] : [];
  });
  const words = /* @__PURE__ */ new Map();
  for (const item of records) {
    for (const [word, meaning] of [[item.word, item.meaning], [item.word2, item.meaning2]]) {
      const normalized = surface(word);
      if (normalized && text(meaning) && !words.has(normalized)) words.set(normalized, { word: normalized, meaning: text(meaning), itemKey: vocabKey(normalized) });
    }
  }
  const cap = Number((_b = options.lessonCap) != null ? _b : source.lessonCap);
  if (cap > 0) {
    const start = Math.max(1, Number((_c = options.lessonStart) != null ? _c : source.lessonStart) || 1);
    const allowed = new Set(Object.entries((_d = source.minna) != null ? _d : {}).filter(([id]) => Number(id) >= start && Number(id) <= Math.min(cap, 50)).flatMap(([, lesson]) => rows(lesson == null ? void 0 : lesson.vocab).map((item) => surface(item == null ? void 0 : item.word))));
    for (const word of words.keys()) if (!allowed.has(word)) words.delete(word);
  }
  const random = typeof options.random === "function" ? options.random : Math.random;
  const valid = PAIRS.filter(([a, , b]) => words.has(a) && words.has(b));
  const rounds = [];
  const support = (item, reading) => ({ hiragana: reading, translation: item.meaning, speechText: reading });
  for (const pair of shuffle(valid, random)) {
    const askTransitive = random() >= 0.5;
    const prompt = words.get(pair[askTransitive ? 0 : 2]);
    const answer = words.get(pair[askTransitive ? 2 : 0]);
    const reading = pair[askTransitive ? 1 : 3];
    const answerReading = pair[askTransitive ? 3 : 1];
    const wrong = shuffle(valid.filter((other) => other !== pair).map((other) => words.get(other[askTransitive ? 2 : 0])), random).filter((item) => item.word !== answer.word).slice(0, 3);
    if (wrong.length < 3) continue;
    const choices = shuffle([answer, ...wrong], random);
    rounds.push({
      ...prompt,
      prompt: prompt.word,
      reading,
      answerWord: answer.word,
      answerReading,
      instruction: askTransitive ? "Chọn tha động từ tương ứng (を)" : "Chọn tự động từ tương ứng (が)",
      options: choices.map((item) => item.word),
      correctIndex: choices.indexOf(answer),
      support: support(prompt, reading),
      answerSupport: support(answer, answerReading),
      explanation: `${prompt.word}（${reading}） ↔ ${answer.word}（${answerReading}） — ${answer.meaning}`
    });
    if (rounds.length >= Math.max(1, Math.min(25, Number((_e = options.itemCount) != null ? _e : options.limit) || 10))) break;
  }
  return { mode: "trans-intrans", items: rounds, rounds, unavailable: rounds.length === 0 };
}
export {
  buildTransIntransConfig
};
