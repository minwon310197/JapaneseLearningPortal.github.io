const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./godot-learning-DWf_Jgz3.js","./japanese-learning-support-9puMpJ6g.js","./index-0axhi-jY.js","./vendor-react-DMamQVB4.js","./vendor-supabase-WVQeR_KI.js","./vendor-runtime-BbOs9S9B.js","./vendor-router-Cim16nvG.js","./vendor-icons-D18u9Vg3.js","./index-DaoL8tyb.css","./keys-ClJXdtfn.js","./godot-learning-CugUGlAJ.css","./godot-gameplay-visual-grid-B2uebFR3.js","./godot-gameplay-trans-intrans-DOIzxy11.js","./godot-gameplay-stroke-count-DRYMPLGP.js","./godot-gameplay-synonym-CKLZ0K6Y.js","./godot-gameplay-time-bomb-CoeEHPC6.js","./godot-gameplay-missing-piece-DgpaWWon.js","./godot-gameplay-word-relay-CeSN0UBm.js","./godot-random-review-DWjWn2VB.js","./godot-gameplay-vocab-IQ_NcL7A.js","./presentation-BnEBkxUM.js","./vocab-extra-content-1GCIjnL-.js","./godot-gameplay-interaction-BPkRhM93.js","./adapter-B50GgMa7.js","./godot-gameplay-adventure-B4eE7sc5.js","./kanji-context-readings-Cw9fphx2.js","./godot-gameplay-story-tCrKjdLi.js","./story-scenarios-DNrL9fkM.js","./boss-encounter-data-BN04GeS7.js","./godot-gameplay-mind-B_py4_fU.js","./godot-gameplay-puzzles-Dp1MP0tQ.js","./puzzle-word-lists-XI4gpXj5.js","./godot-gameplay-particle-B94qacbJ.js","./particle-questions-CMIqOCrj.js","./godot-gameplay-kanji-Cq8JczD_.js","./godot-gameplay-grammar-BgZp5XTc.js","./godot-teahouse-bank-DoJ9Kn9h.js","./godot-gameplay-listening-nx5stzZ4.js","./godot-gameplay-vocab-ninja-DWS87yjS.js","./lesson-filter-CrrM0ygS.js","./godot-gameplay-legacy-DPFtNWOA.js","./godot-gameplay-reading-CsUPrdEf.js","./godot-gameplay-conjugation-BiaS72DZ.js","./conjugation-engine-D_y89Uls.js","./godot-gameplay-quests-cqal6vcC.js","./daily-practice-selection-Da2OHJBT.js","./godot-gameplay-match-C8DQ3zky.js","./godot-gameplay-flashcards-BVqOb1go.js","./godot-minna-puzzles-CpQWdsId.js","./godot-gameplay-quiz-B_6hJaEJ.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { j as jsxRuntimeExports, r as reactExports } from "./vendor-react-DMamQVB4.js";
import { ad as isN5Only, a1 as preferStandaloneReading, b0 as speakLongText, bq as normalizeJapaneseSpeech, br as isMuted, d as useAppStore, c as useLearningStore, b as useDataStore, bs as reduceMotion, bt as createFeedback, bu as assertLearningOwnerReady, ai as srs } from "./index-0axhi-jY.js";
import { a as awardAjlRewards } from "./ajl-rewards-DmJXoaJf.js";
import { g as getN5PracticeSource, b as getN5PracticeOptions, D as DIALOGUE_SCENARIOS, d as getDialoguePracticeLevel, e as getScenarioItems, u as useGamePlayerFocus, f as usePlayerDialog, p as prepareGodotGameplaySpeech, P as PlayerFullscreen, G as GamePlayerLoading, h as GamePlayerNotice, j as GAME_BOOT_TIMEOUT, k as readEngineProgress } from "./godot-learning-DWf_Jgz3.js";
import { a as accessorsFor } from "./adapter-B50GgMa7.js";
import { p as parseExample } from "./keys-ClJXdtfn.js";
import listeningData from "./scripts-n4-BIClvD9t.js";
import { g as getJapaneseHiragana, a as getJapaneseRomaji } from "./japanese-learning-support-9puMpJ6g.js";
import { r as retryPendingGameAssets, p as prepareGameAssets, g as getLearningFrameUrl } from "./godot-learning-web-BTEDhb81.js";
const VOCAB = [
  "bingo",
  "legacy-bingo",
  "word-chain",
  "speed-run",
  "category-sort",
  "compound-word",
  "word-family",
  "cloze-passage",
  "minimal-pair",
  "true-false",
  "speed",
  "listening",
  "picture",
  "fill-blank"
];
const ADVENTURE = ["ninja-typing", "world-boss", "izakaya", "sushi-chef", "kanji-battle", "arena-blitz", "anime-quotes"];
const STORY = ["palace", "adventures", "scenarios"];
const BOSS = ["easy", "normal", "hard", "nightmare"];
const MIND = ["memory", "association", "pattern", "kanji-parts", "audio-memory", "speed", "odd-one-out", "missing-piece", "time-bomb", "visual-grid"];
const PUZZLE = ["build", "speed-type", "hangman", "wordsearch", "crossword", "speed-memory"];
const PARTICLE = ["fill-drop", "quick-pick", "cascade", "sentence-build"];
const KANJI = ["stroke-count", "family", "on-kun", "okurigana", "look-alike", "reading"];
const GRAMMAR_STUDY = ["fill-blank", "cloze", "particles", "true-false"];
const GRAMMAR = ["sort-timeline", "grammar-vs", "pattern-completion", "correction", "form-transform", "sort", "scramble"];
const LISTENING = ["comprehension", "drills", "numbers"];
const READING = ["texts", "sentences", "context"];
const CONJUGATION = ["verb-quiz", "verb-fill", "adj-quiz", "adj-fill", "mixed", "volitional-drill", "flashcard"];
const QUESTS = ["detective-board", "daily-quest", "daily-mix"];
const MATCH = ["vocab-match", "kanji-match"];
const FLASHCARDS = ["vocab-flashcard", "kanji-flashcard", "grammar-flashcard", "minna-vocab", "minna-grammar", "bookmarks-flashcard"];
const QUIZ = ["vocab-quiz", "kanji-quiz", "grammar-quiz"];
const GODOT_TOOL_GAMEPLAY = {
  startSpeedMemory: { mode: "speed-memory", domain: "mixed" },
  openRandomReview: { mode: "random-review", domain: "mixed", passive: true },
  openWeakDrill: { mode: "weak-drill", domain: "vocab" },
  openDailyMiniLesson: { mode: "daily-mini-lesson", domain: "mixed" },
  openDailyListening: { mode: "daily-listening", domain: "listening" },
  openMorningQuiz: { mode: "morning-quiz", domain: "mixed" },
  openReadingSpeed: { mode: "reading-speed", domain: "reading", passive: true },
  openTimedCards: { mode: "timed-cards", domain: "vocab", passive: true },
  openAudioFirstCards: { mode: "audio-first-cards", domain: "listening", passive: true },
  openReverseCards: { mode: "reverse-cards", domain: "vocab", passive: true },
  openContextCards: { mode: "context-cards", domain: "vocab", passive: true },
  openKanjiComponentCards: { mode: "kanji-component-cards", domain: "kanji", passive: true },
  openGrammarPatternCards: { mode: "grammar-pattern-cards", domain: "grammar", passive: true },
  openConversationCards: { mode: "conversation-cards", domain: "listening", passive: true },
  openErrorFocusedCards: { mode: "error-focused-cards", domain: "mixed", passive: true },
  openMinnaLessonCards: { mode: "minna-lesson-cards", domain: "minna", passive: true },
  openDailyChallenge: { mode: "daily-challenge-cards", domain: "mixed", passive: true },
  openShadowing: { mode: "shadowing-cards", domain: "listening", passive: true }
};
const LEGACY = Object.values(GODOT_TOOL_GAMEPLAY).filter((game) => !["speed-memory", "random-review"].includes(game.mode)).map((game) => game.mode);
const GAMEPLAY_ASSESSMENTS = /* @__PURE__ */ new Set([
  "true-false",
  "speed",
  "listening",
  "fill-blank",
  "sentences",
  "context",
  "legacy-bingo",
  "word-relay",
  "synonym-quiz",
  "stroke-count",
  "mind-missing-piece",
  "mind-time-bomb",
  "mind-visual-grid",
  "listening-convo-order",
  "trans-intrans",
  ...Object.values(GODOT_TOOL_GAMEPLAY).filter((game) => !game.passive).map((game) => game.mode),
  ...QUESTS,
  ...MATCH,
  ...FLASHCARDS,
  ...QUIZ,
  ...CONJUGATION.map((mode) => `conjugation-${mode}`)
]);
const GAMEPLAY_ANSWER_SCORES = /* @__PURE__ */ new Set([
  ...VOCAB,
  "match-drag",
  "vocab-ninja",
  "ninja-typing",
  "izakaya",
  "sushi-chef",
  "kanji-battle",
  "arena-blitz",
  "anime-quotes",
  "palace",
  ...BOSS.map((tier) => `boss-${tier}`),
  ...GRAMMAR,
  ...GRAMMAR_STUDY.map((mode) => `grammar-${mode}`),
  ...MIND.map((mode) => `mind-${mode}`),
  "texts",
  "scripts"
]);
const MODES = {
  "vocab-dojo": [...VOCAB, "word-relay", "synonym-quiz", "trans-intrans", "match", "match-drag", "meaning-sprint", "flashcard", "quiz"],
  "conjugation-dojo": [...CONJUGATION, "rhythm-drill"],
  "adventure-arena": ADVENTURE,
  "story-mode": STORY,
  "boss-battle": BOSS,
  "mind-tricks": MIND,
  "puzzle-world": PUZZLE.filter((mode) => mode !== "speed-memory"),
  "particle-dojo": PARTICLE,
  "kanji-academy": [...KANJI, "match", "flashcard", "quiz"],
  "grammar-arena": [...GRAMMAR, ...GRAMMAR_STUDY, "flashcard", "quiz"],
  "listening-lab": [...LISTENING, "convo-order", "dialogue", "radio", "scripts"],
  "reading-room": [...READING, "passages"],
  "daily-practice": ["today", "challenge", "bookmarks"],
  "minna-lessons": ["vocab", "grammar"]
};
function resolveGameplayMode(trainer, mode) {
  if (!Object.hasOwn(MODES, trainer) || !MODES[trainer].includes(mode)) return null;
  if (trainer === "listening-lab" && mode === "convo-order") return "listening-convo-order";
  if (trainer === "boss-battle") return `boss-${mode}`;
  if (trainer === "mind-tricks") return `mind-${mode}`;
  if (trainer === "conjugation-dojo" && mode !== "rhythm-drill") return `conjugation-${mode}`;
  if (trainer === "grammar-arena" && GRAMMAR_STUDY.includes(mode)) return `grammar-${mode}`;
  if (trainer === "vocab-dojo" && mode === "speed-run") return "vocab-ninja";
  if (trainer === "vocab-dojo" && mode === "meaning-sprint") return "speed-run";
  if (trainer === "reading-room" && mode === "passages") return "detective-board";
  if (trainer === "daily-practice") return { challenge: "daily-quest", today: "daily-mix", bookmarks: "bookmarks-flashcard" }[mode];
  if (trainer === "minna-lessons") return `minna-${mode}`;
  if (mode === "flashcard" || mode === "quiz") return `${trainer.split("-")[0]}-${mode}`;
  if (mode === "match") return trainer === "kanji-academy" ? "kanji-match" : "vocab-match";
  return mode;
}
async function loadGameplayConfig(mode, source, options = {}) {
  var _a, _b;
  if (isN5Only()) {
    const supported = ["texts", "dialogue", "vocab-quiz", "kanji-quiz", "grammar-quiz", "vocab-flashcard", "kanji-flashcard", "grammar-flashcard", "vocab-match", "kanji-match", "minna-vocab", "minna-grammar", "bookmarks-flashcard"];
    if (!supported.includes(mode)) return null;
    const passage = (_a = options.passage) != null ? _a : source == null ? void 0 : source.passage;
    if (mode === "texts" && passage && ((_b = passage.recommendedLevel) != null ? _b : passage.level) !== "N5") return null;
    source = getN5PracticeSource(source);
    options = getN5PracticeOptions(options);
  }
  const config = await buildGameplayConfig(mode, source, options);
  if (!config || config.unavailable) return config;
  if (["random-review", "mind-time-bomb", "mind-visual-grid", "listening-convo-order", "trans-intrans"].includes(mode)) return config;
  const { withGodotGameplaySupport } = await __vitePreload(async () => {
    const { withGodotGameplaySupport: withGodotGameplaySupport2 } = await import("./godot-learning-DWf_Jgz3.js").then((n) => n.q);
    return { withGodotGameplaySupport: withGodotGameplaySupport2 };
  }, true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]) : void 0, import.meta.url);
  return withGodotGameplaySupport(mode, config, source);
}
async function buildGameplayConfig(mode, source, options) {
  var _a, _b;
  if (mode === "mind-visual-grid") {
    const { buildVisualGridConfig } = await __vitePreload(async () => {
      const { buildVisualGridConfig: buildVisualGridConfig2 } = await import("./godot-gameplay-visual-grid-B2uebFR3.js");
      return { buildVisualGridConfig: buildVisualGridConfig2 };
    }, true ? __vite__mapDeps([11,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    return buildVisualGridConfig(source, options);
  }
  if (mode === "listening-convo-order") {
    const { buildConvoOrderConfig } = await __vitePreload(async () => {
      const { buildConvoOrderConfig: buildConvoOrderConfig2 } = await import("./godot-gameplay-convo-order-BcStNLfd.js");
      return { buildConvoOrderConfig: buildConvoOrderConfig2 };
    }, true ? [] : void 0, import.meta.url);
    return buildConvoOrderConfig(source, options);
  }
  if (mode === "trans-intrans") {
    const { buildTransIntransConfig } = await __vitePreload(async () => {
      const { buildTransIntransConfig: buildTransIntransConfig2 } = await import("./godot-gameplay-trans-intrans-DOIzxy11.js");
      return { buildTransIntransConfig: buildTransIntransConfig2 };
    }, true ? __vite__mapDeps([12,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    return buildTransIntransConfig(source, options);
  }
  if (mode === "stroke-count") {
    const { buildStrokeCountConfig } = await __vitePreload(async () => {
      const { buildStrokeCountConfig: buildStrokeCountConfig2 } = await import("./godot-gameplay-stroke-count-DRYMPLGP.js");
      return { buildStrokeCountConfig: buildStrokeCountConfig2 };
    }, true ? __vite__mapDeps([13,2,3,4,5,6,7,8,1]) : void 0, import.meta.url);
    return buildStrokeCountConfig(source, options);
  }
  if (mode === "synonym-quiz") {
    const { buildSynonymConfig } = await __vitePreload(async () => {
      const { buildSynonymConfig: buildSynonymConfig2 } = await import("./godot-gameplay-synonym-CKLZ0K6Y.js");
      return { buildSynonymConfig: buildSynonymConfig2 };
    }, true ? __vite__mapDeps([14,1,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    return buildSynonymConfig(source, options);
  }
  if (mode === "mind-time-bomb") {
    const { buildTimeBombConfig } = await __vitePreload(async () => {
      const { buildTimeBombConfig: buildTimeBombConfig2 } = await import("./godot-gameplay-time-bomb-CoeEHPC6.js");
      return { buildTimeBombConfig: buildTimeBombConfig2 };
    }, true ? __vite__mapDeps([15,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    return buildTimeBombConfig(source, options);
  }
  if (mode === "mind-missing-piece") {
    const { buildMissingPieceConfig } = await __vitePreload(async () => {
      const { buildMissingPieceConfig: buildMissingPieceConfig2 } = await import("./godot-gameplay-missing-piece-DgpaWWon.js");
      return { buildMissingPieceConfig: buildMissingPieceConfig2 };
    }, true ? __vite__mapDeps([16,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    return buildMissingPieceConfig(source, options);
  }
  if (mode === "word-relay") {
    const { buildWordRelayConfig } = await __vitePreload(async () => {
      const { buildWordRelayConfig: buildWordRelayConfig2 } = await import("./godot-gameplay-word-relay-CeSN0UBm.js");
      return { buildWordRelayConfig: buildWordRelayConfig2 };
    }, true ? __vite__mapDeps([17,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    return buildWordRelayConfig(source, options);
  }
  if (mode === "random-review") {
    const { buildRandomReviewConfig } = await __vitePreload(async () => {
      const { buildRandomReviewConfig: buildRandomReviewConfig2 } = await import("./godot-random-review-DWjWn2VB.js");
      return { buildRandomReviewConfig: buildRandomReviewConfig2 };
    }, true ? __vite__mapDeps([18,9,2,3,4,5,6,7,8,0,1,10]) : void 0, import.meta.url);
    return buildRandomReviewConfig(source, options);
  }
  if (VOCAB.includes(mode)) {
    const { buildVocabGameConfig } = await __vitePreload(async () => {
      const { buildVocabGameConfig: buildVocabGameConfig2 } = await import("./godot-gameplay-vocab-IQ_NcL7A.js");
      return { buildVocabGameConfig: buildVocabGameConfig2 };
    }, true ? __vite__mapDeps([19,2,3,4,5,6,7,8,20,21]) : void 0, import.meta.url);
    return buildVocabGameConfig(mode, source, options);
  }
  if (["match-drag", "rhythm-drill"].includes(mode)) {
    const { buildInteractionGameConfig } = await __vitePreload(async () => {
      const { buildInteractionGameConfig: buildInteractionGameConfig2 } = await import("./godot-gameplay-interaction-BPkRhM93.js");
      return { buildInteractionGameConfig: buildInteractionGameConfig2 };
    }, true ? __vite__mapDeps([22,1,2,3,4,5,6,7,8,23,9]) : void 0, import.meta.url);
    return buildInteractionGameConfig(mode, source, options);
  }
  if (ADVENTURE.includes(mode)) {
    const { buildAdventureGameConfig } = await __vitePreload(async () => {
      const { buildAdventureGameConfig: buildAdventureGameConfig2 } = await import("./godot-gameplay-adventure-B4eE7sc5.js");
      return { buildAdventureGameConfig: buildAdventureGameConfig2 };
    }, true ? __vite__mapDeps([24,0,1,2,3,4,5,6,7,8,9,10,25]) : void 0, import.meta.url);
    return buildAdventureGameConfig(mode, source, options);
  }
  if (STORY.includes(mode) || BOSS.some((tier) => mode === `boss-${tier}`)) {
    const { buildStoryGameConfig } = await __vitePreload(async () => {
      const { buildStoryGameConfig: buildStoryGameConfig2 } = await import("./godot-gameplay-story-tCrKjdLi.js");
      return { buildStoryGameConfig: buildStoryGameConfig2 };
    }, true ? __vite__mapDeps([26,27,28]) : void 0, import.meta.url);
    return buildStoryGameConfig(mode, source, options);
  }
  if (mode.startsWith("mind-") && MIND.includes(mode.slice(5))) {
    const { buildMindGameConfig } = await __vitePreload(async () => {
      const { buildMindGameConfig: buildMindGameConfig2 } = await import("./godot-gameplay-mind-B_py4_fU.js");
      return { buildMindGameConfig: buildMindGameConfig2 };
    }, true ? __vite__mapDeps([29,0,1,2,3,4,5,6,7,8,9,10,23]) : void 0, import.meta.url);
    return buildMindGameConfig(mode.slice(5), source, options);
  }
  if (PUZZLE.includes(mode)) {
    const { buildPuzzleGameConfig } = await __vitePreload(async () => {
      const { buildPuzzleGameConfig: buildPuzzleGameConfig2 } = await import("./godot-gameplay-puzzles-Dp1MP0tQ.js");
      return { buildPuzzleGameConfig: buildPuzzleGameConfig2 };
    }, true ? __vite__mapDeps([30,0,1,2,3,4,5,6,7,8,9,10,31]) : void 0, import.meta.url);
    return buildPuzzleGameConfig(mode, source, options);
  }
  if (PARTICLE.includes(mode)) {
    const { buildParticleGameConfig } = await __vitePreload(async () => {
      const { buildParticleGameConfig: buildParticleGameConfig2 } = await import("./godot-gameplay-particle-B94qacbJ.js");
      return { buildParticleGameConfig: buildParticleGameConfig2 };
    }, true ? __vite__mapDeps([32,33]) : void 0, import.meta.url);
    return buildParticleGameConfig(mode, source, options);
  }
  if (KANJI.includes(mode)) {
    const { buildKanjiGameConfig } = await __vitePreload(async () => {
      const { buildKanjiGameConfig: buildKanjiGameConfig2 } = await import("./godot-gameplay-kanji-Cq8JczD_.js");
      return { buildKanjiGameConfig: buildKanjiGameConfig2 };
    }, true ? __vite__mapDeps([34,23,9,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    return buildKanjiGameConfig(mode, source, options);
  }
  const grammarMode = mode.replace(/^grammar-(?=fill-blank$|cloze$|particles$|true-false$)/, "");
  if (GRAMMAR.includes(mode) || mode !== grammarMode && GRAMMAR_STUDY.includes(grammarMode)) {
    const { buildGrammarGameConfig } = await __vitePreload(async () => {
      const { buildGrammarGameConfig: buildGrammarGameConfig2 } = await import("./godot-gameplay-grammar-BgZp5XTc.js");
      return { buildGrammarGameConfig: buildGrammarGameConfig2 };
    }, true ? __vite__mapDeps([35,36]) : void 0, import.meta.url);
    return buildGrammarGameConfig(grammarMode, source, options);
  }
  if (LISTENING.includes(mode)) {
    const { buildListeningGameConfig } = await __vitePreload(async () => {
      const { buildListeningGameConfig: buildListeningGameConfig2 } = await import("./godot-gameplay-listening-nx5stzZ4.js");
      return { buildListeningGameConfig: buildListeningGameConfig2 };
    }, true ? __vite__mapDeps([37,23,9,2,3,4,5,6,7,8,0,1,10]) : void 0, import.meta.url);
    return buildListeningGameConfig(mode, source, options);
  }
  if (["dialogue", "radio", "scripts"].includes(mode)) {
    const { buildMediaGameConfig: buildMediaGameConfig2 } = await __vitePreload(async () => {
      const { buildMediaGameConfig: buildMediaGameConfig3 } = await Promise.resolve().then(() => godotGameplayMedia);
      return { buildMediaGameConfig: buildMediaGameConfig3 };
    }, true ? void 0 : void 0, import.meta.url);
    return buildMediaGameConfig2(mode, source, options);
  }
  if (mode === "vocab-ninja") {
    const { buildVocabNinjaConfig } = await __vitePreload(async () => {
      const { buildVocabNinjaConfig: buildVocabNinjaConfig2 } = await import("./godot-gameplay-vocab-ninja-DWS87yjS.js");
      return { buildVocabNinjaConfig: buildVocabNinjaConfig2 };
    }, true ? __vite__mapDeps([38,2,3,4,5,6,7,8,39]) : void 0, import.meta.url);
    return buildVocabNinjaConfig(source, options);
  }
  if (LEGACY.includes(mode)) {
    const { buildLegacyGameConfig } = await __vitePreload(async () => {
      const { buildLegacyGameConfig: buildLegacyGameConfig2 } = await import("./godot-gameplay-legacy-DPFtNWOA.js");
      return { buildLegacyGameConfig: buildLegacyGameConfig2 };
    }, true ? __vite__mapDeps([40,0,1,2,3,4,5,6,7,8,9,10]) : void 0, import.meta.url);
    return buildLegacyGameConfig(mode, source, options);
  }
  if (READING.includes(mode)) {
    const { buildReadingGameConfig } = await __vitePreload(async () => {
      const { buildReadingGameConfig: buildReadingGameConfig2 } = await import("./godot-gameplay-reading-CsUPrdEf.js");
      return { buildReadingGameConfig: buildReadingGameConfig2 };
    }, true ? __vite__mapDeps([41,0,1,2,3,4,5,6,7,8,9,10,19,20,21]) : void 0, import.meta.url);
    return buildReadingGameConfig(mode, source, options);
  }
  if (mode.startsWith("conjugation-") && CONJUGATION.includes(mode.slice(12))) {
    const { buildConjugationGameConfig } = await __vitePreload(async () => {
      const { buildConjugationGameConfig: buildConjugationGameConfig2 } = await import("./godot-gameplay-conjugation-BiaS72DZ.js");
      return { buildConjugationGameConfig: buildConjugationGameConfig2 };
    }, true ? __vite__mapDeps([42,43]) : void 0, import.meta.url);
    return buildConjugationGameConfig(mode.slice(12), source, options);
  }
  if (QUESTS.includes(mode)) {
    const { buildQuestGameConfig } = await __vitePreload(async () => {
      const { buildQuestGameConfig: buildQuestGameConfig2 } = await import("./godot-gameplay-quests-cqal6vcC.js");
      return { buildQuestGameConfig: buildQuestGameConfig2 };
    }, true ? __vite__mapDeps([44,45,2,3,4,5,6,7,8,19,20,21]) : void 0, import.meta.url);
    return buildQuestGameConfig(mode, source, options);
  }
  if (MATCH.includes(mode)) {
    const { buildMatchGameConfig } = await __vitePreload(async () => {
      const { buildMatchGameConfig: buildMatchGameConfig2 } = await import("./godot-gameplay-match-C8DQ3zky.js");
      return { buildMatchGameConfig: buildMatchGameConfig2 };
    }, true ? __vite__mapDeps([46,2,3,4,5,6,7,8,19,20,21]) : void 0, import.meta.url);
    return buildMatchGameConfig(mode, source, options);
  }
  if (FLASHCARDS.includes(mode)) {
    const { buildFlashcardGameConfig } = await __vitePreload(async () => {
      const { buildFlashcardGameConfig: buildFlashcardGameConfig2 } = await import("./godot-gameplay-flashcards-BVqOb1go.js");
      return { buildFlashcardGameConfig: buildFlashcardGameConfig2 };
    }, true ? __vite__mapDeps([47,23,9,2,3,4,5,6,7,8]) : void 0, import.meta.url);
    if (mode.startsWith("minna-") && options.lessonId == null) {
      const { selectMinnaPuzzleLesson } = await __vitePreload(async () => {
        const { selectMinnaPuzzleLesson: selectMinnaPuzzleLesson2 } = await import("./godot-minna-puzzles-CpQWdsId.js");
        return { selectMinnaPuzzleLesson: selectMinnaPuzzleLesson2 };
      }, true ? __vite__mapDeps([48,2,3,4,5,6,7,8]) : void 0, import.meta.url);
      const lessons = Object.fromEntries(Object.entries((_a = source.minna) != null ? _a : {}).filter(([id]) => Number(id) >= (options.lessonStart || 1) && Number(id) <= (options.lessonCap || Infinity)));
      const lessonId = selectMinnaPuzzleLesson(lessons, (_b = options.learning) == null ? void 0 : _b.lessonProgress);
      return buildFlashcardGameConfig(mode, source, { ...options, lessonId });
    }
    return buildFlashcardGameConfig(mode, source, options);
  }
  if (QUIZ.includes(mode)) {
    const { buildQuizGameConfig } = await __vitePreload(async () => {
      const { buildQuizGameConfig: buildQuizGameConfig2 } = await import("./godot-gameplay-quiz-B_6hJaEJ.js");
      return { buildQuizGameConfig: buildQuizGameConfig2 };
    }, true ? __vite__mapDeps([49,2,3,4,5,6,7,8,19,20,21,46]) : void 0, import.meta.url);
    return buildQuizGameConfig(mode, source, options);
  }
  return null;
}
function readGameplayResult(data) {
  const { correct, attempted } = data;
  if (!Number.isInteger(correct) || !Number.isInteger(attempted) || correct < 0 || correct > attempted || attempted > 500) return null;
  return { correct, attempted };
}
function readGameplayReward(mode, stats, correct, config) {
  var _a;
  const { score, victory } = stats != null ? stats : {};
  if (mode === "kanji-battle" && correct <= 5 && score === correct * 100 && victory === (correct === 5)) {
    return { xp: score, coins: victory ? 50 : 10, bounty: victory ? ["kanji", 1] : null };
  }
  if (!Number.isInteger(score) || score <= 0) return null;
  if (mode === "ninja-typing") {
    const longest = ((_a = config == null ? void 0 : config.words) != null ? _a : []).reduce((length, word) => {
      var _a2, _b;
      return Math.max(length, ((_b = (_a2 = word.primary_romaji) != null ? _a2 : word.romaji) != null ? _b : "").length);
    }, 0);
    if (score % 10 === 0 && score <= correct * longest * 10) {
      return { xp: score, coins: Math.floor(score / 10), bounty: ["typing", Math.floor(score / 10)] };
    }
  }
  if (mode === "izakaya" && score % 5 === 0 && correct <= 250 && score <= correct * 10) {
    return { xp: score, coins: Math.floor(score / 2), bounty: ["izakaya", correct] };
  }
  if (mode === "sushi-chef" && score % 5 === 0 && score <= correct * 20 && score <= 5e3) {
    return { xp: score, coins: Math.floor(score / 2) };
  }
  if (mode === "anime-quotes" && correct <= 10 && score === correct * 10) {
    return { xp: score, coins: Math.floor(score / 2) };
  }
  return null;
}
function readGameplayAssessment(mode, event, itemKeys) {
  if (!GAMEPLAY_ASSESSMENTS.has(mode) || typeof (event == null ? void 0 : event.correct) !== "boolean") return null;
  const { itemKey, correct } = event;
  if (mode === "daily-listening" ? itemKey !== "" : !itemKeys.has(itemKey)) return null;
  if (mode === "word-relay" && event.skipped === true && correct) return null;
  const quality = correct && Number.isInteger(event.quality) && event.quality >= 0 && event.quality <= 3 ? event.quality : correct ? event.assisted === true ? 1 : 2 : 0;
  return { itemKey, correct, quality, ...mode === "word-relay" && event.skipped === true ? { skipped: true } : {} };
}
function readRaidDamage(event, config) {
  const weapon = config.equipped_weapon === "wpn_katana" ? 1.1 : config.equipped_weapon === "wpn_naginata" ? 1.2 : 1;
  const armor = config.equipped_armor === "arm_mecha" ? 1.15 : 1;
  const adjusted = (damage) => Math.floor(Math.floor(damage * weapon) * armor);
  if (!Number.isInteger(event == null ? void 0 : event.damage) || event.damage < adjusted(50) || event.damage > adjusted(149)) return null;
  return event.damage;
}
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
function cleanMediaSpeech(value) {
  return text(value).replace(/<[^>]*>/gu, "").replace(/\([^)]*\)/gu, "").replace(/\*\*/gu, "").replace(/[\u0000-\u001f\u007f]/gu, " ").replace(/[→📝📖🈁📗🔀]/gu, "").replace(/\s+/gu, " ").trim().slice(0, 2e3);
}
function makeCatalog() {
  const speechCatalog = [];
  const seen = /* @__PURE__ */ new Map();
  const add = (value, lang = "ja-JP", localOnly = false, reading = "", romaji = "") => {
    const spoken = cleanMediaSpeech(value);
    if (!spoken) return -1;
    const speechText = lang === "ja-JP" ? getJapaneseHiragana(spoken, reading, romaji) : "";
    const key = `${lang}:${localOnly}:${spoken}:${speechText}`;
    if (!seen.has(key)) {
      seen.set(key, speechCatalog.length);
      speechCatalog.push({ text: spoken, lang, localOnly, ...speechText ? { speechText } : {} });
    }
    return seen.get(key);
  };
  return { speechCatalog, add };
}
function sections(rows, childKey) {
  const result = /* @__PURE__ */ new Map();
  array(rows).forEach((row) => {
    var _a, _b;
    if (!row || typeof row !== "object") return;
    const nested = row[childKey];
    const id = String(Array.isArray(nested) ? row.id : (_b = (_a = row.sectionId) != null ? _a : row._section) != null ? _b : "all");
    if (!result.has(id)) result.set(id, { id, label: text(row.name || row.sectionName || row.sectionTitle) || id, items: [] });
    result.get(id).items.push(...Array.isArray(nested) ? nested : [row]);
  });
  return [...result.values()];
}
function exampleRows(item) {
  const examples = [...array(item.examples), item.example].map((raw) => {
    const parsed = parseExample(raw);
    return parsed ? { ...parsed, reading: typeof raw === "object" ? (raw == null ? void 0 : raw.reading) || (raw == null ? void 0 : raw.hiragana) : "" } : null;
  }).filter((row) => (row == null ? void 0 : row.jp) && row.vi);
  if (examples.length) return examples;
  return text(item.content).split("\n").flatMap((line) => {
    const stripped = line.replace(/^[-・•*]\s*/u, "").replace(/\*\*/gu, "").trim();
    const arrow = stripped.indexOf("→");
    if (arrow < 1 || !/[ぁ-ヺ㐀-鿿]/u.test(stripped.slice(0, arrow))) return [];
    return [{ jp: stripped.slice(0, arrow).replace(/\([^)]*\)/gu, "").trim(), vi: stripped.slice(arrow + 1).trim(), romaji: "" }];
  });
}
function speechStep(catalog, value, lang, display = {}, reading = "", romaji = "") {
  const speechId = catalog.add(value, lang, false, reading, romaji);
  return speechId < 0 ? [] : [{ speechId, ...display }];
}
function displaySupport(jp, reading = "", romaji = "") {
  const hiragana = getJapaneseHiragana(jp, reading, romaji);
  return { hiragana, romaji: getJapaneseRomaji(hiragana, romaji, jp) };
}
function vocabTrack(item, catalog, type = "vocab") {
  const word = text(item.word || item.jp);
  const vi = text(item.meaning || item.vi);
  if (!word || !vi) return null;
  return { type, jp: word, vi, ...displaySupport(word, item.reading || item.hiragana, item.romaji), steps: [
    ...speechStep(catalog, word, "ja-JP", {}, item.reading || item.hiragana, item.romaji),
    { waitMs: 420 },
    ...speechStep(catalog, vi, "vi-VN")
  ] };
}
function kanjiTrack(item, catalog) {
  const adapter = accessorsFor({ ...item, kind: "kanji" });
  const jp = adapter.getQuestion(item);
  const vi = adapter.getAnswer(item);
  if (!jp || !vi) return null;
  const reading = adapter.getReading(item).replace(/\([a-zA-Z,\s]+\)/gu, "").replace(/[()（）]/gu, "").trim();
  const primary = preferStandaloneReading({ on: item.on || item.onReadings, kun: item.kun || item.kunReadings });
  const firstCompound = array(item.compounds)[0];
  const compound = typeof firstCompound === "object" ? text((firstCompound == null ? void 0 : firstCompound.compound) || (firstCompound == null ? void 0 : firstCompound.word)) : text(item.compounds).split(",")[0].split(/[(-]/u)[0].trim();
  return { type: "kanji", jp, vi, ...displaySupport(jp, primary == null ? void 0 : primary.base), steps: [
    ...speechStep(catalog, jp, "ja-JP", {}, primary == null ? void 0 : primary.base),
    ...reading ? [{ waitMs: 500 }, ...speechStep(catalog, reading, "ja-JP", { detail: reading })] : [],
    { waitMs: 360 },
    ...speechStep(catalog, vi, "vi-VN"),
    ...compound ? speechStep(catalog, compound, "ja-JP", { detail: compound }, firstCompound == null ? void 0 : firstCompound.reading, firstCompound == null ? void 0 : firstCompound.romaji) : []
  ] };
}
function grammarTrack(item, catalog) {
  const examples = exampleRows(item);
  if (!examples.length) return null;
  return {
    type: "grammar",
    jp: text(item.title || item.pattern),
    vi: text(item.purpose || item.usage || item.explanation),
    romaji: "",
    steps: examples.flatMap((example, index) => [
      ...speechStep(catalog, example.jp, "ja-JP", { jp: example.jp, vi: example.vi, ...displaySupport(example.jp, example.reading, example.romaji), detail: `Ví dụ ${index + 1}/${examples.length}` }, example.reading, example.romaji),
      { waitMs: 320 },
      ...speechStep(catalog, example.vi, "vi-VN"),
      { waitMs: 280 }
    ])
  };
}
function buildMediaGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  if (!["dialogue", "radio", "scripts"].includes(mode)) return null;
  const catalog = makeCatalog();
  if (mode === "scripts") {
    const scripts = array((_b = (_a = source.listening) != null ? _a : source.scripts) != null ? _b : listeningData.scripts);
    const lessonId = (_e = (_c = options.lessonId) != null ? _c : source.lessonId) != null ? _e : (_d = scripts[0]) == null ? void 0 : _d.id;
    const original = scripts.find((lesson) => String(lesson == null ? void 0 : lesson.id) === String(lessonId));
    if (!original) return null;
    const turns = array(original.turns).filter((turn) => turn && text(turn.text)).map((turn) => ({
      speaker: text(turn.speaker),
      text: text(turn.text),
      ...text(turn.reading) ? { reading: text(turn.reading) } : {},
      ...text(turn.romaji) ? { romaji: text(turn.romaji) } : {},
      ...text(turn.vi) ? { vi: text(turn.vi) } : {}
    }));
    const questions = array(original.questions).filter((question) => question && text(question.prompt) && Array.isArray(question.options) && question.options.length >= 2 && question.options.length <= 6 && question.options.every((option) => text(option)) && Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length && text(question.explanation)).map((question, index) => ({
      id: text(question.id) || `${original.id}:${index}`,
      prompt: question.prompt,
      options: [...question.options],
      answer: question.answer,
      explanation: question.explanation
    }));
    if (!turns.length || !questions.length || questions.length !== array(original.questions).length) return null;
    const speechId = catalog.add(
      turns.map((turn) => turn.text).join("\n"),
      "ja-JP",
      false,
      turns.map((turn) => getJapaneseHiragana(turn.text, turn.reading, turn.romaji) || turn.text).join("\n")
    );
    if (speechId < 0) return null;
    return { mode, lesson: {
      id: String(original.id),
      topic: text(original.topic),
      turns,
      questions,
      speechId,
      watchdogMs: Math.max(45e3, (Number(original.seconds) || 0) * 3e3)
    }, speechCatalog: catalog.speechCatalog, jpRate: 0.85 };
  }
  if (mode === "dialogue") {
    const scenarios = DIALOGUE_SCENARIOS.filter((item) => !isN5Only() || getDialoguePracticeLevel(item.id) === "N5").map((scenario) => ({
      id: scenario.id,
      title: scenario.title,
      situation: scenario.situation,
      localOnly: scenario.id === "yokohama-shibuya",
      turns: getScenarioItems(scenario).map((turn) => ({
        ...turn,
        ...displaySupport(turn.jp, turn.reading || turn.hint, turn.romaji),
        // Dialogue pronunciations are authored alongside each complete turn.
        // Preserve spacing, particles and long vowels even when generic alignment is stricter.
        ...text(turn.romaji) ? { romaji: text(turn.romaji) } : {},
        speechId: catalog.add(turn.jp, "ja-JP", scenario.id === "yokohama-shibuya", turn.reading || turn.hint, turn.romaji),
        choiceSpeechIds: array(turn.choices).map((choice) => catalog.add(
          choice,
          "ja-JP",
          scenario.id === "yokohama-shibuya",
          choice === turn.jp ? turn.reading || turn.hint : "",
          choice === turn.jp ? turn.romaji : ""
        ))
      }))
    }));
    const scenarioId = (_f = options.scenarioId) != null ? _f : scenarios[0].id;
    if (!scenarios.some((scenario) => scenario.id === scenarioId)) return null;
    return { mode, scenarios, scenarioId, speechCatalog: catalog.speechCatalog, autoplayMs: 300, jpRate: 0.9, slowRate: 0.65 };
  }
  const sources = [
    { id: "vocab", label: "Từ vựng", sections: sections(source.vocab, "entries").map((group) => ({ ...group, tracks: group.items.flatMap((item) => [
      vocabTrack(item, catalog),
      item.word2 && item.meaning2 ? vocabTrack({ word: item.word2, meaning: item.meaning2, reading: item.reading2, romaji: item.romaji2 }, catalog) : null
    ]).filter(Boolean) })) },
    { id: "kanji", label: "Kanji", sections: sections(source.kanji, "entries").map((group) => ({ ...group, tracks: group.items.map((item) => kanjiTrack(item, catalog)).filter(Boolean) })) },
    { id: "grammar", label: "Ngữ pháp", sections: sections(source.grammar, "patterns").filter((group) => group.id !== "0").map((group) => ({ ...group, tracks: group.items.map((item) => grammarTrack(item, catalog)).filter(Boolean) })) },
    { id: "minna", label: "Minna", sections: Object.entries((_g = source.minna) != null ? _g : {}).sort(([left], [right]) => Number(left) - Number(right)).flatMap(([lesson, data]) => {
      var _a2;
      return [
        { id: `V_${lesson}`, label: `Bài ${lesson} · Từ vựng`, tracks: array(data.vocab).map((item) => vocabTrack(item, catalog, "minna")).filter(Boolean) },
        { id: `G_${lesson}`, label: `Bài ${lesson} · Ngữ pháp`, tracks: array((_a2 = data.grammarItems) != null ? _a2 : data.grammar).map((item) => grammarTrack(item, catalog)).filter(Boolean) }
      ];
    }) }
  ].map((group) => ({ ...group, sections: group.sections.filter((section) => section.tracks.length).map(({ id, label, tracks }) => ({ id, label, tracks })) })).filter((group) => group.sections.length);
  if (!sources.length) return null;
  const sourceId = (_h = options.sourceId) != null ? _h : sources[0].id;
  if (!sources.some((group) => group.id === sourceId)) return null;
  return {
    mode,
    sources,
    sourceId,
    sectionId: options.sectionId == null ? "-1" : String(options.sectionId),
    speechCatalog: catalog.speechCatalog,
    jpRate: 0.85,
    viRate: 1,
    nextTrackMs: 1e3,
    initialMs: 120,
    shuffle: Boolean(options.shuffle)
  };
}
function resolveMediaSpeechRequest(config, request) {
  var _a;
  if (!request || !Number.isSafeInteger(request.speechId) || request.speechId < 0 || !Number.isSafeInteger(request.requestId) || request.requestId < 1 || typeof request.rate !== "number" || !Number.isFinite(request.rate) || request.rate < 0.4 || request.rate > 1.8) return null;
  const entry = (_a = config == null ? void 0 : config.speechCatalog) == null ? void 0 : _a[request.speechId];
  if (!entry || !["ja-JP", "vi-VN"].includes(entry.lang) || typeof entry.localOnly !== "boolean") return null;
  const spoken = cleanMediaSpeech(entry.speechText || entry.text);
  return spoken ? { requestId: request.requestId, text: spoken, lang: entry.lang, localOnly: entry.localOnly, rate: request.rate } : null;
}
const godotGameplayMedia = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buildMediaGameConfig,
  cleanMediaSpeech,
  resolveMediaSpeechRequest
}, Symbol.toStringTag, { value: "Module" }));
function speakWithLocalVoice(text2, rate, engine) {
  const voice = engine == null ? void 0 : engine.getVoices().find((candidate) => candidate.localService && candidate.lang.toLowerCase().startsWith("ja"));
  if (!voice || typeof SpeechSynthesisUtterance !== "function") throw new Error("local-voice-unavailable");
  if (engine.speaking || engine.pending) throw new Error("voice-busy");
  const utterance = new SpeechSynthesisUtterance(normalizeJapaneseSpeech(text2));
  utterance.lang = "ja-JP";
  utterance.voice = voice;
  utterance.rate = rate;
  let finish;
  const promise = new Promise((resolve, reject) => {
    finish = resolve;
    utterance.onend = resolve;
    utterance.onerror = () => reject(new Error("speech-unavailable"));
  });
  engine.speak(utterance);
  return { promise, cancel() {
    utterance.onend = null;
    utterance.onerror = null;
    finish();
  } };
}
function createGameplaySpeech(onFinished) {
  let current;
  let lastRequest = 0;
  const engine = globalThis.speechSynthesis;
  function stop() {
    const previous = current;
    current = void 0;
    if (!previous) return;
    previous.handle.cancel();
    if (previous.paused && !previous.localOnly) engine == null ? void 0 : engine.resume();
  }
  function finish(requestId, success, error = "") {
    if ((current == null ? void 0 : current.id) !== requestId) return;
    current = void 0;
    onFinished(requestId, success, error);
  }
  function play(request, config) {
    const item = resolveMediaSpeechRequest(config, request);
    if (!item || item.requestId <= lastRequest) return;
    const { requestId, rate } = item;
    lastRequest = requestId;
    stop();
    if (isMuted()) {
      onFinished(requestId, false, "muted");
      return;
    }
    try {
      const handle = item.localOnly ? speakWithLocalVoice(item.text, rate, engine) : speakLongText(item.text, { lang: item.lang, rate, rejectOnError: true });
      current = { id: requestId, handle, localOnly: item.localOnly === true, paused: false };
      handle.promise.then(() => finish(requestId, true), () => finish(requestId, false, "speech-unavailable"));
    } catch (error) {
      onFinished(requestId, false, ["local-voice-unavailable", "voice-busy"].includes(error.message) ? error.message : "speech-unavailable");
    }
  }
  function control(command, requestId) {
    if ((current == null ? void 0 : current.id) !== requestId) return;
    if (command === "stop") stop();
    else if (command === "pause" && !current.localOnly) {
      current.handle.pause();
      current.paused = true;
    } else if (command === "resume" && current.paused) {
      current.handle.resume();
      current.paused = false;
    }
  }
  return { play, control, stop };
}
const SPEED_RUN_BEST_KEY = "n4_speed_run_pb";
const CONJUGATION_STATS_KEY = "n4-conj-stats-v1";
const CONJUGATION_REVIEW_KEY = "n4-conj-srs-v1";
const UNGRADED_SRS_MODES = /* @__PURE__ */ new Set(["mind-visual-grid", "listening-convo-order", "trans-intrans", "mind-missing-piece", "mind-time-bomb", "synonym-quiz", "stroke-count"]);
function readStoredJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (e) {
    return null;
  }
}
function getSpeedRunBest() {
  try {
    return Math.max(0, Number(localStorage.getItem(SPEED_RUN_BEST_KEY)) || 0);
  } catch (e) {
    return 0;
  }
}
function saveSpeedRunBest(score) {
  try {
    if (Number.isInteger(score) && score > getSpeedRunBest()) localStorage.setItem(SPEED_RUN_BEST_KEY, String(score));
  } catch (e) {
  }
}
function GameplayDialog({ trainerId, domain, mode, title, owner, configOptions, onClose, onRetry, onReadingSpeed, onNext }) {
  const dialog = reactExports.useRef(null);
  const iframe = reactExports.useRef(null);
  const heading = reactExports.useId();
  const [token] = reactExports.useState(() => globalThis.crypto.randomUUID());
  const [state, setState] = reactExports.useState("loading");
  const [frameUrl, setFrameUrl] = reactExports.useState();
  const [download, setDownload] = reactExports.useState(null);
  const [speechUnavailable, setSpeechUnavailable] = reactExports.useState(false);
  const [progressUnavailable, setProgressUnavailable] = reactExports.useState(false);
  const callbacks = reactExports.useRef({ onClose, onRetry, onReadingSpeed, onNext });
  reactExports.useLayoutEffect(() => {
    callbacks.current = { onClose, onRetry, onReadingSpeed, onNext };
  }, [onClose, onRetry, onReadingSpeed, onNext]);
  const requestClose = reactExports.useCallback(() => {
    const element = dialog.current;
    if (element == null ? void 0 : element.open) {
      element.focus({ preventScroll: true });
      element.close();
    }
    callbacks.current.onClose();
  }, []);
  useGamePlayerFocus(dialog, iframe, true, state === "ready");
  usePlayerDialog(dialog, true, requestClose);
  reactExports.useEffect(() => {
    var _a;
    let active = true;
    let initialized = false;
    let ready = false;
    let failed = false;
    let config;
    let readySource;
    let speechTextFor = (text2) => text2;
    let speech;
    let questionSpeech;
    let questionSpeechRequest = 0;
    let resultNumber = 0;
    let raidSequence = 0;
    let lastRaidHit = -Infinity;
    let assessmentSequence = 0;
    let assessmentCorrect = 0;
    let assessmentTotal = 0;
    let startedAt = Date.now();
    let itemKeys = /* @__PURE__ */ new Set();
    const recordedLegacyItems = /* @__PURE__ */ new Set();
    let restarting = false;
    let legacyFinished = false;
    let recordedReadingSpeed = false;
    let conjugation;
    let conjugationState;
    const url = getLearningFrameUrl();
    url.hash = "play";
    const guard = () => {
      var _a2;
      return active && owner === ((_a2 = useAppStore.getState().user) == null ? void 0 : _a2.id);
    };
    const fail = () => {
      if (!guard() || failed) return;
      failed = true;
      window.clearTimeout(timeout);
      setState("error");
    };
    let timeout;
    let lastLoaded = 0;
    const waitForBoot = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        if (!ready) fail();
      }, GAME_BOOT_TIMEOUT);
    };
    waitForBoot();
    const effects = createFeedback(iframe);
    const app = useAppStore.getState();
    const learning = useLearningStore.getState();
    const generation = (_a = learning.resetGeneration) != null ? _a : 0;
    const sameLearningGeneration = () => {
      var _a2;
      return ((_a2 = useLearningStore.getState().resetGeneration) != null ? _a2 : 0) === generation;
    };
    const stopQuestionSpeech = () => {
      questionSpeechRequest++;
      questionSpeech == null ? void 0 : questionSpeech.cancel();
      questionSpeech = void 0;
    };
    const scopedSpeech = createGameplaySpeech((requestId, success, error) => {
      var _a2, _b;
      if (!guard() || !sameLearningGeneration()) return;
      (_b = (_a2 = iframe.current) == null ? void 0 : _a2.contentWindow) == null ? void 0 : _b.postMessage({
        type: "n4-gameplay:speech-finished",
        token,
        mode,
        requestId,
        success,
        error
      }, url.origin);
    });
    const applyProgress = (operation) => {
      try {
        assertLearningOwnerReady();
        operation(useLearningStore.getState());
      } catch (e) {
        if (active) setProgressUnavailable(true);
      }
    };
    const context = { source: "godot-gameplay", domain, trainerId };
    const saveSession = (store, correct, attempted, sequence) => {
      if (!attempted) return;
      store.recordTrainerPlay(trainerId, correct, attempted);
      store.recordGameSession(trainerId, correct, attempted, Date.now() - startedAt, {
        answersAlreadyRecorded: true,
        id: `godot:${token}:${sequence}`,
        at: startedAt,
        domain
      });
    };
    const initialize = () => {
      if (initialized || failed || !guard() || !sameLearningGeneration() || !config || !readySource) return;
      initialized = true;
      readySource.postMessage({
        type: "n4-gameplay:init",
        mode,
        token,
        title,
        config,
        reduceMotion: reduceMotion(),
        touchInput: window.matchMedia("(pointer: coarse)").matches
      }, url.origin);
    };
    const receive = ({ origin, source, data }) => {
      var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
      if (failed || !guard() || !sameLearningGeneration() || !source || source !== ((_a2 = iframe.current) == null ? void 0 : _a2.contentWindow) || origin !== url.origin || !data) return;
      if (data.type === "n4-engine:progress") {
        const value = readEngineProgress(data);
        if (value && !ready && value.loaded >= lastLoaded) {
          if (value.loaded > lastLoaded) waitForBoot();
          lastLoaded = value.loaded;
          setDownload(value);
        }
        return;
      }
      if (data.type === "n4-learning:ready") {
        if (!readySource) waitForBoot();
        readySource = source;
        initialize();
        return;
      }
      if (data.type === "n4-learning:error") {
        fail();
        return;
      }
      if (!initialized || data.mode !== mode || data.token !== token) return;
      if (data.type === "n4-gameplay:loaded" && !ready) {
        ready = true;
        startedAt = Date.now();
        window.clearTimeout(timeout);
        setState("ready");
      } else if (data.type === "n4-gameplay:error") fail();
      else if (ready && data.type === "n4-gameplay:tap") effects.cue("tap");
      else if (ready && data.type === "n4-gameplay:feedback" && typeof data.correct === "boolean") {
        effects.cue(data.correct ? "correct" : "wrong");
      } else if (ready && data.type === "n4-gameplay:close") requestClose();
      else if (ready && mode === "texts" && data.type === "n4-gameplay:reading-speed" && !recordedReadingSpeed) {
        const cpm = (_b = data.entry) == null ? void 0 : _b.cpm;
        const title2 = (_c = configOptions == null ? void 0 : configOptions.passage) == null ? void 0 : _c.title;
        if (Number.isInteger(cpm) && cpm >= 10 && cpm <= 3e3 && title2 === ((_d = data.entry) == null ? void 0 : _d.title)) {
          recordedReadingSpeed = true;
          (_f = (_e = callbacks.current).onReadingSpeed) == null ? void 0 : _f.call(_e, { date: (/* @__PURE__ */ new Date()).toLocaleDateString("vi-VN"), cpm, title: title2 });
        }
      } else if (ready && mode === "texts" && data.type === "n4-gameplay:next" && resultNumber > 0) {
        requestClose();
        (_h = (_g = callbacks.current).onNext) == null ? void 0 : _h.call(_g);
      } else if (ready && UNGRADED_SRS_MODES.has(mode) && data.type === "n4-gameplay:restart" && resultNumber > 0 && !restarting) {
        restarting = true;
        callbacks.current.onRetry();
      } else if (ready && mode === "daily-challenge-cards" && data.type === "n4-gameplay:passive-completed") {
        const { completionKey, studyDateKey } = config;
        if (((_i = data.event) == null ? void 0 : _i.completionKey) !== completionKey || ((_j = data.event) == null ? void 0 : _j.studyDateKey) !== studyDateKey || ((_k = data.event) == null ? void 0 : _k.viewedCount) !== config.cards.length) return;
        try {
          const old = JSON.parse(localStorage.getItem("n4-study-days") || "[]");
          const dates = Array.isArray(old) ? old.filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)) : [];
          localStorage.setItem("n4-study-days", JSON.stringify([.../* @__PURE__ */ new Set([...dates, studyDateKey])].slice(-365)));
          localStorage.setItem(completionKey, "1");
        } catch (e) {
          setProgressUnavailable(true);
        }
      } else if (data.type === "n4-gameplay:speech-request") {
        stopQuestionSpeech();
        setSpeechUnavailable(false);
        scopedSpeech.play(data.request, config);
      } else if (data.type === "n4-gameplay:speech-control") scopedSpeech.control(data.command, data.requestId);
      else if (ready && data.type === "n4-gameplay:question-speech-stop") {
        stopQuestionSpeech();
        setSpeechUnavailable(false);
      } else if (ready && data.type === "n4-gameplay:question-speak" && typeof data.text === "string" && data.text.trim() && data.text.length <= 6e3) {
        stopQuestionSpeech();
        setSpeechUnavailable(false);
        const request = questionSpeechRequest;
        const unavailable = () => {
          if (guard() && sameLearningGeneration() && questionSpeechRequest === request) setSpeechUnavailable(true);
        };
        if (isMuted()) {
          unavailable();
          return;
        }
        speech == null ? void 0 : speech.cancel();
        scopedSpeech.stop();
        try {
          questionSpeech = speakLongText(speechTextFor(data.text), { rejectOnError: true });
          questionSpeech.promise.catch(unavailable);
        } catch (e) {
          unavailable();
        }
      } else if (data.type === "n4-gameplay:speak" && typeof data.text === "string" && data.text.length <= 220 && !isMuted()) {
        stopQuestionSpeech();
        setSpeechUnavailable(false);
        speech == null ? void 0 : speech.cancel();
        speech = speakLongText(speechTextFor(data.text));
        speech.promise.catch(() => {
        });
      } else if (ready && mode === "world-boss" && data.type === "n4-gameplay:progress") {
        const damage = readRaidDamage(data.event, config);
        if (!Number.isSafeInteger(data.sequence) || data.sequence <= raidSequence) return;
        raidSequence = data.sequence;
        if (damage === null || !Number.isSafeInteger(data.timeMs) || data.timeMs < 0 || data.timeMs - lastRaidHit < 450) return;
        lastRaidHit = data.timeMs;
        applyProgress((store) => {
          store.addBossDamage(damage);
          store.addCoins(Math.floor(damage / 10), "boss-raid");
          store.updateBountyProgress("boss", damage);
        });
      } else if (ready && data.type === "n4-gameplay:assessment" && data.sequence === assessmentSequence + 1) {
        assessmentSequence++;
        const answer = readGameplayAssessment(mode, data.event, itemKeys);
        if (!answer) return;
        if (UNGRADED_SRS_MODES.has(mode) && (legacyFinished || recordedLegacyItems.has(answer.itemKey))) return;
        const updatedConjugation = conjugation == null ? void 0 : conjugation.applyConjugationResult(config, conjugationState, data.event, Date.now());
        if (conjugation && !updatedConjugation) return;
        if (!answer.skipped && data.feedbackPlayed !== true) effects.cue(answer.correct ? "correct" : "wrong");
        applyProgress((store) => {
          store.recordAnswer(answer.correct, context);
          if (UNGRADED_SRS_MODES.has(mode)) recordedLegacyItems.add(answer.itemKey);
          assessmentTotal++;
          if (answer.correct) assessmentCorrect++;
          if (answer.itemKey && !answer.skipped && !UNGRADED_SRS_MODES.has(mode)) srs.recordReview({ itemKey: answer.itemKey, quality: answer.quality });
          if (updatedConjugation) {
            conjugationState = updatedConjugation;
            localStorage.setItem(CONJUGATION_STATS_KEY, JSON.stringify(updatedConjugation.stats));
            localStorage.setItem(CONJUGATION_REVIEW_KEY, JSON.stringify(updatedConjugation.srsQueue));
          }
        });
      } else if (ready && data.type === "n4-gameplay:completed" && data.sequence === resultNumber + 1) {
        if (UNGRADED_SRS_MODES.has(mode) && legacyFinished) return;
        const result = readGameplayResult(data);
        if (!result) return;
        resultNumber++;
        if (UNGRADED_SRS_MODES.has(mode)) legacyFinished = true;
        applyProgress((store) => {
          if (GAMEPLAY_ASSESSMENTS.has(mode)) {
            saveSession(store, assessmentCorrect, assessmentTotal, resultNumber);
            assessmentTotal = 0;
            assessmentCorrect = 0;
          } else if (result.attempted && GAMEPLAY_ANSWER_SCORES.has(mode)) {
            for (let index = 0; index < result.attempted; index++) store.recordAnswer(index < result.correct, context);
            saveSession(store, result.correct, result.attempted, resultNumber);
          } else if (result.attempted) {
            store.recordStudy({ ...context, correctCount: result.correct, wrongCount: result.attempted - result.correct, sessions: 1 });
          }
          if (mode === "speed-run") saveSpeedRunBest(result.correct);
          const reward = readGameplayReward(mode, data.stats, result.correct, config);
          if (reward) {
            awardAjlRewards(reward.xp, reward.coins, mode);
            if (reward.bounty) store.updateBountyProgress(...reward.bounty);
          }
          startedAt = Date.now();
        });
      }
    };
    window.addEventListener("message", receive);
    setFrameUrl(url.href);
    const content = useDataStore.getState();
    Promise.resolve(content.loaded ? void 0 : content.loadFromLegacy()).then(async () => {
      if (!guard() || !sameLearningGeneration()) return null;
      if (mode.startsWith("conjugation-") && mode !== "conjugation-flashcard") {
        conjugation = await __vitePreload(() => import("./godot-gameplay-conjugation-BiaS72DZ.js"), true ? __vite__mapDeps([42,43]) : void 0, import.meta.url);
        conjugationState = conjugation.normalizeConjugationState({
          stats: readStoredJson(CONJUGATION_STATS_KEY),
          srsQueue: readStoredJson(CONJUGATION_REVIEW_KEY)
        });
      }
      const nowMs = Date.now();
      let completedToday = false;
      if (mode === "daily-challenge-cards") {
        try {
          completedToday = localStorage.getItem(`n4-dc-${Math.floor(nowMs / 864e5)}`) === "1";
        } catch (e) {
        }
      }
      return loadGameplayConfig(mode, useDataStore.getState(), {
        lessonStart: app.lessonStart,
        lessonCap: app.lessonCap,
        learningState: learning,
        learning,
        difficulty: app.difficulty,
        itemCount: app.defaultQuestionCount,
        maxQuestions: app.defaultQuestionCount,
        autoAdvance: app.autoAdvance,
        nowMs,
        completedToday,
        conjugationState,
        ...mode === "word-relay" && { timerSeconds: Number(readStoredJson("gameTimer")) || 60 },
        ...mode === "mind-time-bomb" && { timerSeconds: Number(readStoredJson("n4-game-timebomb")) || 60 },
        ...mode === "speed-run" && { personalBest: getSpeedRunBest() },
        ...configOptions
      });
    }).then((value) => {
      var _a2, _b, _c, _d, _e;
      if (failed || !guard() || !sameLearningGeneration()) return;
      if (!value || value.unavailable) {
        window.clearTimeout(timeout);
        setState("empty");
        return;
      }
      const prepared = prepareGodotGameplaySpeech(value, useDataStore.getState());
      speechTextFor = prepared.resolve;
      config = prepared.config;
      itemKeys = new Set([
        ...(_a2 = config.items) != null ? _a2 : [],
        ...(_b = config.questions) != null ? _b : [],
        ...(_c = config.cards) != null ? _c : [],
        ...(_d = config.entries) != null ? _d : [],
        ...["mind-missing-piece", "synonym-quiz", "stroke-count"].includes(mode) ? (_e = config.rounds) != null ? _e : [] : []
      ].map((item) => {
        var _a3;
        return (_a3 = item.itemKey) != null ? _a3 : item.key;
      }).filter((key) => typeof key === "string" && /^[vkg]:.+/.test(key)));
      initialize();
    }).catch(fail);
    return () => {
      const savePending = ready && assessmentTotal && guard() && sameLearningGeneration();
      effects.cancel();
      active = false;
      if (savePending) {
        applyProgress((store) => saveSession(store, assessmentCorrect, assessmentTotal, resultNumber + 1));
      }
      stopQuestionSpeech();
      speech == null ? void 0 : speech.cancel();
      scopedSpeech.stop();
      window.clearTimeout(timeout);
      window.removeEventListener("message", receive);
    };
  }, [configOptions, domain, mode, owner, requestClose, title, token, trainerId]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      ref: dialog,
      className: "n4-godot-learning n4-godot-gameplay",
      tabIndex: -1,
      "aria-labelledby": heading,
      onCancel: (event) => {
        event.preventDefault();
        requestClose();
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "n4-godot-learning__header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: heading, children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PlayerFullscreen, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "n4-btn n4-btn-ghost n4-godot-learning__close", "aria-label": "Đóng", onClick: requestClose, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Đóng" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: "×" })
          ] })
        ] }),
        (state === "loading" || state === "ready") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__stage", children: [
          state === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx(GamePlayerLoading, { progress: download, onRetry, children: frameUrl ? "Đang tải trò chơi…" : "Đang chuẩn bị lượt chơi…" }),
          frameUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "iframe",
            {
              ref: iframe,
              className: "n4-godot-learning__frame",
              title: "Trò chơi Godot",
              src: frameUrl,
              inert: state !== "ready",
              "aria-hidden": state !== "ready" || void 0
            }
          )
        ] }),
        state === "empty" && /* @__PURE__ */ jsxRuntimeExports.jsx(GamePlayerNotice, { message: "Phạm vi đang học chưa đủ nội dung để mở lượt chơi." }),
        state === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(GamePlayerNotice, { message: "Chưa thể mở trò chơi. Kiểm tra kết nối rồi thử lại.", onRetry }),
        state === "ready" && progressUnavailable && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice n4-godot-learning__audio-notice", role: "alert", children: "Chưa lưu được tiến trình của lượt chơi này." }),
        state === "ready" && speechUnavailable && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice n4-godot-learning__audio-notice", role: "status", children: "Chưa phát được tiếng Nhật. Hãy bật âm thanh và thử lại." })
      ]
    }
  );
}
function GameplayEntry({
  trainerId,
  domain,
  mode,
  title,
  label,
  owner,
  getConfigOptions,
  renderLaunch,
  startOpen,
  onReadingSpeed,
  onNext
}) {
  const [session, setSession] = reactExports.useState(() => startOpen ? { configOptions: getConfigOptions == null ? void 0 : getConfigOptions() } : null);
  const [attempt, setAttempt] = reactExports.useState(0);
  const trigger = reactExports.useRef(null);
  const close = reactExports.useCallback(() => {
    setSession(null);
    window.requestAnimationFrame(() => {
      var _a;
      return (_a = trigger.current) == null ? void 0 : _a.focus({ preventScroll: true });
    });
  }, []);
  const retry = reactExports.useCallback(() => {
    retryPendingGameAssets();
    setAttempt((number) => number + 1);
  }, []);
  const open = (event) => {
    prepareGameAssets("play");
    trigger.current = event.currentTarget;
    setSession({ configOptions: getConfigOptions == null ? void 0 : getConfigOptions() });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    renderLaunch ? renderLaunch(open) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary n4-godot-study-entry", "data-gameplay-mode": mode, onClick: open, children: label != null ? label : `Chơi ${title}` }),
    session && /* @__PURE__ */ jsxRuntimeExports.jsx(
      GameplayDialog,
      {
        trainerId,
        domain,
        mode,
        title,
        owner,
        configOptions: session.configOptions,
        onClose: close,
        onRetry: retry,
        onReadingSpeed,
        onNext
      },
      attempt
    )
  ] });
}
function GodotGameplayEntry(props) {
  const owner = useAppStore((state) => {
    var _a;
    return (_a = state.user) == null ? void 0 : _a.id;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(GameplayEntry, { owner, ...props }, owner != null ? owner : "guest");
}
export {
  GodotGameplayEntry as G,
  GODOT_TOOL_GAMEPLAY as a,
  resolveGameplayMode as r
};
