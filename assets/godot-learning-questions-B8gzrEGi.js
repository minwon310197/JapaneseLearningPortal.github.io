import { r as readingData } from "./passages-n4-C4gYh1pi.js";
import { l as listeningData } from "./scripts-n4-CT-HHwBu.js";
import { b as accessorsFor, g as getFirstExample, c as getQuestionKey, p as parseExample } from "./adapter-L3YvGQg1.js";
import "./index-D8aT1YBU.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-D8ruK48X.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-DMD1brv6.js";
import "./vendor-supabase-DTEAj5J1.js";
import "./keys-G9tknHef.js";
const clean = (value) => typeof value === "string" ? value.trim() : "";
const normalized = (value) => clean(value).normalize("NFKC").toLocaleLowerCase("vi");
const asArray = (value) => Array.isArray(value) ? value : [];
function flattenRows(rows, kind, sectionId) {
  return asArray(rows).flatMap((row) => {
    if (!row || typeof row !== "object") return [];
    const children = row.entries || row.patterns;
    if (Array.isArray(children)) {
      if (sectionId != null && String(row.id) !== String(sectionId)) return [];
      return children.map((item) => ({ ...item, kind }));
    }
    if (sectionId != null && String(row.sectionId) !== String(sectionId)) return [];
    return [{ ...row, kind }];
  });
}
function grammarExample(item) {
  const examples = [...asArray(item.examples), item.example].map(parseExample);
  return examples.find((ex) => (ex == null ? void 0 : ex.jp) && ex.vi && /[。？！?!]/.test(ex.jp) && !/[a-zA-Z\[\]{}=→]/.test(ex.jp) && ex.jp !== ex.vi);
}
function adaptItem(item, section, lessonId) {
  const accessors = accessorsFor(item);
  const example = item.kind === "grammar" ? grammarExample(item) : getFirstExample(item);
  const prompt = item.kind === "grammar" ? example == null ? void 0 : example.jp : accessors.getQuestion(item);
  const answerLabel = item.kind === "grammar" ? example == null ? void 0 : example.vi : accessors.getAnswer(item);
  const itemKey = getQuestionKey(item);
  if (!clean(prompt) || !clean(answerLabel) || !itemKey || normalized(prompt) === normalized(answerLabel)) return null;
  const reading = accessors.getReading(item);
  const evidence = (example == null ? void 0 : example.jp) && (example.vi || item.exMeaning) ? `${example.jp} — ${example.vi || item.exMeaning}` : "";
  return {
    id: `godot:${section}:${lessonId != null ? `${lessonId}:` : ""}${itemKey}`,
    itemKey,
    section,
    prompt: clean(prompt),
    answerLabel: clean(answerLabel),
    explanation: [clean(answerLabel), reading, evidence].filter(Boolean).join(" — "),
    hint: item.kind === "grammar" ? clean(item.structure) || "Đọc lại câu ví dụ và chú ý cách dùng mẫu ngữ pháp." : reading || "Xem lại thẻ kiến thức rồi thử chọn lại.",
    alternatives: asArray(item.altMeanings).map(normalized)
  };
}
function withItemChoices(pool, limit) {
  const seen = /* @__PURE__ */ new Set();
  const answersByPrompt = /* @__PURE__ */ new Map();
  for (const question of pool) {
    const prompt = normalized(question.prompt);
    if (!answersByPrompt.has(prompt)) answersByPrompt.set(prompt, /* @__PURE__ */ new Set());
    answersByPrompt.get(prompt).add(normalized(question.answerLabel));
  }
  const questions = [];
  for (const [index, question] of pool.entries()) {
    if (questions.length >= limit) break;
    if (seen.has(question.id)) continue;
    seen.add(question.id);
    const valid = /* @__PURE__ */ new Set([
      normalized(question.answerLabel),
      ...question.alternatives,
      ...answersByPrompt.get(normalized(question.prompt))
    ]);
    const wrongs = [];
    for (let step = 1; step < pool.length && wrongs.length < 3; step++) {
      const other = pool[(index + step) % pool.length];
      const answer = normalized(other.answerLabel);
      if (valid.has(answer) || other.alternatives.includes(normalized(question.answerLabel))) continue;
      valid.add(answer);
      wrongs.push(other.answerLabel);
    }
    if (wrongs.length < 2) continue;
    const correctIndex = index % (wrongs.length + 1);
    const choices = [...wrongs];
    choices.splice(correctIndex, 0, question.answerLabel);
    const result = { ...question };
    delete result.alternatives;
    questions.push({ ...result, choices, correctIndex });
  }
  return questions;
}
function comprehensionQuestions(section, rows, options) {
  const seen = /* @__PURE__ */ new Set();
  return asArray(rows).flatMap((lesson, lessonIndex) => {
    var _a;
    const lessonId = (_a = lesson == null ? void 0 : lesson.id) != null ? _a : lessonIndex;
    if (options.lessonId != null && String(lessonId) !== String(options.lessonId)) return [];
    const text = clean(section === "reading" ? (lesson == null ? void 0 : lesson.bodyJa) || (lesson == null ? void 0 : lesson.text) : asArray(lesson == null ? void 0 : lesson.turns).map((turn) => clean(turn.text)).filter(Boolean).join("\n"));
    if (!text) return [];
    return asArray(lesson.questions).flatMap((question, index) => {
      var _a2, _b, _c;
      const prompt = clean((question == null ? void 0 : question.prompt) || (question == null ? void 0 : question.q));
      const choices = asArray((question == null ? void 0 : question.options) || (question == null ? void 0 : question.opts)).map(clean);
      const answer = (_a2 = question == null ? void 0 : question.answer) != null ? _a2 : question == null ? void 0 : question.ans;
      const explanation = clean((question == null ? void 0 : question.explanation) || (question == null ? void 0 : question.explain));
      const id = `godot:${section}:${lessonId}:${(_b = question == null ? void 0 : question.id) != null ? _b : index}`;
      if (!prompt || !explanation || !Number.isInteger(answer) || answer < 0 || answer >= choices.length || choices.length < 2 || choices.length > 4 || choices.some((choice) => !choice) || new Set(choices.map(normalized)).size !== choices.length || seen.has(id)) return [];
      seen.add(id);
      const correctIndex = (lessonIndex + index) % choices.length;
      const offset = (answer - correctIndex + choices.length) % choices.length;
      const rotated = [...choices.slice(offset), ...choices.slice(0, offset)];
      return [{
        id,
        itemKey: `${section}:${lessonId}:${(_c = question == null ? void 0 : question.id) != null ? _c : index}`,
        section,
        prompt,
        choices: rotated,
        correctIndex,
        answerLabel: choices[answer],
        explanation,
        hint: section === "listening" ? "Nghe lại bài hoặc mở bản chép lời để tìm thông tin." : "Tìm câu chứa thông tin được hỏi trong đoạn văn.",
        ...section === "reading" ? { context: text } : { audioText: text, transcript: text }
      }];
    });
  });
}
function buildGodotLearningQuestions(section, source = {}, options = {}) {
  var _a, _b;
  const scope = { sectionId: source.sectionId, lessonId: source.lessonId, ...options };
  const limit = Number.isFinite(scope.limit) ? Math.max(0, Math.floor(scope.limit)) : 8;
  if (!limit) return [];
  if (section === "reading" || section === "listening") {
    const rows = section === "reading" ? (_a = source.reading) != null ? _a : readingData.passages : (_b = source.listening) != null ? _b : listeningData.scripts;
    return comprehensionQuestions(section, rows, scope).slice(0, limit);
  }
  if (!["vocab", "kanji", "grammar", "minna"].includes(section)) return [];
  let pool;
  if (section === "minna") {
    const lessons = source.minna && typeof source.minna === "object" ? Object.entries(source.minna) : [];
    pool = lessons.filter(([id]) => scope.lessonId == null || String(id) === String(scope.lessonId)).flatMap(([id, lesson]) => [
      ...flattenRows(lesson == null ? void 0 : lesson.vocab, "vocab"),
      ...flattenRows(lesson == null ? void 0 : lesson.grammar, "grammar")
    ].map((item) => adaptItem(item, section, id)).filter(Boolean));
  } else {
    pool = flattenRows(source[section], section, scope.sectionId).map((item) => adaptItem(item, section)).filter(Boolean);
  }
  return withItemChoices(pool, limit);
}
export {
  buildGodotLearningQuestions
};
