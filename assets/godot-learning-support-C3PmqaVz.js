import readingData from "./passages-n4-88DQzx3O.js";
import { g as getJapaneseHiragana, s as splitJapaneseReading } from "./japanese-learning-support-C1zeexxW.js";
import { R as romajiToHiragana } from "./index-DOS1cwHB.js";
import { N as NUMBER_DRILL_CATEGORIES } from "./godot-learning-DiSD91Dy.js";
import { p as parseExample } from "./keys-B_YpHaVW.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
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
  "daily-mix",
  "vocab-match",
  "kanji-match",
  "build",
  "speed-type",
  "hangman",
  "speed-memory"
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
  const answerWord = (row) => assign(row, describe(row.word || row.dict, {
    reading: row.reading,
    romaji: row.romaji,
    translation: row.meaning
  }), "answerSupport");
  const example = (row) => {
    const options = { reading: row.hiragana, romaji: row.romaji, translation: row.vi };
    const reviewed = assign(row, describe(row.jp || row.q, options), "answerSupport");
    return assign(reviewed, describe(row.jp || row.q, { ...options, speech: false }));
  };
  function hideDirectAnswers(row, support) {
    var _a, _b, _c;
    if (!support) return void 0;
    const label = (_c = (_b = row.choices || row.options) == null ? void 0 : _b[(_a = row.correctIndex) != null ? _a : row.correct_index]) != null ? _c : row.answer;
    const answer = keyFor(label);
    if (!answer) return support;
    const safe = { ...support };
    if (keyFor(safe.translation) === answer) delete safe.translation;
    if (keyFor(safe.hiragana) === keyFor(getJapaneseHiragana(label) || label)) {
      delete safe.hiragana;
      delete safe.speechText;
    }
    return Object.keys(safe).length ? safe : void 0;
  }
  function round(row) {
    var _a, _b, _c, _d;
    if (row.blanks) return { ...row, blanks: row.blanks.map(round) };
    const answer = (_d = (_c = (_b = row.choices || row.options) == null ? void 0 : _b[(_a = row.correctIndex) != null ? _a : row.correct_index]) != null ? _c : row.answerLabel) != null ? _d : row.answer;
    const spoken = row.audio_text || row.speechText;
    const prompt = row.prompt || row.word || row.sentence;
    if (mode === "numbers") {
      const metadata = NUMBER_DRILL_CATEGORIES.flatMap((category) => category.items).find((item) => item.jp === spoken);
      if (metadata) {
        const roman = metadata.romaji.toLowerCase().replace(/[āīūēō]/gu, (vowel) => ({ ā: "aa", ī: "ii", ū: "uu", ē: "ee", ō: "ou" })[vowel]);
        const parts = roman.split(/\s+/u).map((part) => romajiToHiragana(part));
        return assign(row, { ...parts.every(Boolean) ? { hiragana: parts.join(" ") } : {}, translation: metadata.vi, speechText: metadata.jp }, "answerSupport");
      }
    }
    let completed = row.answer_audio || row.full || row.sentence || row.word || row.dict || spoken || prompt;
    if (typeof completed === "string" && /[＿_□]/u.test(completed) && typeof answer === "string") {
      completed = completed.replace(/[＿_□]+/u, JAPANESE.test(answer) && !LATIN.test(answer) ? answer : (match) => match);
    }
    if (!JAPANESE.test(text(completed)) && JAPANESE.test(text(answer))) completed = answer;
    const sameTarget = keyFor(completed) === keyFor(row.word || row.dict || row.sentence || prompt || spoken);
    const exactWord = [row.word, row.dict].some((value) => keyFor(value) === keyFor(completed));
    const readingMode = ["reading", "on-kun", "okurigana", "look-alike", "stroke-count", "synonym-quiz", "mind-missing-piece"].includes(mode);
    const explicitReading = row.hiragana || row.sentenceReading || (exactWord || readingMode ? row.reading : void 0);
    const explained = text(row.explanation).match(/^([^—]+?)[（(]([ぁ-ゖァ-ヺー\s]+)[）)]\s*[—−-]\s*(.+)$/u);
    const exactExplanation = explained && keyFor(explained[1]) === keyFor(completed);
    const reviewed = assign(row, describe(completed, {
      reading: (sameTarget ? explicitReading : row.answerReading) || (exactExplanation ? explained[2] : ""),
      romaji: sameTarget ? row.romaji : row.answerRomaji,
      translation: (sameTarget ? row.translation || row.meaning || row.vi : row.answerTranslation) || (exactExplanation ? explained[3] : "")
    }), "answerSupport");
    if (row.kind === "order" || [
      "comprehension",
      "drills",
      "numbers",
      "daily-listening",
      "mind-audio-memory",
      "reading",
      "okurigana"
    ].includes(mode)) return reviewed;
    return assign(reviewed, hideDirectAnswers(row, describe(prompt, {
      reading: exactWord || readingMode ? explicitReading : row.hiragana || row.sentenceReading,
      translation: mode === "grammar-true-false" ? false : row.translation || row.meaning,
      speech: !row.audio_text && !row.speechText
    })));
  }
  const result = { ...config };
  if (config.rounds) result.rounds = config.rounds.map(round);
  if (config.round_pool) result.round_pool = config.round_pool.map(round);
  if (config.cards) result.cards = config.cards.map((row) => {
    var _a, _b;
    const jp = [row.word, row.front, row.speak].find((value) => JAPANESE.test(text(value)) && !LATIN.test(text(value)));
    const options = {
      reading: mode === "context-cards" ? void 0 : ((_a = row.back) == null ? void 0 : _a.reading) || row.backSubtitle || row.reading,
      translation: ((_b = row.back) == null ? void 0 : _b.meaning) || row.meaning || (typeof row.back === "string" && !JAPANESE.test(row.back) ? row.back : "")
    };
    const reviewed = assign(row, describe(jp, options), "answerSupport");
    if (["audio-first-cards", "reverse-cards"].includes(mode)) return reviewed;
    return assign(reviewed, describe(jp, { ...options, translation: false, speech: false }));
  });
  if (config.categories && ["numbers", "word-relay"].includes(mode)) result.categories = config.categories.map((category) => ({
    ...category,
    ...category.rounds ? { rounds: category.rounds.map(round) } : {},
    ...category.items ? { items: category.items.map(answerWord) } : {}
  }));
  if (config.words && mode === "vocab-ninja") result.words = config.words.map(answerWord);
  if (config.questions && PARTICLE_MODES.has(mode)) {
    result.questions = config.questions.map((row) => {
      var _a, _b;
      const completed = (_a = row.sentence) == null ? void 0 : _a.replace(/[＿_□]+/u, row.answer);
      const reading = (_b = row.blankReading) == null ? void 0 : _b.replace(/[＿_□]+/u, row.answer);
      const reviewed = assign(row, describe(completed, { reading, translation: row.vi }), "answerSupport");
      return assign(reviewed, describe(row.sentence, { reading: row.blankReading, translation: row.vi, speech: false }));
    });
  } else if (config.questions) {
    result.questions = config.questions.map((row) => {
      const prompt = row.prompt || row.word;
      const base = assign(row, hideDirectAnswers(row, describe(prompt, {
        reading: prompt === row.word ? row.reading : void 0,
        translation: prompt === row.word ? row.meaning : void 0,
        speech: !(row.speechText || row.word)
      })));
      const reviewed = round(base);
      return mode === "detective-board" ? assign(reviewed, describe(row.example), "sentenceSupport") : reviewed;
    });
  }
  if (config.question_pool) result.question_pool = config.question_pool.map(round);
  if (config.items && WORD_ITEMS.has(mode)) {
    const directMeaning = DIRECT_MEANING_MODES.has(mode) || mode === "fill-blank" && config.fillBlankFallback || mode === "grammar-quiz" && !config.grammarSentenceMode;
    result.items = config.items.map((row) => {
      var _a;
      const item = word(answerWord(row), { translation: directMeaning ? false : row.meaning });
      if (mode === "build") {
        const sentence2 = row.sentence;
        return { ...row, answerSupport: describe(sentence2, { translation: row.exMeaning }) };
      }
      const sentence = row.sentence || ((_a = parseExample(row.example)) == null ? void 0 : _a.jp);
      if (mode === "sentences" || mode === "context") {
        const repeatsWord = mode === "sentences" && keyFor(sentence) === keyFor(row.word);
        const reviewed = assign({ ...item, answerSupport: void 0 }, describe(sentence), "answerSupport");
        return assign(reviewed, describe(sentence, { translation: repeatsWord ? false : void 0, speech: false }), "sentenceSupport");
      }
      if (mode !== "fill-blank" || config.fillBlankFallback) return item;
      const reading = maskedReading(sentence, row.blanked, row.word, describe, row.reading);
      return assign(item, describe(row.blanked, { reading, translation: false, speech: false }), "blankSupport");
    });
    if (config.recognition) result.recognition = { ...config.recognition, items: result.items };
  }
  if (mode.startsWith("conjugation-") && config.entries) result.entries = config.entries.map((row) => {
    var _a;
    return {
      ...word(answerWord(row)),
      variants: (_a = row.variants) == null ? void 0 : _a.map((variant) => assign(variant, describe(variant.answer), "answerSupport"))
    };
  });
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
