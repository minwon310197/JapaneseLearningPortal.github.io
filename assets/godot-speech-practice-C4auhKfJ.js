import listeningData from "./scripts-n4-BIClvD9t.js";
import { a_ as normalizeAnswerText } from "./index-CuFKGxhw.js";
import { D as DIALOGUE_SCENARIOS, g as getDialoguePracticeLevel } from "./godot-learning-DsGi2WWr.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./japanese-learning-support-B9mdRpg-.js";
import "./keys-PeIzGTeo.js";
function toHiragana(str) {
  if (!str) return "";
  let out = "";
  for (const ch of str) {
    const code = ch.codePointAt(0);
    if (code >= 12449 && code <= 12534) {
      out += String.fromCodePoint(code - 96);
    } else {
      out += ch;
    }
  }
  return out;
}
function expandChoonpu(str) {
  if (!str) return "";
  let out = "";
  for (const ch of str) {
    if (ch === "ー" || ch === "―" || ch === "‐" || ch === "–") {
      continue;
    }
    out += ch;
  }
  return out;
}
function normalizeForMatch(value, opts = {}) {
  const {
    fold = true,
    // katakana → hiragana
    dropChoon = true,
    // drop ー long-mark
    collapseSokuon = false
    // collapse small-tsu っ (aggressive)
  } = opts;
  if (value == null) return "";
  let s = normalizeAnswerText(String(value));
  if (fold) s = toHiragana(s);
  if (dropChoon) s = expandChoonpu(s);
  if (collapseSokuon) s = s.replace(/っ/g, "");
  s = s.replace(/[\u200B-\u200D\uFEFF\u00A0]/g, "");
  s = s.replace(/[。、．，.,!?！？]+$/g, "");
  return s.trim();
}
const MAX_ALTERNATIVES = 5;
const MAX_TRANSCRIPT_LENGTH = 160;
const JAPANESE = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
const KANA = /^[ぁ-ゖー]+$/u;
const rows = (value) => Array.isArray(value) ? value : [];
const clean = (value) => typeof value === "string" ? value.trim() : "";
const normalizedSpeech = (value) => normalizeForMatch(value, { dropChoon: false }).replace(/[\s\p{P}]/gu, "");
const SPEECH_SPELLINGS = {
  初めまして: "はじめまして",
  私は: "わたしは",
  宜しく: "よろしく",
  お願いします: "おねがいします",
  済みません: "すみません",
  下さい: "ください",
  良かった: "よかった",
  分かり: "わかり",
  有り難う: "ありがとう",
  有難う: "ありがとう"
};
const SPEECH_SPELLING_PATTERN = new RegExp(Object.keys(SPEECH_SPELLINGS).join("|"), "gu");
const speechMatchKey = (value) => normalizedSpeech(value).replace(SPEECH_SPELLING_PATTERN, (spelling) => SPEECH_SPELLINGS[spelling]);
function speechCard(group, entry, index, isDialogue) {
  const prompt = clean(isDialogue ? entry == null ? void 0 : entry.jp : entry == null ? void 0 : entry.text);
  const phrase = normalizedSpeech(prompt);
  if (!JAPANESE.test(phrase) || phrase.length < 4 || phrase.length > 36) return null;
  const reading = clean(entry.reading || entry.hint);
  const kana = KANA.test(normalizedSpeech(reading)) ? reading : "";
  const translation = clean(entry.vi);
  return {
    id: `godot:listening:speech:${group.id}:${index}`,
    section: "listening",
    kind: "speech",
    prompt,
    context: translation || clean(group.topic || group.situation),
    hint: kana || (isDialogue ? clean(entry.romaji) : ""),
    audioText: prompt,
    feedbackItems: [{ text: prompt, reading: kana, romaji: clean(entry.romaji), translation }],
    answerLabel: prompt,
    acceptedAnswers: [prompt, kana, ...rows(entry.acceptedAnswers)].filter(Boolean),
    choices: []
  };
}
function buildGodotSpeechDeck(source = {}, {
  limit = 8,
  random = Math.random,
  recentKeys = [],
  lessonId
} = {}) {
  var _a, _b;
  if (limit <= 0) return [];
  const groups = [
    ...rows((_a = source.dialogues) != null ? _a : DIALOGUE_SCENARIOS).map((group) => ({ group, isDialogue: true })),
    ...rows((_b = source.listening) != null ? _b : listeningData.scripts).map((group) => ({ group, isDialogue: false }))
  ];
  const seen = /* @__PURE__ */ new Set();
  const deck = groups.flatMap(({ group, isDialogue }) => {
    if (!(group == null ? void 0 : group.id)) return [];
    if (lessonId != null && String(lessonId) !== String(group.id)) return [];
    const level = group.level || (isDialogue ? getDialoguePracticeLevel(group.id) : "N4");
    if (lessonId == null && level !== "N4") return [];
    return rows(isDialogue ? group.lines : group.turns).flatMap((entry, index) => {
      if (isDialogue && (entry == null ? void 0 : entry.role) !== "you") return [];
      const card = speechCard(group, entry, index, isDialogue);
      if (!card) return [];
      const key = normalizedSpeech(card.prompt);
      if (seen.has(key)) return [];
      seen.add(key);
      return [card];
    });
  });
  for (let index = deck.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [deck[index], deck[swap]] = [deck[swap], deck[index]];
  }
  const recent = new Set(recentKeys);
  return deck.sort((left, right) => Number(recent.has(left.id)) - Number(recent.has(right.id))).slice(0, limit);
}
function usableTranscripts(values) {
  return rows(values).slice(0, MAX_ALTERNATIVES).map(clean).filter((text) => text.length <= MAX_TRANSCRIPT_LENGTH && normalizedSpeech(text));
}
function gradeGodotSpeech(question, transcripts) {
  if ((question == null ? void 0 : question.kind) !== "speech") return null;
  const results = usableTranscripts(transcripts);
  if (!results.length) return null;
  const accepted = new Set(rows(question.acceptedAnswers).map(speechMatchKey).filter(Boolean));
  const matched = results.find((result) => accepted.has(speechMatchKey(result)));
  return { correct: Boolean(matched), transcript: matched || results[0] };
}
function buildGodotShadowingDeck(source = {}, limit = 10) {
  const vocab = rows(source.vocab).flatMap((section) => {
    var _a;
    return (_a = section.entries) != null ? _a : [section];
  });
  const kanji = rows(source.kanji).flatMap((section) => {
    var _a;
    return (_a = section.entries) != null ? _a : [section];
  }).map((entry) => ({ word: entry.kanji, meaning: entry.meaning || entry.title }));
  return [...vocab, ...kanji].filter((item) => (item.sentence || item.word) && item.meaning).slice(0, Math.min(10, limit)).map((item, index) => {
    const prompt = item.sentence || item.word;
    return {
      id: `godot:listening:shadowing:${index}`,
      section: "listening",
      kind: "speech",
      prompt,
      context: item.meaning,
      audioText: prompt,
      answerLabel: prompt,
      acceptedAnswers: [prompt],
      choices: [],
      feedbackItems: [{
        text: prompt,
        reading: item.sentence ? item.sentenceReading : item.reading,
        translation: item.sentence ? item.vi || item.exMeaning : item.meaning
      }]
    };
  });
}
function gradeGodotShadowing(question, transcripts) {
  if ((question == null ? void 0 : question.kind) !== "speech") return null;
  const [transcript] = usableTranscripts(transcripts);
  if (!transcript) return null;
  const spoken = transcript.replace(/\s+/g, "").toLowerCase();
  const model = question.prompt.replace(/\s+/g, "").toLowerCase();
  const matches = spoken.split("").filter((letter) => model.includes(letter)).length;
  const similarity = matches / Math.max(spoken.length, model.length);
  return { correct: similarity >= 0.5, transcript, similarity };
}
const ERROR_MESSAGES = {
  unsupported: "Tính năng luyện nói chưa được hỗ trợ trên trình duyệt này. Bạn có thể nghe mẫu rồi bỏ qua.",
  insecure: "Hãy mở trang qua HTTPS để dùng micro.",
  "not-allowed": "Hãy cho phép trang dùng micro trong trình duyệt, rồi thử lại.",
  "service-not-allowed": "Trình duyệt chưa cho phép nhận dạng giọng nói. Bạn có thể thử lại hoặc bỏ qua.",
  "language-not-supported": "Trình duyệt chưa hỗ trợ nhận dạng tiếng Nhật. Bạn có thể nghe mẫu rồi bỏ qua.",
  "audio-capture": "Không dùng được micro. Hãy kiểm tra micro rồi thử lại.",
  "no-speech": "Chưa nghe thấy bạn nói. Hãy bấm micro và thử lại.",
  "no-match": "Chưa nhận dạng được lời nói. Hãy thử lại.",
  network: "Dịch vụ nhận dạng đang mất kết nối. Hãy kiểm tra mạng rồi thử lại.",
  timeout: "Micro đã hết thời gian chờ. Bạn có thể thử lại.",
  unavailable: "Chưa thể bật nhận dạng giọng nói. Bạn có thể thử lại hoặc bỏ qua."
};
function createGodotSpeechRecognizer(browser, {
  onListening,
  onResult,
  onError,
  timeoutMs = 2e4
} = {}) {
  const Recognition = (browser == null ? void 0 : browser.SpeechRecognition) || (browser == null ? void 0 : browser.webkitSpeechRecognition);
  const supported = (browser == null ? void 0 : browser.isSecureContext) !== false && typeof Recognition === "function";
  let active;
  const report = (code) => {
    const known = Object.hasOwn(ERROR_MESSAGES, code) ? code : "unavailable";
    onError == null ? void 0 : onError({ code: known, message: ERROR_MESSAGES[known] });
  };
  function clear(attempt, abort) {
    if (attempt !== active) return false;
    active = void 0;
    clearTimeout(attempt.timer);
    const { recognition } = attempt;
    recognition.onstart = null;
    recognition.onresult = null;
    recognition.onnomatch = null;
    recognition.onerror = null;
    recognition.onend = null;
    if (abort) {
      try {
        recognition.abort();
      } catch (e) {
      }
    }
    return true;
  }
  function start() {
    if (active) return false;
    if (!supported) {
      report((browser == null ? void 0 : browser.isSecureContext) === false ? "insecure" : "unsupported");
      return false;
    }
    try {
      const recognition = new Recognition();
      recognition.lang = "ja-JP";
      recognition.interimResults = false;
      recognition.maxAlternatives = MAX_ALTERNATIVES;
      recognition.continuous = false;
      const attempt = { recognition, timer: setTimeout(() => {
        if (clear(attempt, true)) report("timeout");
      }, timeoutMs) };
      active = attempt;
      recognition.onstart = () => {
        if (active === attempt) onListening == null ? void 0 : onListening();
      };
      recognition.onresult = (event) => {
        var _a, _b;
        const result = (_b = event.results) == null ? void 0 : _b[(_a = event.resultIndex) != null ? _a : 0];
        if ((result == null ? void 0 : result.isFinal) !== true) return;
        const transcripts = usableTranscripts(Array.from(result, (alternative) => alternative.transcript));
        if (!clear(attempt, true)) return;
        if (transcripts.length) onResult == null ? void 0 : onResult(transcripts);
        else report("no-match");
      };
      recognition.onnomatch = () => {
        if (clear(attempt, true)) report("no-match");
      };
      recognition.onerror = (event) => {
        if (clear(attempt, true)) report(event.error);
      };
      recognition.onend = () => {
        if (clear(attempt, false)) report("no-speech");
      };
      recognition.start();
      return true;
    } catch (error) {
      if (active) clear(active, true);
      report((error == null ? void 0 : error.name) === "SecurityError" || (error == null ? void 0 : error.name) === "NotAllowedError" ? "not-allowed" : "unavailable");
      return false;
    }
  }
  function cancel() {
    if (active) clear(active, true);
  }
  return { supported, start, cancel };
}
export {
  buildGodotShadowingDeck,
  buildGodotSpeechDeck,
  createGodotSpeechRecognizer,
  gradeGodotShadowing,
  gradeGodotSpeech
};
