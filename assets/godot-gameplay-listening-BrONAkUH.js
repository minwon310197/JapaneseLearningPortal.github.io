import { a as accessorsFor } from "./adapter-CQlORmhF.js";
import { a as getQuestionKey } from "./keys-PeIzGTeo.js";
import { N as NUMBER_DRILL_CATEGORIES } from "./godot-learning-DsGi2WWr.js";
import "./index-CuFKGxhw.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./japanese-learning-support-B9mdRpg-.js";
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const norm = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi");
function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function wordPool(source, sectionId) {
  var _a;
  const groups = Array.isArray(source) ? [["vocab", source]] : [["vocab", (_a = source.vocab) != null ? _a : source.items], ["kanji", source.kanji]];
  const seen = /* @__PURE__ */ new Set();
  return groups.flatMap(([kind, rows]) => array(rows).flatMap((row) => {
    var _a2;
    if (!row || typeof row !== "object") return [];
    if (Array.isArray(row.entries)) return sectionId == null || String(sectionId) === String(row.id) ? row.entries.map((item) => ({ ...item, kind })) : [];
    return sectionId == null || String(sectionId) === String((_a2 = row.sectionId) != null ? _a2 : row._section) ? [{ ...row, kind: row.kind || kind }] : [];
  })).flatMap((item) => {
    const adapter = accessorsFor(item);
    const word = text(adapter.getQuestion(item));
    const meaning = text(adapter.getAnswer(item));
    if (!word || !meaning || seen.has(norm(word))) return [];
    seen.add(norm(word));
    return [{ id: getQuestionKey(item) || `listen:${word}`, word, meaning, reading: text(adapter.getReading(item)) }];
  });
}
function choice(base, answer, candidates, random) {
  const seen = /* @__PURE__ */ new Set([norm(answer)]);
  const wrongs = shuffle(candidates, random).filter((candidate) => {
    if (!norm(candidate) || seen.has(norm(candidate))) return false;
    seen.add(norm(candidate));
    return true;
  }).slice(0, 3);
  if (!wrongs.length) return null;
  const options = shuffle([answer, ...wrongs], random);
  return { ...base, options, correctIndex: options.indexOf(answer), answerLabel: answer };
}
function buildListeningGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f;
  if (!["comprehension", "drills", "numbers"].includes(mode)) return null;
  const random = typeof options.random === "function" ? options.random : Math.random;
  const common = { mode, feedbackMs: 0, speakOnShow: mode === "comprehension", qualityPicker: mode === "comprehension" };
  if (mode === "numbers") {
    const categories = NUMBER_DRILL_CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
      rounds: shuffle(category.items, random).map((item, index) => choice({
        id: `${category.id}:${index}`,
        prompt: "Nghe và chọn đáp án đúng",
        speechText: item.jp,
        revealText: `${item.jp}${item.romaji ? ` (${item.romaji})` : ""}`,
        explanation: `${item.jp} — ${item.vi}`
      }, item.vi, category.items.map((other) => other.vi), random)).filter(Boolean)
    })).filter((category) => category.rounds.length);
    const categoryId = (_c = (_a = options.categoryId) != null ? _a : source.categoryId) != null ? _c : (_b = categories[0]) == null ? void 0 : _b.id;
    if (!categories.some((category) => category.id === categoryId)) return null;
    return { ...common, categories, categoryId, autoplayMs: 200 };
  }
  const items = wordPool(source, (_d = options.sectionId) != null ? _d : source.sectionId);
  if (items.length < 2) return null;
  const difficulty = ["easy", "hard"].includes(options.difficulty) ? options.difficulty : "normal";
  const itemCount = Math.max(1, Math.min(100, Math.floor(Number((_f = (_e = options.itemCount) != null ? _e : options.maxQuestions) != null ? _f : options.limit) || 10)));
  const count = mode === "drills" ? Math.min(20, items.length) : difficulty === "easy" ? 5 : difficulty === "hard" ? 20 : itemCount;
  const rounds = shuffle(items, random).slice(0, count).map((item) => choice(
    {
      id: item.id,
      prompt: mode === "comprehension" ? "Nghe và chọn từ đúng" : "Nghe nhanh và chọn nghĩa đúng",
      speechText: item.word,
      explanation: `${item.word}${item.reading ? `（${item.reading}）` : ""} — ${item.meaning}`
    },
    mode === "comprehension" ? item.word : item.meaning,
    items.filter((other) => other.id !== item.id).map((other) => mode === "comprehension" ? other.word : other.meaning),
    random
  )).filter(Boolean);
  return rounds.length ? {
    ...common,
    rounds,
    difficulty,
    autoplayMs: mode === "drills" ? 150 : -1,
    questionTimeMs: mode === "drills" ? 6e3 : 0
  } : null;
}
export {
  buildListeningGameConfig
};
