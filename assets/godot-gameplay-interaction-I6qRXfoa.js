import { g as getJapaneseHiragana } from "./japanese-learning-support-BayWMcya.js";
import { a as accessorsFor } from "./adapter-CnapyFvj.js";
import { a as getQuestionKey } from "./keys-BOak37hX.js";
import "./index-DNXqOaP-.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const clean = (value) => typeof value === "string" ? value.trim() : "";
const normalized = (value) => clean(value).normalize("NFKC").toLocaleLowerCase("vi");
const array = (value) => Array.isArray(value) ? value : [];
function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.max(0, Math.min(index, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function buildInteractionGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e;
  if (mode === "rhythm-drill") {
    const supplied = (_a = options.pattern) != null ? _a : source.pattern;
    const pattern = supplied == null ? Array.from({ length: 16 }, (_, index) => ({ t: 500 + index * 500, lane: index % 2 ? "ka" : "don" })) : array(supplied).filter((note) => note && Number.isFinite(note.t) && note.t >= 0 && ["don", "ka"].includes(note.lane)).map((note) => ({ t: note.t, lane: note.lane }));
    if (!pattern.length || pattern.length > 512 || supplied != null && pattern.length !== supplied.length) return null;
    return {
      mode,
      pattern,
      tempo: Number((_b = options.tempo) != null ? _b : source.tempo) > 0 ? Number((_c = options.tempo) != null ? _c : source.tempo) : 120,
      perfectWindowMs: 80,
      goodWindowMs: 160,
      travelMs: 1800
    };
  }
  if (mode !== "match-drag") return null;
  const section = options.section || source.section || "vocab";
  const sectionId = (_d = options.sectionId) != null ? _d : source.sectionId;
  const rows = Array.isArray(source) ? source : array((_e = source[section]) != null ? _e : source.items);
  const items = rows.flatMap((row) => {
    var _a2, _b2;
    if (!row || typeof row !== "object") return [];
    const nested = (_a2 = row.entries) != null ? _a2 : row.patterns;
    if (Array.isArray(nested)) return sectionId == null || String(row.id) === String(sectionId) ? nested.map((item) => ({ ...item, kind: section })) : [];
    return sectionId == null || String((_b2 = row.sectionId) != null ? _b2 : row._section) === String(sectionId) ? [{ ...row, kind: row.kind || section }] : [];
  });
  const seenWords = /* @__PURE__ */ new Set();
  const seenMeanings = /* @__PURE__ */ new Set();
  const pool = items.flatMap((item) => {
    const accessors = accessorsFor(item);
    const word = clean(accessors.getQuestion(item));
    const meaning = clean(accessors.getAnswer(item));
    if (!word || !meaning || normalized(word) === normalized(meaning) || seenWords.has(normalized(word)) || seenMeanings.has(normalized(meaning))) return [];
    seenWords.add(normalized(word));
    seenMeanings.add(normalized(meaning));
    return [{ id: getQuestionKey(item) || `${section}:${word}`, word, meaning, speechText: word, reading: item.reading, romaji: item.romaji }];
  });
  const random = typeof options.random === "function" ? options.random : Math.random;
  const pairCount = Math.min(12, Math.max(2, Math.floor(Number(options.pairCount) || 6)));
  const pairs = shuffle(pool, random).slice(0, pairCount).map(({ reading, romaji, ...pair }) => {
    const hiragana = getJapaneseHiragana(pair.word, reading, romaji);
    return { ...pair, answerSupport: { speechText: pair.word, translation: pair.meaning, ...hiragana && { hiragana } } };
  });
  if (pairs.length < 2) return null;
  let zoneOrder = shuffle(pairs.map((_, index) => index), random);
  if (zoneOrder.every((value, index) => value === index)) zoneOrder = [...zoneOrder.slice(1), zoneOrder[0]];
  return { mode, pairs, zoneOrder };
}
export {
  buildInteractionGameConfig
};
