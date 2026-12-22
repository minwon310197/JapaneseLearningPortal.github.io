import { r as reactExports, R as React, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { c as useLearningStore, ab as playSFX, s as speakJP } from "./index-DEW45Ugt.js";
import { a as awardAjlRewards } from "./ajl-rewards-BlW2XcSd.js";
import "./n5-library-MkRQrRQm.js";
import { B as BattleBackdrop } from "./Game3DBackdrop-BWelJtzD.js";
import { S as ScaffoldingLayer } from "./ScaffoldingLayer-CqvYk6S0.js";
import { Q as QuizFeedback } from "./QuizFeedback-RtEkd6c9.js";
import { h as hasJapanese, q as questionRomaji, o as optionRomaji, M as ModeResultsScreen } from "./ModeResultsScreen-iDZLrx4l.js";
import { u as useScoreEngine } from "./useScoreEngine-DnhBDag_.js";
import { K as KANJI_CONTEXT_READINGS } from "./kanji-context-readings-Cw9fphx2.js";
import { A as AnimatePresence, m as motion } from "./vendor-motion-CRpfP5tD.js";
import { g as Sword, H as Heart, h as Shield, Z as Zap, i as Sparkles, e as ChevronRight } from "./vendor-icons-D18u9Vg3.js";
function UnderlinedSentence({ value }) {
  const text = String(value || "");
  const match = /^(.*?)<u>(.*?)<\/u>(.*)$/s.exec(text);
  if (!match) return text;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    match[1],
    /* @__PURE__ */ jsxRuntimeExports.jsx("u", { style: {
      textDecoration: "underline",
      textDecorationColor: "var(--n4-accent, #f97316)",
      textUnderlineOffset: 6,
      textDecorationThickness: 3,
      fontWeight: 700,
      color: "#fff"
    }, children: match[2] }),
    match[3]
  ] });
}
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function KanjiBattleMode({ items, onComplete, trainerId = "kanji-battle" }) {
  var _a, _b;
  const scoring = useScoreEngine(trainerId);
  const [gameState, setGameState] = reactExports.useState("start");
  const [health, setHealth] = reactExports.useState(100);
  const [enemyHealth, setEnemyHealth] = reactExports.useState(100);
  const [earnedCoins, setEarnedCoins] = reactExports.useState(0);
  const [earnedXP, setEarnedXP] = reactExports.useState(0);
  const [currentIdx, setCurrentIdx] = reactExports.useState(0);
  const [feedback, setFeedback] = reactExports.useState(null);
  const [selected, setSelected] = reactExports.useState(null);
  const [hasRevived, setHasRevived] = reactExports.useState(false);
  const [questions, setQuestions] = reactExports.useState([]);
  const hasSkill = useLearningStore((s) => s.hasSkill);
  const lockRef = React.useRef(false);
  const pendingCorrectRef = reactExports.useRef(null);
  const buildQuestions = reactExports.useCallback(() => {
    if (!(items == null ? void 0 : items.length)) return [];
    const parseExample = (str) => {
      if (!str) return null;
      const slashIdx = str.indexOf(" / ");
      const jp = slashIdx > -1 ? str.slice(0, slashIdx) : str;
      const rest = slashIdx > -1 ? str.slice(slashIdx + 3) : "";
      const parenIdx = rest.indexOf("(");
      const romaji = parenIdx > -1 ? rest.slice(0, parenIdx).trim() : rest;
      const vi = parenIdx > -1 ? rest.slice(parenIdx + 1).replace(/\)$/, "") : "";
      return { jp, romaji, vi };
    };
    const parseLegacyCompounds = (str) => {
      if (!str || typeof str !== "string") return [];
      return str.split(/,\s*/).map((c) => {
        const t = c.trim();
        if (!t) return null;
        const mCompound = t.match(/^([^\s(]+)/);
        const mReading = t.match(/\(([^)\/]+)\s*\/?/);
        const mMeaning = t.match(/-\s*(.+)$/);
        return {
          compound: ((mCompound == null ? void 0 : mCompound[1]) || "").trim(),
          reading: ((mReading == null ? void 0 : mReading[1]) || "").trim(),
          meaning: ((mMeaning == null ? void 0 : mMeaning[1]) || "").trim()
        };
      }).filter((c) => c && c.compound);
    };
    const pool = shuffleArray(items).slice(0, 5);
    return pool.map((item) => {
      const char = item.kanji || item.character || "";
      const exParsed = parseExample(item.example);
      const type = Math.random() < 0.5 ? "reading" : "spelling";
      let sentenceHtml = "";
      let prompt = "";
      let correct = "";
      let options = [];
      let speakText = "";
      if (exParsed && exParsed.jp) {
        const cleanJp = exParsed.jp.replace(/\*\*/g, "");
        let targetWord = char;
        let targetReading = KANJI_CONTEXT_READINGS[char] || item.reading || "";
        const compounds = parseLegacyCompounds(item.compounds);
        const matchedCompound = compounds.find((c) => cleanJp.includes(c.compound));
        if (matchedCompound) {
          targetWord = matchedCompound.compound;
          targetReading = matchedCompound.reading;
        }
        speakText = targetWord;
        if (type === "reading") {
          prompt = "Chọn cách đọc đúng của từ gạch chân:";
          correct = targetReading;
          const highlightedJp = cleanJp.replace(targetWord, `<u>${targetWord}</u>`);
          sentenceHtml = highlightedJp;
          const otherReadings = items.filter((i) => i.kanji !== char).map((i) => KANJI_CONTEXT_READINGS[i.kanji] || i.reading || "").filter((r) => r && r !== correct);
          const uniqueOthers = [...new Set(otherReadings)];
          const distractors = shuffleArray(uniqueOthers).slice(0, 3);
          options = shuffleArray([correct, ...distractors]);
        } else {
          prompt = "Chữ Hán thích hợp của từ gạch chân là gì?";
          correct = targetWord;
          const replacedJp = cleanJp.replace(targetWord, `<u>${targetReading}</u>`);
          sentenceHtml = replacedJp;
          const otherKanjis = items.filter((i) => i.kanji !== char).map((i) => {
            if (matchedCompound) {
              const otherComp = parseLegacyCompounds(i.compounds)[0];
              return otherComp ? otherComp.compound : i.kanji;
            }
            return i.kanji;
          }).filter((k) => k && k !== correct);
          const uniqueOthers = [...new Set(otherKanjis)];
          const distractors = shuffleArray(uniqueOthers).slice(0, 3);
          options = shuffleArray([correct, ...distractors]);
        }
      } else {
        speakText = char || item.word || "";
        if (type === "reading") {
          prompt = `Cách đọc của chữ Hán: ${char || item.word}?`;
          correct = KANJI_CONTEXT_READINGS[char] || item.reading || "";
          sentenceHtml = char || item.word || "";
          const otherReadings = items.filter((i) => i.kanji !== char).map((i) => KANJI_CONTEXT_READINGS[i.kanji] || i.reading || "").filter((r) => r && r !== correct);
          const uniqueOthers = [...new Set(otherReadings)];
          const distractors = shuffleArray(uniqueOthers).slice(0, 3);
          options = shuffleArray([correct, ...distractors]);
        } else {
          prompt = `Nghĩa của chữ Hán: ${char || item.word}?`;
          correct = item.meaning || item.vi || "";
          sentenceHtml = char || item.word || "";
          const otherMeanings = items.filter((i) => i.kanji !== char).map((i) => i.meaning || i.vi || "").filter((m) => m && m !== correct);
          const uniqueOthers = [...new Set(otherMeanings)];
          const distractors = shuffleArray(uniqueOthers).slice(0, 3);
          options = shuffleArray([correct, ...distractors]);
        }
      }
      while (options.length < 4) {
        options.push("?");
      }
      return {
        kanji: char || item.word || "?",
        reading: item.reading || "",
        sentenceHtml,
        prompt,
        options,
        correctIdx: options.indexOf(correct),
        correctAnswer: correct,
        translation: exParsed ? exParsed.vi : item.meaning || item.vi || "",
        romaji: exParsed ? exParsed.romaji : "",
        speakText,
        item
      };
    });
  }, [items]);
  const startGame = reactExports.useCallback(() => {
    setQuestions(buildQuestions());
    setGameState("playing");
    setHealth(100);
    setEnemyHealth(100);
    setEarnedCoins(0);
    setEarnedXP(0);
    setCurrentIdx(0);
    setFeedback(null);
    setSelected(null);
    setHasRevived(false);
    scoring.reset();
  }, [buildQuestions, scoring]);
  const q = questions[currentIdx];
  const finishGame = reactExports.useCallback((isVictory) => {
    setGameState("finished");
    const baseCoins = isVictory ? 50 : 10;
    const baseXP = scoring.score * 100;
    const rewards = awardAjlRewards(baseXP, baseCoins, "kanji-battle");
    setEarnedCoins(rewards.coins);
    setEarnedXP(rewards.xp);
    if (isVictory) {
      const { updateBountyProgress } = useLearningStore.getState();
      updateBountyProgress("kanji", 1);
    }
  }, [scoring]);
  const handleAnswer = reactExports.useCallback((idx) => {
    if (!q || feedback || lockRef.current) return;
    lockRef.current = true;
    setSelected(idx);
    if (idx === q.correctIdx) {
      setEnemyHealth((prev) => Math.max(0, prev - 20));
      pendingCorrectRef.current = q.item;
      setFeedback("hit");
      playSFX("correct");
      speakJP(q.speakText || q.reading || q.kanji);
    } else {
      setHealth((prev) => Math.max(0, prev - 20));
      scoring.recordWrong(q.item);
      setFeedback("miss");
      playSFX("wrong");
    }
  }, [q, feedback, scoring]);
  const handleGrade = (quality) => {
    if (pendingCorrectRef.current) {
      scoring.recordCorrect(pendingCorrectRef.current, quality);
      pendingCorrectRef.current = null;
    }
    handleNext();
  };
  const handleNext = () => {
    lockRef.current = false;
    setFeedback(null);
    setSelected(null);
    const isDead = health <= 20 && selected !== q.correctIdx;
    if (isDead) {
      if (hasSkill("skill_isekai") && !hasRevived) {
        setHasRevived(true);
        setHealth(100);
      } else {
        finishGame(false);
        return;
      }
    }
    if (selected === q.correctIdx) {
      if (currentIdx < questions.length - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        finishGame(true);
      }
    }
  };
  reactExports.useEffect(() => {
    if (gameState !== "playing" || !q || feedback) return;
    const onKey = (e) => {
      const num = parseInt(e.key);
      if (num >= 1 && num <= q.options.length) handleAnswer(num - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gameState, q, feedback, handleAnswer]);
  if (!(items == null ? void 0 : items.length)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-empty-state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-empty-state-icon", children: "⚔️" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Không có dữ liệu. Chọn phần khác để bắt đầu." })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-kanji-battle", style: { maxWidth: 800, margin: "0 auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
    gameState === "start" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0 },
        style: { textAlign: "center", padding: "3rem 1rem" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 80, height: 80, borderRadius: 20, background: "var(--n4-accent, #f97316)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sword, { color: "#fff", size: 40 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BattleBackdrop, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { fontSize: "2rem", fontWeight: 700, marginBottom: 8 }, children: "⚔️ Kanji Battle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "var(--n4-text-dim)", marginBottom: "2rem" }, children: "Đánh bại Kanji Spirit bằng cách chọn đúng nghĩa!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: startGame, style: { padding: "0.8rem 2.5rem", fontSize: "1.1rem" }, children: "Vào trận đấu" })
        ]
      },
      "start"
    ),
    gameState === "playing" && q && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600, fontSize: 12, color: "var(--n4-text-dim)" }, children: "BẠN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#ef4444", fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 14 }),
              " ",
              health,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 12, background: "var(--n4-surface)", borderRadius: 6, overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: { width: `${health}%` }, style: { height: "100%", background: "#ef4444", borderRadius: 6 } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "center", marginTop: 8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 32, color: "var(--n4-primary)" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 700, color: "var(--n4-text-dim)", fontSize: 14 }, children: "VS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#f97316", fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14 }),
              " ",
              enemyHealth,
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600, fontSize: 12, color: "var(--n4-text-dim)" }, children: "KANJI SPIRIT" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 12, background: "var(--n4-surface)", borderRadius: 6, overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: { width: `${enemyHealth}%` }, style: { height: "100%", background: "#f97316", borderRadius: 6 } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "center", marginTop: 8, position: "relative" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: feedback === "hit" ? { x: [0, -8, 8, -8, 0] } : {}, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "2.5rem", fontWeight: 700 }, children: q.kanji }) }),
            feedback === "hit" && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: { opacity: 0, scale: 0 }, animate: { opacity: 1, scale: 1.5 }, style: { position: "absolute", top: -8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 24, color: "#f97316" }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card", style: { padding: "2rem", textAlign: "center", marginBottom: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "var(--n4-text-dim)", marginBottom: 8 }, children: q.prompt }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "n4-jlpt-sentence", style: { fontSize: "1.8rem", fontWeight: 600, lineHeight: 1.6, marginBottom: "0.5rem", fontFamily: "var(--n4-font-jp, Noto Sans JP)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(UnderlinedSentence, { value: q.sentenceHtml }) }),
        hasJapanese(((_a = q.sentenceHtml) == null ? void 0 : _a.replace(/<[^>]+>/g, "")) || q.kanji) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-qdisplay-romaji", style: { marginBottom: 8 }, children: questionRomaji(((_b = q.sentenceHtml) == null ? void 0 : _b.replace(/<[^>]+>/g, "")) || q.kanji, q.reading) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "n4-btn n4-btn-ghost n4-btn-xs n4-qdisplay-tts",
            style: { marginBottom: "0.75rem" },
            onClick: () => speakJP(q.speakText || q.kanji),
            title: "Nghe phát âm",
            children: "🔊 Nghe"
          }
        ),
        q.translation && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { color: "var(--n4-text-dim)", fontSize: "0.9rem", marginBottom: "1.5rem", fontStyle: "italic" }, children: [
          "(",
          q.translation,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: q.options.map((opt, i) => {
          let border = "2px solid var(--n4-border)";
          let bg = "var(--n4-surface)";
          if (selected != null) {
            if (i === q.correctIdx) {
              border = "2px solid #4ade80";
              bg = "rgba(74,222,128,0.15)";
            } else if (selected === i) {
              border = "2px solid #f87171";
              bg = "rgba(248,113,113,0.15)";
            }
          }
          const romaji = optionRomaji(opt);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "stretch", gap: 4 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                className: "n4-btn",
                onClick: () => handleAnswer(i),
                disabled: selected != null,
                style: { flex: 1, padding: "1rem", fontSize: "1.1rem", fontWeight: 600, background: bg, border, borderRadius: 16, cursor: selected != null ? "default" : "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: 0.5, marginRight: 6, fontSize: "0.8rem" }, children: i + 1 }),
                    opt
                  ] }),
                  romaji && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-quiz-option-romaji", children: romaji })
                ]
              }
            ),
            hasJapanese(opt) && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "n4-quiz-option-tts",
                style: { opacity: 0.5, fontSize: "0.75em" },
                onClick: () => speakJP(opt),
                title: `Đọc: ${opt}`,
                "aria-label": `Đọc ${opt}`,
                children: "🔊"
              }
            )
          ] }, i);
        }) })
      ] }),
      selected != null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: "1rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        QuizFeedback,
        {
          isCorrect: selected === q.correctIdx,
          correctAnswer: q.correctAnswer,
          correctInfo: { reading: q.reading, meaning: q.item.meaning || q.kanji },
          userAnswer: q.options[selected],
          questionDisplay: q.prompt,
          showQualityPicker: selected === q.correctIdx,
          onQualityPick: selected === q.correctIdx ? handleGrade : void 0,
          onNext: handleNext,
          isLastQuestion: health <= 20 && selected !== q.correctIdx && (!hasSkill("skill_isekai") || hasRevived) || selected === q.correctIdx && currentIdx === questions.length - 1
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "center", color: "var(--n4-text-dim)", fontSize: "0.8rem" }, children: [
        "Câu ",
        currentIdx + 1,
        "/",
        questions.length,
        " · Điểm: ",
        scoring.score * 100
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ScaffoldingLayer,
        {
          currentItem: q.item,
          text: q.kanji,
          toolbarConfig: { hint: false, reveal: false, speak: true, bookmark: true, lookup: true, drawer: true }
        }
      )
    ] }, "playing"),
    gameState === "finished" && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, style: { padding: "1rem 0" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ModeResultsScreen,
        {
          scoring: { ...scoring, xp: earnedXP, coins: earnedCoins, score: scoring.score * 100, total: scoring.total * 100, accuracy: Math.round(scoring.score * 100 / (scoring.total * 100) * 100) || 0 },
          getQuestion: (item) => item.kanji || item.word,
          getCorrectInfo: (item) => ({ reading: item.reading, meaning: item.meaning }),
          onRestart: startGame
        }
      ),
      onComplete && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "center", marginTop: -12, position: "relative", zIndex: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-btn", onClick: () => onComplete(scoring.score * 100), style: { display: "flex", alignItems: "center", gap: 6 }, children: [
        "Tiếp tục ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
      ] }) })
    ] }, "finished")
  ] }) });
}
export {
  KanjiBattleMode as K
};
