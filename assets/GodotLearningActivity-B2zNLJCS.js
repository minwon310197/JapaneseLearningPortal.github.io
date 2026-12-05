const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./godot-learning-questions-3P_LWuP_.js","./passages-n4-C4gYh1pi.js","./scripts-n4-CT-HHwBu.js","./adapter-Drh8gXPz.js","./index-B-omDgXE.js","./vendor-react-DMamQVB4.js","./vendor-router-D8ruK48X.js","./vendor-runtime-BbOs9S9B.js","./vendor-icons-DMD1brv6.js","./vendor-supabase-DTEAj5J1.js","./index-Dwkwwzg3.css","./keys-G9tknHef.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { ax as parseLearningKey, R as isMistakePendingReview, z as getGrammarLabel, Z as makeGrammarKey, a as useDataStore, b as useLearningStore, aL as speakLongText, b5 as isMuted } from "./index-B-omDgXE.js";
function selectMinnaPuzzleLesson(minna = {}, progress = {}, lessonId) {
  var _a;
  if (lessonId != null) return String(lessonId);
  const lessons = Object.keys(minna).sort((left, right) => Number(left) - Number(right));
  return (_a = lessons.find((id) => {
    const entry = progress[id];
    return !(entry == null ? void 0 : entry.vocabViewed) || !entry.grammarViewed || !(Number(entry.quizScore) >= 80);
  })) != null ? _a : lessons.at(-1);
}
function studiedMinnaLessons(minna = {}, progress = {}) {
  return Object.keys(minna).filter((id) => {
    const entry = progress[id];
    return (entry == null ? void 0 : entry.vocabViewed) === true || (entry == null ? void 0 : entry.grammarViewed) === true || Number(entry == null ? void 0 : entry.quizScore) > 0;
  });
}
function puzzleMistakeKey(mistakes, key, legacyKey) {
  const parsed = parseLearningKey(key);
  const alias = legacyKey != null ? legacyKey : parsed ? `${parsed.type}:${parsed.label}` : null;
  if (!alias || !Object.hasOwn(mistakes, alias)) return key;
  if (!Object.hasOwn(mistakes, key)) return alias;
  const updatedAt = (value) => Math.max(0, ...["lastWrongAt", "correctedAt", "reviewedAt", "disputedAt"].map((field) => Number(value == null ? void 0 : value[field]) || 0));
  return updatedAt(mistakes[alias]) > updatedAt(mistakes[key]) ? alias : key;
}
function puzzleMistakePriority(mistakes, key) {
  var _a;
  const value = mistakes[key];
  if (!value || !isMistakePendingReview(value)) return 0;
  return Math.max(1, Number((_a = value.count) != null ? _a : value) || 0);
}
function minnaSentenceCandidates(lessonId, lesson, references, mistakes) {
  return references.flatMap(([patternIndex, exampleIndex, chunks]) => {
    var _a, _b, _c, _d;
    const pattern = (_a = lesson.grammarItems) == null ? void 0 : _a[patternIndex];
    const example = (_b = pattern == null ? void 0 : pattern.examples) == null ? void 0 : _b[exampleIndex];
    const model = (_c = example == null ? void 0 : example.jp) == null ? void 0 : _c.replace(/\s+/g, "");
    const prompt = (_d = example == null ? void 0 : example.vi) == null ? void 0 : _d.trim();
    const label = getGrammarLabel(pattern);
    if (!model || !prompt || !label || model !== chunks.join("")) return [];
    const key = puzzleMistakeKey(mistakes, `g:minna-L${lessonId}-${patternIndex}`, makeGrammarKey(label));
    return [{
      id: `godot:minna:${lessonId}:sentence:${patternIndex}-${exampleIndex}`,
      prompt,
      model,
      chunks,
      key,
      hint: `Mẫu câu: ${label}`,
      priority: puzzleMistakePriority(mistakes, key)
    }];
  }).sort((left, right) => left.chunks.length - right.chunks.length || right.priority - left.priority);
}
function updateMinnaPuzzleMistakes(learning, question, feedback, firstAttempt, assisted, journal) {
  if (!question.mistakeKeys) return;
  question.mistakeKeys.forEach((key, index) => {
    if (!key) return;
    const correct = question.kind === "match" ? feedback.placements[index] : feedback.correct;
    const pending = puzzleMistakePriority(learning.mistakes || {}, key) > 0;
    if (assisted) journal.assistedKeys.add(key);
    if (!correct && firstAttempt && !journal.missedKeys.has(key)) {
      journal.missedKeys.add(key);
      learning.recordMistake(key);
    } else if (correct && pending && journal.missedKeys.has(key)) {
      learning.markMistakeCorrectedInSession(key);
    } else if (correct && pending && firstAttempt && !journal.assistedKeys.has(key) && !question.reviewWarmup) {
      learning.resolveMistake(key);
    }
  });
}
const TITLES = {
  minna: "Ôn bài Minna",
  vocab: "Luyện từ vựng",
  kanji: "Luyện kanji",
  grammar: "Luyện ngữ pháp",
  reading: "Luyện đọc hiểu",
  listening: "Luyện nghe hiểu"
};
const GODOT_TRAINER_SECTIONS = Object.freeze({
  "vocab-dojo": "vocab",
  "kanji-academy": "kanji",
  "grammar-arena": "grammar",
  "minna-lessons": "minna",
  "reading-room": "reading",
  "listening-lab": "listening"
});
let nextSession = 0;
function publicQuestion({ id, prompt, choices, context, hint, audioText, kind, targets, model, stage, variants }) {
  return {
    id,
    prompt,
    options: choices,
    context,
    hint,
    hasAudio: Boolean(audioText),
    ...kind ? { kind, targets, model, stage } : {},
    ...variants ? { variants: variants.map(publicQuestion) } : {}
  };
}
function GodotRound({ title, questions, arcade, markPuzzle, onComplete, onRetry, onClose }) {
  const frame = reactExports.useRef(null);
  const [sessionId] = reactExports.useState(() => `study-${++nextSession}`);
  const [status, setStatus] = reactExports.useState("loading");
  const [audioFallback, setAudioFallback] = reactExports.useState(null);
  const [src, setSrc] = reactExports.useState();
  const progress = reactExports.useRef({
    index: 0,
    level: 0,
    nextLevel: 0,
    answers: /* @__PURE__ */ new Map(),
    solved: /* @__PURE__ */ new Set(),
    finished: false,
    journal: { missedKeys: /* @__PURE__ */ new Set(), assistedKeys: /* @__PURE__ */ new Set() }
  });
  const onCompleteRef = reactExports.useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onCloseRef = reactExports.useRef(onClose);
  onCloseRef.current = onClose;
  reactExports.useEffect(() => {
    let ready = false;
    let closed = false;
    let audioRequest = 0;
    let speech;
    const stopRoundSpeech = () => {
      if (speech == null ? void 0 : speech.isActive()) speech.cancel();
      speech = void 0;
    };
    const url = new URL("game/learning/index.html", document.baseURI);
    if (arcade) url.searchParams.set("layout", "inline");
    const post = (message) => {
      var _a, _b;
      return (_b = (_a = frame.current) == null ? void 0 : _a.contentWindow) == null ? void 0 : _b.postMessage({ sessionId, ...message }, url.origin);
    };
    const fail = () => {
      if (closed) return;
      closed = true;
      clearTimeout(timeout);
      setStatus("error");
    };
    const timeout = setTimeout(fail, 45e3);
    const receive = ({ origin, source, data }) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      if (closed || origin !== url.origin || !source || source !== ((_a = frame.current) == null ? void 0 : _a.contentWindow) || !data) return;
      if (data.type === "n4-learning:error") {
        fail();
        return;
      }
      if (data.type === "n4-learning:ready") {
        if (ready) return;
        ready = true;
        clearTimeout(timeout);
        setStatus("ready");
        post({
          type: "n4-learning:init",
          title,
          ...arcade ? { presentation: "arcade" } : {},
          reduceMotion: (_d = (_c = (_b = window.matchMedia) == null ? void 0 : _b.call(window, "(prefers-reduced-motion: reduce)")) == null ? void 0 : _c.matches) != null ? _d : false,
          touchInput: (_g = (_f = (_e = window.matchMedia) == null ? void 0 : _e.call(window, "(pointer: coarse)")) == null ? void 0 : _f.matches) != null ? _g : false,
          questions: questions.map(publicQuestion)
        });
        return;
      }
      const round = progress.current;
      if (!ready || data.sessionId !== sessionId || round.finished) return;
      if (data.type === "n4-learning:close") {
        onCloseRef.current();
        return;
      }
      if (data.type === "n4-learning:finish") {
        if (round.answers.size !== questions.length) return;
        round.finished = true;
        audioRequest += 1;
        stopRoundSpeech();
        setAudioFallback(null);
        setStatus("complete");
        onCompleteRef.current(questions.filter(({ id }) => round.answers.get(id) === false), round.solved.size);
        return;
      }
      const current = questions[round.index];
      const next = round.answers.has(current.id) && questions[round.index + 1];
      const question = data.questionId === current.id ? current : (next == null ? void 0 : next.id) === data.questionId ? next : null;
      if (!question) return;
      if (data.type === "n4-learning:advance" && question === next) {
        round.index += 1;
        round.level = round.nextLevel;
        audioRequest += 1;
        stopRoundSpeech();
        setAudioFallback(null);
        return;
      }
      if (data.type === "n4-learning:audio" && question.audioText) {
        if (question === next) round.index += 1;
        const request = ++audioRequest;
        setAudioFallback(null);
        stopRoundSpeech();
        if (isMuted()) {
          setAudioFallback(question.transcript || question.audioText);
          return;
        }
        speech = speakLongText(question.audioText, { rejectOnError: true });
        speech.promise.catch(() => {
          if (!closed && request === audioRequest) setAudioFallback(question.transcript || question.audioText);
        });
        return;
      }
      if (data.type !== "n4-learning:answer") return;
      if (question.variants && question !== current) return;
      const board = (_i = (_h = question.variants) == null ? void 0 : _h[round.level]) != null ? _i : question;
      const option = data.optionIndex;
      const feedback = board.kind ? markPuzzle(board, data.order) : Number.isInteger(option) && option >= 0 && option < question.choices.length ? {
        correct: option === question.correctIndex,
        correctIndex: question.correctIndex,
        explanation: [question.explanation, question.transcript].filter(Boolean).join("\n")
      } : null;
      if (!feedback) return;
      if (question === next) round.index += 1;
      audioRequest += 1;
      stopRoundSpeech();
      setAudioFallback(null);
      const firstAttempt = !round.answers.has(question.id);
      if (firstAttempt) round.answers.set(question.id, feedback.correct);
      if (feedback.correct) round.solved.add(question.id);
      const assisted = data.assisted === true;
      if (question.variants && firstAttempt && feedback.correct && !assisted) {
        round.nextLevel = Math.min(round.level + 1, question.variants.length - 1);
      }
      if (board.mistakeKeys) {
        updateMinnaPuzzleMistakes(useLearningStore.getState(), board, feedback, firstAttempt, assisted, round.journal);
      }
      post({
        type: "n4-learning:feedback",
        questionId: question.id,
        ...feedback,
        ...question.variants ? { nextLevel: round.nextLevel } : {}
      });
    };
    window.addEventListener("message", receive);
    setSrc(url.href);
    return () => {
      closed = true;
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      stopRoundSpeech();
    };
  }, [arcade, markPuzzle, questions, sessionId, title]);
  if (status === "error") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", className: "n4-godot-learning__notice", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Không thể mở bài luyện tương tác. Kiểm tra kết nối rồi thử lại." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", type: "button", onClick: onRetry, children: "Thử lại" })
    ] });
  }
  if (status === "complete") return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice", role: "status", children: "Đang tải bài luyện tương tác…" }),
    src && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "iframe",
      {
        ref: frame,
        title: "Bài luyện tương tác",
        className: "n4-godot-learning__frame",
        src
      }
    ),
    audioFallback && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-learning__notice n4-godot-learning__audio-fallback", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Không phát được âm thanh. Xem lời thoại" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "ja", children: audioFallback })
    ] })
  ] });
}
function ActivityDialog({ section, sectionId, trainerId, mode, onClose }) {
  const dialog = reactExports.useRef(null);
  const labelId = reactExports.useId();
  const resultAction = reactExports.useRef(null);
  const [bank, setBank] = reactExports.useState(null);
  const [replayQuestions, setReplayQuestions] = reactExports.useState(null);
  const [missedQuestions, setMissedQuestions] = reactExports.useState(null);
  const [solvedCount, setSolvedCount] = reactExports.useState(0);
  const [attempt, setAttempt] = reactExports.useState(0);
  const [failed, setFailed] = reactExports.useState(false);
  const puzzle = mode === "puzzle";
  const review = mode === "review";
  const arcade = mode === "arcade";
  const title = arcade ? "Đường đèn Minna" : review ? "Ôn lỗi Minna" : puzzle ? (bank == null ? void 0 : bank.lessonId) ? `Minna · Bài ${bank.lessonId}` : section === "grammar" ? "Xếp câu tiếng Nhật" : "Ghép từ và xếp câu" : TITLES[section];
  const questions = bank == null ? void 0 : bank.questions;
  const roundQuestions = replayQuestions != null ? replayQuestions : questions;
  reactExports.useEffect(() => {
    var _a;
    const element = dialog.current;
    if (arcade) {
      element.focus({ preventScroll: true });
      (_a = element.scrollIntoView) == null ? void 0 : _a.call(element, { block: "start" });
      return void 0;
    }
    element.showModal();
    return () => {
      if (element.open) element.close();
    };
  }, [arcade]);
  reactExports.useEffect(() => {
    let active = true;
    __vitePreload(async () => {
      const { buildGodotLearningQuestions, buildGodotPuzzles, buildMinnaErrorReview, buildMinnaArcade, markGodotPuzzle } = await import("./godot-learning-questions-3P_LWuP_.js");
      return { buildGodotLearningQuestions, buildGodotPuzzles, buildMinnaErrorReview, buildMinnaArcade, markGodotPuzzle };
    }, true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]) : void 0, import.meta.url).then(({ buildGodotLearningQuestions, buildGodotPuzzles, buildMinnaErrorReview, buildMinnaArcade, markGodotPuzzle }) => {
      if (!active) return;
      const source = useDataStore.getState();
      const lessonId = section === "minna" && puzzle ? selectMinnaPuzzleLesson(source.minna, useLearningStore.getState().lessonProgress, sectionId) : sectionId;
      const scope = section === "minna" ? { lessonId } : { sectionId };
      const buildRound = () => {
        const learning = useLearningStore.getState();
        if (arcade) return buildMinnaArcade(source, lessonId, learning.mistakes || {});
        if (review) return buildMinnaErrorReview(source, learning);
        if (puzzle) return buildGodotPuzzles(section, source, scope, learning.mistakes || {});
        return buildGodotLearningQuestions(section, source, scope);
      };
      setBank({
        questions: buildRound(),
        buildRound,
        lessonId: section === "minna" ? lessonId : void 0,
        markPuzzle: markGodotPuzzle
      });
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [arcade, puzzle, review, section, sectionId]);
  const close = () => {
    var _a;
    if (!arcade) (_a = dialog.current) == null ? void 0 : _a.close();
    onClose();
  };
  reactExports.useEffect(() => {
    var _a;
    if (missedQuestions) (_a = resultAction.current) == null ? void 0 : _a.focus();
  }, [missedQuestions]);
  const retryLoad = () => setAttempt((number) => number + 1);
  const playAgain = (nextQuestions) => {
    setReplayQuestions(nextQuestions);
    setMissedQuestions(null);
    setAttempt((number) => number + 1);
  };
  const Container = arcade ? "section" : "dialog";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Container,
    {
      ref: dialog,
      className: arcade ? "n4-godot-arcade-player" : "n4-godot-learning",
      tabIndex: arcade ? -1 : void 0,
      "aria-labelledby": labelId,
      onCancel: arcade ? void 0 : (event) => {
        event.preventDefault();
        close();
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "n4-godot-learning__header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: labelId, children: arcade ? `${title} · Bài ${sectionId}` : title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: close, "aria-label": arcade ? "Đóng trò chơi" : void 0, children: "Đóng" })
        ] }),
        failed && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice", role: "alert", children: "Chưa tải được câu hỏi. Hãy tải lại trang rồi thử lại." }),
        !failed && !questions && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice", role: "status", children: "Đang chuẩn bị câu hỏi…" }),
        (roundQuestions == null ? void 0 : roundQuestions.length) === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice", role: "status", children: review ? "Chưa có lỗi phù hợp để ôn từ các bài Minna đã học." : "Mục này chưa có đủ câu hỏi cho một lượt luyện." }),
        (roundQuestions == null ? void 0 : roundQuestions.length) > 0 && missedQuestions === null && /* @__PURE__ */ jsxRuntimeExports.jsx(
          GodotRound,
          {
            title: replayQuestions ? "Ôn lại câu sai" : title,
            questions: roundQuestions,
            arcade,
            markPuzzle: bank.markPuzzle,
            onRetry: retryLoad,
            onClose: close,
            onComplete: (misses, solved) => {
              useLearningStore.getState().recordStudy({
                source: "godot-learning",
                domain: section,
                trainerId,
                correctCount: roundQuestions.length - misses.length,
                wrongCount: misses.length,
                sessions: 1
              });
              setSolvedCount(solved);
              setMissedQuestions(misses);
            }
          },
          attempt
        ),
        missedQuestions !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: arcade ? `Đã thắp ${solvedCount}/${roundQuestions.length} đèn` : "Hoàn thành lượt luyện" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { role: "status", children: [
            "Đúng ",
            roundQuestions.length - missedQuestions.length,
            "/",
            roundQuestions.length,
            " câu ở lần trả lời đầu tiên."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result-actions", children: [
            missedQuestions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: resultAction, className: "n4-btn n4-btn-primary", type: "button", onClick: () => playAgain(missedQuestions), children: [
              "Ôn lại ",
              missedQuestions.length,
              " câu sai"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                ref: missedQuestions.length === 0 ? resultAction : void 0,
                className: `n4-btn ${missedQuestions.length ? "n4-btn-ghost" : "n4-btn-primary"}`,
                type: "button",
                onClick: () => playAgain(bank.buildRound()),
                children: review ? "Bắt đầu lượt ôn mới" : "Luyện lại cả bài"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function GodotLessonArcade({ lessonId, readAction }) {
  const [playing, setPlaying] = reactExports.useState(false);
  const playButton = reactExports.useRef(null);
  const restoreFocus = reactExports.useRef(false);
  reactExports.useEffect(() => {
    var _a;
    if (!playing && restoreFocus.current) {
      (_a = playButton.current) == null ? void 0 : _a.focus();
      restoreFocus.current = false;
    }
  }, [playing]);
  if (!lessonId) return null;
  if (playing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityDialog, { section: "minna", sectionId: lessonId, mode: "arcade", onClose: () => {
      restoreFocus.current = true;
      setPlaying(false);
    } });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "n4-godot-arcade", "aria-label": "Đường đèn Minna", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-arcade__copy", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-godot-arcade__lesson", children: [
      "Minna · Bài ",
      lessonId
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Đường đèn Minna" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Ghép từ và xếp câu để thắp sáng các trạm." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-arcade__actions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { ref: playButton, type: "button", className: "n4-godot-arcade__play", onClick: () => setPlaying(true), children: [
        "Chơi ngay ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: "→" })
      ] }),
      readAction
    ] })
  ] }) });
}
function GodotLearningActivity({ section, sectionId, trainerId, reviewOnly = false, reviewDisabled = false }) {
  const [mode, setMode] = reactExports.useState(null);
  const launcher = reactExports.useRef(null);
  if (!TITLES[section]) return null;
  const open = (event, nextMode) => {
    launcher.current = event.currentTarget;
    setMode(nextMode);
  };
  const close = () => {
    var _a;
    (_a = launcher.current) == null ? void 0 : _a.focus({ preventScroll: true });
    setMode(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning-launcher", children: [
    !reviewOnly && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", onClick: (event) => open(event, "choice"), children: "Luyện tương tác" }),
    !reviewOnly && section !== "reading" && section !== "listening" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary", onClick: (event) => open(event, "puzzle"), children: section === "grammar" ? "Xếp câu tiếng Nhật" : "Ghép từ và xếp câu" }),
    section === "minna" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", disabled: reviewDisabled, onClick: (event) => open(event, "review"), children: "Ôn lỗi Minna" }),
    mode && /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityDialog, { section, sectionId, trainerId, mode, onClose: close })
  ] });
}
export {
  GODOT_TRAINER_SECTIONS as G,
  GodotLearningActivity as a,
  puzzleMistakePriority as b,
  GodotLessonArcade as c,
  minnaSentenceCandidates as m,
  puzzleMistakeKey as p,
  studiedMinnaLessons as s
};
