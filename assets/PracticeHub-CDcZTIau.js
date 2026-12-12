import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { bs as countPendingMistakes, bt as countDueSrs, b as useLearningStore, a4 as getStudyDateKey, aV as useMasteryStore, a as useDataStore, g as getTrainerModeLabel, bu as getVisibleTrainers, bv as TRAINER_CATEGORIES, bw as SUBJECT_ARCADE_LABELS } from "./index-DNXqOaP-.js";
import { c as selectDuePracticeItems, a as selectPendingMistakeItems } from "./daily-practice-selection-C6HOQUjo.js";
import { u as useVocabItems, b as useKanjiItems, a as useGrammarItems } from "./useDataHelper-BmOQ4Xup.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { a as GodotStudyEntry, b as GodotLearningActivity, c as GodotStudySkills, G as GodotPracticeGames } from "./GodotLearningActivity-BdJnKKIW.js";
import { b as useSearchParams, L as Link } from "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./lesson-filter-DRtykIDY.js";
import "./godot-learning-CVDBoe67.js";
import "./japanese-learning-support-BayWMcya.js";
import "./keys-BOak37hX.js";
import "./godot-minna-puzzles-BHY3tk1b.js";
const DOMAINS = Object.freeze([
  { id: "vocab", label: "từ vựng" },
  { id: "kanji", label: "kanji" },
  { id: "grammar", label: "ngữ pháp" },
  { id: "particles", label: "trợ từ" },
  { id: "conjugation", label: "chia thể" }
]);
function number(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
function recentTrainerId(history = []) {
  var _a;
  return ((_a = [...Array.isArray(history) ? history : []].sort((left, right) => number(right == null ? void 0 : right.at) - number(left == null ? void 0 : left.at)).find((entry) => entry == null ? void 0 : entry.trainerId)) == null ? void 0 : _a.trainerId) || null;
}
const TRAINER_DOMAIN = Object.freeze({
  "vocab-dojo": "vocab",
  "kanji-academy": "kanji",
  "grammar-arena": "grammar",
  "particle-dojo": "particles",
  "conjugation-dojo": "conjugation"
});
function weakestDomain(masteryBars = {}, recentlyPlayed = null) {
  const ranked = DOMAINS.map((domain) => {
    var _a;
    return {
      ...domain,
      level: Math.max(0, number((_a = masteryBars == null ? void 0 : masteryBars[domain.id]) == null ? void 0 : _a.level, 1))
    };
  }).sort((left, right) => left.level - right.level || left.id.localeCompare(right.id));
  const alternative = ranked.find((domain) => domain.id !== recentlyPlayed);
  return alternative || ranked[0] || DOMAINS[0];
}
function getPracticeRecommendation({
  mistakes = {},
  srs = {},
  masteryBars = {},
  gameHistory = [],
  now = Date.now(),
  effectiveCounts = null
} = {}) {
  const rawPendingMistakes = countPendingMistakes(mistakes);
  const rawDueCount = countDueSrs(srs, now);
  const recentDomain = TRAINER_DOMAIN[recentTrainerId(gameHistory)] || null;
  const scoped = effectiveCounts && typeof effectiveCounts === "object" ? {
    available: effectiveCounts.available !== false,
    pendingMistakes: Math.max(0, number(effectiveCounts.pendingMistakes, 0)),
    dueCount: Math.max(0, number(effectiveCounts.dueCount, 0))
  } : null;
  const pendingMistakes = scoped ? scoped.available ? scoped.pendingMistakes : null : rawPendingMistakes;
  const dueCount = scoped ? scoped.available ? scoped.dueCount : null : rawDueCount;
  const repairPriority = scoped ? scoped.available ? scoped.pendingMistakes : 0 : rawPendingMistakes;
  const duePriority = scoped ? scoped.available ? scoped.dueCount : 0 : rawDueCount;
  if (repairPriority > 0) {
    return {
      id: "repair",
      route: "/trainer/daily-practice/weak-points",
      // Scoped headings never promise a count; legacy unscoped callers keep
      // the exact historical label.
      label: scoped ? "Ôn lỗi trong phạm vi" : `Sửa ${pendingMistakes} lỗi chưa ổn định`,
      detail: "Chỉ xem lại các lỗi thực tế của bạn trước khi học nội dung mới.",
      cta: "Sửa lỗi ngay",
      badge: "Ưu tiên 1",
      pendingMistakes,
      dueCount
    };
  }
  if (duePriority > 0) {
    return {
      id: "due-review",
      route: "/trainer/daily-practice/review",
      label: scoped ? "Ôn mục đến hạn" : `Ôn ${dueCount} mục đúng hạn`,
      detail: "Chỉ các mục đã đến lịch SRS mới quay lại; kiến thức cũ chưa đến hạn sẽ không chen vào.",
      cta: "Ôn đúng hạn",
      badge: "SRS",
      pendingMistakes,
      dueCount
    };
  }
  const domain = weakestDomain(masteryBars, recentDomain);
  return {
    id: `advance-${domain.id}`,
    route: "/trainer/daily-practice/today",
    label: "Luyện tổng hợp hôm nay",
    detail: "Phiên ngắn với câu hỏi từ ba nhóm: từ vựng, Kanji và ngữ pháp. Ưu tiên mục mới; có thể ôn lại mục cũ khi cần.",
    cta: "Bắt đầu luyện",
    badge: "Nội dung mới",
    domain: domain.id,
    pendingMistakes,
    dueCount
  };
}
function msUntilNextLocalMidnight(fromMs = Date.now()) {
  const date = new Date(fromMs);
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1, 0, 0, 0, 20);
  return Math.max(1e3, next.getTime() - fromMs);
}
function answerCount(value) {
  return Number.isInteger(value) && value >= 0 ? value : 0;
}
function TodayJourneyCard({ legacyLearning, nowMs, className = "" }) {
  const lastStudyDate = useLearningStore((state) => state.lastStudyDate);
  const todayCorrect = useLearningStore((state) => state.todayCorrect);
  const todayWrong = useLearningStore((state) => state.todayWrong);
  const [currentNowMs, setCurrentNowMs] = reactExports.useState(Date.now);
  reactExports.useEffect(() => {
    if (nowMs !== void 0) return void 0;
    let timer;
    const refresh = () => {
      const nextNow = Date.now();
      setCurrentNowMs(nextNow);
      clearTimeout(timer);
      timer = setTimeout(refresh, msUntilNextLocalMidnight(nextNow));
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") refresh();
    };
    refresh();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [nowMs]);
  const learning = legacyLearning != null ? legacyLearning : { lastStudyDate, todayCorrect, todayWrong };
  const dateKey = getStudyDateKey(nowMs != null ? nowMs : currentNowMs);
  const isToday = learning.lastStudyDate === dateKey;
  const correct = isToday ? answerCount(learning.todayCorrect) : 0;
  const wrong = isToday ? answerCount(learning.todayWrong) : 0;
  const hasActivity = correct + wrong > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: `n4-today-card ${hasActivity ? "has-activity" : "is-empty"} ${className}`.trim(),
      "aria-label": "Hành trình học hôm nay",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "n4-today-card__header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-today-card__eyebrow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-kicker", children: "Hành trình hôm nay" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-today-card__subnote", children: "Cục bộ trên thiết bị" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "n4-today-card__title", children: hasActivity ? "Nhật ký trả lời trong ngày" : "Chưa có lượt trả lời nào hôm nay." })
        ] }),
        hasActivity && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-today-card__pane n4-today-card__pane--legacy", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "n4-today-card__pane-title", children: "Bài học & Ôn tập" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "n4-today-card__stat-line", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              correct,
              " đúng"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-today-card__divider", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              wrong,
              " sai"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "n4-today-card__date-note", children: [
            "Ghi nhận: ",
            dateKey
          ] })
        ] })
      ]
    }
  );
}
const EMPTY_OBJECT = Object.freeze({});
const EMPTY_ARRAY = Object.freeze([]);
function getTodayActivitySummary(activity) {
  const source = activity && typeof activity === "object" ? activity : {};
  return {
    total: Math.max(0, Number(source.total) || 0),
    sessions: Math.max(0, Number(source.sessions) || 0),
    durationMs: Math.max(0, Number(source.durationMs) || 0),
    lastEventAt: Math.max(0, Number(source.lastEventAt) || 0)
  };
}
function formatDuration(durationMs) {
  const minutes = Math.floor(Math.max(0, durationMs) / 6e4);
  return minutes > 0 ? `${minutes} phút` : "mới bắt đầu";
}
function TrainerCatalog() {
  const trainers = getVisibleTrainers();
  const categories = TRAINER_CATEGORIES.map((category) => ({
    ...category,
    trainers: trainers.filter(([, trainer]) => trainer.category === category.id)
  }));
  const known = new Set(TRAINER_CATEGORIES.map((category) => category.id));
  const other = trainers.filter(([, trainer]) => !known.has(trainer.category));
  if (other.length) categories.push({ id: "other", label: "Bài luyện khác", trainers: other });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-more__body n4-practice-catalog", children: categories.filter((category) => category.trainers.length).map((category) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-practice-catalog__group", "data-category": category.id, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
      category.label,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "(",
        category.trainers.length,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "n4-subject-arcade__nav", "aria-label": category.label, children: category.trainers.map(([id, trainer]) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: trainer.route, children: trainer.title }, id)) })
  ] }, category.id)) });
}
function PracticeHub() {
  var _a, _b;
  const [searchParams] = useSearchParams();
  const arcade = searchParams.get("arcade");
  const arcadeDomain = Object.hasOwn(SUBJECT_ARCADE_LABELS, arcade) ? arcade : void 0;
  const lessonParam = searchParams.get("lesson");
  const arcadeLessonId = arcade === "minna" && /^[1-9]\d?$/.test(lessonParam) && Number(lessonParam) <= 50 ? lessonParam : void 0;
  const highlightArcade = Boolean(arcadeDomain || arcade === "all" || arcadeLessonId);
  const mistakes = useLearningStore((state) => state.mistakes || EMPTY_OBJECT);
  const srs = useLearningStore((state) => state.srs || EMPTY_OBJECT);
  const gameHistory = useLearningStore((state) => state.gameHistory || EMPTY_ARRAY);
  const studyActivity = useLearningStore((state) => state.studyActivity || EMPTY_OBJECT);
  const masteryBars = useMasteryStore((state) => state.masteryBars || EMPTY_OBJECT);
  const dataLoaded = useDataStore((state) => state.loaded);
  const dataLoading = useDataStore((state) => state.loading);
  const dataError = useDataStore((state) => state.error);
  const loadFromLegacy = useDataStore((state) => state.loadFromLegacy);
  useEnsureLegacyDataLoaded(dataLoaded, loadFromLegacy);
  const vocabItems = useVocabItems("all");
  const kanjiItems = useKanjiItems("all");
  const grammarItems = useGrammarItems("all");
  const scopeReady = !dataLoading && !dataError && dataLoaded;
  const effectiveCounts = reactExports.useMemo(() => {
    if (!scopeReady) return { available: false };
    return {
      available: true,
      pendingMistakes: selectPendingMistakeItems({
        vocabItems,
        kanjiItems,
        grammarItems,
        mistakes,
        limit: Infinity
      }).length,
      dueCount: selectDuePracticeItems({
        vocabItems,
        kanjiItems,
        grammarItems,
        srs,
        limit: Infinity
      }).length
    };
  }, [grammarItems, kanjiItems, mistakes, scopeReady, srs, vocabItems]);
  const recommendation = reactExports.useMemo(() => getPracticeRecommendation({
    mistakes,
    srs,
    masteryBars,
    gameHistory,
    effectiveCounts
  }), [effectiveCounts, gameHistory, masteryBars, mistakes, srs]);
  const activity = getTodayActivitySummary(studyActivity[getStudyDateKey()]);
  const hasActivity = activity.total > 0 || activity.sessions > 0 || activity.durationMs > 0;
  const quickMode = recommendation.id === "repair" ? "mistakes" : recommendation.id === "due-review" ? "due" : "daily";
  const factLabels = scopeReady ? {
    mistakes: ((_a = recommendation.pendingMistakes) != null ? _a : 0) > 0 ? "Có mục phù hợp" : "Không có mục phù hợp",
    due: ((_b = recommendation.dueCount) != null ? _b : 0) > 0 ? "Có mục phù hợp" : "Không có mục phù hợp"
  } : { mistakes: "Chưa xác định", due: "Chưa xác định" };
  const gameShelf = /* @__PURE__ */ jsxRuntimeExports.jsx(
    GodotPracticeGames,
    {
      subjectArcade: true,
      domain: arcadeDomain,
      lessonId: arcadeLessonId,
      status: scopeReady ? "" : dataError ? "Chưa tải được dữ liệu game. Hãy tải lại trang để thử lại." : "Đang tải dữ liệu game…"
    },
    arcadeDomain || arcadeLessonId || "all-games"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "n4-arranged-page n4-practice-hub n4-page-enter", "data-practice-entry": "compact", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "n4-page-intro n4-practice-intro", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Luyện tập N4" }) }),
    highlightArcade && gameShelf,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-practice-ticket", "aria-labelledby": "practice-ticket-title", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-ticket__eyebrow", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Bài luyện hôm nay" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-ticket__content", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "practice-ticket-title", children: recommendation.label }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-practice-ticket__actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { activity: { section: "daily", mode: quickMode }, label: "Luyện nhanh", trainerId: "daily-practice", disabled: !scopeReady, primary: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "n4-btn n4-btn-ghost n4-practice-ticket__cta", to: recommendation.route, children: recommendation.cta }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLearningActivity, { section: "minna", reviewOnly: true, reviewDisabled: !scopeReady })
      ] }),
      !scopeReady && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-practice-ticket__status", role: "status", children: dataError ? "Chưa tải được dữ liệu bài luyện." : "Đang tải dữ liệu bài luyện…" })
    ] }),
    !highlightArcade && scopeReady && /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "n4-practice-shortcuts", "aria-label": "Trò chơi luyện tập", children: [
      ["mind-tricks", "visual-grid", "Nhớ vị trí"],
      ["listening-lab", "convo-order", "Xếp lời thoại"],
      ["vocab-dojo", "trans-intrans", "Ghép cặp"]
    ].map(([trainer, mode, action]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/trainer/${trainer}/${mode}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: action }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: getTrainerModeLabel(mode) })
    ] }, mode)) }),
    !highlightArcade && gameShelf,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-practice-more", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Tất cả bài luyện và trò chơi" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerCatalog, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudySkills, { disabled: !scopeReady }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-advanced", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Luyện chuyên sâu" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-advanced__actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { activity: { section: "kanji", mode: "writing" }, label: "Viết theo nét", trainerId: "kanji-academy", disabled: !scopeReady }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { activity: { section: "listening", mode: "speech" }, label: "Nói qua mic", trainerId: "listening-lab", disabled: !scopeReady }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { activity: { section: "jlpt", mode: "exam" }, label: "Thi thử 30 phút", trainerId: "jlpt-mock" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(GodotPracticeGames, { memoryStatus: scopeReady ? "" : dataError ? "Chưa tải được từ vựng" : "Đang tải từ vựng" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-practice-more n4-practice-ticket__details", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Chi tiết phiên luyện" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-practice-more__body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: recommendation.detail }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "n4-practice-ticket__facts", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Lỗi cần sửa trong phạm vi" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: factLabels.mistakes })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Mục đến hạn trong phạm vi" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: factLabels.due })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Số câu dự kiến" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: "Khoảng 10" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-practice-more", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Nhật ký hôm nay" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: `n4-practice-record n4-practice-more__body ${hasActivity ? "is-recorded" : ""}`, "aria-live": "polite", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: hasActivity ? `${activity.total} câu trả lời · ${activity.sessions} phiên · ${formatDuration(activity.durationMs)}` : "Chưa có hoạt động học được ghi nhận hôm nay." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TodayJourneyCard, {})
      ] })
    ] })
  ] });
}
export {
  PracticeHub as default,
  getTodayActivitySummary
};
