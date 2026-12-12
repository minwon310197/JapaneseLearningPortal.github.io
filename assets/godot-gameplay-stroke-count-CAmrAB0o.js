import { X as kanjiKey } from "./index-DNXqOaP-.js";
import { g as getJapaneseHiragana } from "./japanese-learning-support-BayWMcya.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const legacyStrokes = [
  { kanji: "一", strokes: ["横"], count: 1, vi: "một" },
  { kanji: "二", strokes: ["横", "横"], count: 2, vi: "hai" },
  { kanji: "三", strokes: ["横", "横", "横"], count: 3, vi: "ba" },
  { kanji: "十", strokes: ["横", "縦"], count: 2, vi: "mười" },
  { kanji: "人", strokes: ["左払い", "右払い"], count: 2, vi: "người" },
  { kanji: "大", strokes: ["横", "左払い", "右払い"], count: 3, vi: "to" },
  { kanji: "口", strokes: ["縦", "横折", "横"], count: 3, vi: "miệng" },
  { kanji: "日", strokes: ["縦", "横折", "横", "横"], count: 4, vi: "ngày" },
  { kanji: "木", strokes: ["横", "縦", "左払い", "右払い"], count: 4, vi: "gỗ" },
  { kanji: "山", strokes: ["縦", "縦折横", "縦"], count: 3, vi: "núi" },
  { kanji: "火", strokes: ["点", "左払い", "左払い", "右払い"], count: 4, vi: "lửa" },
  { kanji: "水", strokes: ["縦鉤", "横撇", "左払い", "右払い"], count: 4, vi: "nước" },
  { kanji: "田", strokes: ["縦", "横折", "縦", "横", "横"], count: 5, vi: "ruộng" },
  { kanji: "月", strokes: ["縦", "横折鉤", "横", "横"], count: 4, vi: "trăng/tháng" },
  { kanji: "土", strokes: ["横", "縦", "横"], count: 3, vi: "đất" }
];
const rows = (value) => Array.isArray(value) ? value : [];
function shuffle(items, random) {
  const output = [...items];
  for (let i = output.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.max(0, Math.floor(random() * (i + 1))));
    [output[i], output[j]] = [output[j], output[i]];
  }
  return output;
}
function buildStrokeCountConfig(source = {}, options = {}) {
  var _a, _b, _c;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  let pool = rows(source.kanji).flatMap((group) => {
    var _a2;
    return Array.isArray(group == null ? void 0 : group.entries) ? sectionId == null || String(sectionId) === String(group.id) ? group.entries : [] : sectionId == null || String(sectionId) === String((_a2 = group == null ? void 0 : group.sectionId) != null ? _a2 : group == null ? void 0 : group._section) ? [group] : [];
  });
  const cap = Number((_b = options.lessonCap) != null ? _b : source.lessonCap);
  const start = Math.max(1, Number((_c = options.lessonStart) != null ? _c : source.lessonStart) || 1);
  if (cap > 0) {
    if (!source.minna || typeof source.minna !== "object") return { mode: "stroke-count", rounds: [], unavailable: true };
    const chars = new Set(Object.entries(source.minna).filter(([id]) => Number(id) >= start && Number(id) <= Math.min(50, cap)).flatMap(([, lesson]) => rows(lesson == null ? void 0 : lesson.vocab).flatMap((item) => Array.from((item == null ? void 0 : item.word) || ""))));
    pool = pool.filter((item) => chars.has(item.character || item.kanji));
  }
  const byChar = new Map(pool.map((item) => [item.character || item.kanji, item]));
  const random = typeof options.random === "function" ? options.random : Math.random;
  const rounds = shuffle(legacyStrokes.filter((item) => byChar.has(item.kanji)), random).slice(0, 8).map((item) => {
    const sourceItem = byChar.get(item.kanji);
    const choices = shuffle([item.count, ...shuffle(Array.from({ length: 9 }, (_, i) => item.count + i - 4).filter((n) => n > 0 && n !== item.count), random).slice(0, 3)], random);
    const reading = rows(sourceItem.kunReadings)[0] || rows(sourceItem.onReadings)[0] || String(sourceItem.kun || sourceItem.on || "").split(/[、,・]/u)[0];
    const hiragana = getJapaneseHiragana(item.kanji, reading);
    return {
      word: item.kanji,
      prompt: item.kanji,
      meaning: item.vi,
      reading,
      itemKey: kanjiKey(item.kanji),
      strokes: item.strokes,
      count: item.count,
      options: choices.map((n) => `${n} nét`),
      correctIndex: choices.indexOf(item.count),
      support: { ...hiragana ? { hiragana } : {}, translation: item.vi, speechText: item.kanji }
    };
  });
  return { mode: "stroke-count", rounds, unavailable: rounds.length === 0 };
}
export {
  buildStrokeCountConfig
};
