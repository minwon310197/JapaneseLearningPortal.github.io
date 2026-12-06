import { R as parseLearningKey, S as isMistakePendingReview, A as getGrammarLabel, U as makeGrammarKey } from "./index-B5IhAkEW.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-D8ruK48X.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-DTEAj5J1.js";
function selectMinnaPuzzleLesson(minna = {}, progress = {}, lessonId) {
  var _a;
  if (lessonId != null) return String(lessonId);
  const lessons = Object.keys(minna).sort((left, right) => Number(left) - Number(right));
  return (_a = lessons.find((id) => {
    const entry = progress[id];
    return !(entry == null ? void 0 : entry.vocabViewed) || !entry.grammarViewed || !(Number(entry.quizScore) >= 80);
  })) != null ? _a : lessons.at(-1);
}
function studiedMinnaLessons(minna = {}, progress = {}) {
  return Object.keys(minna).filter((id) => {
    const entry = progress[id];
    return (entry == null ? void 0 : entry.vocabViewed) === true || (entry == null ? void 0 : entry.grammarViewed) === true || Number(entry == null ? void 0 : entry.quizScore) > 0;
  });
}
function puzzleMistakeKey(mistakes, key, legacyKey) {
  const parsed = parseLearningKey(key);
  const alias = legacyKey != null ? legacyKey : parsed ? `${parsed.type}:${parsed.label}` : null;
  if (!alias || !Object.hasOwn(mistakes, alias)) return key;
  if (!Object.hasOwn(mistakes, key)) return alias;
  const updatedAt = (value) => Math.max(0, ...["lastWrongAt", "correctedAt", "reviewedAt", "disputedAt"].map((field) => Number(value == null ? void 0 : value[field]) || 0));
  return updatedAt(mistakes[alias]) > updatedAt(mistakes[key]) ? alias : key;
}
function puzzleMistakePriority(mistakes, key) {
  var _a;
  const value = mistakes[key];
  if (!value || !isMistakePendingReview(value)) return 0;
  return Math.max(1, Number((_a = value.count) != null ? _a : value) || 0);
}
function minnaSentenceCandidates(lessonId, lesson, references, mistakes) {
  return references.flatMap(([patternIndex, exampleIndex, chunks]) => {
    var _a, _b, _c, _d;
    const pattern = (_a = lesson.grammarItems) == null ? void 0 : _a[patternIndex];
    const example = (_b = pattern == null ? void 0 : pattern.examples) == null ? void 0 : _b[exampleIndex];
    const model = (_c = example == null ? void 0 : example.jp) == null ? void 0 : _c.replace(/\s+/g, "");
    const prompt = (_d = example == null ? void 0 : example.vi) == null ? void 0 : _d.trim();
    const label = getGrammarLabel(pattern);
    if (!model || !prompt || !label || model !== chunks.join("")) return [];
    const key = puzzleMistakeKey(mistakes, `g:minna-L${lessonId}-${patternIndex}`, makeGrammarKey(label));
    return [{
      id: `godot:minna:${lessonId}:sentence:${patternIndex}-${exampleIndex}`,
      prompt,
      model,
      chunks,
      key,
      hint: `Mẫu câu: ${label}`,
      priority: puzzleMistakePriority(mistakes, key)
    }];
  }).sort((left, right) => left.chunks.length - right.chunks.length || right.priority - left.priority);
}
function updateMinnaPuzzleMistakes(learning, question, feedback, firstAttempt, assisted, journal) {
  if (!question.mistakeKeys) return;
  question.mistakeKeys.forEach((key, index) => {
    if (!key) return;
    const correct = question.kind === "match" ? feedback.placements[index] : feedback.correct;
    const pending = puzzleMistakePriority(learning.mistakes || {}, key) > 0;
    if (assisted) journal.assistedKeys.add(key);
    if (!correct && firstAttempt && !journal.missedKeys.has(key)) {
      journal.missedKeys.add(key);
      learning.recordMistake(key);
    } else if (correct && pending && journal.missedKeys.has(key)) {
      learning.markMistakeCorrectedInSession(key);
    } else if (correct && pending && firstAttempt && !journal.assistedKeys.has(key) && !question.reviewWarmup) {
      learning.resolveMistake(key);
    }
  });
}
export {
  minnaSentenceCandidates,
  puzzleMistakeKey,
  puzzleMistakePriority,
  selectMinnaPuzzleLesson,
  studiedMinnaLessons,
  updateMinnaPuzzleMistakes
};
