import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { s as standaloneJapaneseReading, c as contextualJapaneseSpeech } from "./japanese-speech-DYSTZJZx.js";
import { a as LessonReadingContext, L as LessonJapaneseExample, u as useReadingPreferences, R as ReadingToggles, b as LessonSpeakButton } from "./LessonJapaneseText-D7eDpD6L.js";
import "./n5-library-BbEDmTbo.js";
import { a0 as kanaToRomaji, bo as fetchKanjiSVG, s as speakJP, d as useAppStore, c as useLearningStore, b as useDataStore } from "./index-BmHm0vGk.js";
import { V as Volume2, q as Pencil, P as Play, j as Square, E as Eye, r as Trash2, N as NotebookPen, M as MessageCircle } from "./vendor-icons-D18u9Vg3.js";
import { b as useKanjiItems } from "./useDataHelper-mHe76mjd.js";
import { u as useScoreEngine } from "./useScoreEngine-CjULTeoZ.js";
import { L as Link } from "./vendor-router-Cim16nvG.js";
function drawSVGPath(ctx, d) {
  if (!d || typeof d !== "string") return;
  if (typeof Path2D !== "undefined") {
    try {
      ctx.stroke(new Path2D(d));
      return;
    } catch (e) {
    }
  }
  try {
    ctx.beginPath();
    const re = /([MLHVCSQTAZ])\s*([^MLHVCSQTAZ]*)/gi;
    let m, cx = 0, cy = 0, cpx, cpy;
    while ((m = re.exec(d)) !== null) {
      const cmd = m[1];
      const nums = (m[2].match(/-?[\d.]+/g) || []).map(Number);
      const upper = cmd === cmd.toUpperCase();
      switch (cmd.toUpperCase()) {
        case "M":
          cx = upper ? nums[0] : cx + nums[0];
          cy = upper ? nums[1] : cy + nums[1];
          ctx.moveTo(cx, cy);
          for (let i = 2; i + 1 < nums.length; i += 2) {
            cx = upper ? nums[i] : cx + nums[i];
            cy = upper ? nums[i + 1] : cy + nums[i + 1];
            ctx.lineTo(cx, cy);
          }
          break;
        case "L":
          for (let i = 0; i + 1 < nums.length; i += 2) {
            cx = upper ? nums[i] : cx + nums[i];
            cy = upper ? nums[i + 1] : cy + nums[i + 1];
            ctx.lineTo(cx, cy);
          }
          break;
        case "H":
          for (let i = 0; i < nums.length; i++) {
            cx = upper ? nums[i] : cx + nums[i];
            ctx.lineTo(cx, cy);
          }
          break;
        case "V":
          for (let i = 0; i < nums.length; i++) {
            cy = upper ? nums[i] : cy + nums[i];
            ctx.lineTo(cx, cy);
          }
          break;
        case "C":
          for (let i = 0; i + 5 < nums.length; i += 6) {
            const x1 = upper ? nums[i] : cx + nums[i], y1 = upper ? nums[i + 1] : cy + nums[i + 1];
            const x2 = upper ? nums[i + 2] : cx + nums[i + 2], y2 = upper ? nums[i + 3] : cy + nums[i + 3];
            const ex = upper ? nums[i + 4] : cx + nums[i + 4], ey = upper ? nums[i + 5] : cy + nums[i + 5];
            ctx.bezierCurveTo(x1, y1, x2, y2, ex, ey);
            cpx = x2;
            cpy = y2;
            cx = ex;
            cy = ey;
          }
          break;
        case "S":
          for (let i = 0; i + 3 < nums.length; i += 4) {
            const rx = cpx != null ? 2 * cx - cpx : cx, ry = cpy != null ? 2 * cy - cpy : cy;
            const x2 = upper ? nums[i] : cx + nums[i], y2 = upper ? nums[i + 1] : cy + nums[i + 1];
            const ex = upper ? nums[i + 2] : cx + nums[i + 2], ey = upper ? nums[i + 3] : cy + nums[i + 3];
            ctx.bezierCurveTo(rx, ry, x2, y2, ex, ey);
            cpx = x2;
            cpy = y2;
            cx = ex;
            cy = ey;
          }
          break;
        case "Q":
          for (let i = 0; i + 3 < nums.length; i += 4) {
            const qx = upper ? nums[i] : cx + nums[i], qy = upper ? nums[i + 1] : cy + nums[i + 1];
            const ex = upper ? nums[i + 2] : cx + nums[i + 2], ey = upper ? nums[i + 3] : cy + nums[i + 3];
            ctx.quadraticCurveTo(qx, qy, ex, ey);
            cpx = qx;
            cpy = qy;
            cx = ex;
            cy = ey;
          }
          break;
        case "Z":
          ctx.closePath();
          break;
      }
    }
    ctx.stroke();
  } catch (e) {
  }
}
function KanjiReadings({ entry, includeStandalone = false }) {
  const { hiragana, romaji } = reactExports.useContext(LessonReadingContext);
  if (!hiragana && !romaji) return null;
  const kana = (value) => String(value || "").replace(/\s*[（(][^()（）]*[a-zA-Z][^()（）]*[）)]/gu, "").trim();
  const readings = [
    ...includeStandalone ? [[null, standaloneJapaneseReading(entry)]] : [],
    ["音", entry.on],
    ["訓", entry.kun]
  ].map(([label, value]) => [label, kana(value)]).filter(([, value]) => value && value !== "-" && /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(value));
  if (!readings.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-kanji-readings", children: readings.map(([label, value], index) => {
    const roman = kanaToRomaji(value.replace(/[()（）]/gu, "")).replace(/、/gu, ", ");
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-kanji-reading", children: [
      label && /* @__PURE__ */ jsxRuntimeExports.jsx("b", { className: "n4-kanji-reading__label", lang: "ja", children: label }),
      hiragana && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-kanji-reading__kana", lang: "ja", children: value }),
      romaji && roman && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-kanji-reading__romaji", lang: "ja-Latn", children: roman })
    ] }, index);
  }) });
}
function KanjiWritingOverlay({ kanji, onClose, entry }) {
  const { vietnamese } = reactExports.useContext(LessonReadingContext);
  const canvasRef = reactExports.useRef(null);
  const bgCanvasRef = reactExports.useRef(null);
  const fetchControllerRef = reactExports.useRef(null);
  const animationTimerRef = reactExports.useRef(null);
  const [isDrawing, setIsDrawing] = reactExports.useState(false);
  const [showGuide, setShowGuide] = reactExports.useState(true);
  const [strokeCount, setStrokeCount] = reactExports.useState(0);
  const [strokes, setStrokes] = reactExports.useState([]);
  const [strokeStatus, setStrokeStatus] = reactExports.useState("");
  const [animating, setAnimating] = reactExports.useState(false);
  const [activeStep, setActiveStep] = reactExports.useState(-1);
  const [canvasSize, setCanvasSize] = reactExports.useState(() => Math.min(300, Math.max(220, (typeof window === "undefined" ? 348 : window.innerWidth) - 48)));
  const showGuideRef = reactExports.useRef(true);
  const animatingRef = reactExports.useRef(false);
  const strokesRef = reactExports.useRef([]);
  showGuideRef.current = showGuide;
  strokesRef.current = strokes;
  const SIZE = canvasSize;
  const KANJIVG_VIEWBOX = 109;
  const drawGrid = reactExports.useCallback((guide) => {
    var _a;
    const ctx = (_a = canvasRef.current) == null ? void 0 : _a.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.strokeStyle = "rgba(128,128,128,0.15)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(SIZE / 2, 0);
    ctx.lineTo(SIZE / 2, SIZE);
    ctx.moveTo(0, SIZE / 2);
    ctx.lineTo(SIZE, SIZE / 2);
    ctx.setLineDash([6, 4]);
    ctx.moveTo(0, 0);
    ctx.lineTo(SIZE, SIZE);
    ctx.moveTo(SIZE, 0);
    ctx.lineTo(0, SIZE);
    ctx.stroke();
    ctx.setLineDash([]);
    if (guide) {
      ctx.font = `${Math.round(SIZE * 0.73)}px "Noto Sans JP", serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(128,128,128,0.1)";
      ctx.fillText(kanji, SIZE / 2, SIZE / 2 + 10);
    }
  }, [kanji, SIZE]);
  reactExports.useEffect(() => {
    const initCanvas = (canvas) => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = SIZE * dpr;
      canvas.height = SIZE * dpr;
      canvas.style.width = SIZE + "px";
      canvas.style.height = SIZE + "px";
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
    };
    initCanvas(canvasRef.current);
    initCanvas(bgCanvasRef.current);
    drawGrid(true);
    loadStrokes(kanji);
    return () => {
      animatingRef.current = false;
      const activeController = fetchControllerRef.current;
      fetchControllerRef.current = null;
      activeController == null ? void 0 : activeController.abort();
      clearTimeout(animationTimerRef.current);
    };
  }, [kanji, SIZE, drawGrid]);
  reactExports.useEffect(() => {
    const updateSize = () => setCanvasSize(Math.min(300, Math.max(220, window.innerWidth - 48)));
    window.addEventListener("resize", updateSize);
    window.addEventListener("orientationchange", updateSize);
    return () => {
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("orientationchange", updateSize);
    };
  }, []);
  function loadStrokes(char) {
    var _a;
    setStrokeStatus("Đang tải nét chữ...");
    setStrokes([]);
    (_a = fetchControllerRef.current) == null ? void 0 : _a.abort();
    const controller = new AbortController();
    fetchControllerRef.current = controller;
    const timeout = setTimeout(() => controller.abort(), 1e4);
    fetchKanjiSVG(char, controller.signal).then((svg) => {
      clearTimeout(timeout);
      const parser = new DOMParser();
      const doc = parser.parseFromString(svg, "image/svg+xml");
      const paths = Array.from(doc.querySelectorAll("path")).map((p) => p.getAttribute("d")).filter(Boolean);
      if (controller.signal.aborted) return;
      setStrokes(paths);
      strokesRef.current = paths;
      setStrokeStatus(paths.length + " nét — Nhấn Xem nét để xem thứ tự!");
    }).catch((err) => {
      clearTimeout(timeout);
      if (err.name === "AbortError" && fetchControllerRef.current === controller) setStrokeStatus("Tải quá lâu — kiểm tra kết nối");
      else if (err.message === "not-found") setStrokeStatus("Không có dữ liệu nét cho " + char);
      else setStrokeStatus("Không thể tải dữ liệu nét lúc này.");
    });
  }
  function drawGuideStrokes(upTo) {
    var _a;
    const bgCtx = (_a = bgCanvasRef.current) == null ? void 0 : _a.getContext("2d");
    if (!bgCtx) return;
    bgCtx.clearRect(0, 0, SIZE, SIZE);
    const paths = strokesRef.current;
    if (!paths.length) return;
    const max = upTo < 0 ? paths.length : upTo;
    const scale = SIZE / KANJIVG_VIEWBOX;
    bgCtx.save();
    bgCtx.scale(scale, scale);
    for (let i = 0; i < max; i++) {
      bgCtx.lineCap = "round";
      bgCtx.lineJoin = "round";
      if (i === max - 1 && upTo > 0) {
        bgCtx.strokeStyle = "rgba(225,29,72,0.7)";
        bgCtx.lineWidth = 4 / scale;
      } else {
        bgCtx.strokeStyle = "rgba(99,102,241,0.25)";
        bgCtx.lineWidth = 3 / scale;
      }
      drawSVGPath(bgCtx, paths[i]);
      if (upTo > 0 && i === max - 1) {
        const pm = paths[i].match(/^M\s*([\d.]+)[,\s]+([\d.]+)/i);
        if (pm) {
          bgCtx.fillStyle = "rgba(225,29,72,0.9)";
          bgCtx.font = "bold 10px sans-serif";
          bgCtx.fillText(String(i + 1), parseFloat(pm[1]) + 2, parseFloat(pm[2]) - 2);
        }
      }
    }
    bgCtx.restore();
  }
  function animateStrokes() {
    var _a;
    const paths = strokesRef.current;
    if (!paths.length || animatingRef.current) return;
    animatingRef.current = true;
    setAnimating(true);
    const bgCtx = (_a = bgCanvasRef.current) == null ? void 0 : _a.getContext("2d");
    if (bgCtx) bgCtx.clearRect(0, 0, SIZE, SIZE);
    let step = 0;
    function next() {
      if (!animatingRef.current || step > paths.length) {
        animatingRef.current = false;
        setAnimating(false);
        setActiveStep(-1);
        return;
      }
      drawGuideStrokes(step);
      setActiveStep(step - 1);
      step++;
      animationTimerRef.current = setTimeout(next, 700);
    }
    next();
  }
  function stopAnimation() {
    var _a;
    animatingRef.current = false;
    clearTimeout(animationTimerRef.current);
    setAnimating(false);
    setActiveStep(-1);
    const bgCtx = (_a = bgCanvasRef.current) == null ? void 0 : _a.getContext("2d");
    if (bgCtx) bgCtx.clearRect(0, 0, SIZE, SIZE);
  }
  function showStep(n) {
    drawGuideStrokes(n);
    setActiveStep(n - 1);
  }
  function showAllStrokes() {
    drawGuideStrokes(-1);
    setActiveStep(-1);
  }
  function clearCanvas() {
    drawGrid(showGuideRef.current);
    setStrokeCount(0);
  }
  function getPos(e) {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  function startDraw(e) {
    var _a, _b;
    if (animatingRef.current) return;
    e.preventDefault();
    (_b = (_a = e.currentTarget).setPointerCapture) == null ? void 0 : _b.call(_a, e.pointerId);
    setIsDrawing(true);
    const ctx = canvasRef.current.getContext("2d");
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.strokeStyle = "#4db89a";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }
  function draw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const ctx = canvasRef.current.getContext("2d");
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }
  function endDraw(e) {
    var _a, _b;
    if (!isDrawing) return;
    e.preventDefault();
    setIsDrawing(false);
    (_b = (_a = e.currentTarget).releasePointerCapture) == null ? void 0 : _b.call(_a, e.pointerId);
    setStrokeCount((c) => c + 1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dashboard n4-page-enter", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-ct-kw-back", onClick: onClose, children: "← Quay lại chi tiết Kanji" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-kw-info", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-info-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-ct-kw-kanji-char", children: kanji }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-info-text", children: [
        (entry == null ? void 0 : entry.title) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-title", children: entry.title }),
        vietnamese && (entry == null ? void 0 : entry.meaning) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-meaning", children: entry.meaning }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-readings", children: [
          entry && /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiReadings, { entry, includeStandalone: true }),
          (entry == null ? void 0 : entry.strokes) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            entry.strokes,
            " nét"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-ct-kw-tts", onClick: () => speakJP(contextualJapaneseSpeech(kanji, entry || { kanji })), title: "Nghe phát âm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 17, "aria-hidden": "true" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-canvas-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "n4-ct-kw-canvas-heading", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 17, "aria-hidden": "true" }),
        " Luyện viết chữ Kanji"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
        position: "relative",
        width: SIZE,
        height: SIZE,
        margin: "0 auto",
        background: "var(--n4-bg-secondary)",
        border: "2px solid var(--n4-border)",
        borderRadius: 8,
        overflow: "hidden"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: bgCanvasRef, "aria-hidden": "true", style: {
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
          borderRadius: 8,
          pointerEvents: "none"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "canvas",
          {
            ref: canvasRef,
            style: {
              position: "relative",
              zIndex: 2,
              borderRadius: 8,
              cursor: "crosshair",
              touchAction: "none",
              background: "transparent"
            },
            role: "img",
            "aria-label": `Vùng luyện viết chữ ${kanji}`,
            "aria-describedby": "n4-kanji-canvas-help n4-kanji-stroke-status",
            onPointerDown: startDraw,
            onPointerMove: draw,
            onPointerUp: endDraw,
            onPointerCancel: endDraw
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: "n4-kanji-canvas-help", className: "n4-review-detail", children: "Dùng bút, chuột hoặc ngón tay để viết. Nếu không dùng được canvas, hãy dùng các nút “Xem nét” và từng số nét bên dưới." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "n4-kanji-stroke-status", className: "n4-ct-kw-stroke-info", role: "status", "aria-live": "polite", children: [
        strokeStatus,
        " · Nét đã viết: ",
        strokeCount
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-anim-controls", children: [
        !animating ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-btn n4-btn-neon n4-btn-sm", onClick: animateStrokes, disabled: !strokes.length, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 17, "aria-hidden": "true" }),
          " Xem nét"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: stopAnimation, style: { color: "var(--n4-danger)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { size: 17, "aria-hidden": "true" }),
          " Dừng"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: showAllStrokes, disabled: !strokes.length || animating, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 17, "aria-hidden": "true" }),
          " Tất cả nét"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: clearCanvas, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 17, "aria-hidden": "true" }),
          " Xoá"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: () => {
          const next = !showGuide;
          setShowGuide(next);
          showGuideRef.current = next;
          drawGrid(next);
        }, children: showGuide ? "Ẩn mẫu" : "Hiện mẫu" })
      ] }),
      strokes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-step-buttons", children: strokes.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: `n4-btn n4-btn-ghost n4-ct-kw-step-btn${activeStep === i ? " active" : ""}`,
          onClick: () => showStep(i + 1),
          title: `Nét ${i + 1}`,
          disabled: animating,
          children: i + 1
        },
        i
      )) })
    ] }),
    Array.isArray(entry == null ? void 0 : entry.compoundsList) && entry.compoundsList.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-kw-compounds", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-compounds-label", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NotebookPen, { size: 17, "aria-hidden": "true" }),
        " Từ ghép"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-compounds-list", children: entry.compoundsList.map((compound, ci) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        LessonJapaneseExample,
        {
          example: { ja: compound.compound, reading: compound.reading, romaji: compound.romaji, vi: compound.meaning }
        },
        `${compound.compound}-${ci}`
      )) })
    ] }),
    Array.isArray(entry == null ? void 0 : entry.examples) && entry.examples.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-kw-example", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-example-label", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 17, "aria-hidden": "true" }),
        " Ví dụ"
      ] }),
      entry.examples.map((example, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example }, `${example.ja}-${index}`))
    ] })
  ] });
}
function KanjiFlashcards({ entries = [], sessionKey = "", ...props }) {
  const scope = JSON.stringify([sessionKey, entries.map((item) => [item == null ? void 0 : item.key, item == null ? void 0 : item.sourceSectionId, item == null ? void 0 : item.kanji])]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiFlashcardSession, { entries, ...props }, scope);
}
function KanjiFlashcardSession({ entries, onRate, onRetry }) {
  var _a, _b;
  const cards = reactExports.useMemo(() => [...new Map(entries.filter((item) => item == null ? void 0 : item.kanji).map((item) => [item.kanji, item])).values()], [entries]);
  const [index, setIndex] = reactExports.useState(0);
  const [flipped, setFlipped] = reactExports.useState(false);
  const [ratings, setRatings] = reactExports.useState({});
  const [finished, setFinished] = reactExports.useState(false);
  const [review, setReview] = reactExports.useState(null);
  const rated = reactExports.useRef(/* @__PURE__ */ new Set());
  const cardFocus = reactExports.useRef(null);
  const keyboardScope = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a2;
    (_a2 = cardFocus.current) == null ? void 0 : _a2.focus({ preventScroll: true });
  }, [flipped, index, finished]);
  const { vietnamese } = reactExports.useContext(LessonReadingContext);
  const deck = review || cards;
  const current = deck[Math.min(index, deck.length - 1)];
  const move = (delta) => {
    setIndex((value) => Math.max(0, Math.min(deck.length - 1, value + delta)));
    setFlipped(false);
  };
  const rate = (remembered) => {
    if (!flipped || !current || rated.current.has(current.kanji)) return;
    rated.current.add(current.kanji);
    onRate == null ? void 0 : onRate(current, remembered);
    setRatings((previous) => ({ ...previous, [current.kanji]: remembered }));
    if (index === deck.length - 1) setFinished(true);
    else move(1);
  };
  const restart = (missedOnly) => {
    const next = missedOnly ? deck.filter((item) => ratings[item.kanji] === false) : cards;
    setReview(missedOnly ? next : null);
    setIndex(0);
    setFlipped(false);
    setRatings({});
    setFinished(false);
    rated.current.clear();
  };
  const keyDown = (event) => {
    if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest('a, input, textarea, select, [contenteditable="true"]')) return;
    if (event.key === " " && !event.target.closest("button")) {
      event.preventDefault();
      setFlipped((value) => !value);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };
  reactExports.useEffect(() => {
    const node = keyboardScope.current;
    if (!node) return void 0;
    node.addEventListener("keydown", keyDown);
    return () => node.removeEventListener("keydown", keyDown);
  });
  if (!current) return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "kanji-flashcards", role: "status", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Chưa có thẻ Kanji" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Chưa tìm thấy chữ phù hợp với phạm vi học hiện tại." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", type: "button", onClick: () => onRetry == null ? void 0 : onRetry(), children: "Thử tải lại" })
  ] });
  const missed = deck.filter((item) => ratings[item.kanji] === false).length;
  if (finished) return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "kanji-flashcards", "aria-label": "Kết quả thẻ nhớ Kanji", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Đã ôn xong lượt thẻ" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { role: "status", children: [
      "Đã nhớ: ",
      Object.values(ratings).filter(Boolean).length,
      " · Chưa nhớ: ",
      missed,
      " · Chưa đánh giá: ",
      deck.length - Object.keys(ratings).length
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kanji-flashcards__actions", children: [
      missed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary", onClick: () => restart(true), children: "Ôn lại chữ chưa nhớ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", onClick: () => restart(false), children: "Ôn lại tất cả" })
    ] })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "kanji-flashcards", "aria-label": "Thẻ nhớ Kanji", ref: keyboardScope, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kanji-flashcards__status", role: "status", children: [
      "Thẻ ",
      index + 1,
      " / ",
      deck.length,
      ratings[current.kanji] !== void 0 && ` · ${ratings[current.kanji] ? "Đã nhớ" : "Chưa nhớ"}`
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kanji-flashcards__hint", children: "Chạm thẻ hoặc nhấn Space để lật · ← → chuyển thẻ" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `kanji-flashcards__card${flipped ? " is-flipped" : ""}`, children: !flipped ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", ref: cardFocus, className: "kanji-flashcards__front", onClick: () => setFlipped(true), "aria-label": `Lật thẻ ${current.kanji}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: current.kanji }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Xem âm đọc và nghĩa ↻" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: cardFocus, className: "kanji-flashcards__back", tabIndex: -1, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kanji-flashcards__heading", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { lang: "ja", children: current.kanji }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          current.title && /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: current.title }),
          vietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: current.meaning })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text: current.kanji, reading: standaloneJapaneseReading(current) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "kanji-flashcards__reading-guide", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "音 · Âm On" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: "Âm gốc Hán, thường gặp trong từ ghép." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "訓 · Âm Kun" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: "Âm thuần Nhật, thường dùng khi đứng riêng hoặc đi với đuôi kana." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiReadings, { entry: current, includeStandalone: true }),
      (_a = current.compoundsList) == null ? void 0 : _a.slice(0, 3).map((word, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example: { ja: word.compound, reading: word.reading, romaji: word.romaji, vi: word.meaning } }, `word:${i}`)),
      (_b = current.examples) == null ? void 0 : _b.slice(0, 2).map((example, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example }, `example:${i}`)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", onClick: () => setFlipped(false), children: "Về mặt chữ ↻" })
    ] }) }, `${current.kanji}:${flipped}`),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kanji-flashcards__actions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", disabled: index === 0, onClick: () => move(-1), children: "← Trước" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text: current.kanji, reading: standaloneJapaneseReading(current) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", disabled: index === deck.length - 1, onClick: () => move(1), children: "Tiếp →" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kanji-flashcards__ratings", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", disabled: !flipped || rated.current.has(current.kanji), onClick: () => rate(false), children: "Chưa nhớ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", type: "button", disabled: !flipped || rated.current.has(current.kanji), onClick: () => rate(true), children: "Đã nhớ" })
    ] }),
    !flipped && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kanji-flashcards__hint", children: "Lật thẻ rồi tự đánh giá để ghi nhận lượt ôn." }),
    index === deck.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: () => setFinished(true), children: "Kết thúc lượt ôn" })
  ] });
}
function TrainerSession() {
  const items = useKanjiItems("all");
  const preferences = useReadingPreferences();
  const retry = useDataStore((state) => state.loadFromLegacy);
  const scoring = useScoreEngine("kanji-academy");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(LessonReadingContext.Provider, { value: preferences, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "reading-switches", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReadingToggles, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiFlashcards, { entries: items, onRetry: retry, onRate: (item, remembered) => remembered ? scoring.recordCorrect(item) : scoring.recordWrong(item) })
  ] });
}
function KanjiFlashcardTrainer({ secondaryAction }) {
  const owner = useAppStore((state) => {
    var _a;
    return ((_a = state.user) == null ? void 0 : _a.id) || "guest";
  });
  const generation = useLearningStore((state) => state.resetGeneration || 0);
  const lessonStart = useAppStore((state) => state.lessonStart || 0);
  const lessonCap = useAppStore((state) => state.lessonCap || 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "n4-arranged-page n4-page-enter", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-arranged-panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "n4-godot-back", to: "/practice", children: "← Luyện tập" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Thẻ nhớ Kanji" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TrainerSession, {}, `${owner}:${generation}:${lessonStart}:${lessonCap}`),
    secondaryAction && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-more", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Cách luyện khác" }),
      secondaryAction
    ] })
  ] }) });
}
const KanjiFlashcards$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  KanjiFlashcardTrainer,
  KanjiFlashcards
}, Symbol.toStringTag, { value: "Module" }));
export {
  KanjiWritingOverlay as K,
  KanjiReadings as a,
  KanjiFlashcards as b,
  KanjiFlashcards$1 as c
};
