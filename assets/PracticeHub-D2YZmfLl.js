import { r as reactExports, j as jsxRuntimeExports, R as React } from "./vendor-react-DMamQVB4.js";
import { w as warmLearningEngine } from "./godot-learning-web-B1lMy8Zr.js";
import { bA as countPendingMistakes, bB as countDueSrs, c as useLearningStore, a7 as getStudyDateKey, a as useN5Only, b as useDataStore, a_ as useMasteryStore, bC as getVisibleTrainers, g as getTrainerModeLabel } from "./index-BJgu26_x.js";
import { N as N5_TRAINER_MODES } from "./godot-learning-CTSsqC_6.js";
import { G as GodotStudyEntry, P as PracticeAccessCard, b as GODOT_STUDY_SKILLS, c as GodotLearningActivity, a as GodotPracticeGames } from "./GodotLearningActivity-ChQkpapG.js";
import { d as createPracticeSelectors } from "./daily-practice-selection-DQ186W2g.js";
import { u as useVocabItems, b as useKanjiItems, a as useGrammarItems } from "./useDataHelper-5e9rMX1p.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { b as useSearchParams, L as Link } from "./vendor-router-Cim16nvG.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-D18u9Vg3.js";
import "./japanese-learning-support-D5nCFF3F.js";
import "./keys-CMf2s3Rk.js";
import "./godot-minna-puzzles-BrICf9x-.js";
import "./n5-library-CljKm8ol.js";
import "./lesson-filter-DgpXgICP.js";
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
const skillTrainer = {
  vocab: "vocab-dojo",
  kanji: "kanji-academy",
  grammar: "grammar-arena",
  reading: "reading-room",
  listening: "listening-lab",
  minna: "minna-lessons"
};
const PRACTICE_FILTERS = [["all", "Tất cả"], ["vocab", "Từ vựng"], ["kanji", "Kanji"], ["grammar", "Ngữ pháp"], ["memory", "Ghi nhớ & Viết"]];
function TrainerCard({ id, trainer, activity, disabled }) {
  const meta = trainer.modes.length > 1 ? `${trainer.modes.length} cách luyện` : void 0;
  const card = { detail: trainer.description, meta, mark: trainer.icon, previewRoute: trainer.route };
  if (!activity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeAccessCard, { to: trainer.route, title: trainer.title, ...card });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "practice-trainer", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { activity, label: trainer.title, trainerId: id, card, disabled }),
    trainer.modes.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "practice-trainer__modes", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { "aria-label": `Chế độ ${trainer.title}`, children: "Chế độ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": `Cách luyện ${trainer.title}`, children: trainer.modes.map((mode) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/trainer/${id}/${mode}`, children: getTrainerModeLabel(mode) }, mode)) })
    ] })
  ] });
}
function PracticeHub() {
  var _a, _b;
  React.useEffect(warmLearningEngine, []);
  const n5Only = useN5Only();
  const lessonLimit = n5Only ? 25 : 50;
  const [searchParams, setSearchParams] = useSearchParams();
  const arcade = searchParams.get("arcade");
  const requestedCategory = searchParams.get("category") || arcade;
  const category = PRACTICE_FILTERS.some(([id]) => id === requestedCategory) ? requestedCategory : "all";
  const lessonParam = searchParams.get("lesson");
  const arcadeLessonId = arcade === "minna" && /^[1-9]\d?$/.test(lessonParam) && Number(lessonParam) <= lessonLimit ? lessonParam : void 0;
  const minna = useDataStore((state) => state.minna || EMPTY_OBJECT);
  const lessonIds = [.../* @__PURE__ */ new Set([...Object.keys(minna).filter((id) => /^[1-9]\d?$/.test(id) && Number(id) <= lessonLimit), ...arcadeLessonId ? [arcadeLessonId] : []])].sort((a, b) => Number(a) - Number(b));
  const updateCategory = (value) => setSearchParams((previous) => {
    const next = new URLSearchParams(previous);
    next.set("category", value);
    if (!arcadeLessonId) next.set("arcade", value === "memory" ? "all" : value);
    return next;
  });
  const updateLesson = (value) => setSearchParams((previous) => {
    const next = new URLSearchParams(previous);
    next.set("arcade", value ? "minna" : "all");
    next.set("category", "all");
    if (value) next.set("lesson", value);
    else next.delete("lesson");
    return next;
  });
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
  const selectors = reactExports.useMemo(
    () => createPracticeSelectors({ vocabItems, kanjiItems, grammarItems }),
    [vocabItems, kanjiItems, grammarItems]
  );
  const effectiveCounts = reactExports.useMemo(() => {
    if (!scopeReady) return { available: false };
    return {
      available: true,
      pendingMistakes: selectors.pending({ mistakes, limit: Infinity }).length,
      dueCount: selectors.due({ srs, limit: Infinity }).length
    };
  }, [selectors, mistakes, scopeReady, srs]);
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
  const trainers = getVisibleTrainers().filter(([id]) => !n5Only || N5_TRAINER_MODES[id]).map(([id, trainer]) => [id, n5Only ? { ...trainer, route: `/trainer/${id}/${N5_TRAINER_MODES[id][0]}`, modes: N5_TRAINER_MODES[id], description: id === "listening-lab" ? "Nghe và luyện hội thoại N5." : trainer.description } : trainer]).filter(([id, trainer]) => !arcadeLessonId && (category === "all" || (category === "memory" ? ["mind-tricks", "kanji-academy"].includes(id) : trainer.domain === category)));
  const catalogEntries = /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: arcadeLessonId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      GodotStudyEntry,
      {
        activity: { section: "minna", mode: "choice", lessonId: arcadeLessonId },
        label: `Ôn bài Minna ${arcadeLessonId}`,
        trainerId: "minna-lessons",
        disabled: !scopeReady,
        card: { detail: "Ôn từ vựng và mẫu câu trong bài đã chọn", meta: `Minna · Bài ${arcadeLessonId}`, mark: "み" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeAccessCard, { to: `/content/minna/${arcadeLessonId}`, title: `Đọc bài Minna ${arcadeLessonId}`, detail: "Xem từ vựng, ngữ pháp và ví dụ của bài", meta: "Theo giáo trình · Tự học", mark: "み" })
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    trainers.map(([id, trainer]) => {
      const skill = GODOT_STUDY_SKILLS.find((item) => skillTrainer[item.section] === id);
      const activity2 = id === "daily-practice" ? { section: "daily", mode: "daily" } : skill && (!n5Only || !["reading", "listening"].includes(skill.section)) ? { section: skill.section, mode: skill.mode } : void 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerCard, { id, trainer, activity: activity2, disabled: !scopeReady }, id);
    }),
    !n5Only && ["all", "memory"].includes(category) && /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeAccessCard, { to: "/trainer/mind-tricks/visual-grid", title: "Lưới trí nhớ", detail: "Nhớ vị trí và tìm lại các thẻ đã thấy", meta: "Ghi nhớ · Nhớ vị trí", mark: "記" }),
    !n5Only && category === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeAccessCard, { to: "/trainer/listening-lab/convo-order", title: "Nghe và xếp hội thoại", detail: "Sắp xếp lời thoại theo nội dung đã nghe", meta: "Nghe hiểu · Xếp lời thoại", mark: "聞" }),
    !n5Only && ["all", "vocab"].includes(category) && /* @__PURE__ */ jsxRuntimeExports.jsx(PracticeAccessCard, { to: "/trainer/vocab-dojo/trans-intrans", title: "Tự động từ và tha động từ", detail: "Ghép cặp động từ và nhận ra cách dùng", meta: "Từ vựng · Ghép cặp", mark: "語" }),
    ["all", "kanji", "memory"].includes(category) && /* @__PURE__ */ jsxRuntimeExports.jsx(
      GodotStudyEntry,
      {
        activity: { section: "kanji", mode: "writing" },
        label: "Viết theo nét",
        trainerId: "kanji-academy",
        disabled: !scopeReady,
        card: { detail: "Tập viết Kanji theo từng nét với hướng dẫn", meta: "Kanji · Luyện viết", mark: "字" }
      }
    ),
    !n5Only && category === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        GodotStudyEntry,
        {
          activity: { section: "listening", mode: "speech" },
          label: "Nói qua mic",
          trainerId: "listening-lab",
          disabled: !scopeReady,
          card: { detail: "Nghe mẫu và luyện phát âm tiếng Nhật", meta: "Nghe & Nói · Phát âm", mark: "聞" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        GodotStudyEntry,
        {
          activity: { section: "jlpt", mode: "exam" },
          label: "Thi thử 30 phút",
          trainerId: "jlpt-mock",
          card: { detail: "Làm bài thi và xem kết quả theo từng kỹ năng", meta: "JLPT N4 · Đánh giá", mark: "N4" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLearningActivity, { section: "minna", reviewOnly: true, reviewDisabled: !scopeReady, card: true })
    ] })
  ] }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "n4-arranged-page n4-practice-hub n4-page-enter", "data-practice-entry": "compact", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "n4-page-intro n4-practice-intro", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { children: [
      "Luyện tập ",
      n5Only ? "N5" : "N5 và N4"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-practice-ticket", "aria-labelledby": "practice-ticket-title", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-ticket__eyebrow", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Bài luyện hôm nay" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-ticket__content", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "practice-ticket-title", children: recommendation.label }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-ticket__actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GodotStudyEntry, { activity: { section: "daily", mode: quickMode }, label: "Luyện nhanh", trainerId: "daily-practice", disabled: !scopeReady, primary: true }) }),
      !scopeReady && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-practice-ticket__status", role: "status", children: dataError ? "Chưa tải được dữ liệu bài luyện." : "Đang tải dữ liệu bài luyện…" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-practice-library", "aria-labelledby": "practice-library-title", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-practice-library__heading", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "practice-library-title", children: "Chọn cách luyện" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-practice-library__controls", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "n4-practice-scope", children: [
          "Bài Minna",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: arcadeLessonId || "", onChange: (event) => updateLesson(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Tất cả nội dung" }),
            lessonIds.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: id, children: [
              "Bài ",
              id
            ] }, id))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "practice-topics", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
            "Chủ đề · ",
            PRACTICE_FILTERS.find(([id]) => id === category)[1]
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "n4-practice-filters", "aria-label": "Chủ đề luyện tập", children: PRACTICE_FILTERS.map(([id, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": category === id, onClick: () => updateCategory(id), children: label }, id)) })
        ] })
      ] }),
      arcadeLessonId && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "n4-practice-scope-note", children: [
        "Minna · Bài ",
        arcadeLessonId,
        " — luyện bằng từ vựng và mẫu câu của bài. ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/content/minna/${arcadeLessonId}`, children: [
          "Về bài ",
          arcadeLessonId
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        GodotPracticeGames,
        {
          catalog: true,
          domain: category === "all" ? void 0 : category,
          lessonId: arcadeLessonId,
          entries: catalogEntries,
          status: scopeReady ? "" : dataError ? "Chưa tải được dữ liệu game. Hãy tải lại trang để thử lại." : "Đang tải dữ liệu game…"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-practice-more n4-practice-ticket__details", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Chi tiết phiên luyện" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-practice-more__body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: recommendation.detail }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "n4-practice-ticket__cta", to: recommendation.route, children: recommendation.cta }),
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
