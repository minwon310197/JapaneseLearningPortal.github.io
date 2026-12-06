import { s as selectDailyPracticeItems } from "./daily-practice-selection-BQGuPDy8.js";
import { buildVocabGameConfig } from "./godot-gameplay-vocab-CXCnIeHN.js";
import "./index-Dg9XX-0x.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-23C4EpkG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-DTEAj5J1.js";
import "./keys-G9tknHef.js";
import "./index-Zn_Gg6x2.js";
import "./presentation-D57Skohk.js";
import "./vocab-extra-content-pL29sXXI.js";
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const norm = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi");
function shuffle(values, random) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.max(0, Math.min(i, Math.floor(random() * (i + 1))));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function flatten(groups, sectionId) {
  return array(groups).flatMap((group) => {
    var _a, _b;
    if (!group || typeof group !== "object") return [];
    const children = (_a = group.entries) != null ? _a : group.patterns;
    if (Array.isArray(children)) return sectionId == null || String(sectionId) === String(group.id) ? children.map((row) => ({ ...row, sectionId: group.id })) : [];
    return sectionId == null || String(sectionId) === String((_b = group.sectionId) != null ? _b : group._section) ? [group] : [];
  });
}
function sourcePools(source, options) {
  var _a, _b, _c, _d, _e;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  const lessonId = (_b = options.lessonId) != null ? _b : source.lessonId;
  const from = Math.max(1, Number(options.lessonStart) || 1);
  const cap = Number(options.lessonCap) || 50;
  const scopedLessons = lessonId != null || Number(options.lessonCap) > 0;
  const lessons = Object.entries((_c = source.minna) != null ? _c : {}).filter(([id]) => (lessonId != null ? String(id) === String(lessonId) : Number(id) >= from && Number(id) <= cap) && (!scopedLessons || sectionId == null || String(sectionId) === id));
  let vocab = flatten(source.vocab, sectionId);
  let grammar = flatten(source.grammar, sectionId);
  let kanji = flatten(source.kanji, sectionId);
  if (lessonId != null || Number(options.lessonCap) > 0) {
    vocab = lessons.flatMap(([id, lesson]) => sectionId == null || String(sectionId) === id ? flatten(lesson == null ? void 0 : lesson.vocab) : []);
    grammar = lessons.flatMap(([, lesson]) => {
      var _a2;
      return array((_a2 = lesson == null ? void 0 : lesson.grammarItems) != null ? _a2 : lesson == null ? void 0 : lesson.grammar).map((row) => ({
        ...row,
        content: row.content || row.purpose || row.explanation || ""
      }));
    });
    const characters = new Set(vocab.flatMap((row) => [...text(row.word)]));
    kanji = flatten(source.kanji).filter((row) => {
      var _a2;
      return characters.has(text((_a2 = row.kanji) != null ? _a2 : row.character));
    });
  }
  const grammarGameItems = (_e = source.grammarGameItems) != null ? _e : shuffle(lessons.flatMap(([, lesson]) => array(lesson == null ? void 0 : lesson.grammarItems).flatMap((row) => {
    const examples = array(row.examples).filter((example2) => example2.jp && example2.vi);
    if (!text(row.title) || !examples.length) return [];
    const example = examples[Math.floor(randomValue(options.random) * examples.length)];
    return [{ ...row, sentence: example.jp, vi: example.vi, romaji: example.romaji || "" }];
  })), (_d = options.random) != null ? _d : Math.random).slice(0, 20);
  return { vocab: vocab.filter((row) => text(row.word) && text(row.meaning)), grammar, kanji, grammarGameItems };
}
const randomValue = (random) => Math.max(0, Math.min(0.999999999, (random != null ? random : Math.random)()));
function buildQuestGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f;
  if (!["detective-board", "daily-quest", "daily-mix"].includes(mode)) return null;
  const random = (_a = options.random) != null ? _a : Math.random;
  const pools = sourcePools(source, options);
  if (mode === "daily-mix") {
    const learning = (_c = (_b = options.learningState) != null ? _b : options.learning) != null ? _c : {};
    const selected2 = selectDailyPracticeItems({
      vocabItems: pools.vocab,
      kanjiItems: pools.kanji,
      grammarItems: pools.grammar,
      grammarGameItems: pools.grammarGameItems,
      srs: learning.srs,
      mistakes: learning.mistakes,
      now: (_d = options.nowMs) != null ? _d : options.now,
      limit: 10
    });
    const items = selected2.map((row) => ({
      ...row,
      key: String(row.key).replace(/^(vocab|kanji|grammar):/, (prefix) => ({ "vocab:": "v:", "kanji:": "k:", "grammar:": "g:" })[prefix]),
      word: `${row.type === "kanji" ? "漢" : row.type === "grammar" ? "文" : "語"} ${row.word}`
    }));
    const recognition = buildVocabGameConfig("true-false", { vocab: items }, { random, srsStates: {}, questionCount: items.length });
    return { mode, recognition, items: recognition.items, unavailable: recognition.items.length < 4 };
  }
  const candidates = mode === "detective-board" ? pools.vocab.filter((row) => typeof row.example === "string" && row.example.length > 5) : pools.vocab;
  const selected = shuffle(candidates, random).slice(0, 15);
  const questions = selected.map((row) => {
    const answer = text(row.meaning);
    const excluded = /* @__PURE__ */ new Set([norm(answer), ...array(row.altMeanings).map(norm)]);
    const wrongs = [];
    for (const other of shuffle(selected, random)) {
      const value = text(other.meaning);
      if (!value || excluded.has(norm(value)) || text(other.word) === text(row.word)) continue;
      excluded.add(norm(value));
      wrongs.push(value);
      if (wrongs.length === 3) break;
    }
    const choices = shuffle([answer, ...wrongs], random);
    return {
      word: text(row.word),
      reading: text(row.reading),
      meaning: answer,
      example: text(row.example).split("/")[0].trim(),
      itemKey: `v:${text(row.word)}`,
      kind: "vocab",
      choices,
      correctIndex: choices.indexOf(answer)
    };
  });
  return {
    mode,
    questions,
    startHp: 100,
    damage: mode === "detective-board" ? 15 : 12,
    feedbackSeconds: mode === "detective-board" ? 1.5 : 1.2,
    streakDays: Math.max(0, Math.floor(Number((_f = options.streakDays) != null ? _f : (_e = options.learningState) == null ? void 0 : _e.streak) || 0)),
    drops: ["💎 Crystal x1", "🪙 Gold x50", "📜 Scroll x1", "🧪 Elixir x1", "⭐ Star x1"],
    tiers: [
      { name: "Bronze Quest", threshold: 3 },
      { name: "Silver Quest", threshold: 6 },
      { name: "Gold Quest", threshold: 9 },
      { name: "Legendary Quest", threshold: 12 }
    ],
    unavailable: questions.length < 4 || questions.some((question) => question.choices.length < 2)
  };
}
export {
  buildQuestGameConfig
};
