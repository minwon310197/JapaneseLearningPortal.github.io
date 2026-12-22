import { u as useShallow, r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { c as contextualJapaneseSpeech } from "./japanese-speech-7NOmqX0C.js";
import { G as GameShell, T as TrainerTopBar } from "./TrainerTopBar-B8y9sv-t.js";
import { G as GodotStudyEntry } from "./GodotLearningActivity-ChQkpapG.js";
import { u as useScoreEngine, T as TrainerContext } from "./useScoreEngine-BsHfO6p5.js";
import { a as QuizMode } from "./QuizMode-BB58oX1c.js";
import { v as vocabAccessors } from "./adapter-Bo3mUhME.js";
import { u as useVocabItems, a as useGrammarItems, c as useSectionList } from "./useDataHelper-5e9rMX1p.js";
import { ab as playSFX, s as speakJP, w as onStopAll, v as stopSpeech } from "./index-BJgu26_x.js";
import { E as EXTENDED_ADVENTURES } from "./story-scenarios-DNrL9fkM.js";
import { g as getStoryIllustration } from "./story-lesson-illustrations-BQQQ-wea.js";
import { L as LessonIllustrationPreview } from "./LessonIllustration-CiD1pmjL.js";
import { u as useGameStore } from "./useGameEngine-seM0QnHG.js";
import "./n5-library-CljKm8ol.js";
import "./presentation-D-aVhEGJ.js";
import "./japanese-learning-support-D5nCFF3F.js";
import "./vendor-router-Cim16nvG.js";
import "./empty-Bvm-mx50.js";
import "./HitPause-BEzg5i-7.js";
import "./study-results-DkfVzOpL.js";
import "./quest-chains-CiwzmCpJ.js";
import "./QualityContext-BOdPqtUf.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./godot-learning-CTSsqC_6.js";
import "./keys-CMf2s3Rk.js";
import "./godot-learning-web-B1lMy8Zr.js";
import "./godot-minna-puzzles-BrICf9x-.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-icons-D18u9Vg3.js";
import "./PhaseRibbon-CZcLbGIz.js";
import "./AIGameHelper-Dvvgujc1.js";
import "./useAIKey-CUAZmeV3.js";
import "./client-hRu58n-b.js";
import "./api-BAg1LJRR.js";
import "./ModeResultsScreen-D0JOA637.js";
import "./QuizFeedback-Qfj_PT7b.js";
import "./lesson-filter-DgpXgICP.js";
import "./LessonJapaneseText-DaKererb.js";
const MONSTER_POOL = ["👹", "🐲", "👻", "🧟", "🕷️", "🦇", "🐍", "💀", "🧛", "👾"];
function DungeonCrawlMode({ vocabItems = [], maxQuestions = 10 }) {
  const { score, combo, hp, addScore, takeDamage, resetCombo } = useGameStore(useShallow((s) => ({
    score: s.score,
    combo: s.combo,
    hp: s.hp,
    addScore: s.addScore,
    takeDamage: s.takeDamage,
    resetCombo: s.resetCombo
  })));
  const scoring = useScoreEngine();
  const [floor, setFloor] = reactExports.useState(1);
  const [qIdx, setQIdx] = reactExports.useState(0);
  const [phase, setPhase] = reactExports.useState("enter");
  const [selected, setSelected] = reactExports.useState(null);
  const [feedback, setFeedback] = reactExports.useState(null);
  const [exp, setExp] = reactExports.useState(0);
  const [loot, setLoot] = reactExports.useState([]);
  const [monster, setMonster] = reactExports.useState("👹");
  const [attackAnim, setAttackAnim] = reactExports.useState(false);
  const [hurtAnim, setHurtAnim] = reactExports.useState(false);
  const timerRef = reactExports.useRef(null);
  const correctCount = reactExports.useRef(0);
  reactExports.useEffect(() => {
    useGameStore.setState({ hp: 100, score: 0, combo: 0, gameState: "PLAYING" });
  }, []);
  const pool = reactExports.useMemo(() => {
    const valid = vocabItems.filter((it) => it.word && it.meaning);
    return [...valid].sort(() => Math.random() - 0.5).slice(0, maxQuestions);
  }, [vocabItems, maxQuestions]);
  const current = pool[qIdx];
  const options = reactExports.useMemo(() => {
    if (!current) return [];
    const others = pool.filter((_, i) => i !== qIdx).sort(() => Math.random() - 0.5).slice(0, 3).map((it) => it.meaning);
    return [current.meaning, ...others].sort(() => Math.random() - 0.5);
  }, [current, pool, qIdx]);
  reactExports.useEffect(() => {
    if (phase === "enter") {
      setMonster(MONSTER_POOL[Math.floor(Math.random() * MONSTER_POOL.length)]);
      const tid = setTimeout(() => setPhase("battle"), 1500);
      return () => clearTimeout(tid);
    }
  }, [phase, floor]);
  const handleAttack = reactExports.useCallback((opt) => {
    if (feedback || !current) return;
    setSelected(opt);
    const isCorrect = opt === current.meaning;
    if (isCorrect) {
      playSFX("correct");
      const points = 200 + combo * 30 + floor * 50;
      addScore(points);
      correctCount.current++;
      setExp((e) => e + 25);
      scoring.recordCorrect(current);
      setFeedback("correct");
      setAttackAnim(true);
      setTimeout(() => setAttackAnim(false), 400);
      if (Math.random() < 0.3) {
        const loots = ["🗡️ Iron Sword", "🛡️ Shield", "💎 Crystal", "🧪 Potion", "📜 Scroll", "🍖 Meat"];
        setLoot((l) => [...l, loots[Math.floor(Math.random() * loots.length)]]);
      }
    } else {
      playSFX("wrong");
      takeDamage(15 + floor * 2);
      resetCombo();
      scoring.recordWrong(current);
      setFeedback("wrong");
      setHurtAnim(true);
      setTimeout(() => setHurtAnim(false), 400);
    }
    timerRef.current = setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      if (hp <= 0 || qIdx + 1 >= pool.length) {
        setPhase("gameover");
      } else {
        setQIdx((i) => i + 1);
        if ((qIdx + 1) % 3 === 0) {
          setFloor((f) => f + 1);
          setPhase("enter");
        }
      }
    }, 1300);
  }, [feedback, current, combo, floor, qIdx, pool.length, hp, addScore, takeDamage, resetCombo, scoring]);
  reactExports.useEffect(() => () => clearTimeout(timerRef.current), []);
  if (pool.length < 4) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-empty-state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-empty-state-icon", children: "⚔️" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Cần ít nhất 4 từ vựng cho Dungeon Crawl." })
    ] });
  }
  if (phase === "gameover") {
    const pct = pool.length > 0 ? Math.round(correctCount.current / Math.min(qIdx + 1, pool.length) * 100) : 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-result", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-result-icon", children: hp > 0 ? "🏆" : "💀" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-result-title", children: hp > 0 ? "ĐÃ VƯỢT HẦM NGỤC!" : "THẤT BẠI" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-result-floor", children: [
        "Đã tới tầng ",
        floor
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-result-stats", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-stat-value", children: correctCount.current }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-stat-label", children: "Hạ gục" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-stat-value", children: floor }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-stat-label", children: "Tầng" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-stat-value", children: score }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-stat-label", children: "Điểm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dungeon-stat-value", children: [
            pct,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-stat-label", children: "Chính xác" })
        ] })
      ] }),
      loot.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-loot-summary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-loot-title", children: "🎒 Đồ nhặt được" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-loot-items", children: loot.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-loot-item", children: l }, i)) })
      ] })
    ] });
  }
  if (phase === "enter") {
    const isBoss = floor % 3 === 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-container", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-enter-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-floor-badge", children: [
        isBoss ? "💀" : "⚔️",
        " TẦNG ",
        floor
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-monster-reveal", children: monster }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-encounter-text", children: isBoss ? "CHẠM TRÁN TRÙM!" : "Quái vật xuất hiện!" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `dungeon-container ${hurtAnim ? "hurt" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-hud", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-hud-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-hp-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-hp-bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-hp-fill", style: { width: `${hp}%`, background: hp > 50 ? "#22c55e" : hp > 25 ? "#eab308" : "#ef4444" } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dungeon-hp-label", children: [
            "Máu ",
            hp,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-exp-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-exp-bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-exp-fill", style: { width: `${exp % 100}%` } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-exp-label", children: "XP" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-hud-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dungeon-floor-label", children: [
          "T",
          floor
        ] }),
        combo > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dungeon-combo-badge", children: [
          "x",
          combo,
          " đòn"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-hud-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "dungeon-score-label", children: [
        score,
        " điểm"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-battle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `dungeon-monster ${attackAnim ? "hit" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-monster-emoji", children: monster }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-monster-name", children: current == null ? void 0 : current.word }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-monster-reading", children: (current == null ? void 0 : current.reading) || "" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dungeon-question", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-question-label", children: "⚔️ Từ này có nghĩa là gì?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "dungeon-speak-btn", onClick: () => speakJP(contextualJapaneseSpeech(current == null ? void 0 : current.word, current)), children: "🔊" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "dungeon-options", children: options.map((opt, i) => {
      let cls = "dungeon-option";
      if (feedback && opt === (current == null ? void 0 : current.meaning)) cls += " correct";
      else if (feedback && opt === selected && opt !== (current == null ? void 0 : current.meaning)) cls += " wrong";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: cls, onClick: () => handleAttack(opt), disabled: !!feedback, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-option-icon", children: "🗡️⚔️🏹🔮"[i] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dungeon-option-text", children: opt })
      ] }, i);
    }) }),
    feedback && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `dungeon-feedback ${feedback}`, children: feedback === "correct" ? `💥 CRITICAL HIT! +${200 + combo * 30 + floor * 50}` : `🩸 You took damage! Answer: ${current == null ? void 0 : current.meaning}` })
  ] });
}
const MODES = [
  { id: "palace", label: "Cung điện", icon: "🏰" },
  { id: "adventures", label: "Hầm ngục", icon: "⚔️" },
  { id: "scenarios", label: "Tình huống", icon: "🎭" }
];
function ScenarioVocabulary() {
  const [sceneId, setSceneId] = reactExports.useState(EXTENDED_ADVENTURES[0].id);
  const scene = EXTENDED_ADVENTURES.find(({ id }) => id === sceneId);
  const sectionId = `story-${scene.id}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-story-entry", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Từ vựng theo tình huống" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: sceneId, onChange: (event) => setSceneId(event.target.value), children: EXTENDED_ADVENTURES.map(({ id, theme }) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: id, children: theme }, id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      GodotStudyEntry,
      {
        activity: { section: "vocab", mode: "recall", sectionId, title: scene.theme },
        source: { vocab: [{ id: sectionId, entries: scene.vocab }] },
        label: "Luyện tình huống này",
        trainerId: "story-mode"
      },
      sectionId
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustrationPreview, { illustration: getStoryIllustration(sceneId) }, sceneId)
  ] });
}
function MemoryPalace({ items, onCorrect, onWrong }) {
  const stations = reactExports.useMemo(() => {
    const shuffled = [...items].sort(() => Math.random() - 0.5).slice(0, 12);
    const PALACE_ROOMS = [
      "🚪 Phòng khách",
      "🛋️ Phòng ngủ",
      "🍳 Bếp",
      "📚 Thư viện",
      "🌿 Vườn",
      "🛁 Phòng tắm",
      "🎮 Phòng chơi",
      "🌙 Sân thượng",
      "🍽️ Phòng ăn",
      "💼 Văn phòng",
      "🏥 Phòng khám",
      "🚉 Sảnh ga"
    ];
    return shuffled.map((it, i) => ({
      ...it,
      room: PALACE_ROOMS[i % 12]
    }));
  }, [items]);
  const [step, setStep] = reactExports.useState(0);
  const [phase, setPhase] = reactExports.useState("tour");
  const [score, setScore] = reactExports.useState(0);
  const [selected, setSelected] = reactExports.useState(null);
  const [feedback, setFeedback] = reactExports.useState(null);
  const feedbackTimerRef = reactExports.useRef(null);
  const current = stations[step];
  reactExports.useEffect(() => {
    if (phase === "tour" && step >= stations.length && stations.length >= 4) {
      setPhase("quiz");
      setStep(0);
    }
  }, [phase, step, stations.length]);
  reactExports.useEffect(() => {
    const unsub = onStopAll(() => {
    });
    return () => {
      unsub();
      stopSpeech();
      clearTimeout(feedbackTimerRef.current);
    };
  }, []);
  const quizItem = phase === "quiz" ? stations[step] : null;
  const quizOptions = reactExports.useMemo(() => {
    if (!quizItem || phase !== "quiz") return [];
    const wrong = stations.filter((s) => s.word !== quizItem.word).map((s) => s.meaning).sort(() => Math.random() - 0.5).slice(0, 3);
    return [...wrong, quizItem.meaning].sort(() => Math.random() - 0.5);
  }, [quizItem == null ? void 0 : quizItem.word, stations, phase]);
  if (stations.length < 4) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-empty-state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-empty-state-icon", children: "📭" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Cần ít nhất 4 từ vựng." })
  ] });
  if (phase === "tour") {
    if (!current) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-transition", children: "⏳ Đang chuyển sang kiểm tra..." });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-sm-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-sm-progress-label", children: [
        "🏰 Tham quan cung điện · Phòng ",
        step + 1,
        "/",
        stations.length
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-room-emoji", children: current.room }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-sm-tour-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-word", children: current.word }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-reading", children: current.reading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-meaning", children: current.meaning }),
        current.example && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-sm-example", children: [
          "💬 ",
          current.example.split("/")[0]
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: () => {
        speakJP(contextualJapaneseSpeech(current.word, current));
        setStep((s) => s + 1);
      }, children: step + 1 < stations.length ? "→ Phòng tiếp" : "🧠 Bắt đầu kiểm tra" })
    ] });
  }
  if (!quizItem || step >= stations.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-result-icon", children: "🏰" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-result-title", children: "Cung điện trí nhớ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stats", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-value", children: score }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-label", children: "Đúng" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-value", children: stations.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-label", children: "Tổng" })
        ] })
      ] })
    ] });
  }
  const pick = (opt) => {
    if (feedback) return;
    setSelected(opt);
    const correct = opt === quizItem.meaning;
    setFeedback(correct ? "correct" : "wrong");
    if (correct) {
      playSFX("correct");
      setScore((s) => s + 1);
      onCorrect == null ? void 0 : onCorrect(quizItem);
    } else {
      playSFX("wrong");
      onWrong == null ? void 0 : onWrong(quizItem);
    }
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      setStep((s) => s + 1);
    }, 1200);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-sm-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-sm-progress-label", children: [
      "🧠 Kiểm tra · ",
      step + 1,
      "/",
      stations.length,
      " · Điểm: ",
      score
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-quiz-room", children: quizItem.room }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-quiz-title", children: "Từ nào ở phòng này?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-quiz-word", children: quizItem.word }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-sm-quiz-grid", children: quizOptions.map((opt, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        className: `n4-btn n4-sm-quiz-btn ${feedback && opt === quizItem.meaning ? "n4-btn-primary" : "n4-btn-neon"}`,
        style: {
          background: feedback && opt === quizItem.meaning ? "var(--n4-success)" : feedback && selected === opt ? "var(--n4-danger)" : void 0
        },
        onClick: () => pick(opt),
        disabled: !!feedback,
        children: opt
      },
      i
    )) })
  ] });
}
const CLASSIC_SCENES = [
  {
    theme: "🍜 Nhà hàng",
    intro: "Bạn bước vào một nhà hàng Nhật Bản...",
    steps: [
      { situation: "Nhân viên chào bạn. Bạn muốn nói:", goal: "greet" },
      { situation: "Bạn muốn gọi món. Bạn sẽ nói:", goal: "order" },
      { situation: "Bạn muốn thanh toán. Bạn nói:", goal: "pay" },
      { situation: "Bạn ra về và cảm ơn:", goal: "thank" }
    ],
    keywords: ["食べ", "レストラン", "料理", "注文", "飲", "メニュー", "店", "水", "肉", "魚"]
  },
  {
    theme: "🏥 Bệnh viện",
    intro: "Bạn đến bệnh viện vì không khỏe...",
    steps: [
      { situation: "Bạn đến quầy tiếp nhận. Bạn nói:", goal: "register" },
      { situation: "Bác sĩ hỏi triệu chứng. Bạn mô tả:", goal: "describe" },
      { situation: "Bác sĩ kê đơn thuốc. Bạn hỏi:", goal: "ask" },
      { situation: "Bạn cảm ơn và ra về:", goal: "thank" }
    ],
    keywords: ["病気", "病院", "医者", "薬", "体", "痛", "熱", "頭", "元気"]
  },
  {
    theme: "🚃 Ga tàu",
    intro: "Bạn đang ở ga tàu điện...",
    steps: [
      { situation: "Bạn muốn mua vé. Bạn hỏi:", goal: "buy" },
      { situation: "Bạn không biết đi tàu nào. Bạn hỏi:", goal: "ask_direction" },
      { situation: "Tàu sắp đến. Bạn xác nhận:", goal: "confirm" },
      { situation: "Bạn đến nơi. Bạn hỏi lối ra:", goal: "exit" }
    ],
    keywords: ["駅", "電車", "切符", "乗", "降", "時間", "行", "来", "出口"]
  },
  {
    theme: "🏫 Trường học",
    intro: "Hôm nay là ngày đầu tiên đi học...",
    steps: [
      { situation: "Bạn tự giới thiệu trước lớp:", goal: "introduce" },
      { situation: "Thầy giáo hỏi bạn câu hỏi:", goal: "answer" },
      { situation: "Bạn muốn hỏi bạn cùng lớp:", goal: "ask_friend" },
      { situation: "Hết giờ học. Bạn chào mọi người:", goal: "goodbye" }
    ],
    keywords: ["学校", "先生", "勉強", "授業", "教室", "試験", "学", "友達", "名前"]
  },
  {
    theme: "🛍️ Mua sắm",
    intro: "Bạn đang đi mua sắm ở cửa hàng...",
    steps: [
      { situation: "Bạn muốn hỏi giá. Bạn nói:", goal: "ask_price" },
      { situation: "Bạn muốn thử đồ. Bạn hỏi:", goal: "try" },
      { situation: "Bạn quyết định mua. Bạn nói:", goal: "decide" },
      { situation: "Bạn thanh toán xong. Bạn nói:", goal: "thank" }
    ],
    keywords: ["買", "店", "高", "安", "円", "大き", "小さ", "色", "サイズ"]
  }
];
[
  ...CLASSIC_SCENES.map((s) => ({ ...s, isExtended: false })),
  ...EXTENDED_ADVENTURES.map((s) => ({ ...s, isExtended: true }))
];
function StoryMode({ mode = "palace" }) {
  const [section, setSection] = reactExports.useState("all");
  const [difficulty, setDifficulty] = reactExports.useState("normal");
  const [itemCount, setItemCount] = reactExports.useState(10);
  const vocabItems = useVocabItems(section);
  useGrammarItems(section);
  const sections = useSectionList("vocab");
  const maxQ = difficulty === "easy" ? 5 : difficulty === "hard" ? 20 : itemCount;
  const scoring = useScoreEngine();
  const renderMode = () => {
    switch (mode) {
      case "palace":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(MemoryPalace, { items: vocabItems, onCorrect: scoring.recordCorrect, onWrong: scoring.recordWrong });
      case "adventures":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(DungeonCrawlMode, { vocabItems, maxQuestions: maxQ });
      case "scenarios":
        if (vocabItems.length < 4) {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-empty-state", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-empty-state-icon", children: "📭" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Không đủ dữ liệu." })
          ] });
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          QuizMode,
          {
            items: vocabItems,
            getQuestion: (it) => it.word,
            getAnswer: (it) => it.meaning,
            getQuestionDisplay: (it) => `🎭 ${it.word}`,
            getCorrectInfo: (it) => ({ reading: it.reading || "", meaning: it.meaning }),
            getSrsKey: vocabAccessors.getKey,
            getSection: vocabAccessors.getSection,
            getAltAnswers: vocabAccessors.getAltAnswers,
            optionCount: 4,
            maxQuestions: maxQ,
            speakOnShow: true,
            srsAware: true
          }
        );
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsx(MemoryPalace, { items: vocabItems });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerContext.Provider, { value: "story-mode", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    GameShell,
    {
      trainerId: "story-mode",
      mode,
      icon: "🗺️",
      title: "Chế độ cốt truyện",
      color: "var(--n4-cat-story)",
      hearts: 3,
      bodyLayout: "hybrid",
      rhythm: { warmup: 1, bossAt: "mid", bossCount: 1, cooldown: 1, totalItems: itemCount },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TrainerTopBar,
          {
            trainerId: "story-mode",
            activeMode: mode,
            modes: MODES,
            sections,
            section,
            onSectionChange: setSection,
            difficulty,
            onDifficultyChange: setDifficulty,
            itemCount,
            onItemCountChange: setItemCount
          }
        ),
        mode === "scenarios" && /* @__PURE__ */ jsxRuntimeExports.jsx(ScenarioVocabulary, {}),
        renderMode()
      ]
    }
  ) });
}
export {
  MODES,
  StoryMode as default
};
