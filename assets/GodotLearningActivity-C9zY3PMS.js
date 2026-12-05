const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./godot-learning-questions-B8gzrEGi.js","./passages-n4-C4gYh1pi.js","./scripts-n4-CT-HHwBu.js","./adapter-L3YvGQg1.js","./index-D8aT1YBU.js","./vendor-react-DMamQVB4.js","./vendor-router-D8ruK48X.js","./vendor-runtime-BbOs9S9B.js","./vendor-icons-DMD1brv6.js","./vendor-supabase-DTEAj5J1.js","./index-CeFmTPdQ.css","./keys-G9tknHef.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { a as useDataStore, b as useLearningStore, ay as speakLongText, az as isMuted } from "./index-D8aT1YBU.js";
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
function GodotRound({ title, questions, onComplete, onRetry, onClose }) {
  const frame = reactExports.useRef(null);
  const [sessionId] = reactExports.useState(() => `study-${++nextSession}`);
  const [status, setStatus] = reactExports.useState("loading");
  const [audioFallback, setAudioFallback] = reactExports.useState(null);
  const [src, setSrc] = reactExports.useState();
  const progress = reactExports.useRef({ index: 0, answers: /* @__PURE__ */ new Map(), finished: false });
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
      var _a;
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
          questions: questions.map(({ id, prompt, choices, context, hint, audioText }) => ({
            id,
            prompt,
            options: choices,
            context,
            hint,
            hasAudio: Boolean(audioText)
          }))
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
        onCompleteRef.current([...round.answers.values()].filter(Boolean).length);
        return;
      }
      const current = questions[round.index];
      const next = round.answers.has(current.id) && questions[round.index + 1];
      const question = data.questionId === current.id ? current : (next == null ? void 0 : next.id) === data.questionId ? next : null;
      if (!question) return;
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
      const option = data.optionIndex;
      if (data.type !== "n4-learning:answer" || !Number.isInteger(option) || option < 0 || option >= question.choices.length) return;
      if (question === next) round.index += 1;
      audioRequest += 1;
      stopRoundSpeech();
      setAudioFallback(null);
      const correct = option === question.correctIndex;
      if (!round.answers.has(question.id)) round.answers.set(question.id, correct);
      post({
        type: "n4-learning:feedback",
        questionId: question.id,
        correct,
        correctIndex: question.correctIndex,
        explanation: [question.explanation, question.transcript].filter(Boolean).join("\n")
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
  }, [questions, sessionId, title]);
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
    audioFallback && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-learning__notice", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Không phát được âm thanh. Xem lời thoại" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "ja", children: audioFallback })
    ] })
  ] });
}
function ActivityDialog({ section, sectionId, trainerId, onClose }) {
  const dialog = reactExports.useRef(null);
  const labelId = reactExports.useId();
  const [questions, setQuestions] = reactExports.useState(null);
  const [score, setScore] = reactExports.useState(null);
  const [attempt, setAttempt] = reactExports.useState(0);
  const [failed, setFailed] = reactExports.useState(false);
  const title = TITLES[section];
  reactExports.useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => {
      if (element.open) element.close();
    };
  }, []);
  reactExports.useEffect(() => {
    let active = true;
    __vitePreload(async () => {
      const { buildGodotLearningQuestions } = await import("./godot-learning-questions-B8gzrEGi.js");
      return { buildGodotLearningQuestions };
    }, true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]) : void 0, import.meta.url).then(({ buildGodotLearningQuestions }) => {
      if (!active) return;
      const scope = section === "minna" ? { lessonId: sectionId } : { sectionId };
      setQuestions(buildGodotLearningQuestions(section, useDataStore.getState(), scope));
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [section, sectionId]);
  const close = () => {
    var _a;
    (_a = dialog.current) == null ? void 0 : _a.close();
    onClose();
  };
  const restart = () => {
    setScore(null);
    setAttempt((number) => number + 1);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      ref: dialog,
      className: "n4-godot-learning",
      "aria-labelledby": labelId,
      onCancel: (event) => {
        event.preventDefault();
        close();
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "n4-godot-learning__header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: labelId, children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: close, children: "Đóng" })
        ] }),
        failed && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice", role: "alert", children: "Chưa tải được câu hỏi. Hãy tải lại trang rồi thử lại." }),
        !failed && !questions && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice", role: "status", children: "Đang chuẩn bị câu hỏi…" }),
        (questions == null ? void 0 : questions.length) === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-godot-learning__notice", role: "status", children: "Mục này chưa có đủ câu hỏi cho một lượt luyện." }),
        (questions == null ? void 0 : questions.length) > 0 && score === null && /* @__PURE__ */ jsxRuntimeExports.jsx(
          GodotRound,
          {
            title,
            questions,
            onRetry: restart,
            onClose: close,
            onComplete: (correct) => {
              useLearningStore.getState().recordStudy({
                source: "godot-learning",
                domain: section,
                trainerId,
                correctCount: correct,
                wrongCount: questions.length - correct,
                sessions: 1
              });
              setScore(correct);
            }
          },
          attempt
        ),
        score !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__notice", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { role: "status", children: [
            "Đúng ",
            score,
            "/",
            questions.length,
            " câu ở lần trả lời đầu tiên."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", type: "button", onClick: restart, children: "Luyện lại" })
        ] })
      ]
    }
  );
}
function GodotLearningActivity({ section, sectionId, trainerId }) {
  const [open, setOpen] = reactExports.useState(false);
  const launcher = reactExports.useRef(null);
  if (!TITLES[section]) return null;
  const close = () => {
    var _a;
    (_a = launcher.current) == null ? void 0 : _a.focus({ preventScroll: true });
    setOpen(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning-launcher", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: launcher, type: "button", className: "n4-btn n4-btn-ghost", onClick: () => setOpen(true), children: "Luyện tương tác" }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityDialog, { section, sectionId, trainerId, onClose: close })
  ] });
}
export {
  GODOT_TRAINER_SECTIONS as G,
  GodotLearningActivity as a
};
