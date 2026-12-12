import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { c as collectMinnaVocabItems } from "./lesson-filter-DRtykIDY.js";
import { k as kanjiAccessors } from "./adapter-CnapyFvj.js";
import "./index-DNXqOaP-.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./keys-BOak37hX.js";
const MAX_TRACE_POINTS = 128;
const GRADE_SAMPLE_COUNT = 16;
const arrays = (value) => Array.isArray(value) ? value : [];
const sameId = (left, right) => String(left) === String(right);
const distance = (left, right) => Math.hypot(left[0] - right[0], left[1] - right[1]);
function writingItems(source, scope) {
  var _a;
  const { sectionId, lessonId, lessonStart, lessonCap } = scope;
  const items = [...new Map(arrays(source.kanji).flatMap((row) => {
    var _a2, _b;
    const children = (_a2 = row == null ? void 0 : row.entries) != null ? _a2 : row == null ? void 0 : row.items;
    if (Array.isArray(children)) return sectionId == null || sameId(sectionId, row.id) ? children : [];
    return row && (sectionId == null || sameId(sectionId, (_b = row.sectionId) != null ? _b : row._section)) ? [row] : [];
  }).map((item) => [kanjiAccessors.getQuestion(item), item])).values()];
  const hasLessonRange = lessonCap > 0 && Object.keys((_a = source.minna) != null ? _a : {}).length > 0;
  if (sectionId == null && (lessonId != null || hasLessonRange)) {
    const lessonNumbers = [lessonId != null ? lessonId : lessonStart || 1, lessonId != null ? lessonId : lessonCap];
    const characters = new Set(collectMinnaVocabItems(source.minna, ...lessonNumbers).flatMap((item) => Array.from(item.word)));
    return items.filter((item) => characters.has(kanjiAccessors.getQuestion(item)) || lessonId != null && arrays(item == null ? void 0 : item.lessonIds).some((id) => sameId(id, lessonId)));
  }
  return sectionId == null && items.some((item) => (item == null ? void 0 : item.level) === "N4") ? items.filter((item) => (item == null ? void 0 : item.level) === "N4" || !(item == null ? void 0 : item.level)) : items;
}
function samplePaths(path, commands, viewBoxSize) {
  const snap = (coordinate) => Math.round(1e4 * Math.max(0, Math.min(1, coordinate / viewBoxSize))) / 1e4;
  const strokes = commands.map((points) => {
    path.setAttribute("d", points);
    const length = path.getTotalLength();
    const segments = Math.max(4, Math.min(23, Math.ceil(length / 3)));
    return Array.from({ length: segments + 1 }, (_, index) => {
      const point = path.getPointAtLength(length * index / segments);
      return [snap(point.x), snap(point.y)];
    });
  });
  return strokes.every((stroke) => stroke.some((point) => distance(point, stroke[0]) > 0)) ? strokes : [];
}
async function buildGodotKanjiWritingDeck(source = {}, options = {}) {
  const { limit = 8, random = Math.random, recentKeys = [], signal } = options;
  const count = Number.isFinite(limit) ? Math.floor(limit) : 8;
  if (count < 1 || (signal == null ? void 0 : signal.aborted) || typeof document === "undefined") return [];
  const candidates = writingItems(source, { sectionId: source.sectionId, lessonId: source.lessonId, ...options });
  if (!candidates.length) return [];
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  if (typeof path.getTotalLength !== "function" || typeof path.getPointAtLength !== "function") return [];
  const { default: dataset } = await __vitePreload(async () => {
    const { default: dataset2 } = await import("./kanjivg-stroke-paths-LPRMWHem.js");
    return { default: dataset2 };
  }, true ? [] : void 0, import.meta.url);
  if (signal == null ? void 0 : signal.aborted) return [];
  for (let index = candidates.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [candidates[index], candidates[swap]] = [candidates[swap], candidates[index]];
  }
  const recent = new Set(recentKeys);
  const recentlySeen = (item) => recent.has(kanjiAccessors.getKey(item)) || recent.has(`godot:kanji:stroke:${kanjiAccessors.getKey(item)}`);
  candidates.sort((left, right) => Number(recentlySeen(left)) - Number(recentlySeen(right)));
  const questions = [];
  for (const item of candidates) {
    if (questions.length >= count) break;
    const glyph = kanjiAccessors.getQuestion(item);
    const meaning = kanjiAccessors.getAnswer(item);
    const itemKey = kanjiAccessors.getKey(item);
    const commands = Object.hasOwn(dataset.paths, glyph) ? dataset.paths[glyph] : null;
    if (!(commands == null ? void 0 : commands.length) || !meaning || !itemKey) continue;
    const strokePaths = samplePaths(path, commands, dataset.viewBoxSize);
    if (!strokePaths.length) continue;
    const reading = kanjiAccessors.getReading(item);
    questions.push({
      id: `godot:kanji:stroke:${itemKey}`,
      itemKey,
      section: "kanji",
      kind: "stroke",
      glyph,
      strokePaths,
      prompt: `Viết chữ ${glyph}`,
      choices: [],
      answerLabel: glyph,
      feedbackItems: [{ text: glyph, reading, translation: meaning }],
      explanation: [meaning, reading].filter(Boolean).join(" · "),
      hint: "Bắt đầu từ chấm sáng và đưa tay theo chiều mũi tên."
    });
  }
  return questions;
}
function isNormalizedCoordinate(value) {
  return Number.isFinite(value) && value >= 0 && value <= 1;
}
function polyline(points) {
  if (!Array.isArray(points) || points.length < 2 || points.length > MAX_TRACE_POINTS) return null;
  const lengths = [0];
  for (const [index, point] of points.entries()) {
    if (!Array.isArray(point) || point.length !== 2 || !isNormalizedCoordinate(point[0]) || !isNormalizedCoordinate(point[1])) return null;
    if (index > 0) lengths.push(lengths[index - 1] + distance(points[index - 1], point));
  }
  return { points, lengths, length: lengths.at(-1) };
}
function gradeSamples({ points, lengths, length }) {
  let segment = 1;
  return Array.from({ length: GRADE_SAMPLE_COUNT }, (_, index) => {
    if (index === 0) return points[0];
    if (index === GRADE_SAMPLE_COUNT - 1) return points.at(-1);
    const target = length * index / (GRADE_SAMPLE_COUNT - 1);
    while (lengths[segment] < target) segment++;
    const fraction = (target - lengths[segment - 1]) / (lengths[segment] - lengths[segment - 1]);
    return points[segment - 1].map((value, coordinate) => value + (points[segment][coordinate] - value) * fraction);
  });
}
function gradeGodotKanjiStroke(expectedPoints, tracedPoints) {
  const expected = polyline(expectedPoints);
  const traced = polyline(tracedPoints);
  if (!(expected == null ? void 0 : expected.length) || !(traced == null ? void 0 : traced.length) || traced.length < expected.length * 0.48 || traced.length > expected.length * 1.85 + 0.023) return false;
  const tolerance = Math.max(0.043, Math.min(0.085, 0.032 + expected.length * 0.105));
  const start = traced.points[0];
  const end = traced.points.at(-1);
  const expectedStart = expected.points[0];
  const expectedEnd = expected.points.at(-1);
  const startError = distance(start, expectedStart);
  const endError = distance(end, expectedEnd);
  if (startError > tolerance * 1.35 || endError > tolerance * 1.35 || startError + endError >= distance(start, expectedEnd) + distance(end, expectedStart)) return false;
  const expectedSamples = gradeSamples(expected);
  const errors = gradeSamples(traced).map((point, index) => distance(point, expectedSamples[index]));
  return errors.every((error) => error <= tolerance * 1.85) && errors.reduce((sum, error) => sum + error, 0) / GRADE_SAMPLE_COUNT <= tolerance;
}
export {
  buildGodotKanjiWritingDeck,
  gradeGodotKanjiStroke
};
