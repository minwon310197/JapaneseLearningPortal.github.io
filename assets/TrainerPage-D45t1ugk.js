const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./KanjiFlashcards-dLNitkYG.js","./vendor-react-DMamQVB4.js","./japanese-speech-BhrJRCNw.js","./index-CYZpqkQ3.js","./vendor-supabase-WVQeR_KI.js","./vendor-runtime-BbOs9S9B.js","./vendor-router-Cim16nvG.js","./vendor-icons-D18u9Vg3.js","./index-DaoL8tyb.css","./presentation-1jqVfMcY.js","./japanese-learning-support-vganiMI-.js","./LessonJapaneseText-2LvO7bI8.js","./LessonJapaneseText-BG6tdBsX.css","./n5-library-CbgqfeyB.js","./useDataHelper-DSyybDaB.js","./lesson-filter-BYeGMep2.js","./useScoreEngine-D73C02H_.js","./KanjiFlashcards-DC2z5OEt.css","./IllustratedScenarioEntry-RhD1Ha0p.js","./LessonIllustration-BPbMiIUx.js","./LessonIllustration-DEYVHxYc.css","./GodotGameplayEntry-BhggdNv0.js","./ajl-rewards-D8cFDCcB.js","./godot-learning-CGiDb-rJ.js","./keys-C0bQnhg_.js","./godot-learning-BpKennBV.css","./adapter-CdEEOJRi.js","./scripts-n4-BIClvD9t.js","./godot-learning-web-gzefat8L.js","./skill-illustrations-CH261pfr.js","./story-lesson-illustrations-BQQQ-wea.js","./story-scenarios-DNrL9fkM.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { r as reactExports, u as useShallow, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { w as warmLearningEngine } from "./godot-learning-web-gzefat8L.js";
import { a as useN5Only, T as TRAINER_REGISTRY, b as useDataStore, c as useLearningStore, d as useAppStore, e as useGameStore, g as getTrainerModeLabel } from "./index-CYZpqkQ3.js";
import { N as N5_TRAINER_MODES, i as isN5TrainerModeAvailable } from "./godot-learning-CGiDb-rJ.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { g as getTrainerGodotStudy, G as GodotStudyEntry, a as GodotPracticeGames } from "./GodotLearningActivity-DN9tD4ND.js";
import { r as resolveGameplayMode, G as GodotGameplayEntry } from "./GodotGameplayEntry-BhggdNv0.js";
import { u as useParams, b as useSearchParams, N as Navigate, L as Link } from "./vendor-router-Cim16nvG.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-icons-D18u9Vg3.js";
import "./japanese-learning-support-vganiMI-.js";
import "./keys-C0bQnhg_.js";
import "./godot-minna-puzzles-DW9AUkd9.js";
import "./ajl-rewards-D8cFDCcB.js";
import "./adapter-CdEEOJRi.js";
import "./scripts-n4-BIClvD9t.js";
const TRAINER_COMPONENTS = Object.fromEntries(
  Object.entries(TRAINER_REGISTRY).map(([trainerId, trainer]) => [trainerId, reactExports.lazy(trainer.load)])
);
const KanjiFlashcardTrainer = reactExports.lazy(() => __vitePreload(() => import("./KanjiFlashcards-dLNitkYG.js").then((n) => n.c), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]) : void 0, import.meta.url).then((module) => ({ default: module.KanjiFlashcardTrainer })));
const IllustratedScenarioEntry = reactExports.lazy(() => __vitePreload(() => import("./IllustratedScenarioEntry-RhD1Ha0p.js"), true ? __vite__mapDeps([18,1,19,11,9,3,4,5,6,7,8,10,12,20,21,22,23,24,25,26,27,28,29,30,31]) : void 0, import.meta.url));
function TrainerLoadingFallback({ trainer }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "n4-arranged-page n4-page-enter", "aria-busy": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-arranged-panel n4-stable-skeleton", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-kicker", children: (trainer == null ? void 0 : trainer.category) === "assessment" ? "Đánh giá" : "Luyện tập" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { children: [
      "Đang chuẩn bị ",
      (trainer == null ? void 0 : trainer.title) || "bài luyện",
      "…"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Kích thước màn hình được giữ ổn định trong khi tải nội dung." })
  ] }) });
}
function TrainerNotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "n4-arranged-page n4-page-enter", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-empty-state", role: "status", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Không tìm thấy bài luyện" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Bài luyện này có thể chưa sẵn sàng hoặc đã được chuyển sang danh mục khác." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/practice", className: "n4-btn n4-btn-primary", children: "Về Luyện tập" })
  ] }) });
}
const NATIVE_LESSON_COPY = {
  writing: { title: "Viết Kanji theo nét", summary: "Vẽ từng nét theo thứ tự và thử lại từng nét khi cần.", navigation: "Các chế độ luyện Kanji" },
  speech: { title: "Luyện nói tiếng Nhật", summary: "Nghe mẫu rồi bật mic để đối chiếu câu trình duyệt nhận dạng.", navigation: "Các chế độ luyện nghe và nói" },
  exam: { title: "Thi thử JLPT N4", summary: "Chọn phần thi. Đồng hồ bắt đầu khi đề mở.", navigation: "Phần thi JLPT N4" }
};
function TrainerModeNavigation({ trainer, activeMode, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "n4-godot-mode-nav", "aria-label": label || `Chế độ ${trainer.shortTitle}`, children: [
    trainer.primaryModes.map((mode) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: `/trainer/${trainer.id}/${mode}`,
        "aria-current": activeMode === mode ? "page" : void 0,
        className: `n4-btn ${activeMode === mode ? "n4-btn-primary" : "n4-btn-ghost"}`,
        children: getTrainerModeLabel(mode)
      },
      mode
    )),
    trainer.moreModes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { open: trainer.moreModes.includes(activeMode) || void 0, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Chế độ khác" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: trainer.moreModes.map((mode) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: `/trainer/${trainer.id}/${mode}`,
          "aria-current": activeMode === mode ? "page" : void 0,
          className: `n4-btn ${activeMode === mode ? "n4-btn-primary" : "n4-btn-ghost"}`,
          children: getTrainerModeLabel(mode)
        },
        mode
      )) })
    ] })
  ] });
}
const PRACTICE_COPY = {
  "mind-visual-grid": { summary: "Ghi nhớ vị trí các từ, rồi chạm vào ô chứa từ được hỏi. Bạn có thể xem lại bảng khi cần." },
  "listening-convo-order": { summary: "Nghe hội thoại rồi chạm từng câu theo thứ tự. Dùng Hoàn tác để sửa trước khi kiểm tra." },
  "trans-intrans": { summary: "Tìm động từ đi thành cặp, như 開く (mở ra) và 開ける (mở một vật)." }
};
function NativeTrainerEntry({ trainer, activeMode, interactive, gameplay, TrainerComponent }) {
  var _a, _b;
  const n5Only = useN5Only();
  const [webMode, setWebMode] = reactExports.useState(false);
  const copy = PRACTICE_COPY[gameplay] || NATIVE_LESSON_COPY[(_a = interactive == null ? void 0 : interactive.activity) == null ? void 0 : _a.mode];
  if (webMode) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerLoadingFallback, { trainer }), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-godot-trainer-entry", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: () => setWebMode(false), children: "Về bài luyện Godot" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerComponent, { mode: activeMode })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "n4-arranged-page n4-page-enter", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-arranged-panel n4-godot-native-entry", "data-trainer-engine": "godot", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "n4-godot-back", to: "/practice", children: "← Luyện tập" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: (copy == null ? void 0 : copy.title) || getTrainerModeLabel(activeMode) }),
    (copy == null ? void 0 : copy.summary) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: copy.summary }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerModeNavigation, { trainer, activeMode, label: copy == null ? void 0 : copy.navigation }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: gameplay === "dialogue" || gameplay === "scenarios" ? /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "status", children: "Đang tải tình huống…" }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(IllustratedScenarioEntry, { trainer, mode: gameplay, title: getTrainerModeLabel(activeMode) }) }) : gameplay ? /* @__PURE__ */ jsxRuntimeExports.jsx(GodotGameplayEntry, { trainerId: trainer.id, domain: trainer.domain, mode: gameplay, title: getTrainerModeLabel(activeMode) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      interactive.gameId && /* @__PURE__ */ jsxRuntimeExports.jsx(GodotPracticeGames, { onlyGame: interactive.gameId }),
      interactive.activity && /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { ...interactive, trainerId: trainer.id, primary: true })
    ] }) }),
    !n5Only && !PRACTICE_COPY[gameplay] && !["legacy-bingo", "word-relay", "synonym-quiz", "stroke-count", "mind-missing-piece", "mind-time-bomb"].includes(gameplay) && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-web-mode", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Giao diện trước đây" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: () => setWebMode(true), children: ((_b = interactive == null ? void 0 : interactive.activity) == null ? void 0 : _b.mode) === "exam" ? "Thi theo giao diện web" : "Luyện theo giao diện web" })
    ] })
  ] }) });
}
const DEFAULT_MANUAL_RELOAD = () => window.location.reload();
function DailyPracticeDataGate({
  error = null,
  errorKind = null,
  onRetryLoad,
  onManualReload
}) {
  const retryInFlightRef = reactExports.useRef(false);
  const moduleLoad = errorKind === "module_load";
  const handleRetry = async () => {
    if (retryInFlightRef.current) return;
    retryInFlightRef.current = true;
    if (moduleLoad) {
      (onManualReload || DEFAULT_MANUAL_RELOAD)();
      return;
    }
    try {
      await (onRetryLoad == null ? void 0 : onRetryLoad());
    } catch (e) {
    } finally {
      retryInFlightRef.current = false;
    }
  };
  if (!error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "n4-arranged-page n4-page-enter", "aria-busy": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-arranged-panel n4-stable-skeleton", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-kicker", children: "Luyện tập" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Đang tải dữ liệu luyện tập…" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Nội dung điểm yếu và phiên ôn hôm nay sẽ hiển thị ngay khi dữ liệu sẵn sàng." })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "n4-arranged-page n4-page-enter", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-arranged-panel n4-empty-state", role: "alert", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Không thể tải dữ liệu luyện tập" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: moduleLoad ? "Nhấn Tải lại trang để tải lại trang hiện tại, giữ nguyên địa chỉ." : "Nhấn Thử lại để tải lại dữ liệu ngay trong trang này." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary", onClick: handleRetry, children: moduleLoad ? "Tải lại trang" : "Thử lại" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/practice", className: "n4-btn n4-btn-ghost", children: "Về Luyện tập" })
  ] }) });
}
function TrainerPage() {
  var _a;
  const { id, mode } = useParams();
  const [searchParams] = useSearchParams();
  const n5Only = useN5Only();
  const originalTrainer = TRAINER_REGISTRY[id];
  const trainer = n5Only && originalTrainer && N5_TRAINER_MODES[id] ? {
    ...originalTrainer,
    primaryModes: N5_TRAINER_MODES[id],
    moreModes: [],
    modes: N5_TRAINER_MODES[id]
  } : originalTrainer;
  const available = trainer && (!n5Only || isN5TrainerModeAvailable(id)) && trainer.status !== "hidden" && trainer.status !== "unavailable";
  reactExports.useEffect(() => available ? warmLearningEngine() : void 0, [available]);
  const activeMode = available ? trainer.modes.includes(mode) ? mode : trainer.primaryModes[0] || trainer.modes[0] : null;
  const { loaded, loadFromLegacy, error, errorKind } = useDataStore(useShallow((state) => ({
    loaded: state.loaded,
    loadFromLegacy: state.loadFromLegacy,
    error: state.error,
    errorKind: state.errorKind
  })));
  useEnsureLegacyDataLoaded(loaded, loadFromLegacy);
  reactExports.useEffect(() => {
    var _a2;
    if (!available || !activeMode) return;
    useLearningStore.getState().setLastVisitedRoute(`/trainer/${id}/${activeMode}`);
    const userId = (_a2 = useAppStore.getState().user) == null ? void 0 : _a2.id;
    if (userId) {
      __vitePreload(async () => {
        const { logActivity } = await import("./index-CYZpqkQ3.js").then((n) => n.cP);
        return { logActivity };
      }, true ? __vite__mapDeps([3,1,4,5,6,7,8]) : void 0, import.meta.url).then(({ logActivity }) => logActivity(userId, "trainer_start", { trainer: id, mode: activeMode })).catch(() => {
      });
    }
  }, [activeMode, available, id]);
  reactExports.useLayoutEffect(() => {
    if (!available || !activeMode) return void 0;
    useGameStore.getState().startGame(id, activeMode);
    return () => {
      var _a2, _b, _c, _d;
      try {
        (_d = (_c = (_b = (_a2 = window.__N4_STORE__) == null ? void 0 : _a2.learning) == null ? void 0 : _b.getState()) == null ? void 0 : _c.flushNonCritical) == null ? void 0 : _d.call(_c);
      } catch (e) {
      }
      useGameStore.getState().endGame();
    };
  }, [activeMode, available, id]);
  if (!available) return /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerNotFound, {});
  if (n5Only && mode && !isN5TrainerModeAvailable(id, mode)) return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: `/trainer/${id}/${trainer.primaryModes[0]}`, replace: true });
  if (mode && mode !== activeMode) return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: `/trainer/${id}/${activeMode}`, replace: true });
  const TrainerComponent = TRAINER_COMPONENTS[id];
  const launchesFromPicker = id === "reading-room" && activeMode === "texts" || id === "listening-lab" && activeMode === "scripts" || id === "minna-lessons" && activeMode === "lesson-picker";
  const gameplay = n5Only ? null : resolveGameplayMode(id, activeMode);
  const webRequested = n5Only ? ["reading-room", "listening-lab"].includes(id) : !PRACTICE_COPY[gameplay] && searchParams.get("engine") === "web" && !["legacy-bingo", "word-relay", "synonym-quiz", "stroke-count", "missing-piece", "time-bomb"].includes(activeMode);
  const interactive = getTrainerGodotStudy(id, activeMode);
  const needsStore = !["exam", "speech"].includes((_a = interactive == null ? void 0 : interactive.activity) == null ? void 0 : _a.mode) && (!launchesFromPicker || id === "minna-lessons");
  if (!loaded && (id === "daily-practice" || id === "kanji-academy" && activeMode === "flashcard" || !webRequested && needsStore)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      DailyPracticeDataGate,
      {
        error,
        errorKind,
        onRetryLoad: loadFromLegacy
      }
    );
  }
  if (id === "kanji-academy" && activeMode === "flashcard") return /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerLoadingFallback, { trainer }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiFlashcardTrainer, { secondaryAction: /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { activity: { section: "kanji", mode: "recall" }, trainerId: id, label: "Luyện thẻ nhớ Godot" }) }) });
  if ((gameplay || interactive) && !webRequested && !launchesFromPicker) return /* @__PURE__ */ jsxRuntimeExports.jsx(
    NativeTrainerEntry,
    {
      trainer,
      activeMode,
      interactive,
      gameplay,
      TrainerComponent
    },
    `${id}:${activeMode}`
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerLoadingFallback, { trainer }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerComponent, { mode: activeMode, nativeOnly: !webRequested && launchesFromPicker }) });
}
export {
  DailyPracticeDataGate,
  TrainerPage as default
};
