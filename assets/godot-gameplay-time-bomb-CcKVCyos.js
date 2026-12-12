import { W as vocabKey, X as kanjiKey, ad as toHiragana } from "./index-CuFKGxhw.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const rows = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi").replace(/\s+/gu, " ");
function flatten(groups) {
  return rows(groups).flatMap((group) => Array.isArray(group == null ? void 0 : group.entries) ? group.entries : group && typeof group === "object" ? [group] : []);
}
function buildTimeBombConfig(source = {}, options = {}) {
  var _a, _b;
  let vocab = flatten(source.vocab).filter((item) => text(item.word) && text(item.meaning));
  let kanji = flatten(source.kanji);
  const cap = Number((_a = options.lessonCap) != null ? _a : source.lessonCap);
  const start = Math.min(50, Math.max(1, Number((_b = options.lessonStart) != null ? _b : source.lessonStart) || 1));
  const minna = source.minna && typeof source.minna === "object" ? source.minna : null;
  if (cap > 0 && minna) {
    const lessons = Object.entries(minna).filter(([id]) => Number(id) >= start && Number(id) <= Math.min(cap, 50));
    const lessonWords = lessons.flatMap(([, lesson]) => rows(lesson == null ? void 0 : lesson.vocab));
    const words = new Set(lessonWords.map((item) => item == null ? void 0 : item.word).filter(Boolean));
    const filtered = vocab.filter((item) => words.has(item.word));
    if (filtered.length) vocab = filtered;
    if (vocab.length < 3) {
      const known = new Set(vocab.map((item) => item.word));
      for (const item of lessonWords) if ((item == null ? void 0 : item.word) && (item == null ? void 0 : item.meaning) && !known.has(item.word)) {
        known.add(item.word);
        vocab.push(item);
      }
    }
    const characters = new Set(lessonWords.flatMap((item) => [...text(item == null ? void 0 : item.word)]));
    kanji = kanji.filter((item) => characters.has(text(item.character || item.kanji)));
  }
  const seen = /* @__PURE__ */ new Set();
  const pool = [
    ...vocab.map((item) => ({ word: text(item.word), meaning: text(item.meaning), reading: text(item.reading), itemKey: vocabKey(text(item.word)) })),
    ...kanji.map((item) => {
      const word = text(item.character || item.kanji);
      const reading = text(item.on || item.kun) || rows(item.onReadings).join("・") || rows(item.kunReadings).join("・");
      return { word, meaning: text(item.title || item.meaning), reading, itemKey: kanjiKey(word) };
    })
  ].flatMap((item) => {
    if (!item.word || !item.meaning || !item.itemKey || seen.has(item.itemKey)) return [];
    seen.add(item.itemKey);
    const hiragana = toHiragana(item.reading);
    return [{ ...item, meaningKey: key(item.meaning), support: {
      ...hiragana && /^[\p{Script=Hiragana}ー\s]+$/u.test(hiragana) ? { hiragana } : {},
      speechText: item.word
    }, answerSupport: {
      ...hiragana && /^[\p{Script=Hiragana}ー\s]+$/u.test(hiragana) ? { hiragana } : {},
      translation: item.meaning,
      speechText: item.word
    } }];
  });
  const meanings = [...new Map(pool.map((item) => [item.meaningKey, { key: item.meaningKey, label: item.meaning }])).values()];
  const meaningsBySurface = /* @__PURE__ */ new Map();
  for (const item of pool) {
    const surface = key(item.word);
    if (!meaningsBySurface.has(surface)) meaningsBySurface.set(surface, /* @__PURE__ */ new Set());
    meaningsBySurface.get(surface).add(item.meaningKey);
  }
  const items = pool.flatMap((item) => {
    const excludedMeaningKeys = [...meaningsBySurface.get(key(item.word))];
    return meanings.length - excludedMeaningKeys.length >= 3 ? [{ ...item, excludedMeaningKeys }] : [];
  });
  const seconds = Number(options.timerSeconds);
  const timerSeconds = Number.isFinite(seconds) && seconds > 0 ? Math.max(1, Math.min(300, Math.floor(seconds))) : 60;
  return { mode: "mind-time-bomb", items, meanings, timerSeconds, unavailable: items.length < 4 || meanings.length < 4 };
}
export {
  buildTimeBombConfig
};
