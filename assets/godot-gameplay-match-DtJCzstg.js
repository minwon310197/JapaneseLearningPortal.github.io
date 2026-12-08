import { a7 as srs } from "./index-aLfgS_Ec.js";
import { buildVocabGameConfig } from "./godot-gameplay-vocab-BYDWQ1_c.js";
import { c as createAnswerPresentation } from "./presentation-BE1Rkvxe.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./index-BDgTVnVt.js";
import "./keys-G9tknHef.js";
import "./vocab-extra-content-pL29sXXI.js";
const rows = (value) => Array.isArray(value) ? value : [];
const clean = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => clean(value).normalize("NFKC").replace(/\s+/gu, " ").toLowerCase();
function buildMatchGameConfig(mode, source = {}, options = {}) {
  var _a, _b;
  if (!["vocab-match", "kanji-match"].includes(mode)) return null;
  const scope = { sectionId: source.sectionId, ...options };
  const vocab = mode === "vocab-match";
  const items = vocab ? buildVocabGameConfig("listening", source, scope).items : kanjiItems(source, scope);
  const requested = Number(scope.pairCount);
  const pairCount = Number.isFinite(requested) && requested > 0 ? Math.max(1, Math.min(6, Math.floor(requested))) : Math.max(2, Math.min(6, Math.floor(items.length / 2)));
  const difficulty = ["easy", "hard"].includes(scope.difficulty) ? scope.difficulty : "normal";
  const count = Math.max(1, Math.floor(Number((_b = (_a = scope.questionCount) != null ? _a : scope.maxQuestions) != null ? _b : scope.limit) || 10));
  return {
    mode,
    items,
    pairCount,
    fallback: items.length < 4,
    quizConfig: {
      items,
      fillBlankFallback: true,
      maxQuestions: difficulty === "easy" ? Math.min(5, count) : difficulty === "hard" ? Math.min(20, count) : count,
      optionCount: difficulty === "easy" ? 3 : difficulty === "hard" ? 5 : 4,
      autoAdvance: !!scope.autoAdvance
    }
  };
}
function kanjiItems(source, scope) {
  var _a;
  let flat = rows(source.kanji).flatMap((group) => {
    var _a2;
    if (!group || typeof group !== "object") return [];
    if (Array.isArray(group.entries)) return scope.sectionId == null || String(scope.sectionId) === String(group.id) ? group.entries.map((item) => ({ ...item, sectionId: group.id })) : [];
    return scope.sectionId == null || String(scope.sectionId) === String((_a2 = group.sectionId) != null ? _a2 : group._section) ? [group] : [];
  });
  if (scope.sectionId == null && Number(scope.lessonCap) > 0 && Object.keys((_a = source.minna) != null ? _a : {}).length) {
    const characters = new Set(Object.entries(source.minna).flatMap(([id, lesson]) => Number(id) >= (Number(scope.lessonStart) || 1) && Number(id) <= Number(scope.lessonCap) ? rows(lesson == null ? void 0 : lesson.vocab).flatMap((item) => [...clean(item == null ? void 0 : item.word)]) : []));
    flat = flat.filter((item) => characters.has(clean(item.character || item.kanji)));
  }
  const seen = /* @__PURE__ */ new Set();
  return flat.flatMap((item) => {
    var _a2;
    const word = clean(item.character || item.kanji);
    const meaning = clean(item.meaning || item.title || item.vi);
    const identity = clean(item.key) || `k:${word}`;
    if (!word || !meaning || seen.has(identity)) return [];
    seen.add(identity);
    let state = null;
    if (scope.srsStates) state = scope.srsStates[identity];
    else {
      try {
        state = srs.stateFor(identity);
      } catch (e) {
      }
    }
    const reading = [rows(item.onReadings).join("・") || clean(item.on), rows(item.kunReadings).join("・") || clean(item.kun)].filter(Boolean).join(" / ");
    return [{
      word,
      meaning,
      itemKey: identity,
      wordKey: key(word),
      meaningKey: key(meaning),
      reading,
      romaji: createAnswerPresentation({ label: word }).romaji,
      sectionId: String((_a2 = item.sectionId) != null ? _a2 : ""),
      reviewBucket: state ? Number(state.dueAt) <= (Number(scope.now) || Date.now()) ? "due" : "review" : "fresh"
    }];
  });
}
export {
  buildMatchGameConfig
};
