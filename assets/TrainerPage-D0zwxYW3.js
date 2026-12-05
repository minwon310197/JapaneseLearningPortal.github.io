const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DT5CkBI2.js","./vendor-react-DMamQVB4.js","./vendor-router-D8ruK48X.js","./vendor-runtime-BbOs9S9B.js","./vendor-icons-CyFpqmfk.js","./vendor-supabase-DTEAj5J1.js","./index-Dwkwwzg3.css"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { u as useShallow, r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { T as TRAINER_REGISTRY, a as useDataStore, b as useLearningStore, c as useAppStore, d as useGameStore, g as getTrainerModeLabel } from "./index-DT5CkBI2.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { g as getTrainerGodotStudy, G as GodotPracticeGames, a as GodotStudyEntry } from "./GodotLearningActivity-BN2E0i7b.js";
import { u as useParams, N as Navigate, L as Link } from "./vendor-router-D8ruK48X.js";
import "./vendor-icons-CyFpqmfk.js";
import "./vendor-supabase-DTEAj5J1.js";
const TRAINER_COMPONENTS = Object.fromEntries(
  Object.entries(TRAINER_REGISTRY).map(([trainerId, trainer]) => [trainerId, reactExports.lazy(trainer.load)])
);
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
function NativeTrainerEntry({ trainer, activeMode, interactive, TrainerComponent, canStart, dataError }) {
  const [webMode, setWebMode] = reactExports.useState(false);
  const copy = NATIVE_LESSON_COPY[interactive.activity.mode];
  if (webMode) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerLoadingFallback, { trainer }), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-godot-trainer-entry", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: () => setWebMode(false), children: "Về bài luyện Godot" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerComponent, { mode: activeMode })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "n4-arranged-page n4-page-enter", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-arranged-panel n4-godot-native-entry", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: copy.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: copy.summary }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": copy.navigation, children: [.../* @__PURE__ */ new Set([...trainer.primaryModes, activeMode])].map((mode) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: `/trainer/${trainer.id}/${mode}`,
        "aria-current": activeMode === mode ? "page" : void 0,
        className: `n4-btn ${activeMode === mode ? "n4-btn-primary" : "n4-btn-ghost"}`,
        children: getTrainerModeLabel(mode)
      },
      mode
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { ...interactive, trainerId: trainer.id, disabled: !canStart, primary: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: () => setWebMode(true), children: interactive.activity.mode === "exam" ? "Thi theo giao diện web" : "Luyện theo giao diện web" })
    ] }),
    !canStart && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "status", children: dataError ? "Chưa tải được dữ liệu Kanji." : "Đang tải dữ liệu Kanji…" })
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
  const trainer = TRAINER_REGISTRY[id];
  const available = trainer && trainer.status !== "hidden" && trainer.status !== "unavailable";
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
        const { logActivity } = await import("./index-DT5CkBI2.js").then((n) => n.cj);
        return { logActivity };
      }, true ? __vite__mapDeps([0,1,2,3,4,5,6]) : void 0, import.meta.url).then(({ logActivity }) => logActivity(userId, "trainer_start", { trainer: id, mode: activeMode })).catch(() => {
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
  if (mode && mode !== activeMode) return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: `/trainer/${id}/${activeMode}`, replace: true });
  if (id === "daily-practice" && !loaded) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      DailyPracticeDataGate,
      {
        error,
        errorKind,
        onRetryLoad: loadFromLegacy
      }
    );
  }
  const TrainerComponent = TRAINER_COMPONENTS[id];
  const launchesFromPicker = id === "reading-room" && activeMode === "texts" || id === "listening-lab" && activeMode === "scripts" || id === "minna-lessons";
  const interactive = launchesFromPicker ? null : getTrainerGodotStudy(id, activeMode);
  if (NATIVE_LESSON_COPY[(_a = interactive == null ? void 0 : interactive.activity) == null ? void 0 : _a.mode]) return /* @__PURE__ */ jsxRuntimeExports.jsx(
    NativeTrainerEntry,
    {
      trainer,
      activeMode,
      interactive,
      TrainerComponent,
      canStart: loaded || interactive.activity.mode !== "writing",
      dataError: error
    },
    `${id}:${activeMode}`
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerLoadingFallback, { trainer }), children: [
    loaded && interactive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-godot-trainer-entry", children: interactive.gameId ? /* @__PURE__ */ jsxRuntimeExports.jsx(GodotPracticeGames, { onlyGame: interactive.gameId }, interactive.gameId) : /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { ...interactive, trainerId: id }, `${id}:${activeMode}`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerComponent, { mode: activeMode })
  ] });
}
export {
  DailyPracticeDataGate,
  TrainerPage as default
};
