import { u as useShallow, r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { ab as playSFX, s as speakJP, b0 as speakLongText, a as useN5Only, br as isMuted } from "./index-CYZpqkQ3.js";
import { G as GameShell, T as TrainerTopBar } from "./TrainerTopBar-B5F8Do3r.js";
import { u as useScoreEngine, T as TrainerContext } from "./useScoreEngine-D73C02H_.js";
import { a as QuizMode } from "./QuizMode-CUzibGAW.js";
import { u as useVocabItems, c as useSectionList } from "./useDataHelper-DSyybDaB.js";
import { E as EXTENDED_PASSAGES } from "./reading-passages-xkpPU3Mh.js";
import { v as vocabAccessors } from "./adapter-CdEEOJRi.js";
import { c as contextualJapaneseSpeech } from "./japanese-speech-BhrJRCNw.js";
import { u as useGameStore } from "./useGameEngine-DrVPF06n.js";
import "./n5-library-CbgqfeyB.js";
import { L as LessonIllustrationPreview, a as LessonIllustration } from "./LessonIllustration-BPbMiIUx.js";
import { G as GodotGameplayEntry } from "./GodotGameplayEntry-BhggdNv0.js";
import { a as getReadingSituationIllustration } from "./skill-illustrations-CH261pfr.js";
import { g as getN4ReferenceIllustration } from "./n4-reference-illustrations-CIY4lmgW.js";
import { g as getJapaneseHiragana, a as getJapaneseRomaji } from "./japanese-learning-support-vganiMI-.js";
import { c as useStudySize, S as StudySizeButton } from "./LessonJapaneseText-2LvO7bI8.js";
import { r as readingData } from "./godot-learning-CGiDb-rJ.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
import "./empty-Bvm-mx50.js";
import "./HitPause-BEzg5i-7.js";
import "./study-results-Bmm_APPy.js";
import "./quest-chains-CiwzmCpJ.js";
import "./QualityContext-Be6tu6Py.js";
import "./PhaseRibbon-CL2_qMro.js";
import "./AIGameHelper-BI9KR3KI.js";
import "./useAIKey-BUxjWyDU.js";
import "./client-Co3kww-P.js";
import "./api-BAg1LJRR.js";
import "./ModeResultsScreen-CEitzj8A.js";
import "./presentation-1jqVfMcY.js";
import "./QuizFeedback-oi538296.js";
import "./lesson-filter-BYeGMep2.js";
import "./keys-C0bQnhg_.js";
import "./ajl-rewards-D8cFDCcB.js";
import "./scripts-n4-BIClvD9t.js";
import "./godot-learning-web-gzefat8L.js";
function DetectiveBoardMode({ items = [] }) {
  const { score, combo, hp, addScore, takeDamage, resetCombo } = useGameStore(useShallow((s) => ({
    score: s.score,
    combo: s.combo,
    hp: s.hp,
    addScore: s.addScore,
    takeDamage: s.takeDamage,
    resetCombo: s.resetCombo
  })));
  const scoring = useScoreEngine();
  const [qIdx, setQIdx] = reactExports.useState(0);
  const [phase, setPhase] = reactExports.useState("investigate");
  const [selected, setSelected] = reactExports.useState(null);
  const [feedback, setFeedback] = reactExports.useState(null);
  const [finished, setFinished] = reactExports.useState(false);
  const [casesCleared, setCasesCleared] = reactExports.useState(0);
  const [magnifyTarget, setMagnifyTarget] = reactExports.useState(null);
  const timerRef = reactExports.useRef(null);
  const correctCount = reactExports.useRef(0);
  reactExports.useEffect(() => {
    useGameStore.setState({ hp: 100, score: 0, combo: 0, gameState: "PLAYING" });
  }, []);
  const pool = reactExports.useMemo(() => {
    const valid = items.filter((it) => it.word && it.meaning);
    return [...valid].sort(() => Math.random() - 0.5).slice(0, 15);
  }, [items]);
  const current = pool[qIdx];
  const suspects = reactExports.useMemo(() => {
    if (!current) return [];
    const others = pool.filter((_, i) => i !== qIdx).sort(() => Math.random() - 0.5).slice(0, 3).map((it) => ({ text: it.meaning, word: it.word }));
    const all = [
      { text: current.meaning, word: current.word },
      ...others
    ].sort(() => Math.random() - 0.5);
    return all;
  }, [current, pool, qIdx]);
  const handleSelect = reactExports.useCallback((suspect) => {
    if (feedback || !current) return;
    setSelected(suspect.text);
    const isCorrect = suspect.text === current.meaning;
    if (isCorrect) {
      playSFX("correct");
      addScore(200 + combo * 30);
      correctCount.current++;
      setCasesCleared((c) => c + 1);
      scoring.recordCorrect(current);
      setFeedback("correct");
    } else {
      playSFX("wrong");
      takeDamage(15);
      resetCombo();
      scoring.recordWrong(current);
      setFeedback("wrong");
    }
    timerRef.current = setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      setMagnifyTarget(null);
      if (qIdx + 1 >= pool.length || hp <= 0) {
        setFinished(true);
      } else {
        setQIdx((i) => i + 1);
      }
    }, 1500);
  }, [feedback, current, combo, qIdx, pool.length, hp, addScore, takeDamage, resetCombo, scoring]);
  reactExports.useEffect(() => () => clearTimeout(timerRef.current), []);
  if (pool.length < 4) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-empty-state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-empty-state-icon", children: "🕵️" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Cần ít nhất 4 mục để điều tra." })
    ] });
  }
  if (finished) {
    const pct = pool.length > 0 ? Math.round(correctCount.current / pool.length * 100) : 0;
    const rank = pct >= 90 ? "S" : pct >= 70 ? "A" : pct >= 50 ? "B" : "C";
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-result", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-result-badge", children: rank }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-result-title", children: "KHÉP LẠI VỤ ÁN" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-result-subtitle", children: "Báo cáo điều tra" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-result-stats", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-stat-value", children: correctCount.current }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-stat-label", children: "Phá án" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-stat-value", children: pool.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-stat-label", children: "Vụ án" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "detective-stat-value", children: [
            pct,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-stat-label", children: "Chính xác" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-stat-value", children: score }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-stat-label", children: "Điểm" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-board-container", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-hud", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-hud-score", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "detective-badge-icon", children: "🔍" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: score }),
        combo > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "detective-combo", children: [
          "x",
          combo
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-case-num", children: [
        "VỤ #",
        qIdx + 1,
        " / ",
        pool.length
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-hp", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-hp-bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-hp-fill", style: { width: `${hp}%` } }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "detective-hp-label", children: [
          hp,
          "%"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-evidence-board", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-evidence-main", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-pin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-evidence-label", children: "CHỨNG CỨ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-evidence-word", children: current == null ? void 0 : current.word }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-evidence-reading", children: (current == null ? void 0 : current.reading) || "" }),
        (current == null ? void 0 : current.example) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-evidence-example", children: [
          "💬 ",
          current.example.split("/")[0]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "detective-speak-btn",
            onClick: () => speakJP(contextualJapaneseSpeech(current == null ? void 0 : current.word, current)),
            children: "🔊 Nghe"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-strings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detective-suspects", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-suspects-label", children: "🔎 GHÉP ĐÚNG NGHĨA" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-suspects-grid", children: suspects.map((s, i) => {
        let cls = "detective-suspect-card";
        if (feedback && s.text === (current == null ? void 0 : current.meaning)) cls += " correct";
        else if (feedback && s.text === selected && s.text !== (current == null ? void 0 : current.meaning)) cls += " wrong";
        if (magnifyTarget === i) cls += " magnified";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            className: cls,
            onClick: () => handleSelect(s),
            onMouseEnter: () => !feedback && setMagnifyTarget(i),
            onMouseLeave: () => setMagnifyTarget(null),
            disabled: !!feedback,
            style: { "--card-rotate": `${(Math.random() * 6 - 3).toFixed(1)}deg` },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-suspect-pin" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "detective-suspect-text", children: s.text })
            ]
          },
          i
        );
      }) })
    ] }),
    feedback && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `detective-feedback ${feedback}`, children: feedback === "correct" ? "✅ CASE SOLVED! Evidence matched." : `❌ WRONG LEAD — Correct: ${current.meaning}` })
  ] });
}
const SPEED_HISTORY_KEY = "n4_reading_speed_history";
function readSpeedHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(SPEED_HISTORY_KEY) || "[]");
    return Array.isArray(history) ? history.filter((entry) => typeof (entry == null ? void 0 : entry.title) === "string" && Number.isFinite(entry.cpm)).slice(0, 10) : [];
  } catch (e) {
    return [];
  }
}
function saveGodotReadingSpeed(entry) {
  try {
    localStorage.setItem(SPEED_HISTORY_KEY, JSON.stringify([entry, ...readSpeedHistory()].slice(0, 10)));
  } catch (e) {
  }
}
const PASSAGES = [
  // ── Email ──
  {
    id: "email-1",
    theme: "email",
    icon: "📧",
    title: "メールの返事",
    text: "田中さん\n\nお元気ですか。先週、新しいアパートに引っ越しました。駅から歩いて5分です。今度、遊びに来てください。\n\n来週の土曜日はひまですか。一緒に昼ごはんを食べませんか。近くにおいしいラーメン屋があります。\n\n返事を待っています。\n\n山田",
    questions: [
      { q: "山田さんは最近何をしましたか。", opts: ["新しいアパートに引っ越した", "新しい仕事を始めた", "旅行に行った", "車を買った"], ans: 0, explain: "Yamada đã chuyển đến căn hộ mới (新しいアパートに引っ越しました)." },
      { q: "アパートは駅からどのくらいですか。", opts: ["歩いて10分", "歩いて5分", "バスで5分", "歩いて15分"], ans: 1, explain: "Từ ga đi bộ 5 phút (駅から歩いて5分)." },
      { q: "山田さんは田中さんに何をしたいですか。", opts: ["一緒に映画を見たい", "一緒に昼ごはんを食べたい", "一緒に買い物に行きたい", "一緒に勉強したい"], ans: 1, explain: "Yamada muốn cùng ăn trưa (一緒に昼ごはんを食べませんか)." }
    ]
  },
  {
    id: "email-2",
    theme: "email",
    icon: "📧",
    title: "先生へのメール",
    text: "佐藤先生\n\nいつもお世話になっております。来週の月曜日の授業ですが、病院に行かなければなりませんので、休ませていただけませんか。\n\n火曜日に友達からノートを借りて、勉強します。宿題は水曜日に出してもいいですか。\n\nよろしくお願いいたします。\nリン",
    questions: [
      { q: "リンさんはなぜ授業を休みたいですか。", opts: ["旅行に行くから", "病院に行かなければならないから", "アルバイトがあるから", "家族が来るから"], ans: 1, explain: "Lin phải đi bệnh viện (病院に行かなければなりませんので)." },
      { q: "リンさんは宿題をいつ出しますか。", opts: ["月曜日", "火曜日", "水曜日", "木曜日"], ans: 2, explain: "Lin xin nộp bài vào thứ Tư (水曜日に出してもいいですか)." }
    ]
  },
  // ── Notice/Announcement ──
  {
    id: "notice-1",
    theme: "notice",
    icon: "📋",
    title: "お知らせ",
    text: "【お知らせ】\n\n4月から図書館の開館時間が変わります。\n\n月曜日～金曜日：午前9時～午後8時\n土曜日：午前10時～午後6時\n日曜日：休館\n\n本の貸し出しは一人5冊まで、2週間です。\n延長したい方は、カウンターでお申し込みください。\n\n市立図書館",
    questions: [
      { q: "土曜日は何時まで開いていますか。", opts: ["午後8時", "午後6時", "午後5時", "午後9時"], ans: 1, explain: "Thứ Bảy mở đến 6 giờ chiều (午後6時)." },
      { q: "本は何冊借りられますか。", opts: ["3冊", "5冊", "7冊", "10冊"], ans: 1, explain: "Mượn được tối đa 5 quyển (一人5冊まで)." },
      { q: "日曜日はどうですか。", opts: ["午前だけ開いている", "午後だけ開いている", "休館日", "普通に開いている"], ans: 2, explain: "Chủ nhật đóng cửa (日曜日：休館)." }
    ]
  },
  {
    id: "notice-2",
    theme: "notice",
    icon: "📋",
    title: "クラスの連絡",
    text: "【連絡】日本語クラスの皆さんへ\n\n来週の金曜日に期末テストがあります。テスト範囲は第10課から第15課までです。テストの時間は90分です。\n\n辞書は使えません。教科書も持って来ないでください。\n鉛筆と消しゴムだけ持って来てください。\n\nわからないことがあったら、今週中に聞いてください。\n\n山本先生",
    questions: [
      { q: "テストの範囲はどこですか。", opts: ["第1課から第10課", "第10課から第15課", "第5課から第15課", "第10課から第20課"], ans: 1, explain: "Phạm vi thi từ bài 10 đến bài 15 (第10課から第15課まで)." },
      { q: "テストに何を持って行けますか。", opts: ["辞書と鉛筆", "教科書と辞書", "鉛筆と消しゴムだけ", "何でも持って行ける"], ans: 2, explain: "Chỉ được mang bút chì và tẩy (鉛筆と消しゴムだけ)." }
    ]
  },
  // ── Menu/Restaurant ──
  {
    id: "menu-1",
    theme: "menu",
    icon: "🍜",
    title: "レストランのメニュー",
    text: "🍜 さくらレストラン — ランチメニュー\n\n【セットA】 ¥850\nハンバーグ定食（ごはん・みそ汁・サラダ付き）\n\n【セットB】 ¥780\n焼き魚定食（ごはん・みそ汁・漬物付き）\n\n【セットC】 ¥900\nカレーライス（サラダ・ドリンク付き）\n\n※ ドリンクバーは＋200円です。\n※ 11:00～14:00のみ注文できます。",
    questions: [
      { q: "一番安いセットはどれですか。", opts: ["セットA", "セットB", "セットC", "全部同じ"], ans: 1, explain: "Set B rẻ nhất (¥780)." },
      { q: "セットCには何が付いていますか。", opts: ["みそ汁とサラダ", "サラダとドリンク", "ごはんと漬物", "みそ汁とドリンク"], ans: 1, explain: "Set C kèm salad và nước (サラダ・ドリンク付き)." },
      { q: "ランチメニューは何時まで注文できますか。", opts: ["13:00", "14:00", "15:00", "12:00"], ans: 1, explain: "Gọi được đến 14:00 (11:00～14:00のみ)." }
    ]
  },
  // ── Schedule ──
  {
    id: "schedule-1",
    theme: "schedule",
    icon: "📅",
    title: "旅行のスケジュール",
    text: "京都旅行 スケジュール（3月20日）\n\n8:00 東京駅を出発（新幹線）\n10:15 京都駅に到着\n10:30 ホテルに荷物を預ける\n11:00 金閣寺を見学\n12:30 近くのお店で昼食\n14:00 嵐山を散歩\n16:00 お土産を買う\n18:00 京都駅から東京へ出発\n20:15 東京駅に到着",
    questions: [
      { q: "京都まで新幹線でどのくらいかかりますか。", opts: ["約1時間", "約2時間15分", "約3時間", "約1時間30分"], ans: 1, explain: "8:00 xuất phát → 10:15 đến = khoảng 2 tiếng 15 phút." },
      { q: "金閣寺の後、何をしますか。", opts: ["お土産を買う", "嵐山を散歩する", "昼食を食べる", "ホテルに戻る"], ans: 2, explain: "Sau Kinkaku-ji (11:00) lúc 12:30 ăn trưa (近くのお店で昼食)." },
      { q: "何時に東京に帰りますか。", opts: ["18:00", "19:00", "20:15", "21:00"], ans: 2, explain: "20:15 về đến ga Tokyo (東京駅に到着)." }
    ]
  },
  // ── Chat/LINE ──
  {
    id: "chat-1",
    theme: "chat",
    icon: "💬",
    title: "LINEの会話",
    text: "ゆき：明日の花見、行ける？\nたろう：行きたいけど、午前中はアルバイトがあるんだ。\nゆき：何時に終わる？\nたろう：1時には終わると思う。\nゆき：じゃあ、2時に公園の入口で待ってるね！\nたろう：ありがとう。お弁当持って行く？\nゆき：うん、私が作るから大丈夫！飲み物だけ買ってきて。\nたろう：了解👍",
    questions: [
      { q: "たろうさんはなぜ午前中に行けませんか。", opts: ["勉強があるから", "アルバイトがあるから", "病院に行くから", "買い物に行くから"], ans: 1, explain: "Taro có việc làm thêm buổi sáng (午前中はアルバイトがあるんだ)." },
      { q: "2人は何時にどこで会いますか。", opts: ["1時に駅で", "2時に公園の入口で", "3時に公園の中で", "2時に駅で"], ans: 1, explain: "2 giờ ở cổng công viên (2時に公園の入口で)." },
      { q: "たろうさんは何を持って行きますか。", opts: ["お弁当", "飲み物", "おかし", "何も持って行かない"], ans: 1, explain: "Taro mang nước (飲み物だけ買ってきて)." }
    ]
  },
  {
    id: "chat-2",
    theme: "chat",
    icon: "💬",
    title: "友達との相談",
    text: "あき：週末、映画見に行かない？\nまり：いいね！何の映画？\nあき：新しいアニメの映画があるよ。\nまり：何時から？\nあき：3時からと5時からがある。\nまり：3時は授業があるから、5時のほうがいいな。\nあき：わかった。じゃ、4時半に駅の改札で！\nまり：OK！楽しみ😊",
    questions: [
      { q: "まりさんはなぜ3時の映画に行けませんか。", opts: ["アルバイトがあるから", "授業があるから", "約束があるから", "遠いから"], ans: 1, explain: "Mari có tiết học lúc 3 giờ (3時は授業があるから)." },
      { q: "2人は何時にどこで会いますか。", opts: ["5時に映画館で", "4時半に駅の改札で", "4時に駅で", "5時に駅の改札で"], ans: 1, explain: "4h30 ở cửa soát vé ga (4時半に駅の改札で)." }
    ]
  },
  // ── Letter ──
  {
    id: "letter-1",
    theme: "letter",
    icon: "✉️",
    title: "ホストファミリーへの手紙",
    text: "鈴木さんへ\n\nお元気ですか。ベトナムに帰ってから、もう3か月になりました。\n\n日本にいた時、毎日おいしいごはんを作ってくれて、本当にありがとうございました。特に鈴木さんの肉じゃがが大好きでした。\n\n今、会社で日本語を使って仕事をしています。日本で習ったことがとても役に立っています。\n\n来年の春、また日本に行きたいと思っています。その時、ぜひ会いましょう。\n\nリン",
    questions: [
      { q: "リンさんは今どこにいますか。", opts: ["日本", "ベトナム", "アメリカ", "中国"], ans: 1, explain: "Lin đã về Việt Nam (ベトナムに帰ってから)." },
      { q: "リンさんは鈴木さんの何が好きでしたか。", opts: ["カレー", "すし", "肉じゃが", "ラーメン"], ans: 2, explain: "Lin thích món nikujaga (鈴木さんの肉じゃがが大好きでした)." },
      { q: "リンさんは今、仕事で何を使っていますか。", opts: ["英語", "日本語", "ベトナム語", "中国語"], ans: 1, explain: "Dùng tiếng Nhật trong công việc (日本語を使って仕事をしています)." }
    ]
  },
  // ── Sign/Notice ──
  {
    id: "sign-1",
    theme: "sign",
    icon: "🪧",
    title: "駅の案内",
    text: "【ご案内】\n\n明日4月1日、桜まつりのため、\n中央公園駅は大変混雑します。\n\n・午前10時～午後4時は\n　快速電車が止まりません。\n・各駅停車をご利用ください。\n・公園の西口が一番近いです。\n\nご協力をお願いいたします。\n※ 雨の場合は4月2日に延期します。",
    questions: [
      { q: "桜まつりはいつですか。", opts: ["3月31日", "4月1日", "4月2日", "4月3日"], ans: 1, explain: "Lễ hội hoa anh đào ngày 1 tháng 4 (明日4月1日)." },
      { q: "10時から4時まで、何が変わりますか。", opts: ["電車が全部止まる", "快速電車が止まらない", "駅が閉まる", "電車が無料になる"], ans: 1, explain: "Tàu nhanh không dừng (快速電車が止まりません)." },
      { q: "雨が降ったらどうなりますか。", opts: ["中止になる", "4月2日になる", "場所が変わる", "時間が変わる"], ans: 1, explain: "Hoãn sang 2/4 nếu mưa (雨の場合は4月2日に延期します)." }
    ]
  },
  {
    id: "sign-2",
    theme: "sign",
    icon: "🪧",
    title: "スーパーのお知らせ",
    text: "【特売セール】\nさくらスーパー\n\n日時：3月25日（土）～3月26日（日）\n時間：午前9時～午後9時\n\n🍎 りんご 1個 ¥80 → ¥50\n🥚 たまご 10個入り ¥200 → ¥150\n🍞 食パン ¥180 → ¥120\n🥛 牛乳 1本 ¥170 → ¥130\n\n※ お一人様5個（5本）までです。\n※ なくなり次第終了です。",
    questions: [
      { q: "セールは何日間ですか。", opts: ["1日", "2日", "3日", "1週間"], ans: 1, explain: "Sale 2 ngày: 25 và 26 (25日～26日)." },
      { q: "たまごはいくら安くなりますか。", opts: ["30円", "50円", "60円", "80円"], ans: 1, explain: "¥200 → ¥150 = giảm 50 yên." },
      { q: "りんごは一人何個まで買えますか。", opts: ["3個", "5個", "10個", "制限なし"], ans: 1, explain: "Mỗi người tối đa 5 cái (お一人様5個まで)." }
    ]
  },
  // ── Daily life ──
  {
    id: "daily-1",
    theme: "daily",
    icon: "🏠",
    title: "日記",
    text: "3月15日（水）\n\n今日は朝6時に起きました。天気がよかったので、公園でジョギングをしました。30分ぐらい走りました。\n\nそれから朝ごはんを食べて、9時に学校に行きました。今日の授業は漢字のテストがありました。ちょっと難しかったですが、80点取れました。\n\n午後は友達と図書館で勉強しました。夜は母と電話で話しました。母は元気でした。\n\n明日もがんばります。",
    questions: [
      { q: "この人は朝、何をしましたか。", opts: ["掃除をした", "ジョギングをした", "料理を作った", "勉強した"], ans: 1, explain: "Buổi sáng chạy bộ ở công viên (公園でジョギングをしました)." },
      { q: "漢字のテストは何点でしたか。", opts: ["70点", "80点", "90点", "100点"], ans: 1, explain: "Được 80 điểm (80点取れました)." },
      { q: "午後は誰と勉強しましたか。", opts: ["一人で", "先生と", "友達と", "母と"], ans: 2, explain: "Buổi chiều học với bạn (友達と図書館で勉強しました)." }
    ]
  },
  {
    id: "daily-2",
    theme: "daily",
    icon: "🏠",
    title: "引っ越しの日",
    text: "先週の日曜日に新しい部屋に引っ越しました。部屋は1Kで、6畳です。小さいですが、窓が大きくて明るいです。\n\n駅から歩いて8分で、近くにコンビニもスーパーもあります。買い物にとても便利です。\n\nでも、一つ問題があります。壁が薄いので、隣の部屋の音が聞こえます。夜は静かにしなければなりません。\n\n家賃は月6万5千円で、前のアパートより1万円安いです。",
    questions: [
      { q: "部屋のいいところは何ですか。", opts: ["広い", "窓が大きくて明るい", "壁が厚い", "家賃が高い"], ans: 1, explain: "Điểm tốt: cửa sổ lớn, phòng sáng (窓が大きくて明るいです)." },
      { q: "問題は何ですか。", opts: ["駅が遠い", "店がない", "壁が薄い", "部屋が暗い"], ans: 2, explain: "Vấn đề: tường mỏng, nghe tiếng phòng bên (壁が薄いので)." },
      { q: "前のアパートの家賃はいくらでしたか。", opts: ["5万5千円", "6万5千円", "7万5千円", "8万円"], ans: 2, explain: "Hiện tại 65,000 yên, trước đó đắt hơn 10,000 = 75,000 yên." }
    ]
  },
  // ── Workplace ──
  {
    id: "work-1",
    theme: "work",
    icon: "💼",
    title: "会社のメール",
    text: "社員の皆様\n\n来月から会社の近くに新しい駐車場ができます。\n\n場所：会社の東側（徒歩2分）\n料金：月5,000円（今の駐車場より2,000円安い）\n台数：30台\n申し込み：総務部（田中）まで\n締め切り：3月20日\n\n使いたい方は、早めに申し込んでください。\n先着順です。\n\n総務部",
    questions: [
      { q: "新しい駐車場はどこですか。", opts: ["会社の中", "会社の北側", "会社の東側", "駅の近く"], ans: 2, explain: "Phía đông công ty (会社の東側)." },
      { q: "今の駐車場はいくらですか。", opts: ["3,000円", "5,000円", "7,000円", "10,000円"], ans: 2, explain: "Mới 5000 yên, rẻ hơn 2000 = cũ 7000 yên (今の駐車場より2,000円安い)." },
      { q: "申し込みはどうすればいいですか。", opts: ["メールで送る", "社長に言う", "総務部の田中さんに連絡する", "自分で手続きする"], ans: 2, explain: "Liên hệ phòng tổng vụ Tanaka (総務部（田中）まで)." }
    ]
  }
];
const THEME_LABELS = {
  email: "📧 Email",
  notice: "📋 Thông báo",
  menu: "🍜 Thực đơn",
  schedule: "📅 Lịch trình",
  chat: "💬 Hội thoại",
  letter: "✉️ Thư",
  sign: "🪧 Bảng hiệu",
  daily: "🏠 Cuộc sống",
  work: "💼 Công việc",
  minna: "📚 Minna"
};
const N5_RECOMMENDED_IDS = /* @__PURE__ */ new Set(["ext-easy-1", "menu-1", "sign-2", "schedule-1"]);
const READING_PASSAGES = [...PASSAGES, ...EXTENDED_PASSAGES].map((passage) => ({
  ...passage,
  recommendedLevel: N5_RECOMMENDED_IDS.has(passage.id) ? "N5" : "N4"
}));
const REFERENCE_READING_PASSAGES = readingData.passages.map((passage) => ({
  id: passage.id,
  title: passage.title,
  theme: passage.topic,
  icon: "📖",
  recommendedLevel: passage.level,
  text: passage.bodyJa,
  bodyFuri: passage.bodyFuri,
  bodyVi: passage.bodyVi,
  isReference: true,
  questions: passage.questions.map((question) => ({
    id: question.id,
    q: question.prompt,
    opts: question.options,
    ans: question.answer,
    explain: question.explanation,
    lang: "vi"
  }))
}));
const ALL_READING_PASSAGES = [...READING_PASSAGES, ...REFERENCE_READING_PASSAGES];
function ReadingPassageText({ passage }) {
  const { percent, cycle } = useStudySize();
  const [showKana, setShowKana] = reactExports.useState(false);
  const [showRomaji, setShowRomaji] = reactExports.useState(false);
  const [showVietnamese, setShowVietnamese] = reactExports.useState(false);
  const [audio, setAudio] = reactExports.useState("idle");
  const playback = reactExports.useRef(null);
  const kana = getJapaneseHiragana(passage.text, passage.bodyFuri);
  const romaji = getJapaneseRomaji(kana, passage.romaji, passage.text);
  reactExports.useEffect(() => () => {
    const current = playback.current;
    playback.current = null;
    current == null ? void 0 : current.cancel();
  }, []);
  function toggleAudio() {
    if (playback.current) {
      const previous = playback.current;
      playback.current = null;
      previous.cancel();
      setAudio("idle");
      return;
    }
    if (isMuted()) {
      setAudio("muted");
      return;
    }
    const current = speakLongText(kana || passage.text, { lang: "ja-JP", rate: 0.85, rejectOnError: true });
    playback.current = current;
    setAudio("playing");
    function settle(status) {
      if (playback.current !== current) return;
      playback.current = null;
      setAudio(status);
    }
    current.promise.then(() => settle("idle"), () => settle("unavailable"));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { "--v5-reader-scale": percent / 100 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-reading-tools", lang: "vi", role: "group", "aria-label": "Hỗ trợ đọc đoạn văn", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StudySizeButton, { percent, onClick: cycle }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: toggleAudio, children: audio === "playing" ? "Dừng đọc" : "Nghe đoạn văn" }),
      kana && kana !== passage.text && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost n4-btn-sm", "aria-pressed": showKana, onClick: () => setShowKana((value) => !value), children: "Hiragana" }),
      romaji && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost n4-btn-sm", "aria-pressed": showRomaji, onClick: () => setShowRomaji((value) => !value), children: "Romaji" }),
      passage.bodyVi && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost n4-btn-sm", "aria-pressed": showVietnamese, onClick: () => setShowVietnamese((value) => !value), children: "Tiếng Việt" })
    ] }),
    (audio === "unavailable" || audio === "muted") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "vi", role: "status", children: audio === "muted" ? "Âm thanh đang tắt." : "Chưa phát được giọng đọc tiếng Nhật." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-rr-reading-text", style: { fontSize: "calc(1rem * var(--v5-reader-scale, 1))" }, lang: "ja", children: passage.text }),
    showKana && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-rr-reading-text n4-rr-reading-help", style: { fontSize: "calc(.9rem * var(--v5-reader-scale, 1))" }, lang: "ja", children: kana }),
    showRomaji && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-rr-reading-text n4-rr-reading-help", style: { fontSize: "calc(.9rem * var(--v5-reader-scale, 1))" }, lang: "ja-Latn", children: romaji }),
    showVietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-rr-reading-text n4-rr-reading-help", style: { fontSize: "calc(.9rem * var(--v5-reader-scale, 1))" }, lang: "vi", children: passage.bodyVi })
  ] });
}
function passageIllustration(passage) {
  return passage.isReference ? getN4ReferenceIllustration(passage.id) : getReadingSituationIllustration(passage.id);
}
const n5Passages = READING_PASSAGES.filter((item) => item.recommendedLevel === "N5");
function IllustratedPassageMode({ nativeOnly }) {
  const n5Only = useN5Only();
  const passages = n5Only ? n5Passages : ALL_READING_PASSAGES;
  const [passageId, setPassageId] = reactExports.useState("ext-easy-1");
  const [continueReading, setContinueReading] = reactExports.useState(false);
  const pickerRef = reactExports.useRef(null);
  const index = passages.findIndex((passage2) => passage2.id === passageId);
  const passage = passages[index];
  const nextPassage = reactExports.useCallback(() => {
    setContinueReading(true);
    setPassageId(passages[(index + 1) % passages.length].id);
  }, [index, passages]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-rr-texts", lang: "vi", "aria-label": "Bài đọc theo chủ đề", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-picker", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "reading-passage-select", children: "Chọn bài đọc" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "reading-passage-select",
          ref: pickerRef,
          value: passageId,
          onChange: (event) => {
            setContinueReading(false);
            setPassageId(event.target.value);
          },
          children: [
            (n5Only ? ["N5"] : ["N5", "N4"]).map((level) => /* @__PURE__ */ jsxRuntimeExports.jsx("optgroup", { label: `${level} — gợi ý luyện tập`, children: READING_PASSAGES.filter((item) => item.recommendedLevel === level).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: item.id, lang: "ja", children: item.title }, item.id)) }, level)),
            !n5Only && /* @__PURE__ */ jsxRuntimeExports.jsx("optgroup", { label: "N4 · Kho tham chiếu", children: REFERENCE_READING_PASSAGES.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: item.id, lang: "ja", children: item.title }, item.id)) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Mức luyện tập gợi ý ",
        passage.recommendedLevel,
        "."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        GodotGameplayEntry,
        {
          trainerId: "reading-room",
          domain: "reading",
          mode: "texts",
          title: passage.title,
          label: "Luyện đoạn này",
          getConfigOptions: () => ({ passage, speedHistory: readSpeedHistory() }),
          startOpen: continueReading,
          onNext: nextPassage,
          onReadingSpeed: saveGodotReadingSpeed
        },
        passage.id
      )
    ] }),
    nativeOnly ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Đọc trước đoạn văn" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ReadingPassageText, { passage }, passage.id)
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustrationPreview, { illustration: passageIllustration(passage) }, passage.id)
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      PassageReader,
      {
        passage,
        onNext: () => {
          var _a;
          setPassageId(passages[(index + 1) % passages.length].id);
          (_a = pickerRef.current) == null ? void 0 : _a.focus();
        }
      },
      passageId
    )
  ] });
}
function PassageReader({ passage, onNext }) {
  const { score: totalCorrect, total: totalQ, recordCorrect, recordWrong } = useScoreEngine();
  const [selected, setSelected] = reactExports.useState({});
  const [showResult, setShowResult] = reactExports.useState({});
  const [finished, setFinished] = reactExports.useState(false);
  const [readingCpm, setReadingCpm] = reactExports.useState(null);
  const resultHeadingRef = reactExports.useRef(null);
  const startTimeRef = reactExports.useRef(null);
  const [speedHistory, setSpeedHistory] = reactExports.useState(readSpeedHistory);
  reactExports.useEffect(() => {
    startTimeRef.current = Date.now();
  }, []);
  reactExports.useEffect(() => {
    var _a;
    if (finished) (_a = resultHeadingRef.current) == null ? void 0 : _a.focus();
  }, [finished]);
  const handleSelect = reactExports.useCallback((qIdx, optIdx) => {
    if (showResult[qIdx] !== void 0) return;
    setSelected((s) => ({ ...s, [qIdx]: optIdx }));
  }, [showResult]);
  const handleCheck = reactExports.useCallback((qIdx) => {
    if (selected[qIdx] === void 0 || showResult[qIdx]) return;
    setShowResult((r) => ({ ...r, [qIdx]: true }));
    const isCorrect = selected[qIdx] === passage.questions[qIdx].ans;
    const record = isCorrect ? recordCorrect : recordWrong;
    record(passage.questions[qIdx]);
  }, [selected, passage, showResult, recordCorrect, recordWrong]);
  const handleCheckAll = reactExports.useCallback(() => {
    const newResults = { ...showResult };
    passage.questions.forEach((q, qi) => {
      if (showResult[qi] || selected[qi] === void 0) return;
      newResults[qi] = true;
      const record = selected[qi] === q.ans ? recordCorrect : recordWrong;
      record(q);
    });
    setShowResult(newResults);
  }, [selected, passage, showResult, recordCorrect, recordWrong]);
  const recordSpeed = reactExports.useCallback(() => {
    var _a;
    if (!startTimeRef.current || !passage) return;
    const elapsed = (Date.now() - startTimeRef.current) / 1e3;
    const charCount = passage.charCount || ((_a = passage.text) == null ? void 0 : _a.replace(/\s/g, "").length) || 100;
    const cpm = Math.round(charCount / elapsed * 60);
    if (cpm < 10 || cpm > 3e3) return;
    setReadingCpm(cpm);
    const entry = { date: (/* @__PURE__ */ new Date()).toLocaleDateString("vi-VN"), cpm, title: passage.title };
    setSpeedHistory((prev) => {
      const updated = [entry, ...prev].slice(0, 10);
      try {
        localStorage.setItem(SPEED_HISTORY_KEY, JSON.stringify(updated));
      } catch (e) {
      }
      return updated;
    });
  }, [passage]);
  const handleFinish = reactExports.useCallback(() => {
    recordSpeed();
    setFinished(true);
  }, [recordSpeed]);
  const illustration = passageIllustration(passage);
  if (finished) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-result-icon", children: "📖" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "n4-result-title", ref: resultHeadingRef, tabIndex: -1, children: "Kết quả Phòng đọc hiểu" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stats", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-value", children: totalCorrect }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-label", children: "Đúng" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-value", children: totalQ }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-label", children: "Tổng câu hỏi" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-result-stat-value", children: [
            totalQ > 0 ? Math.round(totalCorrect / totalQ * 100) : 0,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-label", children: "Tỉ lệ" })
        ] }),
        readingCpm > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-result-stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-value", children: readingCpm }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-result-stat-label", children: "Ký tự/phút" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "ja", children: passage.title }),
      illustration && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustration, { illustration }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: onNext, children: "Bài tiếp theo →" }),
      speedHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 16, fontSize: "0.8rem", color: "var(--n4-text-muted)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 4 }, children: "📈 Lịch sử tốc độ đọc (ký tự/phút):" }),
        speedHistory.slice(0, 5).map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          e.date,
          " — ",
          e.cpm,
          " CPM (",
          e.title,
          ")"
        ] }, i))
      ] })
    ] });
  }
  const allAnswered = passage.questions.every((_, qi) => selected[qi] !== void 0);
  const allChecked = passage.questions.every((_, qi) => showResult[qi]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-container", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-rr-header-text", children: THEME_LABELS[passage.theme] || passage.theme }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-rr-header-text", children: [
        "✅ ",
        totalCorrect,
        "/",
        totalQ
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-passage", lang: "ja", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-passage-title", lang: "ja", children: [
        passage.icon,
        " ",
        passage.title
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ReadingPassageText, { passage })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-rr-questions", children: passage.questions.map((q, qi) => {
      const checked = showResult[qi];
      const isCorrect = checked && selected[qi] === q.ans;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `n4-rr-question${checked ? isCorrect ? " correct" : " wrong" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-q-label", lang: q.lang || "ja", children: [
          q.lang === "vi" ? `Câu ${qi + 1}` : `問${qi + 1}`,
          ". ",
          q.q
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-rr-q-options", children: q.opts.map((opt, oi) => {
          const isSel = selected[qi] === oi;
          const isAns = q.ans === oi;
          let cls = "n4-rr-q-option";
          if (checked) {
            if (isAns) cls += " correct-answer";
            else if (isSel && !isAns) cls += " wrong-answer";
          } else if (isSel) {
            cls += " selected";
          }
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleSelect(qi, oi), disabled: !!checked, className: cls, lang: q.lang || "ja", "aria-pressed": isSel, children: [
            String.fromCharCode(65 + oi),
            ". ",
            opt,
            checked && isAns && " ✅",
            checked && isSel && !isAns && " ❌"
          ] }, oi);
        }) }),
        checked && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-explanation", children: [
          "💡 ",
          q.explain
        ] }),
        !checked && selected[qi] !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-sm n4-btn-primary", style: { marginTop: 8 }, onClick: () => handleCheck(qi), children: "Kiểm tra" })
      ] }, qi);
    }) }),
    allChecked && illustration && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustration, { illustration }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-rr-actions", children: [
      !allChecked && allAnswered && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: handleCheckAll, children: "Kiểm tra tất cả" }),
      allChecked && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: handleFinish, children: "Xem kết quả" })
    ] })
  ] });
}
const MODES = [
  { id: "texts", label: "Bài đọc theo chủ đề", icon: "📚" },
  { id: "passages", label: "Trinh thám", icon: "🕵️" },
  { id: "sentences", label: "Đọc câu", icon: "📝" },
  { id: "context", label: "Ngữ cảnh", icon: "🔍" }
];
function ReadingRoom({ mode = "passages", nativeOnly = false }) {
  const [section, setSection] = reactExports.useState("all");
  const [difficulty, setDifficulty] = reactExports.useState("normal");
  const [itemCount, setItemCount] = reactExports.useState(10);
  const vocabItems = useVocabItems(section);
  const sections = useSectionList("grammar");
  const maxQ = difficulty === "easy" ? 5 : difficulty === "hard" ? 20 : itemCount;
  const sentenceItems = reactExports.useMemo(() => {
    return vocabItems.filter((it) => it.example && typeof it.example === "string" && it.example.length > 5).map((it) => {
      var _a;
      const parts = (it.example || "").split("/");
      const rawTranslation = (parts[1] || "").trim();
      const translation = rawTranslation.replace(/\([^)]*\)\s*/g, "").trim() || it.meaning;
      return {
        ...it,
        sentence: ((_a = parts[0]) == null ? void 0 : _a.trim()) || it.example,
        translation
      };
    });
  }, [vocabItems]);
  const renderMode = () => {
    switch (mode) {
      case "texts":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(IllustratedPassageMode, { nativeOnly });
      case "passages":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(DetectiveBoardMode, { items: sentenceItems });
      case "sentences":
        if (sentenceItems.length < 4) {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-empty-state", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-empty-state-icon", children: "📭" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Không đủ câu ví dụ. Hãy chọn phần khác." })
          ] });
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          QuizMode,
          {
            items: sentenceItems,
            getQuestion: (it) => it.sentence,
            getAnswer: (it) => it.meaning,
            getQuestionDisplay: (it) => it.sentence,
            getCorrectInfo: (it) => ({
              reading: it.reading || "",
              meaning: it.meaning
            }),
            getSrsKey: vocabAccessors.getKey,
            getSection: vocabAccessors.getSection,
            optionCount: 4,
            maxQuestions: maxQ,
            speakOnShow: true,
            difficulty,
            srsAware: true
          }
        );
      case "context":
        if (sentenceItems.length < 4) {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-empty-state", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-empty-state-icon", children: "📭" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Không đủ câu ví dụ. Hãy chọn phần khác." })
          ] });
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          QuizMode,
          {
            items: sentenceItems,
            getQuestion: (it) => it.meaning,
            getAnswer: (it) => it.word,
            getQuestionDisplay: (it) => `🔍 ${it.meaning}`,
            getCorrectInfo: (it) => ({
              reading: it.reading || "",
              meaning: it.meaning
            }),
            getSrsKey: vocabAccessors.getKey,
            getSection: vocabAccessors.getSection,
            optionCount: 4,
            maxQuestions: maxQ,
            speakOnShow: false,
            difficulty,
            srsAware: true
          }
        );
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsx(DetectiveBoardMode, { items: sentenceItems });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerContext.Provider, { value: "reading-room", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    GameShell,
    {
      trainerId: "reading-room",
      mode,
      icon: "📖",
      title: "Phòng đọc hiểu",
      color: "var(--n4-cat-reading)",
      hearts: 3,
      hazardSeconds: null,
      bodyLayout: "hybrid",
      rhythm: { warmup: 1, bossAt: "end", bossCount: 0, cooldown: 0, totalItems: itemCount },
      children: [
        mode !== "texts" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          TrainerTopBar,
          {
            trainerId: "reading-room",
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
        renderMode()
      ]
    }
  ) });
}
export {
  MODES,
  READING_PASSAGES,
  REFERENCE_READING_PASSAGES,
  ReadingPassageText,
  ReadingRoom as default
};
