import { ai as srs } from "./index-CIP1EfGW.js";
import { buildVocabGameConfig } from "./godot-gameplay-vocab-BGSc2CMP.js";
import { buildMatchGameConfig } from "./godot-gameplay-match-1Bi2hbKl.js";
import { c as createAnswerPresentation } from "./presentation-DTnH3LgS.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
import "./vocab-extra-content-1GCIjnL-.js";
const rows = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").replace(/\s+/gu, " ").toLowerCase();
function grammarExplanation(item) {
  for (const value of [item.explanation, item.usage, item.purpose, item.meaning]) {
    if (text(value)) return text(value);
  }
  const content = text(item.content).replaceAll("**", "");
  const match = content.match(/^(?:Giải thích|Cách dùng|Mục đích sử dụng)[:：][ \t]*(?:\r?\n[ \t]*)?([^\r\n]+)/im);
  const description = text(match == null ? void 0 : match[1]);
  return description && !/^(?:[#|]|.*[:：]$)/.test(description) ? description : "";
}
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
    const meaning = grammarExplanation(item);
    if (!meaning || key(meaning) === key(word)) return [];
    const itemKey = text(item.key) || `g:${(_a = item.id) != null ? _a : word}`;
    return [{
      word,
      meaning,
      wordKey: key(word),
      meaningKey: key(meaning),
      itemKey,
      reading: String((_b = item.id) != null ? _b : ""),
      romaji: createAnswerPresentation({ label: word }).romaji,
      infoMeaning: meaning,
      sectionId: String((_c = item.sectionId) != null ? _c : ""),
      reviewBucket: reviewBucket(itemKey, options)
    }];
  });
}
export {
  buildQuizGameConfig
};
