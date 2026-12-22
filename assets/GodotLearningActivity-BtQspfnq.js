const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./godot-kanji-writing-D6wSbb9q.js","./vendor-runtime-BbOs9S9B.js","./lesson-filter-BzrbyAO4.js","./index-P-cT01tG.js","./vendor-react-DMamQVB4.js","./vendor-supabase-WVQeR_KI.js","./vendor-router-Cim16nvG.js","./vendor-icons-D18u9Vg3.js","./index-DaoL8tyb.css","./adapter-DMEltKlp.js","./keys-DbCTVqVi.js","./godot-speech-practice-DS9kEws7.js","./scripts-n4-BIClvD9t.js","./godot-learning--raUD6Mj.js","./japanese-learning-support-0bgeY49-.js","./godot-learning-WXTMm15a.css","./godot-jlpt-exam-jCT-7E8H.js","./jlpt-n4-mock-01-DMMn0rQX.js","./reading-passages-xkpPU3Mh.js","./godot-native-core-decks-Y5-ljo3u.js","./verbs-CUJHn3ld.js","./godot-learning-questions-BuLX2vul.js","./godot-teahouse-bank-DoJ9Kn9h.js","./vocab-extra-content-1GCIjnL-.js","./godot-minna-puzzles-CeNdOUP8.js","./particle-questions-CMIqOCrj.js","./godot-native-game-decks-O7Z4bI61.js","./story-scenarios-DNrL9fkM.js","./boss-encounter-data-BN04GeS7.js","./godot-study-decks-CaL1SXup.js","./adjectives-sWhkbitY.js","./conjugation-engine-D_y89Uls.js","./daily-practice-selection-sqHM0S3M.js","./godot-study-dictation-DdrItCKu.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { R as React, j as jsxRuntimeExports, r as reactExports } from "./vendor-react-DMamQVB4.js";
import { cH as SUBJECT_ARCADE_GAMES, g as getTrainerModeLabel, ca as subjectArcadePath, c9 as SUBJECT_ARCADE_LABELS, a as useN5Only, d as useAppStore, c as useLearningStore, ad as isN5Only, b as useDataStore, cI as prepareGodotPracticeProgress, cJ as getGodotPracticeProgressSnapshot, cK as readGodotPracticeProgress, bs as reduceMotion, bt as createFeedback, b0 as speakLongText, cL as recordGodotPracticeProgress, bD as normalizeSrsEntry, ai as srs, cM as GODOT_PRACTICE_RESET_EVENT, cN as isGodotPracticeStorageKey, br as isMuted } from "./index-P-cT01tG.js";
import { m as makeJapaneseSupport, f as usePlayerDialog, u as useGamePlayerFocus, G as GamePlayerLoading, k as readEngineProgress, a as isN5StudyActivityAvailable, g as getN5PracticeSource, P as PlayerFullscreen, h as GamePlayerNotice, b as getN5PracticeOptions, w as withGodotQuestionSupport, j as GAME_BOOT_TIMEOUT, n as resolveGodotQuestionAudio, l as isN5PracticeGameAvailable } from "./godot-learning--raUD6Mj.js";
import { p as prepareGameAssets, g as getLearningFrameUrl, r as retryPendingGameAssets } from "./godot-learning-web-BzJvmUXR.js";
import { selectMinnaPuzzleLesson, updateMinnaPuzzleMistakes } from "./godot-minna-puzzles-CeNdOUP8.js";
import { P as Play } from "./vendor-icons-D18u9Vg3.js";
import { L as Link, e as LocationContext } from "./vendor-router-Cim16nvG.js";
const clean = (value) => typeof value === "string" ? value.trim() : "";
const japanese = (value) => /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(value) && !/\p{Script=Latin}/u.test(value);
function makeLessonFeedbackSupport(question, feedback, source) {
  var _a, _b, _c, _d, _e, _f;
  if (["sentence", "memory", "match"].includes(question.kind) && !feedback.correct) return [];
  const candidates = [];
  const add = (text, options = {}) => {
    if (clean(text) && japanese(text) && !/[＿_□→+=]/u.test(text)) candidates.push({ text: clean(text), ...options });
  };
  for (const item of question.feedbackItems || []) add(item.text, item);
  if (["memory", "match"].includes(question.kind)) {
    if (feedback.correct) (_a = question.targets) == null ? void 0 : _a.forEach((target, index) => {
      var _a2, _b2;
      return add(target, { translation: (_b2 = question.choices) == null ? void 0 : _b2[(_a2 = question.correctOrder) == null ? void 0 : _a2[index]] });
    });
  } else if (question.kind === "sentence") {
    if (feedback.correct) add((_b = question.correctOrder) == null ? void 0 : _b.map((index) => question.choices[index]).join(""), {
      translation: (_c = question.support) == null ? void 0 : _c.translation,
      reading: (_d = question.support) == null ? void 0 : _d.hiragana
    });
  } else {
    if (!((_e = question.feedbackItems) == null ? void 0 : _e.length)) add(question.audioText);
    add(question.cardText, { reading: question.cardReading });
    add(question.context);
    add(question.prompt, {
      reading: question.reading,
      romaji: question.romaji,
      translation: clean(question.answerLabel) && !japanese(question.answerLabel) ? question.answerLabel : void 0
    });
    add(feedback.expectedText || question.answerLabel);
    if (Number.isInteger(question.correctIndex)) add((_f = question.choices) == null ? void 0 : _f[question.correctIndex]);
    add(question.glyph);
    add(question.model);
  }
  for (const line of clean(question.explanation).split("\n")) {
    const [jp, vi] = line.split(/\s+—\s+/u);
    if (vi) add(jp, { translation: vi });
  }
  const entries = /* @__PURE__ */ new Map();
  for (const candidate of candidates) {
    const support = makeJapaneseSupport(candidate.text, source, candidate);
    if (!support) continue;
    const key = candidate.text.normalize("NFKC").replace(/\s/gu, "");
    const prior = entries.get(key);
    entries.set(key, { text: candidate.text, ...support, ...prior });
  }
  return [...entries.values()];
}
function publicLessonFeedbackSupport(entries) {
  return entries.map(({ text, hiragana, romaji, translation, speechText }) => ({
    text,
    ...hiragana ? { hiragana } : {},
    ...romaji ? { romaji } : {},
    ...translation ? { translation } : {},
    hasSpeech: Boolean(speechText)
  }));
}
const GODOT_STUDY_SKILLS = Object.freeze([
  { section: "vocab", label: "Từ vựng", detail: "Nhớ nghĩa và cách đọc", mode: "recall", mark: "語" },
  { section: "kanji", label: "Kanji", detail: "Nhận chữ và âm đọc", mode: "recall", mark: "字" },
  { section: "grammar", label: "Ngữ pháp", detail: "Hiểu mẫu câu N4", mode: "choice", mark: "文" },
  { section: "reading", label: "Đọc hiểu", detail: "Đọc đoạn và tìm ý", mode: "choice", mark: "読" },
  { section: "listening", label: "Nghe hiểu", detail: "Nghe rồi chọn đáp án", mode: "choice", mark: "聞" },
  { section: "minna", label: "Minna", detail: "Ôn theo bài đang học", mode: "choice", mark: "み" }
]);
const GODOT_STUDY_TITLES = Object.freeze({
  daily: "Lượt luyện hôm nay",
  minna: "Ôn bài Minna",
  vocab: "Luyện từ vựng",
  kanji: "Luyện kanji",
  grammar: "Luyện ngữ pháp",
  reading: "Luyện đọc hiểu",
  listening: "Luyện nghe hiểu",
  conjugation: "Luyện chia thể",
  jlpt: "Luyện câu hỏi JLPT N4"
});
const TRAINER_SECTIONS = {
  "daily-practice": "daily",
  "vocab-dojo": "vocab",
  "kanji-academy": "kanji",
  "grammar-arena": "grammar",
  "particle-dojo": "grammar",
  "conjugation-dojo": "conjugation",
  "minna-lessons": "minna",
  "reading-room": "reading",
  "listening-lab": "listening",
  "jlpt-mock": "jlpt"
};
const DAILY_MODES = { today: "daily", review: "due", "weak-points": "mistakes", bookmarks: "recall" };
const EXAM_CATEGORIES = { "vocab-section": "vocab", "grammar-section": "grammar", "reading-section": "reading", "listening-section": "listening" };
const TRAINER_LAUNCH_LABELS = {
  writing: "Viết theo nét",
  speech: "Nói qua mic",
  exam: "Thi thử trong Godot",
  recall: "Luyện thẻ nhớ",
  dictation: "Luyện chính tả",
  input: "Gõ đáp án"
};
const TRAINER_MINI_GAMES = {
  "mind-tricks": { memory: "memory", "kanji-parts": "forge", "audio-memory": "radio" }
};
const TRAINER_THEMES = {
  "daily-practice": "market",
  "vocab-dojo": "market",
  "kanji-academy": "ink",
  "grammar-arena": "sentence-repair",
  "particle-dojo": "teahouse",
  "conjugation-dojo": "verb-ladder",
  "listening-lab": "sound-pair",
  "reading-room": "rail",
  "minna-lessons": "rail",
  "mind-tricks": "orchard",
  "adventure-arena": "kanji-duel",
  "boss-battle": "kanji-duel",
  "story-mode": "teahouse"
};
const GAME_TRAINERS = {
  "mind-tricks": "vocab",
  "adventure-arena": "vocab",
  "boss-battle": "kanji",
  "story-mode": "reading"
};
function getGodotStudyTitle({ section, mode, title }) {
  if (title) return title;
  if (mode === "writing") return "Viết Kanji theo nét";
  if (mode === "speech") return "Luyện nói tiếng Nhật";
  if (mode === "exam") return "Thi thử JLPT N4";
  if (mode === "dictation") return "Chính tả tiếng Nhật";
  if (mode === "particle") return "Luyện trợ từ";
  if (mode === "due") return "Ôn mục đến hạn";
  if (mode === "mistakes") return "Ôn câu hay sai";
  if (mode === "recall" && section === "vocab") return "Thẻ nhớ từ vựng";
  if (mode === "recall" && section === "kanji") return "Thẻ nhớ Kanji";
  if (mode === "recall") return "Luyện bằng thẻ nhớ";
  if (mode === "puzzle") return section === "grammar" ? "Xếp câu tiếng Nhật" : "Ghép từ và xếp câu";
  return GODOT_STUDY_TITLES[section];
}
function getTrainerGodotStudy(trainerId, trainerMode = "") {
  var _a, _b;
  const arcadeGame = SUBJECT_ARCADE_GAMES.find((game) => game.trainerId === trainerId && game.trainerMode === trainerMode);
  if (arcadeGame) return { gameId: arcadeGame.id };
  const gameId = (_a = TRAINER_MINI_GAMES[trainerId]) == null ? void 0 : _a[trainerMode];
  if (gameId) return { gameId };
  if (trainerId === "puzzle-world" && ["hangman", "wordsearch", "crossword"].includes(trainerMode)) {
    return {
      activity: { trainerId, trainerMode, section: "vocab", mode: "input", deck: "wordPuzzle", theme: "kana-build", title: getTrainerModeLabel(trainerMode) },
      label: "Chơi ngay"
    };
  }
  if (trainerId === "puzzle-world" && trainerMode === "speed-type" || trainerId === "adventure-arena" && trainerMode === "ninja-typing") {
    return { activity: { trainerId, trainerMode, section: "vocab", mode: "input", theme: "kana-build", title: "Gõ cách đọc" }, label: "Gõ cách đọc" };
  }
  if (Object.hasOwn(GAME_TRAINERS, trainerId)) {
    return {
      activity: { trainerId, trainerMode, section: GAME_TRAINERS[trainerId], mode: "choice", deck: "game", theme: TRAINER_THEMES[trainerId], title: getTrainerModeLabel(trainerMode) },
      label: "Chơi ngay"
    };
  }
  const section = TRAINER_SECTIONS[trainerId];
  if (!section) return null;
  const activity = { trainerId, trainerMode, section, mode: "choice", deck: "core", theme: TRAINER_THEMES[trainerId] };
  if (section === "daily") {
    activity.mode = DAILY_MODES[trainerMode] || "daily";
  } else if (section === "jlpt") {
    activity.mode = "exam";
    activity.category = EXAM_CATEGORIES[trainerMode];
  } else if (trainerId === "particle-dojo" || trainerMode === "particles") {
    activity.mode = trainerMode === "sentence-build" ? "puzzle" : "particle";
  } else if (trainerMode === "flashcard") {
    activity.mode = "recall";
  } else if (["scramble", "match", "match-drag"].includes(trainerMode)) {
    activity.mode = "puzzle";
  } else if (trainerMode === "dictation" || section === "vocab" && trainerMode === "listening") {
    activity.mode = "dictation";
  } else if (section === "conjugation") {
    if (trainerMode.endsWith("-fill")) activity.mode = "input";
    if (trainerMode.startsWith("verb-")) activity.category = "verb";
    if (trainerMode.startsWith("adj-")) activity.category = "adjective";
    if (trainerMode === "volitional-drill") activity.form = "volitional";
  } else if (section === "kanji" && trainerMode === "writing") {
    activity.mode = "writing";
    activity.theme = void 0;
  } else if (section === "listening" && ["speech", "shadowing"].includes(trainerMode)) {
    activity.mode = "speech";
  } else if (section === "kanji" && ["reading", "on-kun"].includes(trainerMode)) {
    activity.mode = "input";
  } else if (section === "vocab" && trainerMode === "fill-blank") {
    activity.mode = "input";
    activity.category = "cloze";
  } else if (section === "minna") {
    if (["vocab", "grammar"].includes(trainerMode)) {
      activity.category = trainerMode;
      activity.mode = "recall";
    }
    if (trainerMode === "quiz") activity.category = "vocab";
    activity.recordLessonQuiz = ["quiz", "combined-quiz"].includes(trainerMode);
  }
  const label = (_b = TRAINER_LAUNCH_LABELS[activity.mode]) != null ? _b : getGodotStudyTitle(activity);
  return { activity, label };
}
function createGodotExamAttempt(exam, scoreExam, onFinish, {
  now = Date.now,
  monotonic = () => performance.now()
} = {}) {
  const questionMap = new Map(exam.questions.map((question) => [question.id, question]));
  const selections = /* @__PURE__ */ new Map();
  const durationMs = exam.durationSeconds * 1e3;
  let startedAt;
  let startedMonotonic;
  let timer;
  let closed = false;
  const elapsed = () => Math.max(0, now() - startedAt, monotonic() - startedMonotonic);
  function checkDeadline() {
    if (closed || startedAt === void 0) return false;
    const remaining = durationMs - elapsed();
    if (remaining <= 0) {
      submit();
      return false;
    }
    clearTimeout(timer);
    timer = setTimeout(checkDeadline, remaining);
    return true;
  }
  function submit({ reportedTimeout = false } = {}) {
    if (closed || startedAt === void 0) return false;
    const elapsedMs = elapsed();
    if (reportedTimeout && elapsedMs < durationMs) return false;
    dispose();
    onFinish(scoreExam(exam, selections, { startedAt, submittedAt: startedAt + elapsedMs }));
    return true;
  }
  function dispose() {
    closed = true;
    clearTimeout(timer);
  }
  return {
    start() {
      if (closed) return null;
      if (startedAt === void 0) {
        startedAt = now();
        startedMonotonic = monotonic();
        checkDeadline();
      }
      return startedAt + durationMs;
    },
    answer(questionId, optionIndex) {
      if (!checkDeadline()) return false;
      const question = questionMap.get(questionId);
      if (!question || !Number.isInteger(optionIndex) || optionIndex < -1 || optionIndex >= question.choices.length) return false;
      selections.set(questionId, optionIndex);
      return true;
    },
    checkDeadline,
    submit,
    dispose
  };
}
function createGodotStrokeAttempt(gradeStroke) {
  const progress = /* @__PURE__ */ new Map();
  return {
    stroke(question, index, points) {
      var _a;
      if (!Number.isInteger(index) || !Array.isArray(points)) return null;
      const current = (_a = progress.get(question.id)) != null ? _a : { index: 0, missed: false };
      if (current.completed || index !== current.index || index >= question.strokePaths.length) return null;
      const correct = gradeStroke(question.strokePaths[index], points);
      if (correct) current.index += 1;
      else current.missed = true;
      progress.set(question.id, current);
      return { strokeIndex: index, correct };
    },
    answer(question, { skipped }) {
      var _a;
      const current = (_a = progress.get(question.id)) != null ? _a : { index: 0, missed: false };
      if (current.completed || skipped !== true && current.index !== question.strokePaths.length) return null;
      current.completed = true;
      progress.set(question.id, current);
      const correct = skipped !== true;
      return { correct, firstTry: correct && !current.missed, skipped: !correct };
    }
  };
}
function mountGodotSpeechBridge(child, { sessionId, createRecognizer, canListen, beforeListen, post }) {
  let active = null;
  let recognized = null;
  let disposed = false;
  const status = (state, fields) => {
    if (active && !disposed && canListen(active.questionId)) {
      post({ type: "n4-learning:speech-status", ...active, state, ...fields });
    }
  };
  const recognizer = createRecognizer(child, {
    onListening: () => status("listening"),
    onResult(transcripts) {
      if (!active || disposed || !canListen(active.questionId)) return;
      recognized = { ...active, transcripts };
      status("result");
      active = null;
    },
    onError({ message }) {
      status("error", { message });
      active = null;
    }
  });
  function cancel() {
    active = null;
    recognized = null;
    recognizer.cancel();
  }
  function start(requestSession, questionId, speechAttempt) {
    var _a;
    if (disposed || requestSession !== sessionId || active || !canListen(questionId) || !Number.isSafeInteger(speechAttempt) || speechAttempt < 1) return false;
    if (((_a = child.navigator.userActivation) == null ? void 0 : _a.isActive) === false) {
      post({ type: "n4-learning:speech-status", questionId, speechAttempt, state: "error", message: "Nhấn nút mic để bắt đầu nói." });
      return false;
    }
    active = { questionId, speechAttempt };
    recognized = null;
    beforeListen();
    return recognizer.start();
  }
  child.n4LearningSpeechStart = start;
  child.n4LearningSpeechCancel = cancel;
  return {
    cancel,
    takeResult(questionId, speechAttempt) {
      if (!recognized || recognized.questionId !== questionId || recognized.speechAttempt !== speechAttempt) return null;
      const { transcripts } = recognized;
      recognized = null;
      return transcripts;
    },
    dispose() {
      disposed = true;
      cancel();
      try {
        if (child.n4LearningSpeechStart === start) delete child.n4LearningSpeechStart;
        if (child.n4LearningSpeechCancel === cancel) delete child.n4LearningSpeechCancel;
      } catch (e) {
      }
    }
  };
}
const __vite_glob_0_0 = "" + new URL("adventure-arena-R-ZFASH1.webp", import.meta.url).href;
const __vite_glob_0_1 = "" + new URL("boss-battle-B5X5B0PJ.webp", import.meta.url).href;
const __vite_glob_0_2 = "" + new URL("conjugation-dojo-BHynX8zP.webp", import.meta.url).href;
const __vite_glob_0_3 = "" + new URL("convo-order-ujwnLsNF.webp", import.meta.url).href;
const __vite_glob_0_4 = "" + new URL("daily-practice-BfblPbMZ.webp", import.meta.url).href;
const __vite_glob_0_5 = "" + new URL("forge-CoWqFE7W.webp", import.meta.url).href;
const __vite_glob_0_6 = "" + new URL("gate-DJluQ91d.webp", import.meta.url).href;
const __vite_glob_0_7 = "" + new URL("grammar-arena-DdV3r1Mj.webp", import.meta.url).href;
const __vite_glob_0_8 = "" + new URL("ink-DC2Pl090.webp", import.meta.url).href;
const __vite_glob_0_9 = "" + new URL("jlpt-mock-DVWPHzzJ.webp", import.meta.url).href;
const __vite_glob_0_10 = "" + new URL("kana-build-cxyegjb8.webp", import.meta.url).href;
const __vite_glob_0_11 = "" + new URL("kanji-academy-CHmvCEQs.webp", import.meta.url).href;
const __vite_glob_0_12 = "" + new URL("kanji-duel-D9Bq0sHH.webp", import.meta.url).href;
const __vite_glob_0_13 = "" + new URL("kotoba-evening-garden-VrsF_gVQ.webp", import.meta.url).href;
const __vite_glob_0_14 = "" + new URL("lantern-match-frames-D-Van3iB.webp", import.meta.url).href;
const __vite_glob_0_15 = "" + new URL("listening-lab-vXF0EeGH.webp", import.meta.url).href;
const __vite_glob_0_16 = "" + new URL("market-BsH6t9s0.webp", import.meta.url).href;
const __vite_glob_0_17 = "" + new URL("memory-BUC9QE6A.webp", import.meta.url).href;
const __vite_glob_0_18 = "" + new URL("mind-tricks-CDfA8Jnd.webp", import.meta.url).href;
const __vite_glob_0_19 = "" + new URL("minna-lessons-D8QJ5nNT.webp", import.meta.url).href;
const __vite_glob_0_20 = "" + new URL("orchard-BX07eP6b.webp", import.meta.url).href;
const __vite_glob_0_21 = "" + new URL("particle-dojo-DrjAIjpL.webp", import.meta.url).href;
const __vite_glob_0_22 = "" + new URL("puzzle-world-B2pGPzMD.webp", import.meta.url).href;
const __vite_glob_0_23 = "" + new URL("radio-BH4pTdQ2.webp", import.meta.url).href;
const __vite_glob_0_24 = "" + new URL("rail-BbBEmjq7.webp", import.meta.url).href;
const __vite_glob_0_25 = "" + new URL("reading-room-COqCh7S7.webp", import.meta.url).href;
const __vite_glob_0_26 = "" + new URL("sentence-repair-BBKjiMq_.webp", import.meta.url).href;
const __vite_glob_0_27 = "" + new URL("sort-post-CGIN1CfF.webp", import.meta.url).href;
const __vite_glob_0_28 = "" + new URL("sound-pair-C8YGIeRp.webp", import.meta.url).href;
const __vite_glob_0_29 = "" + new URL("story-mode-BetRA8Ps.webp", import.meta.url).href;
const __vite_glob_0_30 = "" + new URL("teahouse-BRFDR3kx.webp", import.meta.url).href;
const __vite_glob_0_31 = "" + new URL("trans-intrans-CaZNf1sz.webp", import.meta.url).href;
const __vite_glob_0_32 = "" + new URL("verb-ladder-DOYslzzr.webp", import.meta.url).href;
const __vite_glob_0_33 = "" + new URL("vocab-dojo-Mfpgk8sg.webp", import.meta.url).href;
const thumbnails = /* @__PURE__ */ Object.assign({ "../../../../godot/learning/art/practice/adventure-arena.webp": __vite_glob_0_0, "../../../../godot/learning/art/practice/boss-battle.webp": __vite_glob_0_1, "../../../../godot/learning/art/practice/conjugation-dojo.webp": __vite_glob_0_2, "../../../../godot/learning/art/practice/convo-order.webp": __vite_glob_0_3, "../../../../godot/learning/art/practice/daily-practice.webp": __vite_glob_0_4, "../../../../godot/learning/art/practice/forge.webp": __vite_glob_0_5, "../../../../godot/learning/art/practice/gate.webp": __vite_glob_0_6, "../../../../godot/learning/art/practice/grammar-arena.webp": __vite_glob_0_7, "../../../../godot/learning/art/practice/ink.webp": __vite_glob_0_8, "../../../../godot/learning/art/practice/jlpt-mock.webp": __vite_glob_0_9, "../../../../godot/learning/art/practice/kana-build.webp": __vite_glob_0_10, "../../../../godot/learning/art/practice/kanji-academy.webp": __vite_glob_0_11, "../../../../godot/learning/art/practice/kanji-duel.webp": __vite_glob_0_12, "../../../../godot/learning/art/practice/kotoba-evening-garden.webp": __vite_glob_0_13, "../../../../godot/learning/art/practice/lantern-match-frames.webp": __vite_glob_0_14, "../../../../godot/learning/art/practice/listening-lab.webp": __vite_glob_0_15, "../../../../godot/learning/art/practice/market.webp": __vite_glob_0_16, "../../../../godot/learning/art/practice/memory.webp": __vite_glob_0_17, "../../../../godot/learning/art/practice/mind-tricks.webp": __vite_glob_0_18, "../../../../godot/learning/art/practice/minna-lessons.webp": __vite_glob_0_19, "../../../../godot/learning/art/practice/orchard.webp": __vite_glob_0_20, "../../../../godot/learning/art/practice/particle-dojo.webp": __vite_glob_0_21, "../../../../godot/learning/art/practice/puzzle-world.webp": __vite_glob_0_22, "../../../../godot/learning/art/practice/radio.webp": __vite_glob_0_23, "../../../../godot/learning/art/practice/rail.webp": __vite_glob_0_24, "../../../../godot/learning/art/practice/reading-room.webp": __vite_glob_0_25, "../../../../godot/learning/art/practice/sentence-repair.webp": __vite_glob_0_26, "../../../../godot/learning/art/practice/sort-post.webp": __vite_glob_0_27, "../../../../godot/learning/art/practice/sound-pair.webp": __vite_glob_0_28, "../../../../godot/learning/art/practice/story-mode.webp": __vite_glob_0_29, "../../../../godot/learning/art/practice/teahouse.webp": __vite_glob_0_30, "../../../../godot/learning/art/practice/trans-intrans.webp": __vite_glob_0_31, "../../../../godot/learning/art/practice/verb-ladder.webp": __vite_glob_0_32, "../../../../godot/learning/art/practice/vocab-dojo.webp": __vite_glob_0_33 });
const ART = Object.fromEntries(Object.entries(thumbnails).map(([path, url]) => [path.split("/").pop().slice(0, -5), url]));
function previewFor(to) {
  const [, section, subject, mode] = to.split("/");
  if (section === "content") return ART["minna-lessons"];
  if (mode === "visual-grid") return ART["mind-tricks"];
  return ART[mode] || ART[subject];
}
function PracticeCardContent({ title, detail, meta, image, mark, previewRoute }) {
  const [broken, setBroken] = React.useState(null);
  const src = image || previewRoute && previewFor(previewRoute) || ART[{ "み": "minna-lessons", "字": "ink", "聞": "listening-lab", N4: "jlpt-mock" }[mark]];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    src && broken !== src ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, onError: () => setBroken(src), alt: "", width: "300", height: "300", loading: "lazy", decoding: "async" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-practice-card__art", "aria-hidden": "true", children: mark || /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 32 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-subject-arcade__copy", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: detail }),
      meta && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: meta })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-subject-arcade__play", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 15 }) })
  ] });
}
function PracticeAccessCard({ to, title, detail, meta, mark }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, className: "n4-subject-arcade__card n4-practice-access-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeCardContent, { image: previewFor(to), ...{ title, detail, meta, mark } }) });
}
function ArcadeCard({ game: { id, title, detail, board }, status, onPlay, unified }) {
  const n5Only = useN5Only();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      className: `n4-subject-arcade__card${["memory", "radio", "forge"].includes(id) ? ` n4-practice-game--${id}` : ""}`,
      "data-arcade-game": ["memory", "radio", "forge"].includes(id) ? void 0 : id,
      "data-mini-game": ["memory", "radio", "forge"].includes(id) ? id : void 0,
      "aria-label": title,
      disabled: Boolean(status),
      onClick: (event) => {
        prepareGameAssets("study");
        onPlay(id, event.currentTarget);
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeCardContent, { title, detail, image: ART[id], meta: unified ? `${n5Only ? "N5" : "N5 và N4"} · Gợi ý ${board ? "5" : "3"} phút` : void 0 })
    }
  );
}
function SubjectArcadeShelf({ games, headingId, domain, lessonId, status, onPlay, children, standalone = false, unified = false, entries }) {
  if (unified) return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    status && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-subject-arcade__status", role: "status", children: status }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-practice-grid", children: [
      games.map((game) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArcadeCard, { game, headingId, status, onPlay, unified: true }, game.id)),
      entries
    ] }),
    children
  ] });
  if (standalone) return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-subject-arcade n4-subject-arcade--single", "aria-label": "Trò chơi Godot", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArcadeCard, { game: games[0], headingId, status, onPlay }),
    children
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-subject-arcade", "aria-labelledby": headingId, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-subject-arcade__header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: headingId, children: lessonId ? `Game Minna · Bài ${lessonId}` : "Game tiếng Nhật" }),
      lessonId && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/content/minna/${lessonId}`, children: [
        "Về bài ",
        lessonId
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "n4-subject-arcade__nav", "aria-label": "Chủ đề game", children: [
      [void 0, "Tất cả", subjectArcadePath("all")],
      ...Object.entries(SUBJECT_ARCADE_LABELS).map(([id, label]) => [id, label, subjectArcadePath(id)])
    ].map(([id, label, to]) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, "aria-current": domain === id && !lessonId ? "page" : void 0, children: label }, label)) }),
    status && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-subject-arcade__status", role: "status", children: status }),
    Object.entries(SUBJECT_ARCADE_LABELS).map(([section, label]) => {
      const group = games.filter((game) => game.section === section);
      if (!group.length) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-subject-arcade__group", "data-subject": section, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-subject-arcade__cards", children: group.map((game) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArcadeCard, { game, headingId, status, onPlay }, game.id)) })
      ] }, section);
    }),
    children
  ] });
}
const PRACTICE_SYNC_WAIT_MS = 1200;
const LISTENING_AUDIO_TIMEOUT_MS = 6e3;
const IDLE_FRAME_MS = 45e3;
const SPECIAL_DECK_LOADERS = {
  writing: () => __vitePreload(() => import("./godot-kanji-writing-D6wSbb9q.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]) : void 0, import.meta.url),
  speech: () => __vitePreload(() => import("./godot-speech-practice-DS9kEws7.js"), true ? __vite__mapDeps([11,12,3,4,5,1,6,7,8,13,14,10,15]) : void 0, import.meta.url),
  exam: () => __vitePreload(() => import("./godot-jlpt-exam-jCT-7E8H.js"), true ? __vite__mapDeps([16,12,17,18]) : void 0, import.meta.url)
};
const TRAINER_DECK_LOADERS = {
  core: () => __vitePreload(() => import("./godot-native-core-decks-Y5-ljo3u.js"), true ? __vite__mapDeps([19,3,4,5,1,6,7,8,13,14,10,15,20,2,21,12,9,22,23,24,25,18]) : void 0, import.meta.url),
  game: () => __vitePreload(() => import("./godot-native-game-decks-O7Z4bI61.js"), true ? __vite__mapDeps([26,3,4,5,1,6,7,8,27,28,21,13,14,10,15,12,9,22,20,23,24]) : void 0, import.meta.url),
  wordPuzzle: () => __vitePreload(() => import("./godot-native-word-puzzles-bjOrXWer.js"), true ? [] : void 0, import.meta.url)
};
function waitForPracticeProgress(owner) {
  if (!owner || owner === "guest") return void 0;
  let timeout;
  return Promise.race([
    Promise.resolve().then(() => prepareGodotPracticeProgress(owner)),
    new Promise((resolve) => {
      timeout = setTimeout(resolve, PRACTICE_SYNC_WAIT_MS);
    })
  ]).catch(() => {
  }).finally(() => clearTimeout(timeout));
}
const PRACTICE_GAMES = [
  { id: "memory", section: "vocab", title: "Hồ đèn Kotoba", detail: "Kéo dây sáng nối đèn Nhật với nghĩa Việt", action: "Nối đèn", mark: "あ", board: true, theme: "orchard" },
  { id: "radio", section: "listening", title: "Chuyến tàu âm thanh", detail: "Nghe câu · Xếp thẻ", action: "Lên tàu", mark: "♫", theme: "rail" },
  { id: "forge", section: "kanji", title: "Xưởng chữ Kanji", detail: "Ghép nét · Nhớ chữ", action: "Vào xưởng", mark: "字", theme: "ink" }
];
const ALL_PRACTICE_GAMES = [...PRACTICE_GAMES, ...SUBJECT_ARCADE_GAMES];
let nextSession = 0;
let discardIdleFrame;
function publicSupport(note) {
  if (!note) return {};
  const { hiragana, romaji, translation, speechText } = note;
  return { hiragana, romaji, translation, hasSpeech: Boolean(speechText) };
}
function publicQuestion({ id, prompt, choices, context, hint, audioText, autoAudio, allowRetry, dictationWord, kind, targets, model, stage, parts, variants, revealText, inputLabel, glyph, strokePaths, sectionLabel, cardText, cardReading, segments, wordPuzzle, art, support, targetSupport }, wireId = id, exam = false) {
  const content = { id: wireId, prompt, options: choices, context, hasAudio: Boolean(audioText) };
  if (exam) return { ...content, sectionLabel };
  return {
    ...content,
    ...autoAudio === true ? { autoAudio } : {},
    ...allowRetry === false ? { allowRetry } : {},
    ...dictationWord === true ? { dictationWord } : {},
    ...hint ? { hint } : {},
    ...support ? { support: publicSupport(support) } : {},
    ...Array.isArray(targetSupport) ? { targetSupport: targetSupport.map(publicSupport) } : {},
    ...kind ? { kind } : {},
    ...Array.isArray(targets) ? { targets } : {},
    ...model ? { model } : {},
    ...kind === "recall" ? { revealText } : {},
    ...kind === "input" ? { inputLabel } : {},
    ...kind === "stroke" ? { glyph, strokePaths } : {},
    ...sectionLabel ? { sectionLabel } : {},
    ...stage ? { stage } : {},
    ...Array.isArray(parts) ? { parts } : {},
    ...cardText ? { cardText } : {},
    ...cardReading ? { cardReading } : {},
    ...Array.isArray(segments) ? { segments } : {},
    ...wordPuzzle ? { wordPuzzle } : {},
    ...SUBJECT_ARCADE_GAMES.some((game) => game.id === art) ? { art } : {},
    ...variants ? { variants: variants.map((variant) => publicQuestion(variant, wireId)) } : {}
  };
}
function answerFeedback(board, data, markPuzzle, gradeInput) {
  if (board.kind === "input") {
    if (board.dictationWord && data.skipped === true) {
      return { correct: false, skipped: true, expectedText: board.answerLabel, explanation: board.explanation };
    }
    if (!gradeInput || typeof data.text !== "string" || data.text.length > 240 || !data.text.trim() || [...data.text].length > 120) return null;
    return {
      correct: gradeInput(board, data.text),
      expectedText: board.answerLabel || board.acceptedAnswers[0],
      explanation: board.explanation || ""
    };
  }
  if (board.kind && board.kind !== "recall" && board.kind !== "choice") return markPuzzle(board, data.order);
  if (!Number.isInteger(data.optionIndex) || data.optionIndex < 0 || data.optionIndex >= board.choices.length) return null;
  return {
    correct: data.optionIndex === board.correctIndex,
    correctIndex: board.correctIndex,
    explanation: [board.explanation, board.transcript].filter(Boolean).join("\n")
  };
}
function recordStudyAnswer(board, { correct }, { firstAttempt, assisted, corrected }) {
  var _a;
  if (assisted || !firstAttempt && !corrected) return;
  const learning = useLearningStore.getState();
  const mistakeKey = board.mistakeKey || (/^[vkg]:/.test(board.itemKey || "") ? board.itemKey : null);
  if (mistakeKey) {
    if (firstAttempt && !correct) learning.recordMistake(mistakeKey);
    if (firstAttempt && correct && board.mistakeKey) learning.resolveMistake(mistakeKey);
    if (corrected) learning.markMistakeCorrectedInSession(mistakeKey);
  }
  if (firstAttempt && board.reviewKey && ((_a = learning.srs) == null ? void 0 : _a[board.reviewKey]) != null) {
    const entry = normalizeSrsEntry(learning.srs[board.reviewKey]);
    if (entry.dueAt <= Date.now()) {
      learning.updateSrs(board.reviewKey, correct ? entry.level + 1 : 0);
      try {
        srs.recordReview({ itemKey: board.itemKey || board.reviewKey, quality: correct ? 2 : 0 });
      } catch (e) {
      }
    }
  }
}
function visiblePracticeKeys(board) {
  var _a, _b;
  return board.kind === "memory" ? (_a = board.targetKeys) != null ? _a : [] : (_b = board.contentKeys) != null ? _b : [];
}
function studyOwner(userId) {
  return userId ? `user:${userId}` : "guest";
}
function useActivityScope(...parts) {
  var _a;
  const owner = useAppStore((state) => {
    var _a2;
    return studyOwner((_a2 = state.user) == null ? void 0 : _a2.id);
  });
  const generation = useLearningStore((state) => {
    var _a2;
    return (_a2 = state.resetGeneration) != null ? _a2 : 0;
  });
  const location = (_a = reactExports.useContext(LocationContext)) == null ? void 0 : _a.location;
  return JSON.stringify([owner, generation, location == null ? void 0 : location.pathname, location == null ? void 0 : location.search, ...parts]);
}
function useActivitySelection(scope, keepOpen = false) {
  const [selection, setSelection] = reactExports.useState(null);
  if (selection && selection.scope !== scope) {
    setSelection(keepOpen && selection.active ? { ...selection, scope } : null);
  }
  return {
    selection: (selection == null ? void 0 : selection.scope) === scope ? selection : null,
    open: (value) => setSelection({ value, scope, active: true }),
    close: () => setSelection((previous) => previous && { ...previous, active: false })
  };
}
function GodotRound({ frame, boot, url, frameActive, onPhase, title, questions: rawQuestions, studySource, arcade, presentation, studyPresentation, theme, initialLevel = 0, owner, practiceGeneration, learningGeneration, markPuzzle, gradeInput, special, onComplete, onExamStart, onExamComplete, onRetry, onClose }) {
  const [sessionId] = reactExports.useState(() => `study-${++nextSession}`);
  const [status, setStatus] = reactExports.useState("loading");
  const [fallback, setFallback] = reactExports.useState(null);
  const [audioFallback, setAudioFallback] = reactExports.useState(null);
  const [speechUnavailable, setSpeechUnavailable] = reactExports.useState(false);
  const examMode = Boolean(special == null ? void 0 : special.exam);
  const [roundOwner] = reactExports.useState(owner);
  const progress = reactExports.useRef({
    index: 0,
    level: initialLevel,
    nextLevel: initialLevel,
    answers: /* @__PURE__ */ new Map(),
    solved: /* @__PURE__ */ new Set(),
    pairs: /* @__PURE__ */ new Map(),
    attemptedBoards: /* @__PURE__ */ new Map(),
    assisted: /* @__PURE__ */ new Set(),
    finished: false,
    assistedFirst: /* @__PURE__ */ new Set(),
    skippedFirst: /* @__PURE__ */ new Set(),
    heard: /* @__PURE__ */ new Set(),
    journal: { missedKeys: /* @__PURE__ */ new Set(), assistedKeys: /* @__PURE__ */ new Set() }
  });
  const onCompleteRef = reactExports.useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onExamRef = reactExports.useRef(null);
  onExamRef.current = { onExamStart, onExamComplete };
  const onCloseRef = reactExports.useRef(onClose);
  onCloseRef.current = onClose;
  reactExports.useEffect(() => {
    const supportSource = studySource ? { ...useDataStore.getState(), ...studySource } : useDataStore.getState();
    const effects = createFeedback(frame);
    const supportOptions = { presentation: presentation || (arcade ? "arcade" : "study"), theme };
    const questions = examMode ? rawQuestions : rawQuestions.map((question) => withGodotQuestionSupport(question, supportSource, supportOptions));
    let ready = false;
    let initialized = false;
    let reusable = false;
    let closed = false;
    let audioRequest = 0;
    let audioStartTimer;
    let speech;
    let mic;
    const feedbackNotes = /* @__PURE__ */ new Map();
    let examQuestion = questions[0];
    const strokes = (special == null ? void 0 : special.gradeStroke) ? createGodotStrokeAttempt(special.gradeStroke) : null;
    const activeScope = () => {
      var _a;
      return !closed && frameActive.current && roundOwner === studyOwner((_a = useAppStore.getState().user) == null ? void 0 : _a.id) && learningGeneration === (useLearningStore.getState().resetGeneration || 0);
    };
    const stopRoundSpeech = () => {
      clearTimeout(audioStartTimer);
      if (speech == null ? void 0 : speech.isActive()) speech.cancel();
      speech = void 0;
    };
    const post = (message) => {
      var _a, _b;
      return (_b = (_a = frame.current) == null ? void 0 : _a.contentWindow) == null ? void 0 : _b.postMessage({ sessionId, ...message }, url.origin);
    };
    const wireIds = new Map(questions.map((question, index) => [
      question.id,
      examMode ? `${sessionId}:exam:${index + 1}` : question.kind === "input" ? `${sessionId}:input:${index + 1}` : question.id
    ]));
    const wireQuestions = examMode ? new Map(questions.map((question) => [wireIds.get(question.id), question])) : null;
    const exam = examMode ? createGodotExamAttempt(special.exam, special.scoreExam, (result) => {
      if (!activeScope()) return;
      progress.current.finished = true;
      audioRequest += 1;
      stopRoundSpeech();
      if (result.timedOut) post({ type: "n4-learning:exam-expired" });
      setAudioFallback(null);
      setStatus("complete");
      onPhase("idle");
      onExamRef.current.onExamComplete(result);
    }) : null;
    const persist = (patch) => {
      if (presentation && roundOwner) recordGodotPracticeProgress(roundOwner, presentation, patch, practiceGeneration);
    };
    const markSeen = () => {
      var _a, _b;
      const round = progress.current;
      const question = questions[round.index];
      persist({ seenKeys: visiblePracticeKeys((_b = (_a = question.variants) == null ? void 0 : _a[round.level]) != null ? _b : question) });
    };
    const grammarQuiz = !examMode && !presentation && !arcade && questions.every((question) => question.section === "grammar" && (!question.kind || question.kind === "choice") && !question.variants);
    const fail = () => {
      if (closed) return;
      if (grammarQuiz && !ready) {
        clearTimeout(timeout);
        window.removeEventListener("message", receive);
        ready = true;
        onPhase("fallback");
        setFallback({ dispatch: handleRound, index: 0, feedback: null });
        return;
      }
      effects.cancel();
      closed = true;
      clearTimeout(timeout);
      stopRoundSpeech();
      mic == null ? void 0 : mic.dispose();
      exam == null ? void 0 : exam.dispose();
      setStatus("error");
      onPhase("error");
    };
    let timeout;
    let lastLoaded = 0;
    const waitForBoot = () => {
      clearTimeout(timeout);
      timeout = setTimeout(fail, grammarQuiz ? 15e3 : GAME_BOOT_TIMEOUT);
    };
    waitForBoot();
    const startRound = () => {
      ready = true;
      clearTimeout(timeout);
      setStatus("ready");
      onPhase("ready");
      markSeen();
    };
    const playAudio = (board) => {
      const request = ++audioRequest;
      const listening = presentation === "sound-pair";
      const animateAudio = listening || theme === "sound-pair";
      let started = false;
      let settled = false;
      setAudioFallback(null);
      setSpeechUnavailable(false);
      stopRoundSpeech();
      mic == null ? void 0 : mic.cancel();
      const currentRequest = () => activeScope() && request === audioRequest && !settled;
      const reportAudio = (playing, heard) => {
        if (heard) progress.current.heard.add(board.id);
        post({ type: "n4-learning:audio-status", questionId: wireIds.get(board.id), playing, heard });
      };
      const showFallback = () => {
        if (!currentRequest()) return;
        settled = true;
        if (listening) stopRoundSpeech();
        if (animateAudio) reportAudio(false, listening);
        if (examMode) {
          setAudioFallback("Chưa phát được bài nghe. Hãy bật âm thanh và thử nghe lại.");
        } else if (board.kind === "speech") {
          setAudioFallback("Chưa phát được câu mẫu. Bạn vẫn có thể đọc câu và bật mic.");
        } else {
          progress.current.assisted.add(board.id);
          setAudioFallback(board.transcript || board.audioText);
        }
      };
      if (isMuted()) {
        showFallback();
        return;
      }
      try {
        speech = speakLongText(resolveGodotQuestionAudio(board, studySource), {
          rejectOnError: true,
          onStart: animateAudio ? () => {
            if (!currentRequest()) return;
            started = true;
            reportAudio(true, false);
          } : void 0
        });
        if (listening) audioStartTimer = setTimeout(showFallback, LISTENING_AUDIO_TIMEOUT_MS);
        if (animateAudio) {
          speech.promise.then(() => {
            if (!currentRequest()) return;
            if (listening && !started) {
              showFallback();
              return;
            }
            settled = true;
            clearTimeout(audioStartTimer);
            reportAudio(false, listening);
          }, showFallback);
        } else speech.promise.catch(showFallback);
      } catch (e) {
        showFallback();
      }
    };
    const playQuestionSpeech = (text) => {
      const request = ++audioRequest;
      stopRoundSpeech();
      setAudioFallback(null);
      setSpeechUnavailable(false);
      const unavailable = () => {
        if (activeScope() && request === audioRequest) setSpeechUnavailable(true);
      };
      if (isMuted()) {
        unavailable();
        return;
      }
      try {
        speech = speakLongText(text, { rejectOnError: true });
        speech.promise.catch(unavailable);
      } catch (e) {
        unavailable();
      }
    };
    const receive = ({ origin, source, data }) => {
      var _a, _b, _c, _d;
      if (origin !== url.origin || !source || source !== ((_a = frame.current) == null ? void 0 : _a.contentWindow) || !data || !activeScope()) return;
      if (data.type === "n4-engine:progress") {
        const value = readEngineProgress(data);
        if (!initialized && value && value.loaded > lastLoaded) {
          lastLoaded = value.loaded;
          waitForBoot();
        }
        return;
      }
      if (data.type === "n4-learning:error") {
        fail();
        return;
      }
      if (data.type === "n4-learning:ready") {
        if (initialized) return;
        initialized = true;
        reusable = data.reusable === true;
        if (special == null ? void 0 : special.createRecognizer) {
          mic = mountGodotSpeechBridge(source, {
            sessionId,
            createRecognizer: special.createRecognizer,
            post,
            canListen: (questionId) => {
              var _a2;
              return activeScope() && ((_a2 = frame.current) == null ? void 0 : _a2.contentWindow) === source && !progress.current.finished && wireIds.get(questions[progress.current.index].id) === questionId;
            },
            beforeListen: () => {
              audioRequest += 1;
              stopRoundSpeech();
              setAudioFallback(null);
            }
          });
        }
        const deadlineAt = exam == null ? void 0 : exam.start();
        if (exam) onExamRef.current.onExamStart();
        post({
          type: "n4-learning:init",
          ...reusable ? { reusable: true } : {},
          title,
          presentation: examMode ? "exam" : presentation || studyPresentation || (arcade ? "arcade" : "study"),
          ...theme && !examMode ? { theme } : {},
          ...presentation ? { initialLevel } : {},
          ...examMode ? { deadlineAt } : {},
          reduceMotion: reduceMotion(),
          touchInput: (_d = (_c = (_b = window.matchMedia) == null ? void 0 : _b.call(window, "(pointer: coarse)")) == null ? void 0 : _c.matches) != null ? _d : false,
          questions: questions.map((question) => publicQuestion(question, wireIds.get(question.id), examMode))
        });
        if (reusable) {
          clearTimeout(timeout);
          timeout = setTimeout(fail, 8e3);
        } else startRound();
        return;
      }
      if (data.type === "n4-learning:session-ready") {
        if (initialized && !ready && data.sessionId === sessionId) startRound();
        return;
      }
      handleRound(data);
    };
    const handleRound = (data) => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const round = progress.current;
      if (!activeScope() || !ready || data.sessionId !== sessionId || round.finished) return;
      if (data.type === "n4-learning:tap") {
        effects.cue("tap");
        return;
      }
      if (data.type === "n4-learning:close") {
        onCloseRef.current();
        return;
      }
      if (exam) {
        if (!exam.checkDeadline()) return;
        if (data.type === "n4-learning:exam-submit") {
          exam.submit({ reportedTimeout: data.timeout === true });
          return;
        }
        const question2 = wireQuestions.get(data.questionId);
        if (!question2) return;
        if (data.type === "n4-learning:advance") {
          examQuestion = question2;
          audioRequest += 1;
          stopRoundSpeech();
          setAudioFallback(null);
        } else if (question2 === examQuestion) {
          if (data.type === "n4-learning:exam-answer") exam.answer(question2.id, data.optionIndex);
          if (data.type === "n4-learning:audio" && question2.audioText) playAudio(question2);
        }
        return;
      }
      if (data.type === "n4-learning:finish") {
        if (round.answers.size !== questions.length) return;
        round.finished = true;
        audioRequest += 1;
        stopRoundSpeech();
        mic == null ? void 0 : mic.cancel();
        setAudioFallback(null);
        setStatus("complete");
        onPhase("idle");
        const misses = questions.filter(({ id }) => round.answers.get(id) === false && !round.skippedFirst.has(id));
        const completed = presentation ? misses.map((question2) => {
          var _a2;
          return (_a2 = round.attemptedBoards.get(question2.id)) != null ? _a2 : question2;
        }) : misses;
        const scored = gradeInput || special || presentation === "sound-pair" ? questions.filter(({ id }) => !round.assistedFirst.has(id) && !round.skippedFirst.has(id)) : questions;
        const correctCount = scored.filter(({ id }) => round.answers.get(id)).length;
        onCompleteRef.current(completed, round.solved.size, { correctCount, questionCount: scored.length, skippedCount: round.skippedFirst.size });
        return;
      }
      const current = questions[round.index];
      const next = round.answers.has(current.id) && questions[round.index + 1];
      const question = data.questionId === wireIds.get(current.id) ? current : next && wireIds.get(next.id) === data.questionId ? next : null;
      if (!question) return;
      const board = (_b = (_a = question.variants) == null ? void 0 : _a[round.level]) != null ? _b : question;
      if (data.type === "n4-learning:stroke") {
        if (!strokes || board.kind !== "stroke" || question !== current || round.answers.has(question.id)) return;
        const feedback2 = strokes.stroke(board, data.strokeIndex, data.points);
        if (feedback2) post({ type: "n4-learning:stroke-feedback", questionId: wireIds.get(question.id), ...feedback2 });
        return;
      }
      if (data.type === "n4-learning:pair") {
        if (question !== current || board.kind !== "memory" || round.answers.has(question.id)) return;
        const { targetIndex, optionIndex } = data;
        if (!Number.isInteger(targetIndex) || targetIndex < 0 || targetIndex >= board.targets.length || !Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= board.choices.length) return;
        let pairs2 = round.pairs.get(question.id);
        if (!pairs2) {
          pairs2 = { targets: /* @__PURE__ */ new Map(), options: /* @__PURE__ */ new Set(), missed: false, missedTargets: /* @__PURE__ */ new Set() };
          round.pairs.set(question.id, pairs2);
        }
        if (pairs2.targets.has(targetIndex) || pairs2.options.has(optionIndex)) return;
        if (data.assisted === true) round.assisted.add(question.id);
        const correct = board.correctOrder[targetIndex] === optionIndex;
        const targetKey = (_c = board.targetKeys) == null ? void 0 : _c[targetIndex];
        if (correct) {
          pairs2.targets.set(targetIndex, optionIndex);
          pairs2.options.add(optionIndex);
          if (targetKey && !pairs2.missedTargets.has(targetIndex) && data.assisted !== true && !round.assisted.has(question.id)) {
            persist({ correctKeys: [targetKey] });
          }
        } else {
          pairs2.missed = true;
          if (!pairs2.missedTargets.has(targetIndex)) {
            pairs2.missedTargets.add(targetIndex);
            if (targetKey) persist({ wrongKeys: [targetKey] });
          }
        }
        effects.cue(correct ? "correct" : "wrong");
        post({ type: "n4-learning:pair-feedback", questionId: question.id, targetIndex, optionIndex, correct });
        return;
      }
      if (data.type === "n4-learning:advance" && question === next) {
        round.index += 1;
        round.level = round.nextLevel;
        markSeen();
        audioRequest += 1;
        stopRoundSpeech();
        mic == null ? void 0 : mic.cancel();
        setAudioFallback(null);
        setSpeechUnavailable(false);
        return;
      }
      if (data.type === "n4-learning:feedback-speech") {
        if (question !== current || !round.answers.has(question.id) || !Number.isInteger(data.noteIndex)) return;
        const note = (_d = feedbackNotes.get(question.id)) == null ? void 0 : _d[data.noteIndex];
        if (note == null ? void 0 : note.speechText) playQuestionSpeech(note.hiragana || note.speechText);
        return;
      }
      if (data.type === "n4-learning:question-speech" && question === current && !examMode && !board.audioText) {
        const index = data.targetIndex;
        const note = index === void 0 ? board.support : Number.isInteger(index) && index >= 0 && index < ((_e = board.targets) == null ? void 0 : _e.length) ? (_f = board.targetSupport) == null ? void 0 : _f[index] : null;
        if (!(note == null ? void 0 : note.speechText)) return;
        if (!round.answers.has(question.id)) round.assisted.add(question.id);
        playQuestionSpeech(note.hiragana || note.speechText);
        return;
      }
      if (data.type === "n4-learning:audio" && board.audioText) {
        if (question.variants && question !== current) return;
        if (question === next) {
          round.index += 1;
          markSeen();
        }
        playAudio(board);
        return;
      }
      if (data.type !== "n4-learning:answer") return;
      if (presentation === "sound-pair" && board.audioText && !round.heard.has(board.id)) return;
      if (question.variants && question !== current) return;
      const pairs = round.pairs.get(question.id);
      if (board.kind === "memory" && (question !== current || (pairs == null ? void 0 : pairs.targets.size) !== board.targets.length)) return;
      let feedback;
      if (board.kind === "speech" || board.kind === "stroke") {
        if (question !== current) return;
        if (board.kind === "stroke") feedback = strokes == null ? void 0 : strokes.answer(board, data);
        else if (data.skipped === true) feedback = { correct: false, skipped: true };
        else feedback = special == null ? void 0 : special.gradeSpeech(board, mic == null ? void 0 : mic.takeResult(wireIds.get(question.id), data.speechAttempt));
      } else {
        feedback = answerFeedback(board, data, markPuzzle, gradeInput);
      }
      if (!feedback) return;
      if (board.kind === "memory" && !feedback.correct) return;
      if (question === next) {
        round.index += 1;
        markSeen();
      }
      audioRequest += 1;
      stopRoundSpeech();
      mic == null ? void 0 : mic.cancel();
      setAudioFallback(null);
      setSpeechUnavailable(false);
      const firstAttempt = !round.answers.has(question.id);
      const corrected = !firstAttempt && feedback.correct && !round.solved.has(question.id);
      if (board.dictationWord ? feedback.skipped : data.assisted === true) round.assisted.add(question.id);
      const assisted = round.assisted.has(question.id);
      if (firstAttempt) {
        if (assisted) round.assistedFirst.add(question.id);
        if (feedback.skipped) round.skippedFirst.add(question.id);
        round.answers.set(question.id, ((_g = feedback.firstTry) != null ? _g : feedback.correct) && !(pairs == null ? void 0 : pairs.missed));
        if (presentation) {
          const attemptedBoard = { ...board };
          delete attemptedBoard.variants;
          round.attemptedBoards.set(question.id, attemptedBoard);
        }
      }
      if (feedback.correct) round.solved.add(question.id);
      if (presentation && board.kind !== "memory" && firstAttempt) {
        if (!feedback.correct) persist({ wrongKeys: visiblePracticeKeys(board) });
        else if (!assisted) persist({ correctKeys: visiblePracticeKeys(board) });
      }
      if (question.variants && firstAttempt && round.answers.get(question.id) && !assisted) {
        round.nextLevel = Math.min(round.level + 1, question.variants.length - 1);
        if (round.nextLevel > round.level) persist({ level: round.nextLevel });
      }
      if (board.mistakeKeys) {
        updateMinnaPuzzleMistakes(useLearningStore.getState(), board, feedback, firstAttempt, assisted, round.journal);
      }
      if ((gradeInput || strokes) && !board.mistakeKeys && !feedback.skipped) {
        recordStudyAnswer(board, { correct: (_h = feedback.firstTry) != null ? _h : feedback.correct }, { firstAttempt, assisted, corrected });
      }
      if (!feedback.skipped && board.kind !== "memory") effects.cue(feedback.correct ? "correct" : "wrong");
      const notes = makeLessonFeedbackSupport(board, feedback, supportSource);
      feedbackNotes.set(question.id, notes);
      post({
        type: "n4-learning:feedback",
        questionId: wireIds.get(question.id),
        ...feedback,
        ...notes.length ? { feedbackSupport: publicLessonFeedbackSupport(notes) } : {},
        ...board.kind === "memory" ? { firstTry: round.answers.get(question.id) } : {},
        ...Array.isArray(board.parts) && feedback.correct && typeof board.glyph === "string" ? { glyph: board.glyph } : {},
        ...question.variants ? { nextLevel: round.nextLevel } : {}
      });
      return feedback;
    };
    window.addEventListener("message", receive);
    if (exam) document.addEventListener("visibilitychange", exam.checkDeadline);
    if (boot.current) receive(boot.current);
    return () => {
      effects.cancel();
      closed = true;
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      if (exam) document.removeEventListener("visibilitychange", exam.checkDeadline);
      stopRoundSpeech();
      mic == null ? void 0 : mic.dispose();
      exam == null ? void 0 : exam.dispose();
      if (reusable) post({ type: "n4-learning:release" });
    };
  }, [arcade, boot, examMode, frame, frameActive, gradeInput, initialLevel, learningGeneration, markPuzzle, onPhase, practiceGeneration, presentation, rawQuestions, roundOwner, sessionId, special, studyPresentation, studySource, theme, title, url]);
  if (fallback && status !== "complete") {
    const { index, feedback, dispatch } = fallback;
    const question = rawQuestions[index];
    const next = rawQuestions[index + 1];
    const answer = (optionIndex) => {
      const result = dispatch({ type: "n4-learning:answer", sessionId, questionId: question.id, optionIndex });
      if (result) setFallback({ ...fallback, feedback: result });
    };
    const advance = () => {
      if (!next) return dispatch({ type: "n4-learning:finish", sessionId });
      dispatch({ type: "n4-learning:advance", sessionId, questionId: next.id });
      setFallback({ dispatch, index: index + 1, feedback: null });
    };
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result n4-grammar-fallback", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Câu ",
        index + 1,
        "/",
        rawQuestions.length,
        " · Chọn đáp án đúng"
      ] }),
      question.context && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: question.context }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { lang: "ja", children: question.prompt }),
      question.choices.map((choice, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", disabled: !!feedback, onClick: () => answer(i), children: choice }, i)),
      feedback && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { role: "status", children: [
          feedback.correct ? "Chính xác!" : "Đáp án đúng là",
          " ",
          question.choices[feedback.correctIndex]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary", onClick: advance, children: next ? "Câu tiếp theo" : "Xem kết quả" })
      ] })
    ] }, question.id);
  }
  if (status === "error") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(GamePlayerNotice, { message: "Không thể mở bài luyện tương tác. Kiểm tra kết nối rồi thử lại.", onRetry });
  }
  if (status === "complete") return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    speechUnavailable && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice n4-godot-learning__audio-notice", role: "status", children: "Chưa phát được tiếng Nhật. Hãy bật âm thanh và thử lại." }),
    audioFallback && (examMode || (special == null ? void 0 : special.createRecognizer)) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice n4-godot-learning__audio-notice", role: "status", children: audioFallback }),
    audioFallback && !examMode && !(special == null ? void 0 : special.createRecognizer) && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-learning__notice n4-godot-learning__audio-fallback", open: ["radio", "sound-pair"].includes(presentation) || void 0, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Không phát được âm thanh. Xem lời thoại" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "ja", children: audioFallback })
    ] })
  ] });
}
function GodotExamResult({ result, questions, onReplay, action }) {
  const minutes = Math.floor(result.elapsedSeconds / 60);
  const seconds = String(result.elapsedSeconds % 60).padStart(2, "0");
  const questionById = new Map(questions.map((question) => [question.id, question]));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result n4-godot-exam-result", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Kết quả thi thử" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result-score", role: "status", children: [
      result.timedOut && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Đã hết giờ và nộp bài." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Đúng ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
          result.correctCount,
          "/",
          result.questionCount
        ] }),
        " câu."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Đã trả lời ",
        result.answeredCount,
        " câu · Bỏ trống ",
        result.questionCount - result.answeredCount,
        " câu · ",
        minutes,
        ":",
        seconds
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "n4-godot-exam-result__sections", children: result.sections.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: section.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { children: [
        section.correctCount,
        "/",
        section.total
      ] })
    ] }, section.id)) }),
    result.items.some((item) => !item.correct) && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-exam-result__review", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Xem đáp án và giải thích" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { children: result.items.map((item, index) => {
        var _a, _b;
        return !item.correct && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { value: index + 1, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: (_a = questionById.get(item.questionId)) == null ? void 0 : _a.prompt }),
          item.selectedAnswer && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "Bạn chọn ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.selectedAnswer })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "Đáp án ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.answerLabel })
          ] }),
          item.explanation && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: item.explanation }),
          ((_b = questionById.get(item.questionId)) == null ? void 0 : _b.transcript) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "ja", children: questionById.get(item.questionId).transcript })
        ] }, item.questionId);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: action, className: "n4-btn n4-btn-primary", type: "button", onClick: onReplay, children: "Làm đề mới" })
  ] });
}
function ActivityDialog({ active, mode, activity, onClose, ...options }) {
  const dialog = reactExports.useRef(null);
  const frame = reactExports.useRef(null);
  const boot = reactExports.useRef(null);
  const frameActive = reactExports.useRef(false);
  const [phase, setPhase] = reactExports.useState("preparing");
  const [download, setDownload] = reactExports.useState(null);
  const [frameAttempt, setFrameAttempt] = reactExports.useState(0);
  const [reusable, setReusable] = reactExports.useState(false);
  const requestClose = reactExports.useRef(null);
  usePlayerDialog(dialog, active, () => {
    var _a;
    return (_a = requestClose.current) == null ? void 0 : _a.call(requestClose);
  });
  useGamePlayerFocus(dialog, frame, active, phase === "ready");
  const [url] = reactExports.useState(getLearningFrameUrl);
  const canRetain = !["exam", "speech"].includes(activity == null ? void 0 : activity.mode);
  const discard = reactExports.useCallback(() => setReusable(false), []);
  const attachFrame = reactExports.useCallback((node) => {
    frame.current = node;
    if (!node) {
      boot.current = null;
      setDownload(null);
    }
  }, []);
  reactExports.useLayoutEffect(() => {
    const saveBoot = (event) => {
      var _a, _b, _c, _d;
      if (event.origin !== url.origin || !event.source || event.source !== ((_a = frame.current) == null ? void 0 : _a.contentWindow)) return;
      if (((_b = event.data) == null ? void 0 : _b.type) === "n4-engine:progress") {
        const value = readEngineProgress(event.data);
        if (value) setDownload((previous) => previous && previous.loaded > value.loaded ? previous : value);
        return;
      }
      if (((_c = event.data) == null ? void 0 : _c.type) !== "n4-learning:ready" && ((_d = event.data) == null ? void 0 : _d.type) !== "n4-learning:error") return;
      boot.current = event;
      setReusable(canRetain && event.data.reusable === true);
    };
    window.addEventListener("message", saveBoot);
    return () => window.removeEventListener("message", saveBoot);
  }, [canRetain, url]);
  reactExports.useLayoutEffect(() => {
    if (!active) return void 0;
    if (discardIdleFrame !== discard) discardIdleFrame == null ? void 0 : discardIdleFrame();
    setPhase("preparing");
    frameActive.current = true;
    return () => {
      frameActive.current = false;
    };
  }, [active, discard]);
  const parked = reusable && (!active || phase === "idle");
  reactExports.useEffect(() => {
    if (!parked) return void 0;
    if (discardIdleFrame !== discard) discardIdleFrame == null ? void 0 : discardIdleFrame();
    discardIdleFrame = discard;
    const timeout = setTimeout(discard, IDLE_FRAME_MS);
    const discardWhenHidden = () => {
      if (document.hidden) discard();
    };
    document.addEventListener("visibilitychange", discardWhenHidden);
    window.addEventListener("pagehide", discard);
    return () => {
      if (discardIdleFrame === discard) discardIdleFrame = void 0;
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", discardWhenHidden);
      window.removeEventListener("pagehide", discard);
    };
  }, [discard, parked]);
  const updatePhase = reactExports.useCallback((next) => {
    if (next === "error" || next === "fallback" || next === "empty") setReusable(false);
    setPhase(next);
  }, []);
  const close = () => {
    var _a;
    frameActive.current = false;
    (_a = dialog.current) == null ? void 0 : _a.close();
    if (phase !== "ready" && phase !== "idle") setReusable(false);
    setPhase("idle");
    onClose();
  };
  const retryLoading = () => {
    retryPendingGameAssets();
    boot.current = null;
    setDownload(null);
    setReusable(false);
    setPhase("preparing");
    setFrameAttempt((attempt) => attempt + 1);
  };
  const labelId = reactExports.useId();
  const showStage = active && ["preparing", "loading", "ready"].includes(phase);
  if (!active && !reusable) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      ref: dialog,
      className: "n4-godot-learning",
      hidden: !active,
      tabIndex: -1,
      "aria-labelledby": active ? labelId : void 0,
      onCancel: (event) => {
        var _a;
        event.preventDefault();
        (_a = requestClose.current) == null ? void 0 : _a.call(requestClose);
      },
      children: [
        active && /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityRoundContent, { ...options, ...{ activity, mode, dialog, frame, boot, url, frameActive, labelId, requestClose }, onClose: close, onPhase: updatePhase }, frameAttempt),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__stage", hidden: !showStage, children: [
          showStage && phase !== "ready" && /* @__PURE__ */ jsxRuntimeExports.jsx(GamePlayerLoading, { progress: download, onRetry: retryLoading, children: phase === "preparing" ? "Đang chuẩn bị câu hỏi…" : "Đang tải bài luyện tương tác…" }),
          (showStage || reusable) && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "iframe",
            {
              ref: attachFrame,
              title: "Bài luyện tương tác",
              className: "n4-godot-learning__frame",
              src: url.href,
              inert: phase !== "ready",
              "aria-hidden": phase !== "ready" || void 0,
              allow: (activity == null ? void 0 : activity.mode) === "speech" ? "microphone 'self'" : void 0
            },
            frameAttempt
          )
        ] })
      ]
    }
  );
}
function ActivityRoundContent({ dialog, frame, boot, url, frameActive, labelId, requestClose, onPhase, section, sectionId, trainerId, mode, gameId, practiceLessonId, owner, practiceHistory, activity, studySource, studyHistory, onClose }) {
  var _a;
  const resultAction = reactExports.useRef(null);
  const [bank, setBank] = reactExports.useState(null);
  const [replayQuestions, setReplayQuestions] = reactExports.useState(null);
  const [missedQuestions, setMissedQuestions] = reactExports.useState(null);
  const [solvedCount, setSolvedCount] = reactExports.useState(0);
  const [score, setScore] = reactExports.useState(null);
  const [examResult, setExamResult] = reactExports.useState(null);
  const [examStarted, setExamStarted] = reactExports.useState(false);
  const [exitPrompt, setExitPrompt] = reactExports.useState(false);
  const [attempt, setAttempt] = reactExports.useState(0);
  const [deckAttempt, setDeckAttempt] = reactExports.useState(0);
  const [failed, setFailed] = reactExports.useState(false);
  const [preparingRound, setPreparingRound] = reactExports.useState(false);
  const userId = useAppStore((state) => {
    var _a2;
    return (_a2 = state.user) == null ? void 0 : _a2.id;
  });
  const generation = useLearningStore((state) => state.resetGeneration || 0);
  const [opened] = reactExports.useState(() => ({ owner: owner != null ? owner : studyOwner(userId), generation }));
  const puzzle = mode === "puzzle";
  const review = mode === "review";
  const arcade = mode === "arcade";
  const game = ALL_PRACTICE_GAMES.find(({ id }) => id === gameId);
  const resultUnit = (game == null ? void 0 : game.board) ? "bàn" : "câu";
  const title = (game == null ? void 0 : game.title) || (activity ? getGodotStudyTitle(activity) : arcade ? "Đường đèn Minna" : review ? "Ôn lỗi Minna" : puzzle ? (bank == null ? void 0 : bank.lessonId) ? `Minna · Bài ${bank.lessonId}` : section === "grammar" ? "Xếp câu tiếng Nhật" : "Ghép từ và xếp câu" : GODOT_STUDY_TITLES[section]);
  const questions = bank == null ? void 0 : bank.questions;
  const roundQuestions = replayQuestions != null ? replayQuestions : questions;
  reactExports.useEffect(() => {
    if (opened.owner !== studyOwner(userId) || opened.generation !== generation) {
      onClose();
    }
  }, [generation, onClose, opened, userId]);
  reactExports.useEffect(() => {
    var _a2, _b, _c;
    let active = true;
    const controller = new AbortController();
    if (isN5Only() && activity && !isN5StudyActivityAvailable(activity)) {
      onPhase("empty");
      setBank({ questions: [] });
      return () => controller.abort();
    }
    const questionsModule = __vitePreload(() => import("./godot-learning-questions-BuLX2vul.js").then((n) => n.g), true ? __vite__mapDeps([21,3,4,5,1,6,7,8,13,14,10,15,12,9,22,20,23,24]) : void 0, import.meta.url);
    const dependency = activity ? (_b = (_a2 = SPECIAL_DECK_LOADERS[activity.mode]) == null ? void 0 : _a2.call(SPECIAL_DECK_LOADERS)) != null ? _b : __vitePreload(() => import("./godot-study-decks-CaL1SXup.js"), true ? __vite__mapDeps([29,3,4,5,1,6,7,8,13,14,10,15,12,30,20,17,2,9,31,25,32,21,22,23,24,33]) : void 0, import.meta.url) : gameId && waitForPracticeProgress(owner);
    const extension = activity && !SPECIAL_DECK_LOADERS[activity.mode] && ((_c = TRAINER_DECK_LOADERS[activity.deck]) == null ? void 0 : _c.call(TRAINER_DECK_LOADERS));
    Promise.all([questionsModule, dependency, extension]).then(([{ buildGodotLearningQuestions, buildGodotPuzzles, buildMinnaErrorReview, buildMinnaArcade, buildGodotPracticeGame, reshuffleGodotPracticeQuestion, markGodotPuzzle }, study, native]) => {
      if (!active) return;
      const source = isN5Only() ? getN5PracticeSource(useDataStore.getState()) : useDataStore.getState();
      const lessonId = section === "minna" && puzzle ? selectMinnaPuzzleLesson(source.minna, useLearningStore.getState().lessonProgress, sectionId) : sectionId;
      const scope = section === "minna" ? { lessonId } : { sectionId };
      const buildRound = () => {
        var _a3, _b2, _c2, _d, _e, _f, _g, _h, _i;
        const learning = useLearningStore.getState();
        if (activity) {
          const rawCanonical = { ...useDataStore.getState(), ...studySource };
          const canonical = isN5Only() ? getN5PracticeSource(rawCanonical) : rawCanonical;
          const { lessonStart, lessonCap, difficulty } = isN5Only() ? getN5PracticeOptions(useAppStore.getState()) : useAppStore.getState();
          let scope2 = activity;
          if (activity.section === "minna" && activity.lessonId == null) {
            const lessons = Object.fromEntries(Object.entries(canonical.minna || {}).filter(([id]) => Number(id) >= (lessonStart || 1) && Number(id) <= (lessonCap || Infinity)));
            scope2 = { ...activity, lessonId: selectMinnaPuzzleLesson(lessons, learning.lessonProgress) };
          }
          const recentKeys = studyHistory.current;
          const limit = scope2.section === "minna" && scope2.trainerMode === "combined-quiz" ? 20 : scope2.section === "minna" && scope2.trainerMode === "quiz" ? 15 : scope2.trainerMode === "dictation" ? (_a3 = { easy: 5, hard: 20 }[difficulty]) != null ? _a3 : 10 : scope2.trainerMode === "bookmarks" ? 40 : void 0;
          const options = { learning, lessonStart, lessonCap, recentKeys, sectionId: scope2.sectionId, signal: controller.signal, limit };
          const remember = (questions2) => {
            const drawn = new Set(questions2.map((question) => question.itemKey || question.id));
            studyHistory.current = [...recentKeys.filter((key) => !drawn.has(key)), ...drawn].slice(-80);
            return { questions: questions2, lessonId: scope2.lessonId };
          };
          if (scope2.mode === "writing") {
            return study.buildGodotKanjiWritingDeck(canonical, options).then((questions2) => ({
              ...remember(questions2),
              special: { gradeStroke: study.gradeGodotKanjiStroke }
            }));
          }
          if (scope2.mode === "speech") {
            const shadowing = scope2.trainerMode === "shadowing";
            const deck = shadowing ? study.buildGodotShadowingDeck(canonical, options.limit) : study.buildGodotSpeechDeck(canonical, { ...options, lessonId: scope2.lessonId });
            return {
              ...remember(deck),
              special: {
                createRecognizer: study.createGodotSpeechRecognizer,
                gradeSpeech: shadowing ? study.gradeGodotShadowing : study.gradeGodotSpeech
              }
            };
          }
          if (scope2.mode === "exam") {
            const exam = study.buildGodotJlptExam(scope2);
            return { questions: exam.questions, special: { exam, scoreExam: study.scoreGodotJlptExam } };
          }
          const nativeQuestions = (_f = (_d = (_b2 = native == null ? void 0 : native.buildNativeCoreDeck) == null ? void 0 : _b2.call(native, scope2, canonical, options)) != null ? _d : (_c2 = native == null ? void 0 : native.buildGodotNativeGameDeck) == null ? void 0 : _c2.call(native, canonical, { ...options, trainerId: scope2.trainerId, mode: scope2.trainerMode })) != null ? _f : (_e = native == null ? void 0 : native.buildNativeWordPuzzleDeck) == null ? void 0 : _e.call(native, scope2, canonical, options);
          return remember(nativeQuestions != null ? nativeQuestions : study.buildGodotStudyDeck(scope2, canonical, options));
        }
        if (gameId) {
          const practiceGeneration = (_h = (_g = getGodotPracticeProgressSnapshot(owner)) == null ? void 0 : _g.generation) != null ? _h : 0;
          const saved = readGodotPracticeProgress(owner, gameId, practiceGeneration);
          const historyId = `${owner}:${practiceGeneration}:${gameId}`;
          const recentKeys = [.../* @__PURE__ */ new Set([...saved.recentKeys, ...(_i = practiceHistory.current[historyId]) != null ? _i : []])];
          const deck = buildGodotPracticeGame(gameId, useDataStore.getState(), {
            recentKeys,
            reviewKeys: saved.reviewKeys,
            lessonId: practiceLessonId
          });
          const contentKeys = [...new Set(deck.flatMap((question) => {
            var _a4;
            return [question, ...(_a4 = question.variants) != null ? _a4 : []].flatMap((board) => {
              var _a5;
              return (_a5 = board.contentKeys) != null ? _a5 : [];
            });
          }))];
          practiceHistory.current[historyId] = [...recentKeys.filter((key) => !contentKeys.includes(key)), ...contentKeys].slice(-120);
          return { questions: deck, initialLevel: saved.level, practiceGeneration };
        }
        return { questions: arcade ? buildMinnaArcade(source, lessonId, learning.mistakes || {}) : review ? buildMinnaErrorReview(source, learning) : puzzle ? buildGodotPuzzles(section, studySource != null ? studySource : source, scope, learning.mistakes || {}) : buildGodotLearningQuestions(section, source, scope) };
      };
      const populate = (firstRound2) => {
        var _a3, _b2;
        if (!active) return;
        onPhase(firstRound2.questions.length ? "loading" : "empty");
        setBank({
          ...firstRound2,
          buildRound,
          lessonId: (_a3 = firstRound2.lessonId) != null ? _a3 : section === "minna" ? lessonId : void 0,
          markPuzzle: markGodotPuzzle,
          gradeInput: (_b2 = native == null ? void 0 : native.gradeNativeWordPuzzle) != null ? _b2 : study == null ? void 0 : study.gradeGodotStudyInput,
          reshufflePractice: reshuffleGodotPracticeQuestion
        });
      };
      const firstRound = buildRound();
      if (firstRound instanceof Promise) return firstRound.then(populate);
      populate(firstRound);
    }).catch(() => {
      if (active) {
        setFailed(true);
        onPhase("error");
      }
    });
    return () => {
      active = false;
      controller.abort();
    };
  }, [activity, arcade, deckAttempt, gameId, onPhase, owner, practiceHistory, practiceLessonId, puzzle, review, section, sectionId, studyHistory, studySource]);
  const closeRequested = () => {
    if (examStarted && !examResult) setExitPrompt(true);
    else onClose();
  };
  reactExports.useLayoutEffect(() => {
    requestClose.current = closeRequested;
  });
  reactExports.useEffect(() => {
    var _a2;
    if (missedQuestions || examResult) (_a2 = resultAction.current) == null ? void 0 : _a2.focus();
  }, [examResult, missedQuestions]);
  const retryLoad = () => {
    retryPendingGameAssets();
    onPhase("loading");
    setExamStarted(false);
    setAttempt((number) => number + 1);
  };
  const playAgain = (nextQuestions, fresh = false) => {
    onPhase((fresh ? nextQuestions.questions : nextQuestions).length ? "loading" : "empty");
    if (fresh) setBank((current) => ({ ...current, ...nextQuestions }));
    setReplayQuestions(fresh ? null : nextQuestions);
    setMissedQuestions(null);
    setExamResult(null);
    setExamStarted(false);
    setAttempt((number) => number + 1);
  };
  const playFreshRound = async () => {
    if (preparingRound) return;
    setFailed(false);
    const ready = gameId && waitForPracticeProgress(owner);
    const isOpen = () => {
      var _a2;
      return frameActive.current && ((_a2 = dialog.current) == null ? void 0 : _a2.open);
    };
    try {
      if (ready) {
        setPreparingRound(true);
        await ready;
        if (!isOpen()) return;
      }
      const nextRound = bank.buildRound();
      if (nextRound instanceof Promise) {
        setPreparingRound(true);
        const resolved = await nextRound;
        if (!isOpen()) return;
        playAgain(resolved, true);
      } else {
        playAgain(nextRound, true);
      }
    } catch (e) {
      if (isOpen()) setFailed(true);
    } finally {
      if (dialog.current) setPreparingRound(false);
    }
  };
  const retryDeck = () => {
    if (bank) {
      playFreshRound();
      return;
    }
    setFailed(false);
    onPhase("preparing");
    setDeckAttempt((number) => number + 1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "n4-godot-learning__header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: labelId, children: arcade ? `${title} · Bài ${sectionId}` : practiceLessonId ? `${title} · Bài ${practiceLessonId}` : title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PlayerFullscreen, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-btn n4-btn-ghost n4-godot-learning__close", type: "button", onClick: closeRequested, "aria-label": arcade ? "Đóng trò chơi" : "Đóng", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Đóng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: "×" })
      ] })
    ] }),
    exitPrompt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__notice n4-godot-exam-exit", role: "group", "aria-label": "Xác nhận rời bài thi", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Rời bài thi sẽ bỏ lượt đang làm." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary", onClick: () => setExitPrompt(false), children: "Làm tiếp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", onClick: onClose, children: "Rời bài thi" })
    ] }),
    failed && /* @__PURE__ */ jsxRuntimeExports.jsx(GamePlayerNotice, { message: "Chưa tải được câu hỏi cho lượt luyện.", onRetry: retryDeck }),
    (roundQuestions == null ? void 0 : roundQuestions.length) === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(GamePlayerNotice, { message: review ? "Chưa có lỗi phù hợp để ôn từ các bài Minna đã học." : (activity == null ? void 0 : activity.mode) === "due" ? "Chưa có mục đến hạn trong phạm vi đang học." : (activity == null ? void 0 : activity.mode) === "mistakes" ? "Chưa có câu sai cần ôn trong phạm vi đang học." : "Mục này chưa có đủ câu hỏi cho một lượt luyện." }),
    (roundQuestions == null ? void 0 : roundQuestions.length) > 0 && missedQuestions === null && !examResult && /* @__PURE__ */ jsxRuntimeExports.jsx(
      GodotRound,
      {
        ...{ frame, boot, url, frameActive, onPhase },
        title: replayQuestions ? "Ôn lại câu sai" : title,
        questions: roundQuestions,
        studySource,
        arcade,
        presentation: gameId,
        studyPresentation: (activity == null ? void 0 : activity.section) === "daily" && roundQuestions.some((question) => question.kind === "choice") ? "market" : void 0,
        theme: (_a = activity == null ? void 0 : activity.theme) != null ? _a : game == null ? void 0 : game.theme,
        owner: opened.owner,
        practiceGeneration: bank.practiceGeneration,
        learningGeneration: opened.generation,
        initialLevel: replayQuestions ? 0 : bank.initialLevel,
        markPuzzle: bank.markPuzzle,
        gradeInput: bank.gradeInput,
        special: bank.special,
        onRetry: retryLoad,
        onClose: closeRequested,
        onExamStart: () => setExamStarted(true),
        onExamComplete: (result) => {
          useLearningStore.getState().recordStudy({
            source: "godot-learning",
            domain: "jlpt",
            trainerId,
            correctCount: result.correctCount,
            wrongCount: result.wrongCount,
            sessions: 1
          });
          setExitPrompt(false);
          setExamStarted(false);
          setExamResult(result);
        },
        onComplete: (misses, solved, totals) => {
          const learning = useLearningStore.getState();
          learning.recordStudy({
            source: "godot-learning",
            domain: (activity == null ? void 0 : activity.section) || section,
            trainerId,
            correctCount: totals.correctCount,
            wrongCount: totals.questionCount - totals.correctCount,
            sessions: 1
          });
          if ((activity == null ? void 0 : activity.recordLessonQuiz) && !replayQuestions && bank.lessonId != null && totals.questionCount > 0) {
            learning.recordLessonQuiz(bank.lessonId, Math.round(100 * totals.correctCount / totals.questionCount));
          }
          setSolvedCount(solved);
          setScore(totals);
          setMissedQuestions(misses);
        }
      },
      attempt
    ),
    !failed && examResult && /* @__PURE__ */ jsxRuntimeExports.jsx(GodotExamResult, { result: examResult, questions: roundQuestions, action: resultAction, onReplay: playFreshRound }),
    !failed && missedQuestions !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-godot-learning__result-mark", "aria-hidden": "true", children: "✓" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: arcade ? `Đã thắp ${solvedCount}/${roundQuestions.length} đèn` : "Hoàn thành lượt luyện" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result-score", role: "status", children: [
        score.questionCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "Đúng ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
            score.correctCount,
            "/",
            score.questionCount
          ] }),
          " ",
          resultUnit,
          " ở lần trả lời đầu tiên."
        ] }),
        score.skippedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "Đã bỏ qua ",
          score.skippedCount,
          " câu."
        ] }),
        score.questionCount + score.skippedCount < roundQuestions.length && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "Đã dùng gợi ý hoặc bản chép lời ở ",
          roundQuestions.length - score.questionCount - score.skippedCount,
          " câu."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result-actions", children: [
        missedQuestions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: resultAction, className: "n4-btn n4-btn-primary", type: "button", disabled: preparingRound, onClick: () => playAgain(gameId ? missedQuestions.map((question) => bank.reshufflePractice(question)) : missedQuestions), children: [
          "Ôn lại ",
          missedQuestions.length,
          " ",
          resultUnit,
          " sai"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            ref: missedQuestions.length === 0 ? resultAction : void 0,
            className: `n4-btn ${missedQuestions.length ? "n4-btn-ghost" : "n4-btn-primary"}`,
            type: "button",
            disabled: preparingRound,
            onClick: playFreshRound,
            children: preparingRound ? "Đang chuẩn bị…" : game ? "Chơi lượt mới" : review ? "Bắt đầu lượt ôn mới" : activity ? "Luyện lượt mới" : "Luyện lại cả bài"
          }
        )
      ] }),
      (activity == null ? void 0 : activity.mode) === "writing" && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Dữ liệu nét chữ trích từ KanjiVG © Ulrich Apel · CC BY-SA 3.0" })
    ] })
  ] });
}
function GodotPracticeGames({ memoryStatus = "", onlyGame, subjectArcade = false, domain, lessonId, status, catalog = false, entries }) {
  var _a;
  const n5Only = useN5Only();
  const userId = useAppStore((state) => {
    var _a2;
    return (_a2 = state.user) == null ? void 0 : _a2.id;
  });
  const owner = userId ? `user:${userId}` : "guest";
  const [resetCount, setResetCount] = reactExports.useState(0);
  const scope = useActivityScope(onlyGame, domain, lessonId);
  const { selection, open, close } = useActivitySelection(scope, true);
  const gameId = selection == null ? void 0 : selection.value;
  const practiceHistory = reactExports.useRef({});
  const launcher = reactExports.useRef(null);
  const game = ALL_PRACTICE_GAMES.find(({ id }) => id === gameId);
  const trainerGame = onlyGame && SUBJECT_ARCADE_GAMES.find(({ id }) => id === onlyGame);
  const visibleGames = (onlyGame ? PRACTICE_GAMES.filter(({ id }) => id === onlyGame) : PRACTICE_GAMES).filter((game2) => !n5Only || isN5PracticeGameAvailable(game2.id));
  const headingId = reactExports.useId();
  reactExports.useEffect(() => {
    if (!gameId || !userId) return void 0;
    const onReset = (event) => {
      var _a2;
      if (((_a2 = event.detail) == null ? void 0 : _a2.owner) === owner) setResetCount((count) => count + 1);
    };
    const onStorage = ({ key, oldValue, newValue }) => {
      var _a2;
      if (!newValue || !isGodotPracticeStorageKey(key, owner)) return;
      try {
        const next = JSON.parse(newValue);
        const previous = JSON.parse(oldValue);
        if ((next == null ? void 0 : next.owner) === owner && next.version === 2 && next.generation > ((_a2 = previous == null ? void 0 : previous.generation) != null ? _a2 : 0)) {
          setResetCount((count) => count + 1);
        }
      } catch (e) {
      }
    };
    window.addEventListener(GODOT_PRACTICE_RESET_EVENT, onReset);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(GODOT_PRACTICE_RESET_EVENT, onReset);
      window.removeEventListener("storage", onStorage);
    };
  }, [gameId, owner, userId]);
  const play = (id, button) => {
    launcher.current = button;
    open(id);
  };
  const activeDialog = game && /* @__PURE__ */ jsxRuntimeExports.jsx(
    ActivityDialog,
    {
      active: selection.active,
      owner,
      section: game.section,
      trainerId: `mini-game-${game.id}`,
      gameId: game.id,
      practiceLessonId: lessonId,
      practiceHistory,
      onClose: () => {
        var _a2;
        close();
        (_a2 = launcher.current) == null ? void 0 : _a2.focus({ preventScroll: true });
      }
    },
    `${scope}:${resetCount}:${game.id}`
  );
  if (subjectArcade || trainerGame || catalog) {
    const pool = (catalog ? ALL_PRACTICE_GAMES : SUBJECT_ARCADE_GAMES).filter((game2) => !n5Only || isN5PracticeGameAvailable(game2.id));
    const games = trainerGame ? [trainerGame] : pool.filter((item) => (!domain || (domain === "memory" ? ["memory", "orchard", "forge", "ink"].includes(item.id) : item.section === domain)) && (!lessonId || item.lessonScoped));
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SubjectArcadeShelf, { games, headingId, domain, lessonId, status, onPlay: play, standalone: Boolean(trainerGame), unified: catalog, entries, children: activeDialog });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: `n4-practice-games${onlyGame ? " n4-practice-games--single" : ""}`, "aria-labelledby": onlyGame ? void 0 : headingId, "aria-label": onlyGame ? (_a = visibleGames[0]) == null ? void 0 : _a.title : void 0, children: [
    !onlyGame && /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { id: headingId, children: [
      "Mini game ",
      n5Only ? "N5" : "N5 và N4"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-games__shelf", children: visibleGames.map(({ id, title, detail, action, mark }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `n4-practice-game n4-practice-game--${id}`,
        "aria-labelledby": `${headingId}-${id}`,
        "aria-describedby": `${headingId}-${id}-detail`,
        disabled: id === "memory" && Boolean(memoryStatus),
        onClick: (event) => play(id, event.currentTarget),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-practice-game__mark", "aria-hidden": "true", children: mark }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-practice-game__copy", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { id: `${headingId}-${id}`, children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { id: `${headingId}-${id}-detail`, children: detail })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-practice-game__action", children: id === "memory" && memoryStatus ? memoryStatus : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            action,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: " →" })
          ] }) })
        ]
      },
      id
    )) }),
    activeDialog
  ] });
}
function GodotLessonArcade({ lessonId, readAction }) {
  const scope = useActivityScope(lessonId);
  const { selection, open, close } = useActivitySelection(scope);
  const playing = Boolean(selection == null ? void 0 : selection.active);
  const playButton = reactExports.useRef(null);
  const restoreFocus = reactExports.useRef(false);
  reactExports.useEffect(() => {
    var _a;
    if (!playing && restoreFocus.current) {
      (_a = playButton.current) == null ? void 0 : _a.focus();
      restoreFocus.current = false;
    }
  }, [playing]);
  if (!lessonId || isN5Only() && (Number(lessonId) < 1 || Number(lessonId) > 25)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    selection && /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityDialog, { active: playing, section: "minna", sectionId: lessonId, mode: "arcade", onClose: () => {
      restoreFocus.current = true;
      close();
    } }, scope),
    !playing && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "n4-godot-arcade", "aria-label": "Đường đèn Minna", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-arcade__copy", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-godot-arcade__lesson", children: [
        "Minna · Bài ",
        lessonId
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Đường đèn Minna" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Ghép từ và xếp câu để thắp sáng các trạm." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-arcade__actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: playButton, type: "button", className: "n4-godot-arcade__play", onClick: () => open("arcade"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 17, "aria-hidden": "true" }),
          " Chơi ngay"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "n4-subject-arcade-link", to: subjectArcadePath("minna", lessonId), children: [
          "Game theo bài ",
          lessonId
        ] }),
        readAction
      ] })
    ] }) })
  ] });
}
function GodotStudyEntry({ activity, label = getGodotStudyTitle(activity), source, trainerId, disabled = false, mark, detail, primary = false, card }) {
  const userId = useAppStore((state) => {
    var _a;
    return (_a = state.user) == null ? void 0 : _a.id;
  });
  const owner = userId ? `user:${userId}` : "guest";
  const scope = useActivityScope(activity.section, activity.lessonId, activity.sectionId, activity.trainerMode, activity.category, trainerId);
  const { selection, open: select, close } = useActivitySelection(scope);
  const request = selection == null ? void 0 : selection.value;
  const button = reactExports.useRef(null);
  const histories = reactExports.useRef(/* @__PURE__ */ new Map());
  const labelId = reactExports.useId();
  const detailId = reactExports.useId();
  const open = () => {
    const previous = histories.current.get(owner);
    const history = previous || { current: [] };
    if (!previous) histories.current.set(owner, history);
    select({ activity, source, owner, history });
  };
  const launcher = /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      ref: button,
      type: "button",
      className: card ? "n4-subject-arcade__card n4-practice-access-card" : mark ? "n4-godot-skill" : `n4-godot-study-entry n4-btn ${primary ? "n4-btn-primary" : "n4-btn-ghost"}`,
      "aria-label": card ? label : void 0,
      "aria-labelledby": card ? void 0 : labelId,
      "aria-describedby": detail ? detailId : void 0,
      disabled,
      onClick: open,
      children: card ? /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeCardContent, { title: label, ...card }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        primary && /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 17, "aria-hidden": "true" }),
        mark && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-godot-skill__mark", lang: "ja", "aria-hidden": "true", children: mark }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-godot-skill__copy", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { id: labelId, children: label }),
          detail && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { id: detailId, children: detail })
        ] }),
        mark && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-godot-skill__play", "aria-hidden": "true", children: "→" })
      ] })
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    launcher,
    (request == null ? void 0 : request.owner) === owner && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ActivityDialog,
      {
        active: selection.active,
        activity: request.activity,
        studySource: request.source,
        studyHistory: request.history,
        section: request.activity.section,
        trainerId,
        owner,
        onClose: () => {
          var _a;
          close();
          (_a = button.current) == null ? void 0 : _a.focus({ preventScroll: true });
        }
      },
      scope
    )
  ] });
}
function GodotLearningActivity({ section, sectionId, source, trainerId, reviewOnly = false, reviewDisabled = false, card = false }) {
  const scope = useActivityScope(section, sectionId, trainerId, reviewOnly, reviewDisabled);
  const { selection, open: select, close: unselect } = useActivitySelection(scope);
  const mode = selection == null ? void 0 : selection.value;
  const launcher = reactExports.useRef(null);
  if (!GODOT_STUDY_TITLES[section]) return null;
  const lessonScope = ["minna", "reading", "listening"].includes(section) ? { lessonId: sectionId } : { sectionId };
  const open = (event, nextMode) => {
    launcher.current = event.currentTarget;
    select(nextMode);
  };
  const close = () => {
    var _a;
    (_a = launcher.current) == null ? void 0 : _a.focus({ preventScroll: true });
    unselect();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `n4-godot-learning-launcher${card ? " n4-practice-card-launcher" : ""}`, children: [
    !reviewOnly && /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { source, activity: { section, mode: "choice", ...lessonScope }, label: "Luyện tương tác", trainerId }),
    !reviewOnly && ["vocab", "kanji"].includes(section) && /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { source, activity: { section, mode: "recall", ...lessonScope }, label: "Luyện thẻ nhớ", trainerId }),
    !reviewOnly && section === "kanji" && source && /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { source, activity: { section, mode: "writing", ...lessonScope }, label: "Viết theo nét", trainerId }),
    !reviewOnly && section !== "reading" && section !== "listening" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary", onClick: (event) => open(event, "puzzle"), children: section === "grammar" ? "Xếp câu tiếng Nhật" : "Ghép từ và xếp câu" }),
    section === "minna" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: card ? "n4-subject-arcade__card n4-practice-access-card" : "n4-btn n4-btn-ghost", "aria-label": card ? "Ôn lỗi Minna" : void 0, disabled: reviewDisabled, onClick: (event) => open(event, "review"), children: card ? /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeCardContent, { title: "Ôn lỗi Minna", detail: "Ôn lại từ và mẫu câu còn nhầm trong các bài đã học", meta: "Theo giáo trình · Ôn lỗi", mark: "み" }) : "Ôn lỗi Minna" }),
    mode && /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityDialog, { active: selection.active, studySource: source, section, sectionId, trainerId, mode, onClose: close }, `${scope}:${mode}`)
  ] });
}
export {
  GodotStudyEntry as G,
  PracticeAccessCard as P,
  GodotPracticeGames as a,
  GODOT_STUDY_SKILLS as b,
  GodotLearningActivity as c,
  GodotLessonArcade as d,
  getTrainerGodotStudy as g
};
