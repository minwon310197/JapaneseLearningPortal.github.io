import { j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { d as useAppStore, c as useLearningStore, a_ as useMasteryStore, a7 as getStudyDateKey, a$ as normalizeStudyActivityEntry } from "./index-BL46NoA9.js";
import { U as UserRound, m as ChartColumn, e as ChevronRight, n as Check, B as BookOpen, o as PenLine, p as GraduationCap, V as Volume2 } from "./vendor-icons-D18u9Vg3.js";
import { L as Link } from "./vendor-router-Cim16nvG.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
const DOMAIN_CONFIG = [
  { id: "vocab", name: "Từ vựng", icon: BookOpen, color: "var(--n4-domain-vocab, #2563eb)" },
  { id: "kanji", name: "Kanji", icon: PenLine, color: "var(--n4-domain-kanji, #b45309)" },
  { id: "grammar", name: "Ngữ pháp", icon: GraduationCap, color: "var(--n4-domain-grammar, #7c3aed)" },
  { id: "listening", name: "Nghe hiểu", icon: Volume2, color: "var(--n4-domain-listening, #0f766e)" },
  { id: "reading", name: "Đọc hiểu", icon: BookOpen, color: "var(--n4-domain-reading, #be123c)" }
];
const EMPTY_MASTERY_BARS = Object.freeze({});
const EMPTY_GAME_HISTORY = Object.freeze([]);
const EMPTY_RECORD = Object.freeze({});
function MasteryMap({ mastery }) {
  const bars = mastery || EMPTY_MASTERY_BARS;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-profile-mastery-map n4-readiness-rows", children: DOMAIN_CONFIG.map(({ id, name, icon: Icon, color }) => {
    const bar = bars[id];
    const nextAt = Number(bar == null ? void 0 : bar.nextAt) || 0;
    const xp = Math.min(nextAt, Math.max(0, Number(bar == null ? void 0 : bar.xp) || 0));
    const val = nextAt > 0 ? Math.round(100 * xp / nextAt) : 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "n4-profile-domain-card n4-readiness-row",
        "data-domain": id,
        style: { "--domain-c": color },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-domain-card__head", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-profile-domain-icon", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-domain-info", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: name }),
              (bar == null ? void 0 : bar.level) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-profile-status-badge", children: [
                "Cấp ",
                bar.level
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-profile-domain-score", children: nextAt > 0 ? `${xp}/${nextAt} XP` : "Chưa có dữ liệu" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "n4-profile-domain-bar n4-mastery-bar",
              role: "progressbar",
              "aria-label": `Kinh nghiệm kỹ năng ${name}`,
              "aria-valuemin": "0",
              "aria-valuemax": "100",
              "aria-valuenow": val,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${val}%`, backgroundColor: color } })
            }
          )
        ]
      },
      id
    );
  }) });
}
function WeeklyTrack({ history, activity }) {
  const activeDays = new Set(
    (Array.isArray(history) ? history : []).flatMap((entry) => {
      const date = (entry == null ? void 0 : entry.date) || (entry == null ? void 0 : entry.completedAt) || (entry == null ? void 0 : entry.timestamp) || 0;
      if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) return [date];
      const timestamp = new Date(date).getTime();
      return timestamp > 0 ? [getStudyDateKey(timestamp)] : [];
    })
  );
  for (const [key, value] of Object.entries(activity || EMPTY_RECORD)) {
    const entry = normalizeStudyActivityEntry(value);
    if (entry.total || entry.sessions || entry.durationMs) activeDays.add(key);
  }
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - 6 + i);
    const key = getStudyDateKey(d.getTime());
    return {
      key,
      label: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()],
      active: activeDays.has(key),
      today: i === 6
    };
  });
  const activeCount = days.filter((d) => d.active).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-weekly", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-weekly__head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Nhịp học tuần qua" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
        activeCount,
        "/7 ngày có học"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-profile-weekly__days", role: "list", "aria-label": "Hoạt động học 7 ngày qua", children: days.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        role: "listitem",
        "aria-current": day.today ? "date" : void 0,
        className: `n4-profile-weekly__day${day.active ? " active" : ""}${day.today ? " today" : ""}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-profile-weekly__label", children: day.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-profile-weekly__dot", "aria-hidden": "true", children: day.active && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 15 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v6-sr-only v5-visually-hidden", children: day.active ? "Đã học" : "Chưa học" })
        ]
      },
      day.key
    )) })
  ] });
}
function ProfilePage() {
  const user = useAppStore((state) => state.user);
  const lastSyncAt = useAppStore((state) => state.lastSyncAt);
  const xp = useLearningStore((state) => Number(state.xp) || 0);
  const level = useLearningStore((state) => Number(state.level) || 1);
  const streak = useLearningStore((state) => Number(state.streak) || 0);
  const rawGameHistory = useLearningStore((state) => state.gameHistory);
  const gameHistory = rawGameHistory || EMPTY_GAME_HISTORY;
  const activity = useLearningStore((state) => state.studyActivity);
  const achievements = useLearningStore((state) => state.achievements || EMPTY_RECORD);
  const achievementCount = Object.keys(achievements).length;
  const rawMastery = useMasteryStore((state) => state.masteryBars);
  const masteryBars = rawMastery || EMPTY_MASTERY_BARS;
  const xpInLevel = xp % 100;
  const name = user ? user.name || user.email || "Người học tiếng Nhật" : "Chưa đăng nhập";
  const syncLabel = user && lastSyncAt ? `Đồng bộ lúc ${new Date(lastSyncAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}` : "Tiến độ lưu trên thiết bị";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "n4-arranged-page n4-profile-page n4-page-enter", "data-profile-entry": "compact", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-profile-hero", "aria-label": "Tài khoản", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-profile-hero__avatar", "aria-hidden": "true", children: (user == null ? void 0 : user.avatar) ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: user.avatar, alt: "", referrerPolicy: "no-referrer" }) : user ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: [...name][0].toUpperCase() }) : /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { size: 26 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-account__identity", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tài khoản" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: name }),
        (user == null ? void 0 : user.email) && name !== user.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: user.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: syncLabel })
      ] }),
      !user && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "n4-btn n4-profile-login", to: "/settings?tab=online&section=cloud", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { size: 20, "aria-hidden": "true" }),
        " Đăng nhập"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-profile-overview", "aria-labelledby": "profile-progress-title", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "n4-profile-overview__header", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "profile-progress-title", children: "Tiến độ học" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "n4-btn n4-btn-ghost n4-profile-analysis", to: "/analytics", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { size: 16, "aria-hidden": "true" }),
          " Phân tích"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "n4-profile-hero__metrics", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-metric", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Chuỗi liên tiếp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { children: [
            streak,
            " ngày"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-metric", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Tổng XP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: xp.toLocaleString("vi-VN") })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-xp-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-xp-label", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Cấp ",
            level
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            xpInLevel,
            "/100 XP"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "n4-profile-xp-bar",
            role: "progressbar",
            "aria-label": `Kinh nghiệm cấp ${level}`,
            "aria-valuemin": "0",
            "aria-valuemax": "100",
            "aria-valuenow": xpInLevel,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${xpInLevel}%` } })
          }
        )
      ] })
    ] }),
    user && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-profile-disclosure", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Chi tiết tiến độ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-profile-disclosure__body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(WeeklyTrack, { history: gameHistory, activity }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-labelledby": "readiness-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "readiness-title", children: "Kinh nghiệm theo kỹ năng" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MasteryMap, { mastery: masteryBars })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-labelledby": "achievements-title", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "achievements-title", children: "Thành tích" }),
          Array.isArray(achievements) && achievements.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "n4-profile-achievements-list", children: achievements.slice(-4).reverse().map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "n4-profile-achievement-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.title || item.name || "Cột mốc học tập" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: item.description || "Hoàn thành bài học thành công" })
          ] }) }, item.id || index)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-method-note", children: achievementCount ? `Đã mở ${achievementCount} thành tích.` : "Chưa có thành tích." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-profile-disclosure", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Cài đặt và lối tắt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "n4-profile-link-grid n4-profile-disclosure__body", "aria-label": "Lối tắt hồ sơ", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/settings", children: [
          "Cài đặt ứng dụng",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, "aria-hidden": "true" })
        ] }),
        user && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/settings?tab=online&section=backup", children: [
          "Sao lưu và nhập dữ liệu",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/inbox", children: [
          "Thông báo",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/inventory", children: [
          "Vật phẩm và trang bị",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, "aria-hidden": "true" })
        ] })
      ] })
    ] })
  ] });
}
export {
  ProfilePage as default
};
