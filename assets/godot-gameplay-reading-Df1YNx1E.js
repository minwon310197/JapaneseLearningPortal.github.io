import { c as createAnswerPresentation } from "./presentation-BE1Rkvxe.js";
import { buildVocabGameConfig } from "./godot-gameplay-vocab-BYDWQ1_c.js";
import "./index-aLfgS_Ec.js";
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
function buildReadingGameConfig(mode, source = {}, options = {}) {
  var _a, _b;
  if (!["sentences", "context", "texts"].includes(mode)) return null;
  if (mode === "texts") return passageConfig(source, options);
  const normalized = buildVocabGameConfig("listening", source, options);
  const difficulty = normalized.difficulty;
  const count = Math.max(1, Math.floor(Number((_b = (_a = options.questionCount) != null ? _a : options.maxQuestions) != null ? _b : options.limit) || 10));
  const maxQuestions = difficulty === "easy" ? 5 : difficulty === "hard" ? 20 : count;
  const items = normalized.items.filter((item) => item.example.length > 5).map((item) => {
    const sentence = item.example.split("/")[0].trim() || item.example;
    return {
      ...item,
      sentence,
      sentenceKey: key(sentence),
      sentenceRomaji: createAnswerPresentation({ label: sentence, reading: item.reading }).romaji
    };
  });
  return { mode, items, maxQuestions, optionCount: 4, autoAdvance: !!options.autoAdvance, difficulty };
}
function passageConfig(source, options) {
  var _a, _b, _c, _d;
  const requested = (_a = options.lessonId) != null ? _a : source.lessonId;
  const supplied = (_b = options.passage) != null ? _b : source.passage;
  const passage = supplied != null ? supplied : requested == null ? rows(source.reading)[0] : rows(source.reading).find((item) => String(item == null ? void 0 : item.id) === String(requested));
  if (!passage || requested != null && String(passage.id) !== String(requested)) return null;
  const text = typeof passage.text === "string" ? passage.text : passage.bodyJa;
  if (!clean(text) || !clean(passage.title)) return null;
  const questions = rows(passage.questions).map((question) => {
    var _a2, _b2, _c2, _d2, _e;
    const prompt = (_a2 = question.q) != null ? _a2 : question.prompt;
    const choices = (_b2 = question.opts) != null ? _b2 : question.options;
    const answer = (_c2 = question.ans) != null ? _c2 : question.answer;
    if (!clean(prompt) || !Array.isArray(choices) || choices.length < 2 || choices.length > 5 || choices.some((choice) => !clean(choice)) || !Number.isInteger(answer) || answer < 0 || answer >= choices.length) return null;
    return {
      id: clean(question.id),
      q: prompt,
      opts: [...choices],
      ans: answer,
      explain: typeof ((_d2 = question.explain) != null ? _d2 : question.explanation) === "string" ? (_e = question.explain) != null ? _e : question.explanation : "",
      lang: question.lang === "vi" || passage.isReference || passage.bodyJa ? "vi" : "ja"
    };
  });
  if (!questions.length || questions.some((question) => !question)) return null;
  const history = rows((_c = options.speedHistory) != null ? _c : source.speedHistory).filter((entry) => typeof (entry == null ? void 0 : entry.title) === "string" && Number.isFinite(entry.cpm)).slice(0, 10).map((entry) => ({ title: entry.title, cpm: entry.cpm, date: clean(entry.date) }));
  return {
    mode: "texts",
    passage: {
      id: String((_d = passage.id) != null ? _d : ""),
      title: passage.title,
      text,
      theme: clean(passage.theme || passage.topic),
      icon: clean(passage.icon) || "📖",
      questions,
      ...clean(passage.bodyFuri) ? { bodyFuri: passage.bodyFuri } : {},
      ...clean(passage.bodyVi) ? { bodyVi: passage.bodyVi } : {},
      // Match JS UTF-16 length, including the source's emoji/supplementary chars.
      charCount: Number(passage.charCount) > 0 ? Number(passage.charCount) : text.replace(/\s/gu, "").length || 100
    },
    speedHistory: history,
    persistHistory: options.persistHistory !== false,
    today: new Date(Number(options.now) || Date.now()).toLocaleDateString("vi-VN")
  };
}
export {
  buildReadingGameConfig
};
