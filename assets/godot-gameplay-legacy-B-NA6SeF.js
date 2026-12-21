import { m as makeJapaneseSupport } from "./godot-learning-Cbbc5Eh-.js";
import { p as parseExample } from "./keys-COtOrpSI.js";
import "./japanese-learning-support-B88SCpsU.js";
import "./index-B_Kwux2z.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-CBrQpjJw.js";
const LISTENING = [
  {
    text: "明日は日曜日です。天気がいいですから、公園に行きます。友達と一緒にサッカーをします。",
    transcriptSupport: { hiragana: "あしたはにちようびです。てんきがいいですから、こうえんにいきます。ともだちといっしょにさっかーをします。", translation: "Ngày mai là Chủ nhật. Vì trời đẹp nên tôi sẽ đến công viên. Tôi sẽ chơi bóng đá cùng bạn bè." },
    questions: [
      { prompt: "Ngày mai là thứ mấy?", answer: "Chủ nhật", choices: ["Thứ bảy", "Chủ nhật", "Thứ hai"] },
      { prompt: "Họ sẽ làm gì?", answer: "Chơi bóng đá", choices: ["Chơi bóng đá", "Xem phim", "Ăn cơm"] }
    ]
  },
  {
    text: "昨日デパートで新しいかばんを買いました。赤いかばんです。三千円でした。",
    transcriptSupport: { hiragana: "きのうでぱーとであたらしいかばんをかいました。あかいかばんです。さんぜんえんでした。", translation: "Hôm qua tôi đã mua một chiếc cặp mới ở trung tâm thương mại. Chiếc cặp màu đỏ và có giá 3.000 yên." },
    questions: [
      { prompt: "Mua gì?", answer: "Cặp mới", choices: ["Cặp mới", "Áo mới", "Giày mới"] },
      { prompt: "Giá bao nhiêu?", answer: "3000 yên", choices: ["2000 yên", "3000 yên", "5000 yên"] }
    ]
  },
  {
    text: "私は毎朝六時に起きます。七時にご飯を食べて、八時に学校に行きます。",
    transcriptSupport: { hiragana: "わたしはまいあさろくじにおきます。しちじにごはんをたべて、はちじにがっこうにいきます。", translation: "Mỗi sáng tôi dậy lúc sáu giờ. Tôi ăn cơm lúc bảy giờ rồi đi học lúc tám giờ." },
    questions: [
      { prompt: "Mấy giờ dậy?", answer: "6 giờ", choices: ["5 giờ", "6 giờ", "7 giờ"] },
      { prompt: "Mấy giờ đi học?", answer: "8 giờ", choices: ["7 giờ", "8 giờ", "9 giờ"] }
    ]
  }
];
const PASSIVE_LEGACY_MODES = Object.freeze([
  "reading-speed",
  "timed-cards",
  "audio-first-cards",
  "reverse-cards",
  "context-cards",
  "kanji-component-cards",
  "grammar-pattern-cards",
  "conversation-cards",
  "error-focused-cards",
  "minna-lesson-cards",
  "daily-challenge-cards",
  "shadowing-cards"
]);
const MODES = /* @__PURE__ */ new Set(["weak-drill", "daily-mini-lesson", "daily-listening", "morning-quiz", ...PASSIVE_LEGACY_MODES]);
const CONVERSATIONS = [
  ["Bạn muốn hỏi đường đến ga.", "すみません、駅はどこですか。", "すみません、えきはどこですか。", "Xin lỗi, nhà ga ở đâu ạ?"],
  ["Bạn muốn gọi món ở nhà hàng.", "これをお願いします。", "これをおねがいします。", "Cho tôi món này ạ."],
  ["Bạn muốn hỏi giá.", "これはいくらですか。", "これはいくらですか。", "Cái này giá bao nhiêu ạ?"],
  ["Bạn muốn xin lỗi vì đến trễ.", "遅れてすみません。", "おくれてすみません。", "Xin lỗi vì tôi đến muộn."],
  ["Bạn muốn từ chối lời mời.", "すみません、ちょっと用事があります。", "すみません、ちょっとようじがあります。", "Xin lỗi, tôi có chút việc bận."],
  ["Bạn muốn khen món ăn ngon.", "とてもおいしいですね。", "とてもおいしいですね。", "Ngon quá nhỉ!"],
  ["Bạn muốn nói không hiểu.", "すみません、もう一度お願いします。", "すみません、もういちどおねがいします。", "Xin lỗi, xin hãy nói lại một lần nữa."],
  ["Bạn muốn tự giới thiệu.", "初めまして。○○と申します。", "はじめまして。○○ともうします。", "Rất vui được gặp bạn. Tôi tên là ○○."]
];
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi");
function shuffle(items, random) {
  const result = [...items];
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
function pools(source, options) {
  var _a, _b, _c;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  const lessonId = (_b = options.lessonId) != null ? _b : source.lessonId;
  let vocab = flatten(source.vocab, sectionId);
  let grammar = flatten(source.grammar, sectionId);
  let kanji = flatten(source.kanji, sectionId);
  if (lessonId != null || Number(options.lessonCap) > 0) {
    const lessons = Object.entries((_c = source.minna) != null ? _c : {}).filter(([id]) => (lessonId != null ? String(lessonId) === id : Number(id) >= (Number(options.lessonStart) || 1) && Number(id) <= Number(options.lessonCap)) && (sectionId == null || String(sectionId) === id));
    vocab = lessons.flatMap(([, lesson]) => flatten(lesson == null ? void 0 : lesson.vocab));
    grammar = lessons.flatMap(([, lesson]) => {
      var _a2;
      return array((_a2 = lesson == null ? void 0 : lesson.grammarItems) != null ? _a2 : lesson == null ? void 0 : lesson.grammar).map((row) => ({
        ...row,
        content: row.content || [row.purpose, row.explanation].filter(Boolean).join("\n")
      }));
    });
    const characters = new Set(vocab.flatMap((row) => [...text(row.word)]));
    kanji = flatten(source.kanji).filter((row) => {
      var _a2;
      return characters.has(text((_a2 = row.kanji) != null ? _a2 : row.character));
    });
  }
  vocab = [...new Map(vocab.filter((row) => text(row.word) && text(row.meaning)).map((row) => [
    row.word,
    { ...row, itemKey: `v:${text(row.word)}`, kind: "vocab", word: text(row.word), meaning: text(row.meaning), reading: text(row.reading) }
  ])).values()];
  kanji = [...new Map(kanji.filter((row) => {
    var _a2;
    return text((_a2 = row.kanji) != null ? _a2 : row.character);
  }).map((row) => {
    var _a2, _b2, _c2;
    return [
      (_a2 = row.kanji) != null ? _a2 : row.character,
      {
        ...row,
        itemKey: `k:${text((_b2 = row.kanji) != null ? _b2 : row.character)}`,
        kind: "kanji",
        word: text((_c2 = row.kanji) != null ? _c2 : row.character),
        reading: text(row.reading || row.kun || row.on || row.title || row.meaning),
        sourceMeaning: text(row.meaning),
        meaning: text(row.title || row.meaning)
      }
    ];
  })).values()];
  return { vocab, kanji, grammar: grammar.filter((row) => text(row.title)) };
}
function question(item, candidates, random, readKanji = false) {
  const answer = readKanji ? item.reading : item.meaning;
  if (!text(answer)) return null;
  const seen = /* @__PURE__ */ new Set([key(answer)]);
  const alternatives = new Set(array(item.altMeanings).map(key));
  const wrongs = [];
  for (const candidate of shuffle(candidates, random)) {
    const value = readKanji ? candidate.reading : candidate.meaning;
    if (!text(value) || candidate.word === item.word || seen.has(key(value)) || alternatives.has(key(value))) continue;
    seen.add(key(value));
    wrongs.push(value);
    if (wrongs.length === 3) break;
  }
  if (!wrongs.length) return null;
  const choices = shuffle([answer, ...wrongs], random);
  return {
    itemKey: item.itemKey,
    kind: item.kind,
    word: item.word,
    reading: item.reading,
    prompt: item.word,
    meaning: item.meaning,
    answer,
    choices,
    correctIndex: choices.indexOf(answer)
  };
}
function grammarExamples(row, source) {
  return [...array(row._examples), ...array(row.examples), row.example].flatMap((raw) => {
    const parsed = parseExample(raw);
    if (!(parsed == null ? void 0 : parsed.jp)) return [];
    const support = makeJapaneseSupport(parsed.jp, source, {
      reading: (raw == null ? void 0 : raw.reading) || (raw == null ? void 0 : raw.hiragana),
      romaji: parsed.romaji,
      translation: parsed.vi
    });
    return support ? [{ text: support.speechText || parsed.jp, support }] : [];
  }).filter((entry, index, entries) => entries.findIndex((other) => other.text === entry.text) === index);
}
function studySupport(row, source) {
  return makeJapaneseSupport(row.word, source, { reading: row.reading, translation: row.meaning });
}
function passiveConfig(mode, source, options, random) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const { vocab, kanji, grammar } = pools(source, options);
  let items = shuffle(vocab, random).slice(0, 10);
  let lessonLabel = "";
  if (mode === "daily-challenge-cards") {
    const now = new Date((_a = options.nowMs) != null ? _a : Date.now());
    const day = Math.floor(now.getTime() / 864e5);
    const pick = (rows, seed) => rows.length ? rows[(day * 7 + seed) % rows.length] : null;
    const cards2 = [];
    for (const seed of [1, 29]) {
      const item2 = pick(kanji, seed);
      if (item2) cards2.push({
        front: item2.word,
        back: [text(item2.title), item2.sourceMeaning].filter(Boolean).join(" — "),
        type: "kanji",
        speak: item2.word,
        support: makeJapaneseSupport(item2.word, source, { reading: item2.reading, translation: false, speech: false }),
        answerSupport: studySupport(item2, source)
      });
    }
    for (const seed of [13, 41]) {
      const item2 = pick(vocab, seed);
      if (item2) cards2.push({
        front: item2.word,
        back: item2.meaning,
        backSubtitle: item2.reading,
        type: "vocab",
        speak: item2.word,
        support: makeJapaneseSupport(item2.word, source, { reading: item2.reading, translation: false, speech: false }),
        answerSupport: studySupport(item2, source)
      });
    }
    const item = pick(grammar, 53);
    if (item) cards2.push({ front: String((_b = item.id) != null ? _b : item.title), back: text(item.title), type: "grammar", studyExamples: grammarExamples(item, source), support: {}, answerSupport: {} });
    const completionKey = `n4-dc-${day}`;
    const studyDateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    return {
      mode,
      passive: true,
      cards: cards2,
      completionKey,
      studyDateKey,
      completedToday: options.completedToday === true,
      unavailable: !cards2.length
    };
  }
  const lessons = Object.entries((_c = source.minna) != null ? _c : {}).filter(([id]) => {
    var _a2;
    const chosen = (_a2 = options.lessonId) != null ? _a2 : source.lessonId;
    if (chosen != null) return String(chosen) === id;
    return !(Number(options.lessonCap) > 0) || Number(id) >= (Number(options.lessonStart) || 1) && Number(id) <= Number(options.lessonCap);
  });
  if (mode === "reading-speed") {
    const minnaExamples = lessons.flatMap(([, lesson]) => array(lesson.vocab).map((row) => text(row.example))).filter((value) => value.length > 3);
    const sentences = [...vocab.map((row) => text(row.example)).filter((value) => value.length > 3), ...minnaExamples];
    const sentenceSupports = Object.fromEntries(sentences.map((sentence) => {
      const parsed = parseExample(sentence);
      return [sentence, makeJapaneseSupport(parsed == null ? void 0 : parsed.jp, source, { romaji: parsed == null ? void 0 : parsed.romaji, translation: parsed == null ? void 0 : parsed.vi }) || {}];
    }));
    return { mode, passive: true, sentences, sentenceSupports, intervalMs: 3e3, unavailable: !sentences.length };
  }
  if (mode === "minna-lesson-cards") {
    const chosen = lessons[Math.min(lessons.length - 1, Math.max(0, Math.floor(random() * lessons.length)))];
    const data = chosen == null ? void 0 : chosen[1];
    const rows = array((_e = (_d = data == null ? void 0 : data.vocabulary) != null ? _d : data == null ? void 0 : data.vocab) != null ? _e : data == null ? void 0 : data.entries);
    items = shuffle(rows, random).slice(0, 10).map((row) => ({
      word: text(row.word || row.japanese || row.jp),
      reading: text(row.reading || row.kana),
      meaning: text(row.meaning || row.vietnamese || row.vi)
    }));
    lessonLabel = chosen ? `Bài ${chosen[0]}` : "";
  }
  if (mode === "context-cards") items = shuffle(vocab.filter((row) => row.example), random).slice(0, 10);
  if (mode === "error-focused-cards") {
    const states = (_h = (_g = (_f = options.learningState) == null ? void 0 : _f.srs) != null ? _g : options.srs) != null ? _h : {};
    const errors = Object.entries(states).filter(([id, state]) => !/^(?:k|kanji|g|grammar):/.test(id) && Number(state == null ? void 0 : state.wrong) > 0).sort(([, left], [, right]) => Number(right.wrong) - Number(left.wrong)).slice(0, 10);
    items = errors.map(([id]) => vocab.find((row) => row.word === id.replace(/^(?:v|vocab):/, ""))).filter(Boolean);
    if (!items.length) items = shuffle(vocab, random).slice(0, 5);
  }
  let cards;
  if (mode === "conversation-cards") cards = shuffle(CONVERSATIONS, random).map(([front, back, backSubtitle, translation]) => ({ front, back, backSubtitle, speak: back, answerSupport: makeJapaneseSupport(back, source, { reading: backSubtitle, translation }) }));
  else if (mode === "kanji-component-cards") cards = shuffle(kanji, random).slice(0, 10).map((row) => ({
    front: row.word,
    subtitle: text(row.title || row.meaning),
    back: [row.on && `音 ${row.on}`, row.kun && `訓 ${row.kun}`, row.strokes && `${row.strokes} nét`].filter(Boolean).join("\n"),
    speak: row.word,
    revealed: true,
    answerSupport: makeJapaneseSupport(row.word, source, { reading: row.reading, translation: row.meaning || row.title })
  }));
  else if (mode === "grammar-pattern-cards") cards = shuffle(grammar, random).slice(0, 10).map((row) => {
    var _a2;
    return {
      front: text(row.title),
      subtitle: `Mẫu ${(_a2 = row.id) != null ? _a2 : ""}`,
      back: text(row.content).replaceAll("\\n", "\n"),
      studyExamples: grammarExamples(row, source),
      support: {},
      answerSupport: {}
    };
  });
  else cards = items.filter((row) => row.word && row.meaning).map((row) => {
    const answerSupport = makeJapaneseSupport(row.word, source, { reading: row.reading, translation: row.meaning });
    if (mode === "reverse-cards") return {
      answerSupport,
      front: row.meaning,
      subtitle: "Tiếng Nhật là gì?",
      back: row.word,
      backSubtitle: row.reading,
      speak: row.word
    };
    if (mode === "audio-first-cards") return {
      answerSupport,
      front: "Nghe và đoán nghĩa trước khi lật thẻ",
      back: row.word,
      backSubtitle: row.reading,
      extra: [row.meaning, row.example].filter(Boolean).join("\n"),
      speak: row.word,
      autoSpeak: true
    };
    if (mode === "context-cards") return {
      front: text(row.example),
      focus: row.word,
      subtitle: "Từ gạch chân nghĩa là gì?",
      back: row.word,
      backSubtitle: row.reading,
      extra: row.meaning,
      speak: text(row.example).split("/")[0].trim()
    };
    if (mode === "shadowing-cards") return {
      answerSupport,
      front: row.word,
      subtitle: row.reading,
      back: row.meaning,
      speak: row.word,
      revealed: true
    };
    return {
      answerSupport,
      front: row.word,
      subtitle: row.reading,
      back: row.meaning,
      extra: mode === "error-focused-cards" ? text(row.example) : "",
      speak: row.word,
      autoSpeak: mode === "timed-cards"
    };
  });
  return {
    mode,
    passive: true,
    cards,
    lessonLabel,
    autoRevealSeconds: mode === "timed-cards" ? 5 : 0,
    autoAdvanceSeconds: mode === "shadowing-cards" ? 3 : 0,
    unavailable: !cards.length
  };
}
function buildLegacyGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f;
  if (!MODES.has(mode)) return null;
  const random = (_a = options.random) != null ? _a : Math.random;
  if (PASSIVE_LEGACY_MODES.includes(mode)) return passiveConfig(mode, source, options, random);
  const day = Math.max(0, Math.floor(Number((_b = options.nowMs) != null ? _b : Date.now()) / 864e5));
  if (mode === "daily-listening") {
    const passage = LISTENING[(day % LISTENING.length + LISTENING.length) % LISTENING.length];
    return { mode, transcript: passage.text, transcriptSupport: passage.transcriptSupport, questions: passage.questions.map((row, index) => {
      const choices = shuffle(row.choices, random);
      return { ...row, choices, kind: "listening", itemKey: "", questionId: `q${index}`, correctIndex: choices.indexOf(row.answer) };
    }), unavailable: false };
  }
  const { vocab, grammar, kanji } = pools(source, options);
  let selected;
  if (mode === "weak-drill") {
    const srs = (_e = (_d = (_c = options.learningState) == null ? void 0 : _c.srs) != null ? _d : options.srs) != null ? _e : {};
    const mistakes = /* @__PURE__ */ new Map();
    for (const [id, state] of Object.entries(srs)) {
      if (/^(?:k|kanji|g|grammar):/.test(id)) continue;
      const word = id.replace(/^(?:v|vocab):/, "");
      if (Number(state == null ? void 0 : state.wrong) > 0) mistakes.set(word, Math.max((_f = mistakes.get(word)) != null ? _f : 0, Number(state.wrong)));
    }
    selected = vocab.filter((row) => mistakes.has(row.word)).sort((a, b) => mistakes.get(b.word) - mistakes.get(a.word)).slice(0, 10);
    if (!selected.length) selected = shuffle(vocab, random).slice(0, 5);
    const questions2 = selected.map((item) => question(item, vocab, random)).filter(Boolean);
    return { mode, questions: questions2, unavailable: !questions2.length };
  }
  if (mode === "daily-mini-lesson") {
    if (vocab.length < 3 || !grammar.length) return { mode, questions: [], unavailable: true };
    const cards = [0, 100, 200].map((offset) => vocab[(day + offset) % vocab.length]);
    const lesson = grammar[(day + 50) % grammar.length];
    const quiz = question(cards[0], vocab, random);
    return {
      mode,
      cards: cards.map((row) => ({ word: row.word, reading: row.reading, meaning: row.meaning, support: studySupport(row, source) || {} })),
      grammar: { title: lesson.title, studyExamples: grammarExamples(lesson, source), content: text(lesson.content).split("\n").slice(0, 3).join("\n") },
      questions: quiz ? [quiz] : [],
      unavailable: !quiz
    };
  }
  if (vocab.length < 5 || kanji.length < 5) return { mode, questions: [], unavailable: true };
  const vocabQuestions = shuffle(vocab, random).slice(0, 5).map((item) => question(item, vocab, random));
  const kanjiQuestions = shuffle(kanji, random).slice(0, 5).map((item) => question(item, kanji, random, true));
  const questions = shuffle([...vocabQuestions, ...kanjiQuestions].filter(Boolean), random);
  return { mode, questions, unavailable: questions.length !== 10 };
}
export {
  PASSIVE_LEGACY_MODES,
  buildLegacyGameConfig
};
