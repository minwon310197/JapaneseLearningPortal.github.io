import { r as readingData } from "./passages-n4-C4gYh1pi.js";
import { g as getJapaneseHiragana, s as splitJapaneseReading } from "./japanese-learning-support-a8LD2Tk0.js";
import { p as parseExample } from "./keys-BIDRuUa3.js";
import "./index-aLfgS_Ec.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./keys-G9tknHef.js";
const text = (value) => typeof value === "string" ? value.trim() : "";
const rows = (value) => Array.isArray(value) ? value : [];
const keyFor = (value) => text(value).normalize("NFKC").replace(/\s/gu, "");
const JAPANESE = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
const LATIN = /\p{Script=Latin}/u;
const indexedSources = /* @__PURE__ */ new WeakMap();
function makeIndex() {
  const index = /* @__PURE__ */ new Map();
  function add(jp, reading, romaji, vi) {
    const original = splitJapaneseReading(jp);
    const key = keyFor(original.text);
    if (!key || !JAPANESE.test(key) || LATIN.test(key)) return;
    const values = index.get(key) || [];
    values.push({ reading: text(reading) || original.reading, romaji: text(romaji), vi: text(vi) });
    index.set(key, values);
  }
  function visit(item) {
    if (!item || typeof item !== "object") return;
    if (Array.isArray(item.entries) || Array.isArray(item.patterns)) {
      rows(item.entries || item.patterns).forEach(visit);
      return;
    }
    add(
      item.word || item.character || item.kanji || item.title || item.pattern,
      item.reading || item.hiragana || rows(item.onReadings).join("・"),
      item.romaji,
      item.meaning || item.vi || item.purpose
    );
    for (const raw of [...rows(item._examples), ...rows(item.examples), item.example, item.example2]) {
      const example = parseExample(raw);
      if (example) add(example.jp, raw.reading || raw.hiragana, example.romaji, example.vi);
    }
    for (const compound of rows(item.compoundsList || item.compounds)) {
      add(compound.compound, compound.reading, compound.romaji, compound.meaning);
    }
    if (item.sentence) add(item.sentence, item.sentenceReading || item.hiragana, item.romaji, item.vi);
  }
  return { index, add, visit };
}
const references = makeIndex();
for (const passage of readingData.passages) references.add(passage.bodyJa, passage.bodyFuri, "", passage.bodyVi);
function indexSource(source) {
  var _a;
  if (!source || typeof source !== "object") return references.index;
  if (indexedSources.has(source)) return indexedSources.get(source);
  const { index, add, visit } = makeIndex();
  for (const bank of [source.vocab, source.kanji, source.grammar, source.grammarGameItems]) rows(bank).forEach(visit);
  for (const lesson of Object.values((_a = source.minna) != null ? _a : {})) {
    for (const bank of [lesson == null ? void 0 : lesson.vocab, lesson == null ? void 0 : lesson.grammar, lesson == null ? void 0 : lesson.grammarItems]) rows(bank).forEach(visit);
  }
  for (const passage of rows(source.reading)) add(passage.bodyJa || passage.text, passage.bodyFuri, "", passage.bodyVi);
  indexedSources.set(source, index);
  return index;
}
function unique(values) {
  const candidates = [...new Set(values.filter(Boolean))];
  return candidates.length === 1 ? candidates[0] : "";
}
function makeJapaneseSupport(jp, source, { reading, romaji, translation, speech = true } = {}) {
  var _a, _b;
  const original = splitJapaneseReading(jp);
  if (!JAPANESE.test(original.text) || LATIN.test(original.text)) return void 0;
  const key = keyFor(original.text);
  const indexed = (_b = (_a = references.index.get(key)) != null ? _a : indexSource(source).get(key)) != null ? _b : [];
  const hiragana = getJapaneseHiragana(jp, reading, romaji) || unique(indexed.map((entry) => getJapaneseHiragana(original.text, entry.reading, entry.romaji)));
  const vi = translation === false ? "" : text(translation) || unique(indexed.map((entry) => entry.vi));
  const speechText = speech && !/[＿_□]/u.test(original.text) ? original.text : "";
  if (!(hiragana || vi || speechText)) return void 0;
  return { ...hiragana ? { hiragana } : {}, ...vi ? { translation: vi } : {}, ...speechText ? { speechText } : {} };
}
function visibleJapanese(question) {
  var _a;
  if ((_a = question.segments) == null ? void 0 : _a.length) return question.segments.map((segment) => segment.text).join("");
  return [question.prompt, question.cardText, question.context].find((value) => typeof value === "string" && JAPANESE.test(value) && !LATIN.test(splitJapaneseReading(value).text)) || "";
}
function withGodotQuestionSupport(question, source, { presentation, theme } = {}) {
  var _a, _b;
  if (["sound-pair", "radio", "memory"].some((mode) => presentation === mode || theme === mode) || ["memory", "match", "input", "stroke"].includes(question.kind) || question.dictationWord || question.wordPuzzle) return question;
  const variants = (_a = question.variants) == null ? void 0 : _a.map((variant) => withGodotQuestionSupport(variant, source, { presentation, theme }));
  const visible = visibleJapanese(question);
  const context = visible === question.context;
  const card = visible === question.cardText;
  const support = (_b = question.support) != null ? _b : visible && (!question.audioText || !context || question.section !== "listening") ? makeJapaneseSupport(visible, source, {
    reading: card ? question.cardReading : !context && !question.segments ? question.reading : void 0,
    romaji: !context && !card && !question.segments ? question.romaji : void 0,
    speech: !question.audioText && !question.segments
  }) : void 0;
  return support || variants ? { ...question, ...support ? { support } : {}, ...variants ? { variants } : {} } : question;
}
const WORD_ITEMS = /* @__PURE__ */ new Set([
  "bingo",
  "word-chain",
  "speed-run",
  "true-false",
  "speed",
  "fill-blank",
  "picture",
  "context",
  "sentences",
  "vocab-quiz",
  "kanji-quiz",
  "grammar-quiz",
  "daily-mix"
]);
const PARTICLE_MODES = /* @__PURE__ */ new Set(["fill-drop", "quick-pick", "cascade", "sentence-build"]);
const WORD_AUDIO_MODES = /* @__PURE__ */ new Set([
  "true-false",
  "daily-mix",
  "speed",
  "vocab-quiz",
  "kanji-quiz",
  "grammar-quiz",
  "context",
  "sentences",
  "fill-blank"
]);
const DIRECT_MEANING_MODES = /* @__PURE__ */ new Set(["bingo", "true-false", "daily-mix", "vocab-quiz", "kanji-quiz"]);
function maskedReading(sentence, blanked, answer, describe, reading) {
  var _a, _b, _c;
  const placeholder = (_a = blanked == null ? void 0 : blanked.match(/＿+/u)) == null ? void 0 : _a[0];
  if (!sentence || !placeholder || !answer || sentence.replace(answer, placeholder) !== blanked) return void 0;
  const full = (_b = describe(sentence, { speech: false })) == null ? void 0 : _b.hiragana;
  const target = (_c = describe(answer, { reading, speech: false })) == null ? void 0 : _c.hiragana;
  if (!full || !target || full.split(target).length !== 2) return void 0;
  return full.replace(target, placeholder);
}
function withGodotGameplaySupport(mode, config, source) {
  const describe = (value, options) => makeJapaneseSupport(value, source, options);
  const assign = (row, support, field = "support") => support && !row[field] ? { ...row, [field]: support } : row;
  const word = (row, options = {}) => assign(row, describe(row.word || row.dict, {
    reading: row.reading,
    romaji: row.romaji,
    translation: row.meaning,
    speech: !WORD_AUDIO_MODES.has(mode) && !mode.startsWith("conjugation-"),
    ...options
  }));
  const example = (row) => assign(row, describe(row.jp || row.q, {
    reading: row.hiragana,
    romaji: row.romaji,
    translation: row.vi,
    speech: false
  }));
  function hideDirectAnswers(row, support) {
    var _a, _b, _c;
    if (!support) return void 0;
    const label = (_c = (_b = row.choices || row.options) == null ? void 0 : _b[(_a = row.correctIndex) != null ? _a : row.correct_index]) != null ? _c : row.answer;
    const answer = keyFor(label);
    if (!answer) return support;
    const safe = { ...support };
    if (keyFor(safe.translation) === answer) delete safe.translation;
    if (keyFor(safe.hiragana) === keyFor(getJapaneseHiragana(label) || label)) delete safe.hiragana;
    return Object.keys(safe).length ? safe : void 0;
  }
  function round(row) {
    if (row.blanks) return { ...row, blanks: row.blanks.map(round) };
    if (row.kind === "order") return row;
    return assign(row, hideDirectAnswers(row, describe(row.prompt, {
      reading: mode === "reading" ? void 0 : row.reading,
      translation: mode === "grammar-true-false" ? false : row.translation || row.meaning,
      speech: !row.audio_text && !row.speechText
    })));
  }
  if ([
    "comprehension",
    "drills",
    "numbers",
    "daily-listening",
    "mind-audio-memory",
    "audio-first-cards",
    "reverse-cards",
    "reading",
    "okurigana"
  ].includes(mode)) return config;
  const result = { ...config };
  if (config.rounds) result.rounds = config.rounds.map(round);
  if (config.round_pool) result.round_pool = config.round_pool.map(round);
  if (config.cards) result.cards = config.cards.map((row) => {
    var _a, _b;
    return assign(row, describe(row.front || row.word, {
      reading: ((_a = row.back) == null ? void 0 : _a.reading) || row.backSubtitle || row.reading,
      translation: ((_b = row.back) == null ? void 0 : _b.meaning) || row.meaning || (typeof row.back === "string" ? row.back : ""),
      speech: false
    }));
  });
  if (config.questions && PARTICLE_MODES.has(mode)) {
    result.questions = config.questions.map((row) => assign(row, describe(row.sentence, {
      reading: row.blankReading,
      translation: row.vi,
      speech: false
    })));
  } else if (config.questions) {
    result.questions = config.questions.map((row) => {
      const prompt = row.prompt || row.word;
      const base = assign(row, hideDirectAnswers(row, describe(prompt, {
        reading: prompt === row.word ? row.reading : void 0,
        translation: prompt === row.word ? row.meaning : void 0,
        speech: !(row.speechText || row.word)
      })));
      return mode === "detective-board" ? assign(base, describe(row.example), "sentenceSupport") : base;
    });
  }
  if (config.question_pool) result.question_pool = config.question_pool.map(round);
  if (config.items && WORD_ITEMS.has(mode)) {
    const directMeaning = DIRECT_MEANING_MODES.has(mode) || mode === "fill-blank" && config.fillBlankFallback || mode === "grammar-quiz" && !config.grammarSentenceMode;
    result.items = config.items.map((row) => {
      var _a;
      const item = word(row, { translation: directMeaning ? false : row.meaning });
      const sentence = row.sentence || ((_a = parseExample(row.example)) == null ? void 0 : _a.jp);
      if (mode === "sentences" || mode === "context") {
        const repeatsWord = mode === "sentences" && keyFor(sentence) === keyFor(row.word);
        return assign(item, describe(sentence, { translation: repeatsWord ? false : void 0, speech: false }), "sentenceSupport");
      }
      if (mode !== "fill-blank" || config.fillBlankFallback) return item;
      const reading = maskedReading(sentence, row.blanked, row.word, describe, row.reading);
      return assign(item, describe(row.blanked, { reading, translation: false, speech: false }), "blankSupport");
    });
    if (config.recognition) result.recognition = { ...config.recognition, items: result.items };
  }
  if (mode.startsWith("conjugation-") && config.entries) result.entries = config.entries.map((row) => word(row));
  if (mode === "cloze-passage" && config.passages) result.passages = config.passages.map((row) => {
    var _a;
    return assign(row, describe(
      (_a = row.text) == null ? void 0 : _a.replace(/\{\d+\}/gu, "＿＿"),
      { reading: row.blankReading, translation: row.vi, speech: false }
    ));
  });
  if (config.grammarCandidates) result.grammarCandidates = config.grammarCandidates.map((row) => ({ ...row, examples: row.examples.map(example) }));
  if (config.passage) result.passage = assign(config.passage, describe(config.passage.text, {
    reading: config.passage.bodyFuri,
    translation: config.passage.bodyVi
  }));
  if (config.scenes && mode === "scenarios") result.scenes = config.scenes.map((row) => ({
    ...row,
    questions: row.questions.map(round),
    branches: Object.fromEntries(Object.entries(row.branches).map(([branch, questions]) => [branch, questions.map(round)]))
  }));
  if (mode === "family" && config.families) result.families = config.families.map((row) => ({ ...row, rounds: row.rounds.map(round) }));
  return result;
}
export {
  makeJapaneseSupport,
  withGodotGameplaySupport,
  withGodotQuestionSupport
};
