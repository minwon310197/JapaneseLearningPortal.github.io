import { a7 as srs } from "./index-Dg9XX-0x.js";
import { buildVocabGameConfig } from "./godot-gameplay-vocab-CXCnIeHN.js";
import { buildMatchGameConfig } from "./godot-gameplay-match-DdZhrgj1.js";
import { c as createAnswerPresentation } from "./presentation-D57Skohk.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-23C4EpkG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-DTEAj5J1.js";
import "./index-Zn_Gg6x2.js";
import "./keys-G9tknHef.js";
import "./vocab-extra-content-pL29sXXI.js";
const rows = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").replace(/\s+/gu, " ").toLowerCase();
const explanation = (value) => {
  const match = text(value).match(/\*\*Giải thích[:：]\*\*\s*(.+)/i);
  return match ? match[1].replaceAll("**", "").trim() : "";
};
function buildQuizGameConfig(mode, source = {}, options = {}) {
  var _a, _b;
  if (!["vocab-quiz", "kanji-quiz", "grammar-quiz"].includes(mode)) return null;
  const difficulty = ["easy", "hard"].includes(options.difficulty) ? options.difficulty : "normal";
  const count = Math.max(1, Math.floor(Number((_b = (_a = options.questionCount) != null ? _a : options.maxQuestions) != null ? _b : options.limit) || 10));
  const common = {
    mode,
    difficulty,
    maxQuestions: difficulty === "easy" ? Math.min(5, count) : difficulty === "hard" ? Math.min(20, count) : count,
    optionCount: difficulty === "easy" ? 3 : difficulty === "hard" ? 5 : 4,
    autoAdvance: !!options.autoAdvance,
    autoSpeak: true
  };
  if (mode === "vocab-quiz") return { ...common, acceptAltMeanings: true, items: buildVocabGameConfig("listening", source, options).items };
  if (mode === "kanji-quiz") return { ...common, items: buildMatchGameConfig("kanji-match", source, options).items };
  const scope = { sectionId: source.sectionId, ...options };
  const candidates = grammarCandidates(source, scope);
  const sentenceMode = candidates.length >= 4;
  return {
    ...common,
    optionCount: sentenceMode ? common.optionCount : 4,
    grammarSentenceMode: sentenceMode,
    grammarCandidates: sentenceMode ? candidates : [],
    items: sentenceMode ? [] : fallbackGrammar(source, scope),
    autoSpeak: sentenceMode
  };
}
function reviewBucket(identity, options) {
  let state = null;
  if (options.srsStates) state = options.srsStates[identity];
  else {
    try {
      state = srs.stateFor(identity);
    } catch (e) {
    }
  }
  return state ? Number(state.dueAt) <= (Number(options.now) || Date.now()) ? "due" : "review" : "fresh";
}
function grammarCandidates(source, options) {
  var _a;
  let bank = rows(source.grammarGameItems);
  if (!Array.isArray(source.grammarGameItems)) bank = Object.entries((_a = source.minna) != null ? _a : {}).flatMap(([id, lesson]) => {
    if (options.lessonId != null ? String(options.lessonId) !== String(id) : Number(id) < (Number(options.lessonStart) || 1) || Number(options.lessonCap) > 0 && Number(id) > Number(options.lessonCap)) return [];
    return rows(lesson == null ? void 0 : lesson.grammarItems).map((item) => ({ ...item, lesson: id }));
  });
  return bank.flatMap((item) => {
    var _a2;
    const title = text(item.title);
    const identity = text(item.key) || `g:${title}`;
    const examples = item.sentence && item.vi ? [{ jp: item.sentence, vi: item.vi, romaji: item.romaji }] : rows(item.examples).filter((example) => (example == null ? void 0 : example.jp) && (example == null ? void 0 : example.vi));
    if (!title || !examples.length) return [];
    return [{
      itemKey: identity,
      title,
      titleKey: key(title),
      infoMeaning: text(item.explanation || item.purpose),
      sectionId: String((_a2 = item.sectionId) != null ? _a2 : ""),
      reviewBucket: reviewBucket(identity, options),
      examples: examples.map((example) => ({
        jp: example.jp,
        vi: example.vi,
        wordKey: key(example.jp),
        romaji: text(example.romaji) || createAnswerPresentation({ label: example.jp }).romaji
      }))
    }];
  });
}
function fallbackGrammar(source, options) {
  return rows(source.grammar).flatMap((group) => {
    var _a, _b;
    const children = (_a = group == null ? void 0 : group.patterns) != null ? _a : group == null ? void 0 : group.entries;
    if (Array.isArray(children)) return options.sectionId == null || String(group.id) === String(options.sectionId) ? children.map((item) => ({ ...item, sectionId: group.id })) : [];
    return group && (options.sectionId == null || String((_b = group.sectionId) != null ? _b : group._section) === String(options.sectionId)) ? [group] : [];
  }).flatMap((item) => {
    var _a, _b, _c;
    const word = text(item.title || item.pattern);
    if (!word) return [];
    const meaning = explanation(item.content) || word;
    const itemKey = text(item.key) || `g:${(_a = item.id) != null ? _a : word}`;
    return [{
      word,
      meaning,
      wordKey: key(word),
      meaningKey: key(meaning),
      itemKey,
      reading: String((_b = item.id) != null ? _b : ""),
      romaji: createAnswerPresentation({ label: word }).romaji,
      infoMeaning: explanation(item.content),
      sectionId: String((_c = item.sectionId) != null ? _c : ""),
      reviewBucket: reviewBucket(itemKey, options)
    }];
  });
}
export {
  buildQuizGameConfig
};
