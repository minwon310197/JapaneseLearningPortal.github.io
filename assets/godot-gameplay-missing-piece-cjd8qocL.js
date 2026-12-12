import { W as vocabKey } from "./index-CuFKGxhw.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const rows = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").toLowerCase().replace(/\s+/gu, " ");
const japanese = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々]+$/u;
const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("ja", { granularity: "grapheme" }) : null;
function graphemes(value) {
  const normalized = value.normalize("NFC");
  if (segmenter) return [...segmenter.segment(normalized)].map((part) => part.segment);
  return /[\p{M}\u200d\ufe0e\ufe0f]/u.test(normalized) ? [] : Array.from(normalized);
}
function shuffle(items, random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function buildMissingPieceConfig(source = {}, options = {}) {
  var _a, _b, _c;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  let sections = rows(source.vocab).flatMap((group) => {
    var _a2;
    if (!group || typeof group !== "object") return [];
    if (Array.isArray(group.entries)) return sectionId == null || String(sectionId) === String(group.id) ? [group.entries] : [];
    return sectionId == null || String(sectionId) === String((_a2 = group.sectionId) != null ? _a2 : group._section) ? [[group]] : [];
  });
  const cap = Number((_b = options.lessonCap) != null ? _b : source.lessonCap);
  const start = Math.min(50, Math.max(1, Number((_c = options.lessonStart) != null ? _c : source.lessonStart) || 1));
  const minna = source.minna && typeof source.minna === "object" ? source.minna : null;
  let lessons = [];
  if (cap > 0 && minna) {
    lessons = Object.entries(minna).filter(([id]) => Number(id) >= start && Number(id) <= Math.min(cap, 50));
    const allowed = new Set(lessons.flatMap(([, lesson]) => rows(lesson == null ? void 0 : lesson.vocab).map((item) => item == null ? void 0 : item.word).filter(Boolean)));
    const filtered = sections.map((group) => group.filter((item) => allowed.has(item == null ? void 0 : item.word))).filter((group) => group.length);
    if (filtered.length) sections = filtered;
  }
  if (sectionId == null && cap > 0 && minna && sections.flat().filter((item) => (item == null ? void 0 : item.word) && (item == null ? void 0 : item.meaning)).length < 3) {
    const known = new Set(sections.flat().map((item) => item == null ? void 0 : item.word));
    const extra = [];
    for (const [, lesson] of lessons) for (const item of rows(lesson == null ? void 0 : lesson.vocab)) {
      if ((item == null ? void 0 : item.word) && (item == null ? void 0 : item.meaning) && !known.has(item.word)) {
        known.add(item.word);
        extra.push(item);
      }
    }
    sections = [...sections, extra];
  }
  const seen = /* @__PURE__ */ new Set();
  const pool = sections.flat().flatMap((item) => {
    const word = text(item == null ? void 0 : item.word), meaning = text(item == null ? void 0 : item.meaning);
    const parts = graphemes(word);
    const identity = key(word);
    if (!word || !meaning || word.startsWith("ー") || !japanese.test(word.normalize("NFC")) || parts.length < 2 || seen.has(identity)) return [];
    seen.add(identity);
    return [{ word, meaning, reading: text(item.reading), itemKey: vocabKey(word), parts }];
  });
  if (pool.length < 5) return { mode: "mind-missing-piece", rounds: [], unavailable: true };
  const letters = [...new Map(pool.flatMap((item) => item.parts).map((char) => [key(char), char])).values()];
  const meaningWords = /* @__PURE__ */ new Map();
  for (const item of pool) {
    const meaning = key(item.meaning);
    if (!meaningWords.has(meaning)) meaningWords.set(meaning, /* @__PURE__ */ new Set());
    meaningWords.get(meaning).add(key(item.word));
  }
  const random = typeof options.random === "function" ? options.random : Math.random;
  const rounds = [];
  for (const item of shuffle(pool, random)) {
    const positions = item.parts.flatMap((answer, position2) => {
      const distractors = letters.filter((letter) => {
        if (key(letter) === key(answer)) return false;
        const alternative = [...item.parts];
        alternative[position2] = letter;
        return !meaningWords.get(key(item.meaning)).has(key(alternative.join("")));
      });
      return distractors.length >= 3 ? [{ answer, position: position2, distractors }] : [];
    });
    if (!positions.length) continue;
    const position = shuffle(positions, random)[0];
    const options2 = shuffle([position.answer, ...shuffle(position.distractors, random).slice(0, 3)], random);
    const masked = [...item.parts];
    masked[position.position] = "＿";
    rounds.push({
      word: item.word,
      meaning: item.meaning,
      reading: item.reading,
      itemKey: item.itemKey,
      prompt: masked.join(""),
      options: options2,
      correctIndex: options2.indexOf(position.answer)
    });
    if (rounds.length === 10) break;
  }
  return { mode: "mind-missing-piece", rounds, unavailable: rounds.length < 1 };
}
export {
  buildMissingPieceConfig
};
