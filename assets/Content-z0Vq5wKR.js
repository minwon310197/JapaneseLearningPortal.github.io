import { j as jsxRuntimeExports, r as reactExports, R as React, u as useShallow } from "./vendor-react-DMamQVB4.js";
import { cl as fetchKanjiSVG, s as speakJP, b as useLearningStore, a as useDataStore, ac as safeSetItem, al as STORAGE_KEYS, c as useAppStore, p as logActivity, ba as toHiragana, cm as V5Button, z as getSrsLevel, a0 as makeVocabKey, B as getVocabLabel, U as makeGrammarKey, A as getGrammarLabel, a1 as makeKanjiKey, cn as V5IconButton, co as V5LinkButton, bl as SUBJECT_ARCADE_LABELS, bM as subjectArcadePath } from "./index-I18EiqIr.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { g as getJapaneseHiragana } from "./passages-n4-1iYiCIOU.js";
import { c as LessonJapaneseExample, d as LessonReadingContext, a as LessonJapaneseNotes, b as LessonSpeakButton, L as LessonIllustration } from "./LessonIllustration-BQZypv4-.js";
import { a as useNavigate, c as useLocation, d as NavLink, L as Link, u as useParams, b as useSearchParams } from "./vendor-router-23C4EpkG.js";
import { c as content } from "./index-DAy8mLCv.js";
import { n as ChevronLeft, e as ChevronRight, o as Search, X, V as Volume2, E as Ellipsis } from "./vendor-icons-C9qbQYEl.js";
import { h as hasJapaneseText } from "./presentation-Cbe4_HkH.js";
import { d as GodotLessonArcade, b as GodotLearningActivity } from "./GodotLearningActivity-Dl4gKrCf.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-supabase-DTEAj5J1.js";
import "./keys-G9tknHef.js";
import "./godot-learning-u0SmvEVu.js";
import "./godot-learning-support-DZlX69r9.js";
import "./keys-DdEohXDn.js";
import "./godot-minna-puzzles-Cus-AxSH.js";
const DOMAINS = Object.freeze({
  vocab: ["語", "Từ vựng"],
  kanji: ["漢", "Kanji"],
  grammar: ["文", "Ngữ pháp"],
  listening: ["聴", "Nghe"],
  reading: ["読", "Đọc"],
  conjugation: ["活", "Chia động từ"],
  particles: ["助", "Trợ từ"],
  minna: ["旅", "Minna no Nihongo"],
  exam: ["試", "Luyện thi"]
});
function DomainMark({ domain, size = "md", label }) {
  const [glyph, defaultLabel] = DOMAINS[domain] || ["学", "Học tập"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `v5-domain-mark v5-domain-mark--${size}`, style: { "--v5-domain-accent": `var(--ui-domain-${domain}, var(--v5-domain-${domain}, var(--v5-indigo)))` }, role: "img", "aria-label": label || defaultLabel, children: glyph });
}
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
function KanjiWritingOverlay({ kanji, onClose, entry, renderHighlightedText: renderHighlightedText2 }) {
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
  }, [kanji, SIZE]);
  reactExports.useEffect(() => {
    const updateSize = () => setCanvasSize(Math.min(300, Math.max(220, window.innerWidth - 48)));
    window.addEventListener("resize", updateSize);
    window.addEventListener("orientationchange", updateSize);
    return () => {
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("orientationchange", updateSize);
    };
  }, []);
  function drawGrid(guide) {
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
  }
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
      setStrokeStatus(paths.length + " nét — Nhấn ▶ để xem thứ tự!");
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-ct-kw-back", onClick: onClose, children: "← Quay lại danh sách Kanji" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-kw-info", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-info-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-ct-kw-kanji-char", children: kanji }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-info-text", children: [
        (entry == null ? void 0 : entry.title) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-title", children: entry.title }),
        (entry == null ? void 0 : entry.meaning) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-meaning", children: entry.meaning }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-readings", children: [
          (entry == null ? void 0 : entry.on) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-ct-kw-on", children: "音" }),
            " ",
            entry.on
          ] }),
          (entry == null ? void 0 : entry.kun) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-ct-kw-kun", children: "訓" }),
            " ",
            entry.kun
          ] }),
          (entry == null ? void 0 : entry.strokes) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "✏️ ",
            entry.strokes,
            " nét"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-ct-kw-tts", onClick: () => speakJP(kanji), title: "Nghe phát âm", children: "🔊" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-kw-canvas-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "n4-ct-kw-canvas-heading", children: "✏️ Luyện viết chữ Kanji" }),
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
        !animating ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-neon n4-btn-sm", onClick: animateStrokes, disabled: !strokes.length, children: "▶ Xem nét" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: stopAnimation, style: { color: "var(--n4-danger)" }, children: "⏹ Dừng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: showAllStrokes, disabled: !strokes.length || animating, children: "👁️ Tất cả nét" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: clearCanvas, children: "🗑️ Xoá" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: () => {
          const next = !showGuide;
          setShowGuide(next);
          showGuideRef.current = next;
          drawGrid(next);
        }, children: showGuide ? "🔡 Ẩn mẫu" : "🔡 Hiện mẫu" })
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-compounds-label", children: "📝 Từ ghép" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-compounds-list", children: entry.compoundsList.map((compound, ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "n4-badge n4-ct-kw-compound-badge", onClick: () => speakJP(compound.compound), children: [
        compound.compound,
        compound.reading ? ` (${compound.reading})` : "",
        compound.meaning && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-ct-kw-compound-vi", children: [
          "(",
          compound.meaning,
          ")"
        ] })
      ] }, `${compound.compound}-${ci}`)) })
    ] }),
    Array.isArray(entry == null ? void 0 : entry.examples) && entry.examples.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-kw-example", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-example-label", children: "💬 Ví dụ" }),
      (() => {
        const example = entry.examples[0];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-ct-kw-example-jp", onClick: () => speakJP(example.ja), children: renderHighlightedText2(example.ja) }),
          example.romaji && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-example-romaji", children: example.romaji }),
          example.vi && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-example-vi", children: example.vi })
        ] });
      })()
    ] })
  ] });
}
function LessonExamPrompt({ question }) {
  const [hiragana, setHiragana] = reactExports.useState(false);
  const [vietnamese, setVietnamese] = reactExports.useState(false);
  const { jp, reading, romaji, vi } = question;
  const kana = getJapaneseHiragana(jp, reading, romaji);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example: { jp, reading: kana, romaji, vi }, hiragana, vietnamese }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-exam-hints", children: [
      kana && kana !== jp && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost n4-btn-sm", "aria-pressed": hiragana, onClick: () => setHiragana(!hiragana), children: "Hiragana" }),
      vi && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost n4-btn-sm", "aria-pressed": vietnamese, onClick: () => setVietnamese(!vietnamese), children: "Tiếng Việt" })
    ] })
  ] });
}
function LessonExam({ lesson, vocab, grammar }) {
  const [active, setActive] = reactExports.useState(false);
  const [questions, setQuestions] = reactExports.useState([]);
  const [qIdx, setQIdx] = reactExports.useState(0);
  const [selected, setSelected] = reactExports.useState(null);
  const [answered, setAnswered] = reactExports.useState(false);
  const [score, setScore] = reactExports.useState(0);
  const [finished, setFinished] = reactExports.useState(false);
  const [earnedXp, setEarnedXp] = reactExports.useState(0);
  const recordLessonQuiz = useLearningStore((s) => s.recordLessonQuiz);
  const addXp = useLearningStore((s) => s.addXp);
  const startExam = reactExports.useCallback(() => {
    const qs = [];
    const vPool = [...vocab].sort(() => Math.random() - 0.5).slice(0, 12);
    for (const v of vPool) {
      const correct = v.meaning || "";
      if (!correct) continue;
      const wrongs = vocab.filter((x) => x.meaning && x.meaning !== correct).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.meaning);
      if (wrongs.length < 2) continue;
      const opts = [correct, ...wrongs].sort(() => Math.random() - 0.5);
      qs.push({
        type: "vocab",
        question: "Từ này nghĩa là gì?",
        options: opts,
        answer: correct,
        jp: v.word || v.reading,
        reading: v.hiragana || v.reading,
        romaji: v.romaji
      });
    }
    const gPool = [...grammar].filter((g) => {
      var _a;
      return ((_a = g.examples) == null ? void 0 : _a.length) > 0;
    }).sort(() => Math.random() - 0.5).slice(0, 8);
    for (const g of gPool) {
      const ex = g.examples[Math.floor(Math.random() * g.examples.length)];
      const jp = (ex == null ? void 0 : ex.jp) || (ex == null ? void 0 : ex.ja);
      if (!jp || !g.title) continue;
      qs.push({
        type: "grammar",
        question: "Bạn có nhận ra mẫu ngữ pháp trong câu này không?",
        options: null,
        answer: g.title,
        jp,
        reading: ex.hiragana || ex.reading || ex.kana,
        romaji: ex.romaji,
        vi: ex.vi
      });
    }
    const shuffled = qs.sort(() => Math.random() - 0.5).slice(0, 20);
    setQuestions(shuffled);
    setQIdx(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
    setEarnedXp(0);
    setActive(true);
  }, [vocab, grammar]);
  const handleAnswer = reactExports.useCallback((opt) => {
    var _a;
    if (answered) return;
    setSelected(opt);
    setAnswered(true);
    if (opt === ((_a = questions[qIdx]) == null ? void 0 : _a.answer)) setScore((s) => s + 1);
  }, [answered, questions, qIdx]);
  const nextQ = reactExports.useCallback(() => {
    if (qIdx + 1 >= questions.length) {
      setFinished(true);
      const finalPct = Math.round(score / questions.length * 100);
      const passed = finalPct >= 80;
      const key = String(lesson.l);
      const prevProgress = useLearningStore.getState().lessonProgress[key] || {};
      const prevBest = prevProgress.quizScore || 0;
      recordLessonQuiz(lesson.l, finalPct);
      let xpEarned = 0;
      if (passed && finalPct > prevBest) {
        const currentBestXp = Math.round(finalPct / 2);
        const prevBestXp = Math.round(prevBest / 2);
        xpEarned = Math.max(0, currentBestXp - prevBestXp);
        if (xpEarned > 0) {
          addXp(xpEarned);
        }
      }
      setEarnedXp(xpEarned);
    } else {
      setQIdx((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    }
  }, [qIdx, questions, score, lesson.l, recordLessonQuiz, addXp]);
  if (!active) {
    const totalPossible = Math.min(20, vocab.length + grammar.filter((g) => {
      var _a;
      return (_a = g.examples) == null ? void 0 : _a.length;
    }).length);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: `n4-minna-exam-start-${lesson.l}`, className: "n4-card", style: { marginTop: "var(--n4-sp-4)", padding: "var(--n4-sp-4)", textAlign: "center" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: { margin: "0 0 var(--n4-sp-2) 0" }, children: [
        "📝 Kiểm tra Bài ",
        lesson.l
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "var(--n4-fs-sm)", color: "var(--n4-text-secondary)", margin: "0 0 var(--n4-sp-3)" }, children: totalPossible > 0 ? `${totalPossible} câu hỏi · Từ vựng MCQ + Ngữ pháp · Đạt ≥80% để hoàn thành bài` : "Không đủ dữ liệu để tạo bài kiểm tra" }),
      totalPossible >= 3 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: startExam, children: "📝 Bắt đầu kiểm tra" })
    ] });
  }
  if (finished) {
    const finalPct = Math.round(score / questions.length * 100);
    const passed = finalPct >= 80;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card", style: { marginTop: "var(--n4-sp-4)", padding: "var(--n4-sp-6)", textAlign: "center" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "2.5rem", marginBottom: "var(--n4-sp-3)" }, children: passed ? "🎉" : "💪" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: { margin: "0 0 var(--n4-sp-2)" }, children: passed ? "Xuất sắc!" : "Cố gắng thêm nhé!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: "var(--n4-fs-xl)", fontWeight: 700, color: passed ? "var(--n4-neon-green)" : "var(--n4-danger, #f44)" }, children: [
        finalPct,
        "%"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { fontSize: "var(--n4-fs-sm)", color: "var(--n4-text-secondary)", margin: "var(--n4-sp-2) 0" }, children: [
        score,
        "/",
        questions.length,
        " câu đúng ",
        earnedXp > 0 && ` · +${earnedXp} XP`
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, justifyContent: "center", marginTop: "var(--n4-sp-3)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", onClick: () => setActive(false), children: "✕ Đóng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: startExam, children: "🔄 Làm lại" })
      ] })
    ] });
  }
  const q = questions[qIdx];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card", style: { marginTop: "var(--n4-sp-4)", padding: "var(--n4-sp-4)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: "var(--n4-sp-3)", fontSize: "var(--n4-fs-sm)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "📝 Câu ",
        qIdx + 1,
        "/",
        questions.length
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--n4-neon-green)" }, children: [
        "✓ ",
        score
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-btn-sm", onClick: () => setActive(false), children: "✕" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lesson-progress-bar", style: { marginBottom: "var(--n4-sp-3)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lesson-progress-fill", style: { width: `${(qIdx + 1) / questions.length * 100}%` } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: "var(--n4-fs-base)", marginBottom: "var(--n4-sp-3)", lineHeight: 1.6 }, children: [
      q.type === "grammar" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-badge", style: { marginRight: 6, fontSize: "var(--n4-fs-xs)" }, children: "Ngữ pháp" }),
      q.type === "vocab" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-badge", style: { marginRight: 6, fontSize: "var(--n4-fs-xs)" }, children: "Từ vựng" }),
      q.question
    ] }),
    q.jp && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonExamPrompt, { question: q }, qIdx),
    q.options ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: q.options.map((opt, i) => {
      let bg = "";
      if (answered) {
        if (opt === q.answer) bg = "var(--n4-neon-green)";
        else if (opt === selected) bg = "var(--n4-danger, #f44)";
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: `n4-btn ${answered ? "n4-btn-ghost" : "n4-btn-ghost"}`,
          style: { textAlign: "left", border: bg ? `2px solid ${bg}` : void 0, color: bg || void 0 },
          onClick: () => handleAnswer(opt),
          disabled: answered,
          children: opt
        },
        i
      );
    }) }) : (
      /* Grammar: self-assessment before showing the pattern. */
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: () => handleAnswer(q.answer), disabled: answered, children: "✓ Biết rồi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", onClick: () => {
            setSelected("wrong");
            setAnswered(true);
          }, disabled: answered, children: "✕ Chưa biết" })
        ] }),
        answered && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 8, padding: 8, borderRadius: 8, background: "var(--n4-surface-2)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Đáp án:" }),
          " ",
          q.answer
        ] })
      ] })
    ),
    answered && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", style: { marginTop: "var(--n4-sp-3)", width: "100%" }, onClick: nextQ, children: qIdx + 1 >= questions.length ? "📊 Xem kết quả" : "Câu tiếp theo →" })
  ] });
}
function VirtualCell({ children, eager, estimatedHeight }) {
  const ref = reactExports.useRef(null);
  const measuredHeight = reactExports.useRef(estimatedHeight);
  const [visible, setVisible] = reactExports.useState(() => eager || typeof IntersectionObserver !== "function");
  reactExports.useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver !== "function") return void 0;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "800px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  reactExports.useEffect(() => {
    const node = ref.current;
    if (!node || !visible) return void 0;
    const measure = () => {
      const height = node.getBoundingClientRect().height;
      if (height > 0) measuredHeight.current = height;
    };
    measure();
    if (typeof ResizeObserver !== "function") return void 0;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: "n4-virtual-cell", style: !visible ? { minHeight: measuredHeight.current } : void 0, children: visible ? children : null });
}
function VirtualizedGrid({ items = [], renderItem, getKey, className = "", estimatedHeight = 240, eagerCount = 12 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, "data-virtualized-count": items.length, children: items.map((item, index) => {
    var _a;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(VirtualCell, { eager: index < eagerCount, estimatedHeight, children: renderItem(item, index) }, (_a = getKey == null ? void 0 : getKey(item, index)) != null ? _a : index);
  }) });
}
function renderHighlightedText(text2 = "") {
  return text2.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { color: "var(--n4-accent)" }, children: part.slice(2, -2) }, index);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(React.Fragment, { children: part }, index);
  });
}
function BackButton({ onBack, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-btn n4-btn-ghost n4-ct-kw-back", onClick: onBack, children: [
    "← ",
    label || "Quay lại"
  ] });
}
function LessonSummary({ lesson, vocabCount, grammarCount }) {
  const bookmarks = useLearningStore((s) => s.bookmarks);
  const lessonNum = lesson == null ? void 0 : lesson.l;
  const bmCount = Object.keys(bookmarks).filter((k) => k.includes(`minna-${lessonNum}`)).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card", style: { marginTop: "var(--n4-sp-4)", padding: "var(--n4-sp-4)", borderLeft: "3px solid var(--n4-accent)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: { margin: "0 0 var(--n4-sp-2) 0", fontSize: "var(--n4-fs-base)" }, children: [
      "📊 Tổng kết Bài ",
      lessonNum
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "var(--n4-sp-4)", flexWrap: "wrap", fontSize: "var(--n4-fs-sm)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "📝 ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: vocabCount }),
        " từ vựng"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "📐 ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: grammarCount }),
        " mẫu ngữ pháp"
      ] }),
      bmCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "⭐ ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: bmCount }),
        " đã đánh dấu"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "var(--n4-sp-3)", fontSize: "var(--n4-fs-xs)", color: "var(--n4-text-secondary)" }, children: "💡 Hãy luyện tập với mục Bài Minna để củng cố kiến thức bài này!" })
  ] });
}
function NextLessonNav({ currentLesson, onBack }) {
  const navigate = useNavigate();
  const prevLesson = currentLesson > 1 ? currentLesson - 1 : null;
  const nextLesson = currentLesson < 50 ? currentLesson + 1 : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginTop: "var(--n4-sp-4)", gap: "var(--n4-sp-3)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        className: "n4-btn n4-btn-ghost",
        disabled: !prevLesson,
        onClick: () => prevLesson && navigate(`/content/minna/${prevLesson}`),
        children: [
          "← Bài ",
          prevLesson || ""
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", onClick: onBack, children: "📖 Danh sách bài" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        className: "n4-btn n4-btn-primary",
        disabled: !nextLesson,
        onClick: () => nextLesson && navigate(`/content/minna/${nextLesson}`),
        children: [
          "Bài ",
          nextLesson || "",
          " →"
        ]
      }
    )
  ] });
}
function KanjiDetail({ section, onBack, hideBack = false }) {
  const entries = section.entries || [];
  const [writingKanji, setWritingKanji] = reactExports.useState(null);
  const { hiragana, vietnamese } = reactExports.useContext(LessonReadingContext);
  if (writingKanji) {
    const entry = entries.find((e) => e.kanji === writingKanji) || null;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiWritingOverlay, { kanji: writingKanji, onClose: () => setWritingKanji(null), entry, renderHighlightedText });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    !hideBack && /* @__PURE__ */ jsxRuntimeExports.jsx(BackButton, { onBack }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "n4-section-title", children: [
      "🈲 ",
      section.name || section.title,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-badge", children: [
        entries.length,
        " chữ"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      VirtualizedGrid,
      {
        className: "n4-trainers-grid",
        items: entries,
        getKey: (entry, j) => entry.key || entry.kanji || j,
        estimatedHeight: 360,
        renderItem: (entry, j) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-kanji-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-card-header", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-kanji-char", lang: "ja", onClick: () => setWritingKanji(entry.kanji), title: "🔍 Nhấn để xem chi tiết & tập viết", children: entry.kanji }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-info", children: [
              entry.title && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-kanji-hanviet", children: entry.title }),
              vietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-kanji-meaning", lang: "vi", children: entry.meaning }),
              entry.strokes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-strokes", children: [
                "✏️ ",
                entry.strokes,
                " nét"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-icon n4-btn-ghost", onClick: () => setWritingKanji(entry.kanji), title: "✏️ Luyện viết", children: "✏️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text: entry.kanji })
          ] }),
          hiragana && (entry.on || entry.kun) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-readings", children: [
            entry.on && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-kanji-reading", lang: "ja", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-kanji-reading-label", children: "音" }),
              " ",
              toHiragana(entry.on)
            ] }),
            entry.kun && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-kanji-reading", lang: "ja", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-kanji-reading-label", children: "訓" }),
              " ",
              toHiragana(entry.kun)
            ] })
          ] }),
          Array.isArray(entry.compoundsList) && entry.compoundsList.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-compounds", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-section-label", children: [
              "📝 Từ ghép (",
              entry.compoundsList.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lesson-example-list", children: entry.compoundsList.map((c, ci) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              LessonJapaneseExample,
              {
                example: { ja: c.compound, reading: c.reading, romaji: c.romaji, vi: c.meaning }
              },
              `${c.compound}-${ci}`
            )) })
          ] }),
          Array.isArray(entry.examples) && entry.examples.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-example", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-section-label", children: [
              "💬 Ví dụ (",
              entry.examples.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: entry.examples.map((ex, ki) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example: ex }, `${ex.ja}-${ki}`)) })
          ] }),
          entry.description && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-desc", children: [
            "💡 ",
            entry.description.split(". ").map((line, i, arr) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-desc-line", children: i < arr.length - 1 ? line + "." : line }, i))
          ] })
        ] }, j)
      }
    )
  ] });
}
function vocabularyExamples(entry) {
  if (Array.isArray(entry.examples) && entry.examples.length) return entry.examples;
  if (typeof entry.example !== "string" || !entry.example) return [];
  const [ja, ...romanized] = entry.example.split(" / ");
  if (!ja.trim() || ja.trim() === entry.word || ja.trim() === entry.reading) return [];
  const raw = romanized.join(" / ").trim();
  const match = raw.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
  return [{ ja: ja.trim(), romaji: match ? match[1].trim() : raw, vi: entry.exMeaning || (match == null ? void 0 : match[2]) || "" }];
}
function LessonVocabularyTable({ entries, caption }) {
  const [expanded, setExpanded] = reactExports.useState(null);
  const { vietnamese } = reactExports.useContext(LessonReadingContext);
  const rows = reactExports.useMemo(() => entries.map((entry) => ({ entry, examples: vocabularyExamples(entry) })), [entries]);
  const hasExamples = rows.some(({ examples }) => examples.length > 0);
  const columns = 2 + Number(vietnamese) + Number(hasExamples);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card", style: { padding: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-table-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table n4-lesson-word-table", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: caption }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th-tts", "aria-label": "Phát âm", children: "🔊" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th", children: "Từ" }),
      vietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th", children: "Nghĩa" }),
      hasExamples && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th n4-lesson-word-table__examples", "aria-label": "Ví dụ", children: "ⓘ" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map(({ entry, examples }, i) => {
      const isOpen = expanded === i;
      const word = entry.word || entry.japanese || entry.kanji || entry.reading || "";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-vocab-row n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-td-tts", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text: word }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "n4-ct-td-jp", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: word }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: word, reading: entry.reading || entry.hiragana || entry.kana, romaji: entry.romaji })
          ] }),
          vietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-td-meaning", lang: "vi", children: entry.meaning || entry.vietnamese || "" }),
          hasExamples && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-td-muted n4-lesson-word-table__examples", children: examples.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "n4-btn n4-btn-ghost n4-btn-sm",
              "aria-expanded": isOpen,
              "aria-label": `${isOpen ? "Ẩn" : "Hiện"} ví dụ của ${word}`,
              onClick: () => setExpanded(isOpen ? null : i),
              children: [
                isOpen ? "▲" : "▼",
                " ",
                examples.length
              ]
            }
          ) })
        ] }),
        isOpen && examples.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns, className: "n4-lesson-word-table__expanded", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-example-list", children: [
          examples.map((example, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example }, k)),
          entry.hanviet && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: ".85rem", color: "var(--n4-text-dim)", marginTop: 4 }, children: [
            "Hán Việt: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: entry.hanviet }),
            entry.partOfSpeech && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { marginLeft: 12 }, children: [
              "Từ loại: ",
              entry.partOfSpeech
            ] })
          ] })
        ] }) }) })
      ] }, entry.key || i);
    }) })
  ] }) }) });
}
function VocabDetail({ section, onBack, hideBack = false }) {
  const entries = section.entries || [];
  const totalEx = entries.reduce((s, e) => {
    var _a;
    return s + (((_a = e.examples) == null ? void 0 : _a.length) || 0);
  }, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    !hideBack && /* @__PURE__ */ jsxRuntimeExports.jsx(BackButton, { onBack }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "n4-section-title", children: [
      "📝 ",
      section.name || section.title,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-badge", children: [
        entries.length,
        " từ"
      ] }),
      totalEx > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-badge", style: { marginLeft: 6, background: "var(--n4-cat-vocab, #4ade80)", color: "#fff" }, children: [
        totalEx,
        " ví dụ"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonVocabularyTable, { entries, caption: `Từ vựng trong phần ${section.name || section.title}` })
  ] });
}
function GrammarExplanation({ content: content2 }) {
  const blocks = content2.trim().split(/\r?\n(?:[ \t]*\r?\n)+/);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { whiteSpace: "pre-wrap", lineHeight: 1.6, overflowWrap: "anywhere" }, children: blocks.map((block, index) => {
    var _a;
    const lines = block.split(/\r?\n/);
    const [heading, separator] = lines;
    const table = /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(separator != null ? separator : "") && lines.every((line) => /^\s*\|.*\|\s*$/.test(line));
    if (!table) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: renderHighlightedText(block) }, index);
    const parseCells = (line) => line.trim().slice(1, -1).split("|").map((cell) => cell.trim());
    const columns = parseCells(heading);
    const rows = lines.slice(2).map(parseCells);
    const label = ((_a = blocks[index - 1]) == null ? void 0 : _a.replace(/\*\*/g, "").trim()) || "Bảng tham khảo ngữ pháp";
    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard users need to scroll wide tables.
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-table-wrap", role: "region", tabIndex: 0, "aria-label": label, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", "aria-label": label, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "n4-ct-thead", children: columns.map((cell, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th", children: renderHighlightedText(cell) }, i)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "n4-ct-th", scope: "row", children: renderHighlightedText(row[0]) }),
          row.slice(1).map((cell, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-td", children: renderHighlightedText(cell) }, j))
        ] }, i)) })
      ] }) }, index)
    );
  }) });
}
function GrammarDetail({ section, onBack, hideBack = false }) {
  const items = section.patterns || section.items || section.entries || [];
  const [expanded, setExpanded] = reactExports.useState(null);
  const totalEx = items.reduce((s, p) => {
    var _a;
    return s + (((_a = p.examples) == null ? void 0 : _a.length) || 0);
  }, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    !hideBack && /* @__PURE__ */ jsxRuntimeExports.jsx(BackButton, { onBack }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "n4-section-title", children: [
      "📐 ",
      section.name || section.title,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-badge", children: [
        items.length,
        " mẫu"
      ] }),
      totalEx > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-badge", style: { marginLeft: 6, background: "var(--n4-cat-grammar, #fb923c)", color: "#fff" }, children: [
        totalEx,
        " ví dụ"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(VirtualizedGrid, { items, getKey: (item, j) => item.id || item.key || item.title || j, estimatedHeight: 220, renderItem: (item, j) => {
      const isOpen = expanded === j;
      const exs = Array.isArray(item.examples) ? item.examples : [];
      const title = item.title || item.pattern || item.word || "";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-grammar", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "n4-ct-grammar-header", "aria-expanded": isOpen, onClick: () => setExpanded(isOpen ? null : j), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-ct-grammar-title", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: title, reading: item.hiragana || item.reading, romaji: item.romaji })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-ct-grammar-arrow", children: isOpen ? "▲" : "▼" })
        ] }),
        (item.structure || item.meaning) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-grammar-meaning", children: item.structure || item.meaning }),
        isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-grammar-body", children: [
          item.usage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0.6rem 0.8rem", background: "rgba(251,146,60,0.06)", borderRadius: 8, marginBottom: 10, whiteSpace: "pre-wrap", lineHeight: 1.6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Cách dùng:" }),
            " ",
            item.usage
          ] }),
          exs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-example-list", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontWeight: 600, color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
              "💬 Ví dụ (",
              exs.length,
              ")"
            ] }),
            exs.map((ex, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example: ex }, `${ex.ja}-${k}`))
          ] }),
          item.content && (item.usage || exs.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Giải thích đầy đủ" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GrammarExplanation, { content: item.content })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(GrammarExplanation, { content: item.content }))
        ] })
      ] }, item.id || item.key || item.title || j);
    } })
  ] });
}
function MinnaDetail({ lesson, onBack, hideBack = false }) {
  const minna = useDataStore((s) => s.minna);
  const { vietnamese } = reactExports.useContext(LessonReadingContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [view, setView] = reactExports.useState("vocab");
  const [collapsedGrammar, setCollapsedGrammar] = reactExports.useState(/* @__PURE__ */ new Set());
  const resumeAppliedRef = reactExports.useRef(false);
  const lessonData = minna[String(lesson.l)] || {};
  const vocab = lessonData.vocab || [];
  const grammar = lessonData.grammarItems || [];
  const markVocabViewed = useLearningStore((s) => s.markLessonVocabViewed);
  const markGrammarViewed = useLearningStore((s) => s.markLessonGrammarViewed);
  reactExports.useEffect(() => {
    var _a;
    if (lesson == null ? void 0 : lesson.l) {
      safeSetItem(STORAGE_KEYS.LAST_MINNA_LESSON, String(lesson.l));
      const uid = (_a = useAppStore.getState().user) == null ? void 0 : _a.id;
      if (uid) {
        try {
          logActivity(uid, "lesson_view", { lesson: lesson.l, title: lesson.t });
        } catch (e) {
        }
      }
    }
  }, [lesson == null ? void 0 : lesson.l, lesson == null ? void 0 : lesson.t]);
  reactExports.useEffect(() => {
    if (!(lesson == null ? void 0 : lesson.l)) return;
    if (view === "vocab" && vocab.length > 0) markVocabViewed(lesson.l);
    if (view === "grammar" && grammar.length > 0) markGrammarViewed(lesson.l);
  }, [view, lesson == null ? void 0 : lesson.l, vocab.length, grammar.length, markVocabViewed, markGrammarViewed]);
  reactExports.useEffect(() => {
    var _a;
    const resume = (_a = location.state) == null ? void 0 : _a.minnaResume;
    if (resumeAppliedRef.current || !resume) return void 0;
    if (resume.lesson !== String(lesson == null ? void 0 : lesson.l)) return void 0;
    let frameId = null;
    let timerId = null;
    let cancelled = false;
    const apply = () => {
      if (cancelled || resumeAppliedRef.current) return;
      resumeAppliedRef.current = true;
      if (resume.step === "grammar") {
        setView("grammar");
        setCollapsedGrammar(/* @__PURE__ */ new Set());
        const tab = document.getElementById(`n4-minna-tab-grammar-${lesson.l}`);
        if (tab) tab.focus({ preventScroll: true });
      } else if (resume.step === "exam") {
        const startArea = document.getElementById(`n4-minna-exam-start-${lesson.l}`);
        if (startArea) {
          if (typeof startArea.scrollIntoView === "function") startArea.scrollIntoView({ block: "center" });
          const startButton = startArea.querySelector("button");
          startButton == null ? void 0 : startButton.focus({ preventScroll: true });
        }
      }
      navigate(`${location.pathname}${location.search || ""}`, { replace: true, state: null });
    };
    timerId = setTimeout(() => {
      if (typeof requestAnimationFrame === "function") {
        frameId = requestAnimationFrame(apply);
      } else {
        apply();
      }
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(timerId);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [location.state, location.pathname, location.search, lesson == null ? void 0 : lesson.l, navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    !hideBack && /* @__PURE__ */ jsxRuntimeExports.jsx(BackButton, { onBack }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "n4-section-title", children: [
      lesson.icon || "📚",
      " Bài ",
      lesson.l,
      " — ",
      lesson.t || ""
    ] }),
    (vietnamese && lesson.vi || !lesson.vi && lesson.desc) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-ct-minna-desc-p", children: lesson.vi || lesson.desc }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-minna-tabs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: `n4-btn ${view === "vocab" ? "n4-btn-primary" : "n4-btn-ghost"}`,
          onClick: () => setView("vocab"),
          children: [
            "📝 Từ vựng (",
            vocab.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          id: `n4-minna-tab-grammar-${lesson.l}`,
          className: `n4-btn ${view === "grammar" ? "n4-btn-primary" : "n4-btn-ghost"}`,
          onClick: () => {
            setView("grammar");
            setCollapsedGrammar(/* @__PURE__ */ new Set());
          },
          children: [
            "📐 Ngữ pháp (",
            grammar.length,
            ")"
          ]
        }
      )
    ] }),
    view === "vocab" && (vocab.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-empty-msg", children: "Không có dữ liệu từ vựng cho bài này." }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LessonVocabularyTable, { entries: vocab, caption: `Từ vựng Minna bài ${lesson.l}` })),
    view === "grammar" && (grammar.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-empty-msg", children: "Không có dữ liệu ngữ pháp cho bài này." }) : grammar.map((item, j) => {
      var _a;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-grammar", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "n4-ct-grammar-header",
            "aria-expanded": !collapsedGrammar.has(j),
            onClick: () => setCollapsedGrammar((prev) => {
              const next = new Set(prev);
              if (next.has(j)) next.delete(j);
              else next.add(j);
              return next;
            }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-ct-minna-grammar-title", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: item.title || "" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: item.title, reading: item.hiragana || item.reading, romaji: item.romaji })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-ct-grammar-arrow", children: collapsedGrammar.has(j) ? "▼" : "▲" })
            ]
          }
        ),
        item.purpose && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-grammar-meaning", children: item.purpose }),
        !collapsedGrammar.has(j) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-ct-minna-grammar-body", children: [
          item.explanation && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-minna-grammar-explain", children: item.explanation }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lesson-example-list", children: (_a = item.examples) == null ? void 0 : _a.map((ex, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example: ex }, k)) })
        ] })
      ] }, item.id || item.key || item.title || j);
    })),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonExam, { lesson, vocab, grammar }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSummary, { lesson, vocabCount: vocab.length, grammarCount: grammar.length }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NextLessonNav, { currentLesson: lesson.l, onBack })
  ] });
}
function KeigoTable() {
  const pairs = content.getKeigoPairs() || [];
  if (!pairs.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Đang tải kính ngữ… vui lòng đợi content service khởi động." }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
      pairs.length,
      " cặp kính ngữ phổ biến — ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "plain" }),
      " · ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "尊敬語" }),
      " (tôn kính) · ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "謙譲語" }),
      " (khiêm nhường)."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "Bảng kính ngữ N4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Bình thường" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "尊敬語" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "謙譲語" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pairs.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: p.vi }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: p.plain }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: p.respectful }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: p.humble })
      ] }, p.key || i)) })
    ] })
  ] });
}
function GrammarCompareTable() {
  const items = (content.allItems ? content.allItems() : []).filter((it) => it.kind === "grammar" && Array.isArray(it.comparesWith) && it.comparesWith.length > 0);
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: [
      "Bảng so sánh mẫu ngữ pháp đang được biên tập. Các cặp gợi ý đã được sinh tự động trong ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "grammar.v2.comparesWith.proposed.json" }),
      " — đợi duyệt thủ công trước khi xuất hiện ở đây."
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
      items.length,
      " mẫu có cặp so sánh — hiểu rõ khi nào dùng A, khi nào dùng B."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "So sánh các mẫu ngữ pháp N4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Mẫu A" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Mẫu B" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Phân biệt" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: items.flatMap((a) => a.comparesWith.map((cw, i) => {
        const b = content.getItem(cw.partnerKey);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: a.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: (b == null ? void 0 : b.title) || cw.partnerKey }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: cw.distinction || "—" })
        ] }, `${a.key}-${i}`);
      })) })
    ] })
  ] });
}
function WordFamilyTable() {
  var _a;
  const kanji = (content.allItems ? content.allItems() : []).filter((it) => it.kind === "kanji");
  const [selectedChar, setSelectedChar] = reactExports.useState(((_a = kanji[0]) == null ? void 0 : _a.character) || "");
  const family = React.useMemo(() => {
    if (!selectedChar) return [];
    try {
      return content.getWordFamilyFor(selectedChar) || [];
    } catch (e) {
      return [];
    }
  }, [selectedChar]);
  const selectedKanji = kanji.find((k) => k.character === selectedChar);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "0.8rem" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "n4-word-family-kanji", style: { display: "block", marginBottom: 6, color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: "Chọn kanji để xem họ từ:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "n4-word-family-kanji",
          value: selectedChar,
          onChange: (e) => setSelectedChar(e.target.value),
          style: { width: "100%", maxWidth: 360, padding: "8px 10px", background: "var(--n4-surface-raised, rgba(255,255,255,0.05))", color: "inherit", borderRadius: 8, border: "1px solid rgba(255,255,255,0.12)" },
          children: kanji.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: k.character, children: [
            k.character,
            " — ",
            k.meaning
          ] }, k.key))
        }
      )
    ] }),
    selectedKanji && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0.8rem 1rem", background: "rgba(255,179,71,0.08)", borderRadius: 10, marginBottom: "0.8rem" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "2.4rem", lineHeight: 1 }, children: selectedKanji.character }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 4 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: selectedKanji.meaning }),
        selectedKanji.hanviet ? ` · ${selectedKanji.hanviet}` : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { color: "var(--n4-text-dim)", fontSize: ".85rem", marginTop: 2 }, children: [
        "On: ",
        (selectedKanji.onReadings || []).join(" / ") || "—",
        " ·",
        " ",
        "Kun: ",
        (selectedKanji.kunReadings || []).join(" / ") || "—"
      ] })
    ] }),
    family.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Chưa tìm thấy từ chứa kanji này." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("caption", { children: [
        "Họ từ của kanji ",
        selectedChar
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Từ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Đọc" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Hán Việt" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: family.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: v.word }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: v.reading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: v.meaning }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: v.hanviet || "—" })
      ] }, v.key)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { marginTop: 10, color: "var(--n4-text-dim)", fontSize: ".8rem" }, children: [
      family.length,
      " từ chứa kanji ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: selectedChar }),
      "."
    ] })
  ] });
}
function ConjugationInteractive() {
  var _a;
  const verbs = (content.allItems ? content.allItems() : []).filter((it) => it.kind === "vocab" && (it.partOfSpeech === "verb-godan" || it.partOfSpeech === "verb-ichidan" || it.partOfSpeech === "verb-irregular"));
  const [selectedKey, setSelectedKey] = reactExports.useState(((_a = verbs[0]) == null ? void 0 : _a.key) || "");
  const conj = React.useMemo(() => {
    if (!selectedKey) return null;
    try {
      return content.getConjugation(selectedKey);
    } catch (e) {
      return null;
    }
  }, [selectedKey]);
  const selectedVerb = verbs.find((v) => v.key === selectedKey);
  const FORM_LABELS = {
    dictionary: "Dictionary (辞書)",
    masu: "〜ます",
    masuNeg: "〜ません",
    masuPast: "〜ました",
    masuPastNeg: "〜ませんでした",
    te: "〜て",
    nai: "〜ない",
    naiPast: "〜なかった",
    ta: "〜た",
    potential: "Potential (可能)",
    passive: "Passive (受け身)",
    causative: "Causative (使役)",
    causativePassive: "Causative-Passive",
    volitional: "Volitional (〜よう)",
    imperative: "Imperative (命令)",
    prohibitive: "Prohibitive (禁止)",
    condBa: "〜ば (conditional)",
    condTara: "〜たら (conditional)",
    tai: "〜たい (desire)",
    teIru: "〜ている",
    teKudasai: "〜てください"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "0.8rem" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "block", marginBottom: 6, color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
        "Chọn động từ (",
        verbs.length,
        " từ có sẵn):"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          value: selectedKey,
          onChange: (e) => setSelectedKey(e.target.value),
          style: { width: "100%", maxWidth: 360, padding: "8px 10px", background: "var(--n4-surface-raised, rgba(255,255,255,0.05))", color: "inherit", borderRadius: 8, border: "1px solid rgba(255,255,255,0.12)" },
          children: verbs.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: v.key, children: [
            v.word,
            " (",
            v.reading,
            ") — ",
            v.meaning
          ] }, v.key))
        }
      )
    ] }),
    !conj ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Từ này chưa có bảng chia chi tiết. Thử động từ khác." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0.8rem 1rem", background: "rgba(75,179,255,0.08)", borderRadius: 10, marginBottom: "0.8rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontWeight: 700, fontSize: "1.1rem" }, children: [
          selectedVerb == null ? void 0 : selectedVerb.word,
          " · ",
          conj.group
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--n4-text-dim)", fontSize: ".85rem" }, children: selectedVerb == null ? void 0 : selectedVerb.meaning })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("caption", { children: [
          "Các dạng chia của ",
          (selectedVerb == null ? void 0 : selectedVerb.word) || "động từ đã chọn"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Thể" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Dạng" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: Object.entries(conj.forms || {}).map(([form, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: FORM_LABELS[form] || form }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: value })
        ] }, form)) })
      ] })
    ] })
  ] });
}
function RadicalsTable() {
  var _a, _b;
  const radicals = ((_b = (_a = content).getRadicals) == null ? void 0 : _b.call(_a)) || [];
  if (!radicals.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Đang tải danh sách bộ thủ…" }) });
  }
  const sorted = [...radicals].sort((a, b) => (a.stroke || 0) - (b.stroke || 0));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
      sorted.length,
      " bộ thủ thường gặp — sắp xếp theo số nét."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "Bảng bộ thủ kanji N4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Bộ thủ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Số nét" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Hán Việt" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", style: { fontSize: "1.4rem" }, children: r.r }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "n4-ct-ref-td-muted", children: [
          r.stroke,
          " nét"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: r.meaning || "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: r.vi || "—" })
      ] }, r.key)) })
    ] })
  ] });
}
function ConfusablesTable() {
  const raw = content.getConfusables();
  const pairs = Array.isArray(raw) ? raw : [];
  if (!pairs.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Đang tải danh sách từ dễ nhầm…" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
      pairs.length,
      " cặp từ dễ nhầm — so sánh nghĩa / cách dùng để tránh sai."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "Các cặp từ dễ nhầm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Cặp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Phân biệt" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pairs.map((p, i) => {
        const pair = Array.isArray(p.pair) ? p.pair : [];
        const items = pair.map((k) => content.getItem(k)).filter(Boolean);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: items.map((it) => `${it.word || it.character} (${it.meaning || "—"})`).join(" ↔ ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: p.note || p.distinction || "" })
        ] }, p.key || i);
      }) })
    ] })
  ] });
}
function ReferenceContent() {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const [refTab, setRefTab] = reactExports.useState("particles");
  const [, bumpVersion] = reactExports.useState(0);
  reactExports.useEffect(() => {
    return content.onReady(() => bumpVersion((version) => version + 1));
  }, []);
  const tabs = [
    { id: "particles", label: "🔤 Trợ từ" },
    { id: "counters", label: "🔢 Trợ số từ" },
    { id: "verbs", label: "✍️ Chia động từ" },
    { id: "connectors", label: "🔗 Liên từ" },
    { id: "keigo", label: "🎎 Kính ngữ" },
    { id: "confusables", label: "🔀 Dễ nhầm" },
    { id: "radicals", label: "🧱 Bộ thủ" },
    { id: "compare", label: "⚖️ So sánh mẫu" },
    { id: "wordfamily", label: "👪 Họ từ" },
    { id: "conjugation", label: "🧩 Chia chi tiết" }
  ];
  const particlesData = ((_b = (_a = content).getParticles) == null ? void 0 : _b.call(_a)) || [];
  const particlesRows = particlesData.map((p) => {
    const u = (p.usages || [])[0] || {};
    return { p: p.particle, use: p.role || u.context || "—", ex: u.ja || "", vi: u.vi || "" };
  });
  const countersData = ((_d = (_c = content).getCounters) == null ? void 0 : _d.call(_c)) || [];
  const countersRows = countersData.map((c) => ({
    c: c.counter,
    use: c.vi || "—",
    ex: c.attachRule || c.example || ""
  }));
  const verbForms = ((_f = (_e = content).getVerbForms) == null ? void 0 : _f.call(_e)) || [];
  const connectors = ((_h = (_g = content).getConnectors) == null ? void 0 : _h.call(_g)) || [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "n4-section-title", children: "📋 Bảng tham khảo nhanh" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-ref-tabs", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: `n4-btn n4-btn-sm ${refTab === t.id ? "n4-btn-primary" : "n4-btn-ghost"}`, onClick: () => setRefTab(t.id), children: t.label }, t.id)) }),
    refTab === "particles" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
        particlesRows.length,
        " trợ từ N5/N4 — vai trò ngữ pháp và ví dụ thực tế."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "Bảng trợ từ tiếng Nhật N4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Trợ từ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Chức năng" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: particlesRows.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: p.p }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: p.use }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: p.ex }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: p.vi })
        ] }, i)) })
      ] })
    ] }),
    refTab === "counters" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
        countersRows.length,
        " trợ số từ — chọn đúng counter theo loại vật đếm."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "Bảng trợ số từ tiếng Nhật N4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Trợ số từ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Dùng cho" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ / Quy tắc" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: countersRows.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: c.c }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: c.use }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: c.ex })
        ] }, i)) })
      ] })
    ] }),
    refTab === "radicals" && /* @__PURE__ */ jsxRuntimeExports.jsx(RadicalsTable, {}),
    refTab === "verbs" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "Bảng các thể động từ N4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Thể" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Chức năng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: verbForms.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-form", children: v.form }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: v.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: v.example })
      ] }, i)) })
    ] }) }),
    refTab === "connectors" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: "Bảng liên từ tiếng Nhật N4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Liên từ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: connectors.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: c.word }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: c.meaning }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: c.example })
      ] }, i)) })
    ] }) }),
    refTab === "keigo" && /* @__PURE__ */ jsxRuntimeExports.jsx(KeigoTable, {}),
    refTab === "confusables" && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfusablesTable, {}),
    refTab === "compare" && /* @__PURE__ */ jsxRuntimeExports.jsx(GrammarCompareTable, {}),
    refTab === "wordfamily" && /* @__PURE__ */ jsxRuntimeExports.jsx(WordFamilyTable, {}),
    refTab === "conjugation" && /* @__PURE__ */ jsxRuntimeExports.jsx(ConjugationInteractive, {})
  ] });
}
function LearnShell({ rail, index, reader, children, selectedMinna = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "v5-learn",
      "data-learn-entry": "compact",
      "data-selected-minna": selectedMinna || void 0,
      "data-learn-detail": Boolean(reader) || void 0,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-learn__workspace", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "v5-learn__rail", "aria-label": "Thư viện học tập", children: rail }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "v5-learn__index", "aria-label": "Mục lục nội dung", children: index }),
          reader && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "v5-learn__reader", "aria-label": "Nội dung đang đọc", children: reader })
        ] })
      ]
    }
  );
}
const LEARN_DOMAINS = [
  { id: "minna", label: "Minna", note: "Lộ trình bài học", domain: "minna" },
  { id: "vocab", label: "Từ vựng", note: "Từ và cụm từ N4", domain: "vocab" },
  { id: "kanji", label: "Kanji", note: "Ký tự và âm đọc", domain: "kanji" },
  { id: "grammar", label: "Ngữ pháp", note: "Mẫu câu và cấu trúc", domain: "grammar" },
  { id: "reference", label: "Tham khảo", note: "Bảng tra nhanh", domain: "reading" }
];
function LibraryRail({ activeType }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "v5-library-rail", "aria-label": "Danh mục thư viện", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "v5-library-rail__heading", children: "Danh mục" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-library-rail__links", children: LEARN_DOMAINS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      NavLink,
      {
        to: `/content/${item.id}`,
        className: `v5-library-link ${activeType === item.id ? "is-active" : ""}`,
        "aria-current": activeType === item.id ? "page" : void 0,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-library-link__icon", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DomainMark, { domain: item.domain, size: "sm" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: item.note })
          ] })
        ]
      },
      item.id
    )) })
  ] });
}
function lessonCompletion(progress) {
  if (!progress) return 0;
  return (progress.vocabViewed ? 30 : 0) + (progress.grammarViewed ? 30 : 0) + (Number(progress.quizScore) >= 80 ? 40 : 0);
}
function CoursePath({ lessons = [], minna = {}, progress = {}, onSelect, renderCurrentActions }) {
  var _a, _b, _c, _d;
  const titleId = reactExports.useId();
  if (!lessons.length) return null;
  const firstIncomplete = lessons.findIndex((lesson) => lessonCompletion(progress[String(lesson.l)]) < 100);
  const currentIndex = firstIncomplete === -1 ? lessons.length - 1 : firstIncomplete;
  const current = lessons[currentIndex] || lessons[lessons.length - 1];
  const currentNumber = Number(current == null ? void 0 : current.l) || 1;
  const currentProgress = progress[String(currentNumber)];
  const percent = lessonCompletion(currentProgress);
  const data = minna[String(currentNumber)] || {};
  const previous = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const next = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;
  const complete = lessons.filter((lesson) => lessonCompletion(progress[String(lesson.l)]) === 100).length;
  const grammarAvailable = (((_a = data.grammarItems) == null ? void 0 : _a.length) || 0) > 0;
  const vocabViewed = Boolean(currentProgress == null ? void 0 : currentProgress.vocabViewed);
  const grammarViewed = Boolean(currentProgress == null ? void 0 : currentProgress.grammarViewed);
  const quizScore = Number(currentProgress == null ? void 0 : currentProgress.quizScore) || 0;
  const examAvailable = Math.min(
    20,
    (((_b = data.vocab) == null ? void 0 : _b.length) || 0) + (data.grammarItems || []).filter((g) => {
      var _a2;
      return ((_a2 = g.examples) == null ? void 0 : _a2.length) > 0;
    }).length
  ) >= 3;
  let resumeStep;
  if (percent !== 100 && vocabViewed && grammarViewed && quizScore < 80 && examAvailable) {
    resumeStep = "exam";
  } else if (percent !== 100 && vocabViewed && !grammarViewed && grammarAvailable) {
    resumeStep = "grammar";
  }
  const readAction = /* @__PURE__ */ jsxRuntimeExports.jsx(V5Button, { variant: "primary", onClick: () => resumeStep ? onSelect(currentNumber, resumeStep) : onSelect(currentNumber), children: percent === 0 ? "Bắt đầu bài học" : percent === 100 ? "Ôn lại bài" : "Tiếp tục bài học" });
  const previousNode = previous && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "v5-course-node v5-course-node--compact", onClick: () => onSelect(previous.l), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 14, "aria-hidden": "true" }),
      " Đã học · Bài ",
      previous.l
    ] }),
    previous.t && /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { lang: "ja", children: previous.t })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "v5-course-path", "aria-labelledby": titleId, "data-has-arcade": Boolean(renderCurrentActions) || void 0, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "v5-course-path__header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: titleId, children: "Bài học hiện tại" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "v5-course-path__count", children: [
        complete,
        "/",
        lessons.length,
        " hoàn thành"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-course-path__line", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "v5-course-node v5-course-node--current", "aria-current": "step", children: [
        renderCurrentActions == null ? void 0 : renderCurrentActions({ lessonId: currentNumber, readAction }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-course-node__lead", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-course-node__meta", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Bài ",
              currentNumber
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              percent,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { lang: current.t ? "ja" : void 0, children: current.t || `Bài ${currentNumber}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: current.vi || current.desc || "Tiếp tục theo lộ trình Minna no Nihongo." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-course-node__progress-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-course-progress", role: "progressbar", "aria-label": "Tiến độ bài học", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": percent, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${percent}%` } }) }),
            !renderCurrentActions && readAction
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "v5-course-node__details", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Nội dung và tiến độ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-course-node__facts", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              ((_c = data.vocab) == null ? void 0 : _c.length) || 0,
              " từ"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              ((_d = data.grammarItems) == null ? void 0 : _d.length) || 0,
              " mẫu câu"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "v5-course-checklist", "aria-label": "Điều kiện hoàn thành", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-done": Boolean(currentProgress == null ? void 0 : currentProgress.vocabViewed), children: "Từ vựng" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-done": Boolean(currentProgress == null ? void 0 : currentProgress.grammarViewed), children: "Ngữ pháp" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-done": Number(currentProgress == null ? void 0 : currentProgress.quizScore) >= 80, children: "Kiểm tra đạt 80%" })
          ] })
        ] })
      ] }),
      (previous || next) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-course-path__neighbors", children: [
        previousNode,
        next && (percent === 100 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "v5-course-node v5-course-node--compact", onClick: () => onSelect(next.l), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Tiếp theo · Bài ",
            next.l,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, "aria-hidden": "true" })
          ] }),
          next.t && /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { lang: "ja", children: next.t })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "v5-course-node v5-course-node--compact v5-course-node--preview", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Xem trước · Bài ",
            next.l
          ] }),
          next.t && /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { lang: "ja", children: next.t }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Hoàn thành bài hiện tại để mở." })
        ] }))
      ] })
    ] })
  ] });
}
const POPULAR = ["て-form", "旅行", "～ながら", "食べる"];
const STORAGE_KEY = "n4-learn-searches";
function text(value) {
  return String(value || "").trim();
}
function searchable(values) {
  return values.map(text).filter(Boolean).join(" ").toLocaleLowerCase("vi");
}
function buildLearnSearchIndex({ minnaLessons = [], minna = {}, vocab = [], kanji = [], grammar = [] }) {
  const rows = [];
  minnaLessons.forEach((lesson) => {
    const data = minna[String(lesson.l)] || {};
    const title = `Bài ${lesson.l} · ${lesson.t || ""}`;
    rows.push({ type: "minna", section: String(lesson.l), category: "Minna", title, subtitle: lesson.vi || lesson.desc || "", haystack: searchable([title, lesson.vi, lesson.desc, ...(data.vocab || []).flatMap((item) => [item.word, item.reading, item.romaji, item.meaning]), ...(data.grammarItems || []).flatMap((item) => [item.title, item.pattern, item.purpose, item.meaning])]) });
  });
  const addSections = (type, category, sections, itemFields) => sections.forEach((section, index) => {
    var _a;
    const items = section.entries || section.patterns || section.items || [];
    rows.push({ type, section: String((_a = section.id) != null ? _a : index + 1), category, title: section.name || section.title || `${category} ${index + 1}`, subtitle: `${items.length} mục`, haystack: searchable([section.name, section.title, section.tags, ...items.flatMap(itemFields)]) });
  });
  addSections("vocab", "Từ vựng", vocab, (item) => [item.word, item.kanji, item.japanese, item.reading, item.romaji, item.meaning, item.vietnamese, item.tags]);
  addSections("kanji", "Kanji", kanji, (item) => [item.kanji, item.title, item.meaning, item.on, item.kun, item.tags]);
  addSections("grammar", "Ngữ pháp", grammar, (item) => [item.title, item.pattern, item.structure, item.meaning, item.usage, item.content, item.tags]);
  return rows;
}
function LearnCommandSearch({ sources, onOpen }) {
  const rootRef = reactExports.useRef(null);
  const inputRef = reactExports.useRef(null);
  const listId = reactExports.useId();
  const index = reactExports.useMemo(() => buildLearnSearchIndex(sources), [sources]);
  const [query, setQuery] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const [active, setActive] = reactExports.useState(0);
  const [online, setOnline] = reactExports.useState(() => typeof navigator === "undefined" || navigator.onLine);
  const [recent, setRecent] = reactExports.useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (e) {
      return [];
    }
  });
  const normalized = query.trim().toLocaleLowerCase("vi");
  const results = reactExports.useMemo(() => normalized ? index.filter((row) => row.haystack.includes(normalized)).slice(0, 8) : [], [index, normalized]);
  const options = normalized ? results : [...recent, ...POPULAR.filter((item) => !recent.includes(item))].slice(0, 6).map((item) => ({ suggestion: item, title: item, category: recent.includes(item) ? "Gần đây" : "Gợi ý" }));
  reactExports.useEffect(() => {
    const close = (event) => {
      var _a;
      if (!((_a = rootRef.current) == null ? void 0 : _a.contains(event.target))) setOpen(false);
    };
    const updateOnline = () => setOnline(navigator.onLine);
    document.addEventListener("pointerdown", close);
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);
  reactExports.useEffect(() => setActive(0), [query]);
  const remember = (value) => {
    const next = [value, ...recent.filter((item) => item !== value)].slice(0, 5);
    setRecent(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
    }
  };
  const choose = (option) => {
    var _a;
    if (option.suggestion) {
      setQuery(option.suggestion);
      setOpen(true);
      (_a = inputRef.current) == null ? void 0 : _a.focus();
      return;
    }
    remember(query.trim() || option.title);
    setOpen(false);
    onOpen(option);
  };
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(0);
        return;
      }
      setActive((value) => Math.min(value + 1, Math.max(0, options.length - 1)));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(0, value - 1));
    }
    if (event.key === "Enter" && open && options[active]) {
      event.preventDefault();
      choose(options[active]);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-learn-search", ref: rootRef, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: `${listId}-input`, className: "v5-sr-only v6-sr-only", children: "Tìm nội dung học" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-learn-search__field", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 18, "aria-hidden": "true" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `${listId}-input`, ref: inputRef, role: "combobox", type: "search", value: query, placeholder: "Tìm bài, từ vựng, Kanji…", autoComplete: "off", "aria-expanded": open, "aria-controls": listId, "aria-autocomplete": "list", "aria-activedescendant": open && options[active] ? `${listId}-${active}` : void 0, onFocus: () => setOpen(true), onClick: () => {
        if (!open) setOpen(true);
      }, onChange: (event) => {
        setQuery(event.target.value);
        setOpen(true);
      }, onKeyDown: handleKeyDown }),
      query && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
        var _a;
        setQuery("");
        (_a = inputRef.current) == null ? void 0 : _a.focus();
      }, "aria-label": "Xóa tìm kiếm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 17, "aria-hidden": "true" }) })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-learn-search__menu", id: listId, role: "listbox", "aria-label": "Kết quả tìm kiếm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: normalized ? `${results.length} kết quả` : "Tìm gần đây và gợi ý" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: online ? "" : "is-offline", children: online ? "Dữ liệu trên thiết bị" : "Ngoại tuyến · vẫn tìm được" })
      ] }),
      options.length ? options.map((option, indexValue) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { id: `${listId}-${indexValue}`, type: "button", role: "option", "aria-selected": active === indexValue, onPointerMove: () => setActive(indexValue), onClick: () => choose(option), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { lang: option.type === "kanji" ? "ja" : void 0, children: option.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: option.subtitle || "Nhấn Enter để tìm" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: option.category })
      ] }, `${option.type || "suggestion"}-${option.section || option.title}`)) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "v5-learn-search__empty", children: "Không tìm thấy nội dung phù hợp. Thử từ khóa ngắn hơn." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { children: "↑↓ chọn · Enter mở · Esc đóng" })
    ] })
  ] });
}
function itemsFor(type, section) {
  if (type === "grammar") return section.patterns || section.items || section.entries || [];
  return section.entries || [];
}
function keyFor(type, item) {
  if (type === "kanji") return makeKanjiKey(item.kanji);
  if (type === "grammar") return makeGrammarKey(getGrammarLabel(item));
  return makeVocabKey(getVocabLabel(item));
}
function readerKey$1(type, section) {
  var _a, _b, _c, _d;
  return `reader:${type}:${(_d = (_c = (_b = (_a = section == null ? void 0 : section.id) != null ? _a : section == null ? void 0 : section.l) != null ? _b : section == null ? void 0 : section.name) != null ? _c : section == null ? void 0 : section.title) != null ? _d : "item"}`;
}
function keysForSection(type, section, minna) {
  if (type === "minna") {
    const data = minna[String(section.l)] || {};
    return [
      ...(data.vocab || []).map((item) => makeVocabKey(getVocabLabel(item))),
      ...(data.grammarItems || []).map((item) => makeGrammarKey(getGrammarLabel(item)))
    ].filter(Boolean);
  }
  return itemsFor(type, section).map((item) => keyFor(type, item)).filter(Boolean);
}
function qualifies(type, section, filter, bookmarks, srs, now, minna) {
  if (filter === "all") return true;
  const keys = keysForSection(type, section, minna);
  if (filter === "saved") return Boolean(bookmarks[readerKey$1(type, section)]) || keys.some((key) => bookmarks[key]);
  if (filter === "due") return keys.some((key) => {
    var _a;
    return srs[key] && Number((_a = srs[key].dueAt) != null ? _a : srs[key].nextReview) <= now;
  });
  if (filter === "weak") return keys.some((key) => srs[key] && getSrsLevel(srs[key]) <= 2);
  return true;
}
function ContentIndex({ type, title = "Mục lục", sections = [], minna = {}, filter = "all", filters, onSelect, selectedId }) {
  const bookmarks = useLearningStore((state) => state.bookmarks);
  const srs = useLearningStore((state) => state.srs);
  const lessonProgress = useLearningStore((state) => state.lessonProgress);
  const now = Date.now();
  const visible = sections.filter((section) => qualifies(type, section, filter, bookmarks, srs, now, minna));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-content-index", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        visible.length,
        " ",
        type === "minna" ? "bài" : "phần"
      ] })
    ] }),
    filters,
    visible.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { children: visible.map((section, index) => {
      var _a;
      const id = String(type === "minna" ? section.l : (_a = section.id) != null ? _a : index + 1);
      const isLesson = type === "minna";
      const sectionTitle = isLesson ? section.t : section.name || section.title || `Phần ${index + 1}`;
      const status = isLesson ? `${lessonCompletion(lessonProgress[id])}% hoàn thành` : `${itemsFor(type, section).length} mục`;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "aria-current": String(selectedId) === id ? "true" : void 0, onClick: () => onSelect(id), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "v5-content-index__row-copy", children: [
          isLesson && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "v5-content-index__lesson", children: [
            "Bài ",
            id
          ] }),
          sectionTitle && /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { lang: isLesson ? "ja" : void 0, children: sectionTitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18, "aria-hidden": "true" })
      ] }) }, id);
    }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-content-index__empty", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Không có mục phù hợp" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: filter === "weak" ? "Không có phần nào chứa mục ở mức ghi nhớ thấp (SRS 0–2). Hãy chọn “Tất cả” để xem toàn bộ thư viện." : "Bộ lọc đang dùng dữ liệu đã lưu và lịch SRS thật. Hãy chọn “Tất cả” để xem toàn bộ thư viện." })
    ] })
  ] });
}
const aQuietPark = "" + new URL("a-quiet-park-tp28cAgH.webp", import.meta.url).href;
const breadJustBaked = "" + new URL("bread-just-baked-eDuoF1TP.webp", import.meta.url).href;
const cakeMyMotherMade = "" + new URL("cake-my-mother-made-B1v80bJ3.webp", import.meta.url).href;
const callWhenYouArrive = "" + new URL("call-when-you-arrive-CWYlrdRs.webp", import.meta.url).href;
const canPlayTheGuitar = "" + new URL("can-play-the-guitar-DjrpRXgq.webp", import.meta.url).href;
const casualSchoolQuestion = "" + new URL("casual-school-question-BHBLwykg.webp", import.meta.url).href;
const catUnderTheDesk = "" + new URL("cat-under-the-desk-CAN1cKXT.webp", import.meta.url).href;
const checkingWeather = "" + new URL("checking-weather-BBkz8nRc.webp", import.meta.url).href;
const cookWithMusic = "" + new URL("cook-with-music-CwW62eVn.webp", import.meta.url).href;
const dailyJapaneseJournal = "" + new URL("daily-japanese-journal-DAr0vwkg.webp", import.meta.url).href;
const easyToCut = "" + new URL("easy-to-cut-DqjNcXyN.webp", import.meta.url).href;
const eatLunchInThePark = "" + new URL("eat-lunch-in-the-park-DWytAYab.webp", import.meta.url).href;
const firstIntroduction = "" + new URL("first-introduction-DbMBs39H.webp", import.meta.url).href;
const followInstructions = "" + new URL("follow-instructions-BmUn1NBQ.webp", import.meta.url).href;
const giveAFriendFlowers = "" + new URL("give-a-friend-flowers-De52kvJ7.webp", import.meta.url).href;
const iThinkThePaintingIsBeautiful = "" + new URL("i-think-the-painting-is-beautiful-Ci2GdL9_.webp", import.meta.url).href;
const lastNightFireworks = "" + new URL("last-night-fireworks-Bf5QOhSD.webp", import.meta.url).href;
const libraryCardWhenGoingToLibrary = "" + new URL("library-card-when-going-to-library-CjB0UQhE.webp", import.meta.url).href;
const libraryGrammarBuyBreadOnOurWay = "" + new URL("library-grammar-buy-bread-on-our-way-BQO3Phl7.webp", import.meta.url).href;
const libraryGrammarCatStoleFish = "" + new URL("library-grammar-cat-stole-fish-CiNf0RAh.webp", import.meta.url).href;
const libraryGrammarCheckTheWindowLatch = "" + new URL("library-grammar-check-the-window-latch-BX67-Dp-.webp", import.meta.url).href;
const libraryGrammarChoosingTheStairs = "" + new URL("library-grammar-choosing-the-stairs-87bDRzAj.webp", import.meta.url).href;
const libraryGrammarFellAsleepWithLightOn = "" + new URL("library-grammar-fell-asleep-with-light-on-l3qV3bLz.webp", import.meta.url).href;
const libraryGrammarFinishedWritingALetter = "" + new URL("library-grammar-finished-writing-a-letter-DyoCkyD_.webp", import.meta.url).href;
const libraryGrammarFoldingPaperByExample = "" + new URL("library-grammar-folding-paper-by-example-ClZ64Znn.webp", import.meta.url).href;
const libraryGrammarKnitScarfForSister = "" + new URL("library-grammar-knit-scarf-for-sister-ByANfKTB.webp", import.meta.url).href;
const libraryGrammarPoliteAfternoonVisit = "" + new URL("library-grammar-polite-afternoon-visit-Bf93-r3k.webp", import.meta.url).href;
const libraryGrammarSaidTheCakeWasGood = "" + new URL("library-grammar-said-the-cake-was-good-DnmGllwF.webp", import.meta.url).href;
const libraryGrammarStudyForStudyAbroad = "" + new URL("library-grammar-study-for-study-abroad-DiuDGAtW.webp", import.meta.url).href;
const libraryGrammarWalkAfterRain = "" + new URL("library-grammar-walk-after-rain-DL6ejW4x.webp", import.meta.url).href;
const libraryGrammarWantsToAdoptPuppy = "" + new URL("library-grammar-wants-to-adopt-puppy-BjtbWxaM.webp", import.meta.url).href;
const libraryKanjiAnswerInClass = "" + new URL("library-kanji-answer-in-class-W2fZkjzJ.webp", import.meta.url).href;
const libraryKanjiBoatUnderBridge = "" + new URL("library-kanji-boat-under-bridge-B73xU-V5.webp", import.meta.url).href;
const libraryKanjiBorrowingBookFromFriend = "" + new URL("library-kanji-borrowing-book-from-friend-CI_vnSsk.webp", import.meta.url).href;
const libraryKanjiChildrenPlayingInPark = "" + new URL("library-kanji-children-playing-in-park-BkmRqYjX.webp", import.meta.url).href;
const libraryKanjiCoolBreezeThroughWindow = "" + new URL("library-kanji-cool-breeze-through-window-Bnm293Kn.webp", import.meta.url).href;
const libraryKanjiDecidingTripDate = "" + new URL("library-kanji-deciding-trip-date-B7tHFt4R.webp", import.meta.url).href;
const libraryKanjiFactoryWorker = "" + new URL("library-kanji-factory-worker-BpCcPKmu.webp", import.meta.url).href;
const libraryKanjiMakingBreakfast = "" + new URL("library-kanji-making-breakfast-C8ZLYz24.webp", import.meta.url).href;
const libraryKanjiNewTownBuilding = "" + new URL("library-kanji-new-town-building-BrCQ3lm3.webp", import.meta.url).href;
const libraryKanjiPuttingOnSunhat = "" + new URL("library-kanji-putting-on-sunhat-CtcPAy6J.webp", import.meta.url).href;
const libraryKanjiRehearsingPresentation = "" + new URL("library-kanji-rehearsing-presentation-BXsnySs9.webp", import.meta.url).href;
const libraryKanjiSettingEveningSun = "" + new URL("library-kanji-setting-evening-sun-fQ1e69TT.webp", import.meta.url).href;
const libraryKanjiVoiceFromNextRoom = "" + new URL("library-kanji-voice-from-next-room-DkpalJ4l.webp", import.meta.url).href;
const libraryKanjiWalkDogInstead = "" + new URL("library-kanji-walk-dog-instead-D5Fuf_-y.webp", import.meta.url).href;
const libraryN5GrammarChairByWindow = "" + new URL("library-n5-grammar-chair-by-window-DPEOVwky.webp", import.meta.url).href;
const libraryN5GrammarColdSoWearACoat = "" + new URL("library-n5-grammar-cold-so-wear-a-coat-ezUyS8Eg.webp", import.meta.url).href;
const libraryN5GrammarCompareRedAndBlueBags = "" + new URL("library-n5-grammar-compare-red-and-blue-bags-KLqImI6F.webp", import.meta.url).href;
const libraryN5GrammarGoingToFish = "" + new URL("library-n5-grammar-going-to-fish-DQoh7C7g.webp", import.meta.url).href;
const libraryN5GrammarInvitationToTea = "" + new URL("library-n5-grammar-invitation-to-tea-DG3v71xK.webp", import.meta.url).href;
const libraryN5GrammarSwamYesterday = "" + new URL("library-n5-grammar-swam-yesterday-DYAmNbx1.webp", import.meta.url).href;
const libraryN5KanjiAppleHalves = "" + new URL("library-n5-kanji-apple-halves-Mu73y6SC.webp", import.meta.url).href;
const libraryN5KanjiDogOutside = "" + new URL("library-n5-kanji-dog-outside-DURWZp29.webp", import.meta.url).href;
const libraryN5KanjiHeavyBag = "" + new URL("library-n5-kanji-heavy-bag-BIA2VGjl.webp", import.meta.url).href;
const libraryN5KanjiWaterTheFlowers = "" + new URL("library-n5-kanji-water-the-flowers-CmZcNKld.webp", import.meta.url).href;
const libraryVocabCountingFive = "" + new URL("library-vocab-counting-five-BUhqW10_.webp", import.meta.url).href;
const libraryVocabDinnerReservation = "" + new URL("library-vocab-dinner-reservation-hyy4Xxt6.webp", import.meta.url).href;
const libraryVocabDoorOpensAndCloseIt = "" + new URL("library-vocab-door-opens-and-close-it-Bi2UTTPA.webp", import.meta.url).href;
const libraryVocabDroppedApple = "" + new URL("library-vocab-dropped-apple-qaoiH25x.webp", import.meta.url).href;
const libraryVocabEveningDogWalk = "" + new URL("library-vocab-evening-dog-walk-BvQWZvuA.webp", import.meta.url).href;
const libraryVocabFinallyFinished = "" + new URL("library-vocab-finally-finished-TWIws1hU.webp", import.meta.url).href;
const libraryVocabGrandmotherGardening = "" + new URL("library-vocab-grandmother-gardening-DtdJ5Zhw.webp", import.meta.url).href;
const libraryVocabHappyWithGift = "" + new URL("library-vocab-happy-with-gift-CQgaAMXK.webp", import.meta.url).href;
const libraryVocabKindStranger = "" + new URL("library-vocab-kind-stranger-CZV9Z4wa.webp", import.meta.url).href;
const libraryVocabKitchenLocation = "" + new URL("library-vocab-kitchen-location-B5gwNFdu.webp", import.meta.url).href;
const libraryVocabListeningInClass = "" + new URL("library-vocab-listening-in-class-DTFRroUw.webp", import.meta.url).href;
const libraryVocabMailingAParcel = "" + new URL("library-vocab-mailing-a-parcel-AVfag0Tt.webp", import.meta.url).href;
const libraryVocabMooredInHarbor = "" + new URL("library-vocab-moored-in-harbor-C810hxB5.webp", import.meta.url).href;
const libraryVocabMountainHiking = "" + new URL("library-vocab-mountain-hiking-BvaiTkw6.webp", import.meta.url).href;
const libraryVocabRainSoRead = "" + new URL("library-vocab-rain-so-read-CZbhRM7E.webp", import.meta.url).href;
const libraryVocabSoreShoulder = "" + new URL("library-vocab-sore-shoulder-3nIlWSIw.webp", import.meta.url).href;
const libraryVocabSummerFestival = "" + new URL("library-vocab-summer-festival-DEbxZ_vx.webp", import.meta.url).href;
const libraryVocabTwoBooksCounter = "" + new URL("library-vocab-two-books-counter-MoKFYEt4.webp", import.meta.url).href;
const libraryVocabViolinPractice = "" + new URL("library-vocab-violin-practice-BAg0J7ch.webp", import.meta.url).href;
const libraryVocabVisitingAHome = "" + new URL("library-vocab-visiting-a-home-Dc5twE2k.webp", import.meta.url).href;
const libraryVocabWhichCap = "" + new URL("library-vocab-which-cap-wRlHowZp.webp", import.meta.url).href;
const libraryVocabWhiteSocks = "" + new URL("library-vocab-white-socks-B0738_lT.webp", import.meta.url).href;
const likingMusic = "" + new URL("liking-music-_gMP7JZy.webp", import.meta.url).href;
const looksDelicious = "" + new URL("looks-delicious-DLdE0NOk.webp", import.meta.url).href;
const mayITakeAPhoto = "" + new URL("may-i-take-a-photo-BpBjpPTL.webp", import.meta.url).href;
const morningRunningPlan = "" + new URL("morning-running-plan-DX-FesNF.webp", import.meta.url).href;
const neighborLendsUmbrella = "" + new URL("neighbor-lends-umbrella-Dctt6GY2.webp", import.meta.url).href;
const noSwimming = "" + new URL("no-swimming-B-lKLngO.webp", import.meta.url).href;
const offerToCarryLuggage = "" + new URL("offer-to-carry-luggage-BP3BpMIX.webp", import.meta.url).href;
const packInAdvance = "" + new URL("pack-in-advance-BO2xyCcw.webp", import.meta.url).href;
const photographingFlowers = "" + new URL("photographing-flowers-DOTBf_dh.webp", import.meta.url).href;
const picnicIfFine = "" + new URL("picnic-if-fine-CgGUu7sz.webp", import.meta.url).href;
const pleaseDoNotEatHere = "" + new URL("please-do-not-eat-here-CZLLxozd.webp", import.meta.url).href;
const praisedForEssay = "" + new URL("praised-for-essay-DwJodftj.webp", import.meta.url).href;
const rainForecast = "" + new URL("rain-forecast-_uDpJaqI.webp", import.meta.url).href;
const rainIndoorPractice = "" + new URL("rain-indoor-practice-CoO4vxf5.webp", import.meta.url).href;
const readingAndWalkingOnSunday = "" + new URL("reading-and-walking-on-sunday-CtZ_yixj.webp", import.meta.url).href;
const receptionOverThere = "" + new URL("reception-over-there-LueQ3HlC.webp", import.meta.url).href;
const rentABicycle = "" + new URL("rent-a-bicycle-FjcNcMa5.webp", import.meta.url).href;
const savingForTrip = "" + new URL("saving-for-trip-DVW2CInL.webp", import.meta.url).href;
const snowOnRadio = "" + new URL("snow-on-radio-sCL1gkRO.webp", import.meta.url).href;
const stationCover = "" + new URL("station-cover-UEQdlHhu.webp", import.meta.url).href;
const stationGrammar = "" + new URL("station-grammar-DBoVSlCE.webp", import.meta.url).href;
const stationKanji = "" + new URL("station-kanji-DbaPSQUN.webp", import.meta.url).href;
const teacherHasWindowOpened = "" + new URL("teacher-has-window-opened-BsfdanQ4.webp", import.meta.url).href;
const teacherReadsNewspaper = "" + new URL("teacher-reads-newspaper-Dp8XMz7I.webp", import.meta.url).href;
const teachingMySisterKanji = "" + new URL("teaching-my-sister-kanji-BA-zfFgJ.webp", import.meta.url).href;
const thisIsMyDictionary = "" + new URL("this-is-my-dictionary-BFOghEsW.webp", import.meta.url).href;
const threeApplesAtTheMarket = "" + new URL("three-apples-at-the-market-CX9-sVqc.webp", import.meta.url).href;
const ticketVocab = "" + new URL("ticket-vocab-DrBb2eXx.webp", import.meta.url).href;
const trainDelayLateClass = "" + new URL("train-delay-late-class-DfbDKKq0.webp", import.meta.url).href;
const umbrellaLeftBehind = "" + new URL("umbrella-left-behind-Bx6Q5Qxn.webp", import.meta.url).href;
const wakeUpInTheMorning = "" + new URL("wake-up-in-the-morning-Cd2ociNy.webp", import.meta.url).href;
const wantANewBicycle = "" + new URL("want-a-new-bicycle-Dtx0LMca.webp", import.meta.url).href;
const wetCommuter = "" + new URL("wet-commuter-CiBkfa5w.webp", import.meta.url).href;
const writeYourName = "" + new URL("write-your-name-D3mnz9_o.webp", import.meta.url).href;
function illustration(src, alt, ja, vi, hiragana, width = 900, height = 600) {
  return { src, alt, ja, vi, hiragana, width, height };
}
const station = illustration(
  stationCover,
  "Một hành khách đi về phía ga, nơi có đoàn tàu xanh đang đợi.",
  "電車で学校へ行きます。",
  "Tôi đi đến trường bằng tàu điện.",
  "でんしゃでがっこうへいきます。"
);
const ticket = illustration(
  ticketVocab,
  "Một bàn tay cầm tấm vé giấy màu xanh nhạt.",
  "駅で切符を買います。",
  "Tôi mua vé ở ga.",
  "えきできっぷをかいます。",
  560,
  560
);
const stationSequence = illustration(
  stationGrammar,
  "Hai cảnh liên tiếp: một hành khách lấy vé ở máy bán vé rồi bước lên tàu.",
  "切符を買ってから、電車に乗ります。",
  "Sau khi mua vé, tôi lên tàu.",
  "きっぷをかってから、でんしゃにのります。",
  900,
  450
);
const stationCharacter = illustration(
  stationKanji,
  "Qua cổng soát vé của nhà ga có thể nhìn thấy một đoàn tàu.",
  "駅・駅前",
  "Ga tàu · Khu vực trước ga.",
  "えき・えきまえ",
  560,
  560
);
const bicycle = illustration(
  rentABicycle,
  "Một khách chỉ về phía những chiếc xe đạp bên cạnh quầy cho thuê.",
  "ここでは自転車が借りられます。",
  "Ở đây có thể thuê xe đạp.",
  "ここではじてんしゃがかりられます。"
);
const cooking = illustration(
  cookWithMusic,
  "Một người đeo tai nghe trong lúc đảo rau trong chảo.",
  "音楽を聞きながら、料理をします。",
  "Tôi vừa nghe nhạc vừa nấu ăn.",
  "おんがくをききながら、りょうりをします。"
);
const umbrella = illustration(
  umbrellaLeftBehind,
  "Một chiếc ô đỏ còn trên ghế khi hành khách bước xuống tàu.",
  "電車に傘を忘れてしまいました。",
  "Tôi lỡ để quên ô trên tàu.",
  "でんしゃにかさをわすれてしまいました。"
);
const packing = illustration(
  packInAdvance,
  "Một người cất vé vào túi cạnh chiếc va li đang mở.",
  "明日のために、切符をかばんに入れておきます。",
  "Tôi cất sẵn vé vào túi để mai dùng.",
  "あしたのために、きっぷをかばんにいれておきます。"
);
const rain = illustration(
  rainForecast,
  "Một người cầm ô bên cửa, nhìn những đám mây đen ngoài phố.",
  "夕方は雨が降るでしょう。",
  "Có lẽ chiều tối trời sẽ mưa.",
  "ゆうがたはあめがふるでしょう。"
);
const shelf = illustration(
  followInstructions,
  "Một người xem bản hướng dẫn bên cạnh chiếc kệ gỗ đang lắp.",
  "説明書のとおりに、棚を組み立てます。",
  "Tôi lắp kệ theo tờ hướng dẫn.",
  "せつめいしょのとおりに、たなをくみたてます。"
);
const udon = illustration(
  looksDelicious,
  "Một tô udon nóng có tempura và hành lá.",
  "このうどんはおいしそうです。",
  "Tô udon này trông ngon quá.",
  "このうどんはおいしそうです。"
);
const knife = illustration(
  easyToCut,
  "Một người dùng dao bếp thái cà chua thành lát mỏng.",
  "この包丁なら、トマトが切りやすいです。",
  "Dùng con dao bếp này thì thái cà chua dễ hơn.",
  "このほうちょうなら、とまとがきりやすいです。"
);
const illustrations = /* @__PURE__ */ new Map([
  ["minna:1", illustration(
    firstIntroduction,
    "Một học viên đặt tay lên ngực khi tự giới thiệu trước lớp.",
    "わたしは学生です。",
    "Tôi là sinh viên.",
    "わたしはがくせいです。"
  )],
  ["minna:2", illustration(
    thisIsMyDictionary,
    "Một người cầm cuốn từ điển bìa xanh ngay trước mặt để cho bạn xem.",
    "これはわたしの辞書です。",
    "Đây là từ điển của tôi.",
    "これはわたしのじしょです。"
  )],
  ["minna:3", illustration(
    receptionOverThere,
    "Một người chỉ về quầy có nhân viên ngồi ở phía xa trong sảnh.",
    "受付はあそこです。",
    "Quầy lễ tân ở đằng kia.",
    "うけつけはあそこです。"
  )],
  ["minna:4", illustration(
    wakeUpInTheMorning,
    "Một người vừa ngồi dậy và vươn vai bên cửa sổ đón nắng sớm.",
    "毎朝、七時に起きます。",
    "Tôi thức dậy lúc bảy giờ mỗi sáng.",
    "まいあさ、しちじにおきます。"
  )],
  ["minna:5", station],
  ["minna:6", illustration(
    eatLunchInThePark,
    "Một người dùng đũa ăn cơm hộp trên ghế dài trong công viên.",
    "公園でお弁当を食べます。",
    "Tôi ăn cơm hộp ở công viên.",
    "こうえんでおべんとうをたべます。"
  )],
  ["minna:7", illustration(
    giveAFriendFlowers,
    "Một người trao bó hoa nhỏ cho bạn trên đường.",
    "友達に花をあげます。",
    "Tôi tặng hoa cho bạn.",
    "ともだちにはなをあげます。"
  )],
  ["minna:8", illustration(
    aQuietPark,
    "Một ghế dài trống cạnh mặt hồ phẳng lặng trong công viên.",
    "この公園は静かです。",
    "Công viên này yên tĩnh.",
    "このこうえんはしずかです。"
  )],
  ["minna:9", illustration(
    likingMusic,
    "Một người mỉm cười nghe nhạc bằng tai nghe cạnh máy đĩa than.",
    "わたしは音楽が好きです。",
    "Tôi thích âm nhạc.",
    "わたしはおんがくがすきです。"
  )],
  ["minna:10", illustration(
    catUnderTheDesk,
    "Một con mèo nằm cuộn mình dưới chiếc bàn học bằng gỗ.",
    "机の下に猫がいます。",
    "Có một con mèo dưới bàn.",
    "つくえのしたにねこがいます。"
  )],
  ["minna:11", illustration(
    threeApplesAtTheMarket,
    "Ba quả táo đỏ nằm trên khay tại quầy bán hàng.",
    "りんごを三つ買います。",
    "Tôi mua ba quả táo.",
    "りんごをみっつかいます。"
  )],
  ["minna:12", illustration(
    lastNightFireworks,
    "Hai người đứng bên bờ sông ngắm pháo hoa nở trên trời.",
    "きのうの花火はきれいでした。",
    "Pháo hoa hôm qua đẹp lắm.",
    "きのうのはなびはきれいでした。"
  )],
  ["minna:13", illustration(
    wantANewBicycle,
    "Một người dừng trước cửa kính và chăm chú nhìn chiếc xe đạp mới.",
    "新しい自転車がほしいです。",
    "Tôi muốn có một chiếc xe đạp mới.",
    "あたらしいじてんしゃがほしいです。"
  )],
  ["minna:14", illustration(
    writeYourName,
    "Nhân viên chỉ vào một dòng trống trên tờ giấy và đưa bút cho khách.",
    "この紙に名前を書いてください。",
    "Xin hãy viết tên vào tờ giấy này.",
    "このかみになまえをかいてください。"
  )],
  ["minna:15", illustration(
    mayITakeAPhoto,
    "Một khách cầm máy ảnh ở ngang ngực và hỏi nhân viên cạnh khu trưng bày.",
    "ここで写真を撮ってもいいですか。",
    "Tôi chụp ảnh ở đây được không?",
    "ここでしゃしんをとってもいいですか。"
  )],
  ["minna:16", stationSequence],
  ["minna:17", illustration(
    pleaseDoNotEatHere,
    "Trong thư viện, thủ thư nhẹ nhàng ra hiệu khi khách lấy cơm nắm ra.",
    "ここで食べないでください。",
    "Xin đừng ăn ở đây.",
    "ここでたべないでください。"
  )],
  ["minna:18", illustration(
    canPlayTheGuitar,
    "Một người ngồi và chơi đàn ghi-ta trong góc phòng.",
    "わたしはギターを弾くことができます。",
    "Tôi biết chơi guitar.",
    "わたしはぎたーをひくことができます。"
  )],
  ["minna:19", illustration(
    readingAndWalkingOnSunday,
    "Hai cảnh cùng một người đọc sách trên ghế công viên và đi dạo trên lối nhỏ.",
    "日曜日は、本を読んだり、散歩したりします。",
    "Chủ nhật tôi thường đọc sách, đi dạo và làm những việc khác.",
    "にちようびは、ほんをよんだり、さんぽしたりします。"
  )],
  ["minna:20", illustration(
    casualSchoolQuestion,
    "Hai bạn học đeo cặp đứng trò chuyện thoải mái trước cổng trường.",
    "明日、学校に行く？",
    "Mai cậu có đi học không?",
    "あした、がっこうにいく？"
  )],
  ["minna:21", illustration(
    iThinkThePaintingIsBeautiful,
    "Hai người đứng trước tranh phong cảnh, một người nhẹ tay chỉ về phía tranh.",
    "この絵はきれいだと思います。",
    "Tôi nghĩ bức tranh này đẹp.",
    "このえはきれいだとおもいます。"
  )],
  ["minna:22", illustration(
    cakeMyMotherMade,
    "Một người mẹ đặt chiếc bánh tự làm lên bàn để con giới thiệu với khách.",
    "これは母が作ったケーキです。",
    "Đây là chiếc bánh do mẹ tôi làm.",
    "これはははがつくったけーきです。"
  )],
  ["minna:23", illustration(
    libraryCardWhenGoingToLibrary,
    "Một người lấy thẻ ra khỏi túi khi đi về phía cửa thư viện.",
    "図書館へ行くとき、カードを持っていきます。",
    "Khi đến thư viện, tôi mang theo thẻ.",
    "としょかんへいくとき、かーどをもっていきます。"
  )],
  ["minna:24", illustration(
    teachingMySisterKanji,
    "Một người hướng dẫn em gái viết vào vở.",
    "妹に漢字を教えてあげました。",
    "Tôi đã dạy kanji cho em gái.",
    "いもうとにかんじをおしえてあげました。"
  )],
  ["minna:25", illustration(
    callWhenYouArrive,
    "Một người gọi điện ngay khi tới cửa ga tàu.",
    "駅に着いたら、電話してください。",
    "Khi đến ga, hãy gọi điện nhé.",
    "えきについたら、でんわしてください。"
  )],
  ["minna:26", illustration(
    wetCommuter,
    "Một người với vai áo ướt đứng nói chuyện với bạn ở cửa quán.",
    "傘を持ってこなかったんです。",
    "Tại tôi không mang ô theo.",
    "かさをもってこなかったんです。"
  )],
  ["minna:27", bicycle],
  ["minna:28", cooking],
  ["minna:29", umbrella],
  ["minna:30", packing],
  ["minna:31", illustration(
    morningRunningPlan,
    "Một người buộc dây giày và nhìn về phía đường chạy ven sông.",
    "来月から、毎朝ここで走ろうと思っています。",
    "Tôi định từ tháng sau sẽ chạy ở đây mỗi sáng.",
    "らいげつから、まいあさここではしろうとおもっています。"
  )],
  ["minna:32", rain],
  ["minna:33", illustration(
    noSwimming,
    "Một người chỉ vào biển có hình người bơi bị gạch chéo bên bờ sông.",
    "ここで泳ぐな。",
    "Cấm bơi ở đây.",
    "ここでおよぐな。"
  )],
  ["minna:34", shelf],
  ["minna:35", illustration(
    picnicIfFine,
    "Một người mở hộp cơm gần bàn ngoài trời khi nắng bắt đầu ló qua mây.",
    "天気がよければ、外でお弁当を食べます。",
    "Nếu thời tiết đẹp, chúng tôi sẽ ăn cơm hộp ngoài trời.",
    "てんきがよければ、そとでおべんとうをたべます。"
  )],
  ["minna:36", illustration(
    dailyJapaneseJournal,
    "Một người ngồi viết nhật ký trong cuốn sổ nhỏ trên bàn học.",
    "毎日、日本語で日記を書くようにしています。",
    "Tôi cố gắng viết nhật ký bằng tiếng Nhật mỗi ngày.",
    "まいにち、にほんごでにっきをかくようにしています。"
  )],
  ["minna:37", illustration(
    praisedForEssay,
    "Giáo viên mỉm cười khi trả bài viết cho một học viên.",
    "先生に作文をほめられました。",
    "Tôi được giáo viên khen về bài văn của mình.",
    "せんせいにさくぶんをほめられました。"
  )],
  ["minna:38", illustration(
    photographingFlowers,
    "Một người cúi xuống dùng máy ảnh chụp cụm hoa bên lối đi.",
    "花の写真を撮るのが好きです。",
    "Tôi thích chụp ảnh hoa.",
    "はなのしゃしんをとるのがすきです。"
  )],
  ["minna:39", illustration(
    trainDelayLateClass,
    "Hai cảnh liên tiếp: một học viên sốt ruột chờ tàu, rồi đến khi lớp đã bắt đầu.",
    "電車が遅れて、授業に遅れました。",
    "Vì tàu đến muộn nên tôi đến lớp trễ.",
    "でんしゃがおくれて、じゅぎょうにおくれました。"
  )],
  ["minna:40", illustration(
    checkingWeather,
    "Một người nhìn biểu tượng dự báo trên điện thoại, cạnh cửa có một chiếc ô.",
    "雨が降るかどうか、天気予報を見ます。",
    "Tôi xem dự báo thời tiết để biết trời có mưa hay không.",
    "あめがふるかどうか、てんきよほうをみます。"
  )],
  ["minna:41", illustration(
    neighborLendsUmbrella,
    "Một người hàng xóm đưa ô cho người trẻ đang đứng dưới mái hiên.",
    "近所の方が傘を貸してくださいました。",
    "Một người hàng xóm đã cho tôi mượn ô.",
    "きんじょのかたがかさをかしてくださいました。"
  )],
  ["minna:42", illustration(
    savingForTrip,
    "Một người bỏ đồng xu vào lọ tiết kiệm cạnh bản đồ và túi du lịch.",
    "旅行のために、お金をためています。",
    "Tôi đang tiết kiệm tiền để đi du lịch.",
    "りょこうのために、おかねをためています。"
  )],
  ["minna:43", udon],
  ["minna:44", knife],
  ["minna:45", illustration(
    rainIndoorPractice,
    "Một nhóm tập bóng chuyền trong nhà thể chất khi trời mưa ngoài cửa sổ.",
    "雨の場合は、体育館で練習します。",
    "Nếu trời mưa, chúng tôi sẽ tập trong nhà thể chất.",
    "あめのばあいは、たいいくかんでれんしゅうします。"
  )],
  ["minna:46", illustration(
    breadJustBaked,
    "Một người vừa đặt khay bánh mì nóng lên bàn, cửa lò vẫn mở.",
    "今、パンを焼いたところです。",
    "Tôi vừa mới nướng bánh mì xong.",
    "いま、ぱんをやいたところです。"
  )],
  ["minna:47", illustration(
    snowOnRadio,
    "Một người lắng nghe chiếc radio cạnh cửa sổ, bên cạnh có khăn quàng mùa đông.",
    "ラジオによると、明日は雪が降るそうです。",
    "Theo bản tin trên đài, ngày mai trời sẽ có tuyết.",
    "らじおによると、あしたはゆきがふるそうです。"
  )],
  ["minna:48", illustration(
    teacherHasWindowOpened,
    "Giáo viên chỉ về phía cửa sổ trong lúc một học viên kéo cửa mở ra.",
    "先生は学生に窓を開けさせました。",
    "Giáo viên bảo một học viên mở cửa sổ.",
    "せんせいはがくせいにまどをあけさせました。"
  )],
  ["minna:49", illustration(
    teacherReadsNewspaper,
    "Một giáo viên đang đọc báo bên cửa sổ, một học viên đứng đợi ở cửa.",
    "先生は今、新聞をお読みになっています。",
    "Giáo viên đang đọc báo.",
    "せんせいはいま、しんぶんをおよみになっています。"
  )],
  ["minna:50", illustration(
    offerToCarryLuggage,
    "Nhân viên hơi cúi người và đưa tay về phía va li của khách.",
    "お荷物をお持ちします。",
    "Tôi xin xách hành lý giúp quý khách.",
    "おにもつをおもちします。"
  )],
  ["vocab:1", illustration(
    libraryVocabDroppedApple,
    "Một người cúi nhặt quả táo vừa rơi cạnh túi đi chợ.",
    "りんごを一つ落としてしまいました。",
    "Tôi lỡ làm rơi một quả táo.",
    "りんごをひとつおとしてしまいました。"
  )],
  ["vocab:2", illustration(
    libraryVocabHappyWithGift,
    "Một người mỉm cười rạng rỡ khi nhận hộp quà buộc nơ từ bạn.",
    "友達からプレゼントをもらって、嬉しいです。",
    "Tôi rất vui vì được bạn tặng quà.",
    "ともだちからぷれぜんとをもらって、うれしいです。"
  )],
  ["vocab:3", illustration(
    libraryVocabKindStranger,
    "Một người trẻ xách giỏ đồ giúp một người lớn tuổi trên bậc thềm.",
    "親切な人が荷物を持ってくれました。",
    "Một người tốt bụng đã xách đồ giúp tôi.",
    "しんせつなひとがにもつをもってくれました。"
  )],
  ["vocab:4", illustration(
    libraryVocabGrandmotherGardening,
    "Bà và cháu cùng trồng hoa trong vườn, cạnh một bình tưới.",
    "祖母と一緒に花を植えました。",
    "Tôi đã cùng bà trồng hoa.",
    "そぼといっしょにはなをうえました。"
  )],
  ["vocab:5", illustration(
    libraryVocabEveningDogWalk,
    "Một người dắt chó đi dạo khi nắng chiều chiếu thấp qua hàng cây.",
    "夕方、公園で犬と散歩します。",
    "Chiều tối, tôi dắt chó đi dạo trong công viên.",
    "ゆうがた、こうえんでいぬとさんぽします。"
  )],
  ["vocab:6", illustration(
    libraryVocabMooredInHarbor,
    "Một con tàu lớn buộc dây sát cầu cảng.",
    "港に大きな船が止まっています。",
    "Một con tàu lớn đang đậu ở cảng.",
    "みなとにおおきなふねがとまっています。"
  )],
  ["vocab:7", rain],
  ["vocab:8", shelf],
  ["vocab:9", udon],
  ["vocab:10", illustration(
    libraryVocabSoreShoulder,
    "Một người đặt chiếc túi nặng xuống ghế rồi xoa vai.",
    "重いかばんを持って、肩が痛くなりました。",
    "Vì mang túi nặng nên tôi bị đau vai.",
    "おもいかばんをもって、かたがいたくなりました。"
  )],
  ["vocab:11", illustration(
    libraryVocabListeningInClass,
    "Một giáo viên giảng bài trong khi học viên chăm chú lắng nghe.",
    "授業で先生の説明を聞いています。",
    "Trong giờ học, tôi đang nghe giáo viên giảng bài.",
    "じゅぎょうでせんせいのせつめいをきいています。"
  )],
  ["vocab:12", ticket],
  ["vocab:13", illustration(
    libraryVocabSummerFestival,
    "Một con phố có đèn lồng, quầy trò chơi và người đi lễ hội mặc yukata.",
    "夏にこの町で祭りがあります。",
    "Mùa hè, thị trấn này có lễ hội.",
    "なつにこのまちでまつりがあります。"
  )],
  ["vocab:14", illustration(
    libraryVocabFinallyFinished,
    "Một người mỉm cười nhẹ nhõm sau khi hoàn thành bức ghép hình.",
    "やっとできました。",
    "Cuối cùng tôi cũng làm xong.",
    "やっとできました。"
  )],
  ["vocab:15", illustration(
    libraryVocabRainSoRead,
    "Một người đọc sách trong nhà khi mưa rơi ngoài cửa sổ.",
    "雨が降っています。だから、家で本を読みます。",
    "Trời đang mưa. Vì vậy, tôi đọc sách ở nhà.",
    "あめがふっています。だから、いえでほんをよみます。"
  )],
  ["vocab:16", illustration(
    libraryVocabVisitingAHome,
    "Một vị khách cúi chào chủ nhà ở lối vào.",
    "お邪魔します。",
    "Xin phép vào nhà ạ.",
    "おじゃまします。"
  )],
  ["vocab:17", illustration(
    libraryVocabDoorOpensAndCloseIt,
    "Một cửa tự động mở, rồi một người dùng tay đóng cánh cửa khác.",
    "自動ドアが開きました。私は木のドアを閉めました。",
    "Cửa tự động đã mở. Tôi đã đóng cửa gỗ.",
    "じどうどあがあきました。わたしはきのどあをしめました。"
  )],
  ["vocab:18", illustration(
    libraryVocabViolinPractice,
    "Một người kéo đàn vĩ cầm bên cửa sổ.",
    "妹は毎日バイオリンを練習します。",
    "Em gái tôi tập đàn vĩ cầm mỗi ngày.",
    "いもうとはまいにちばいおりんをれんしゅうします。"
  )],
  ["vocab:19", illustration(
    libraryVocabTwoBooksCounter,
    "Hai cuốn sách nằm cạnh nhau trên quầy mượn sách.",
    "本を二冊借りました。",
    "Tôi đã mượn hai cuốn sách.",
    "ほんをにさつかりました。"
  )],
  ["vocab:20", illustration(
    libraryVocabWhiteSocks,
    "Một người ngồi mang đôi tất trắng ở lối vào.",
    "白い靴下をはいています。",
    "Tôi đang mang tất trắng.",
    "しろいくつしたをはいています。"
  )],
  ["vocab:21", illustration(
    libraryVocabKitchenLocation,
    "Một người chỉ về phía gian bếp ở cuối hành lang.",
    "台所は廊下の奥にあります。",
    "Gian bếp nằm ở cuối hành lang.",
    "だいどころはろうかのおくにあります。"
  )],
  ["vocab:22", illustration(
    libraryVocabMailingAParcel,
    "Một người đặt gói bưu phẩm nhỏ lên quầy để gửi.",
    "郵便局で小包を送りました。",
    "Tôi đã gửi một bưu phẩm ở bưu điện.",
    "ゆうびんきょくでこづつみをおくりました。"
  )],
  ["vocab:23", illustration(
    libraryVocabMountainHiking,
    "Hai người đeo ba lô leo theo lối mòn trên núi.",
    "週末は友達と登山をします。",
    "Cuối tuần, tôi đi leo núi với bạn.",
    "しゅうまつはともだちととざんをします。"
  )],
  ["vocab:24", illustration(
    libraryVocabDinnerReservation,
    "Một người gọi điện, bên cạnh là cảnh một bàn ăn đã được chuẩn bị.",
    "電話でレストランを予約しました。",
    "Tôi đã đặt bàn ở nhà hàng qua điện thoại.",
    "でんわでれすとらんをよやくしました。"
  )],
  ["vocab:25", illustration(
    libraryVocabWhichCap,
    "Hai người nhìn hai chiếc mũ khác màu trên kệ và trao đổi với nhau.",
    "どの帽子が好きですか。",
    "Bạn thích chiếc mũ nào?",
    "どのぼうしがすきですか。"
  )],
  ["vocab:26", illustration(
    libraryVocabCountingFive,
    "Năm viên sỏi nằm thành một hàng để người học đếm.",
    "一、二、三、四、五。石が五つあります。",
    "Một, hai, ba, bốn, năm. Có năm viên sỏi.",
    "いち、に、さん、し、ご。いしがいつつあります。"
  )],
  ["kanji:1", illustration(
    libraryKanjiVoiceFromNextRoom,
    "Một người quay sang khi hai em nhỏ cười ở phòng bên.",
    "隣の部屋から子供の声が聞こえます。",
    "Tôi nghe thấy tiếng trẻ con từ phòng bên.",
    "となりのへやからこどものこえがきこえます。"
  )],
  ["kanji:2", rain],
  ["kanji:3", illustration(
    libraryKanjiSettingEveningSun,
    "Mặt trời lặn xuống biển, ánh cam trải trên mặt nước.",
    "夕日が海に沈みます。",
    "Mặt trời chiều lặn xuống biển.",
    "ゆうひがうみにしずみます。"
  )],
  ["kanji:4", illustration(
    libraryN5KanjiAppleHalves,
    "Hai nửa táo nằm cạnh nhau trên thớt.",
    "りんごを半分に切りました。",
    "Tôi đã cắt quả táo làm đôi.",
    "りんごをはんぶんにきりました。"
  )],
  ["kanji:5", knife],
  ["kanji:6", illustration(
    libraryKanjiAnswerInClass,
    "Trong lớp, một học viên giơ tay trả lời khi giáo viên quay về phía mình.",
    "答えが分かったので、手を挙げました。",
    "Vì đã biết đáp án nên tôi giơ tay.",
    "こたえがわかったので、てをあげました。"
  )],
  ["kanji:7", stationCharacter],
  ["kanji:8", cooking],
  ["kanji:9", illustration(
    libraryN5KanjiHeavyBag,
    "Một người dùng hai tay để nhấc chiếc túi vải nặng.",
    "このかばんは重いです。",
    "Chiếc túi này nặng.",
    "このかばんはおもいです。"
  )],
  ["kanji:10", illustration(
    libraryN5KanjiDogOutside,
    "Một chú chó đứng ngoài nhà, ngay trước bậc cửa.",
    "犬は家の外にいます。",
    "Con chó ở bên ngoài nhà.",
    "いぬはいえのそとにいます。"
  )],
  ["kanji:11", illustration(
    libraryKanjiRehearsingPresentation,
    "Một người tập thuyết trình trước bảng minh họa có vài hình đơn giản.",
    "明日の発表の練習をしています。",
    "Tôi đang tập cho bài thuyết trình ngày mai.",
    "あしたのはっぴょうのれんしゅうをしています。"
  )],
  ["kanji:12", illustration(
    libraryKanjiDecidingTripDate,
    "Hai người cùng xem một ô trong lịch để chọn ngày đi chơi.",
    "二人で旅行の日を決めました。",
    "Hai chúng tôi đã chọn ngày đi du lịch.",
    "ふたりでりょこうのひをきめました。"
  )],
  ["kanji:13", illustration(
    libraryKanjiNewTownBuilding,
    "Một người đứng ngắm tòa nhà mới trên phố.",
    "町に新しい建物ができました。",
    "Trong thị trấn vừa có thêm một tòa nhà mới.",
    "まちにあたらしいたてものができました。"
  )],
  ["kanji:14", illustration(
    libraryKanjiWalkDogInstead,
    "Ông trao dây dắt chó cho cháu ở cửa nhà.",
    "祖父の代わりに犬の散歩に行きました。",
    "Tôi đã dắt chó đi dạo thay ông.",
    "そふのかわりにいぬのさんぽにいきました。"
  )],
  ["kanji:15", illustration(
    libraryKanjiMakingBreakfast,
    "Một người xới cơm trong gian bếp sáng sớm để chuẩn bị bữa sáng.",
    "朝ご飯を作っています。",
    "Tôi đang chuẩn bị bữa sáng.",
    "あさごはんをつくっています。"
  )],
  ["kanji:16", illustration(
    libraryKanjiFactoryWorker,
    "Một người kiểm tra sản phẩm tại bàn làm việc trong nhà máy.",
    "父はこの工場で働いています。",
    "Bố tôi làm việc ở nhà máy này.",
    "ちちはこのこうじょうではたらいています。"
  )],
  ["kanji:17", illustration(
    libraryKanjiBorrowingBookFromFriend,
    "Một người nhận cuốn sách bìa đỏ mà bạn đưa cho mượn.",
    "友達から本を借りました。",
    "Tôi đã mượn sách của bạn.",
    "ともだちからほんをかりました。"
  )],
  ["kanji:19", illustration(
    libraryN5KanjiWaterTheFlowers,
    "Một người dùng bình tưới nước cho chậu hoa tím.",
    "花に水をあげます。",
    "Tôi tưới nước cho hoa.",
    "はなにみずをあげます。"
  )],
  ["kanji:20", illustration(
    libraryKanjiChildrenPlayingInPark,
    "Các em nhỏ chơi bóng trên bãi cỏ trong công viên.",
    "子供たちは公園で遊んでいます。",
    "Các em nhỏ đang chơi trong công viên.",
    "こどもたちはこうえんであそんでいます。"
  )],
  ["kanji:21", illustration(
    libraryKanjiCoolBreezeThroughWindow,
    "Một người mở cửa sổ, rèm cửa bay nhẹ vào trong phòng.",
    "窓を開けると、涼しい風が入ってきました。",
    "Khi mở cửa sổ, một làn gió mát ùa vào.",
    "まどをあけると、すずしいかぜがはいってきました。"
  )],
  ["kanji:22", illustration(
    libraryKanjiBoatUnderBridge,
    "Một chiếc thuyền nhỏ chạy ngay bên dưới cây cầu.",
    "橋の下を船が通っています。",
    "Một chiếc thuyền đang đi qua dưới cầu.",
    "はしのしたをふねがとおっています。"
  )],
  ["kanji:23", illustration(
    libraryKanjiPuttingOnSunhat,
    "Một người đội mũ rộng vành dưới nắng hè.",
    "日差しが強いので、帽子をかぶります。",
    "Vì nắng gắt nên tôi đội mũ.",
    "ひざしがつよいので、ぼうしをかぶります。"
  )],
  ["grammar:0", illustration(
    libraryGrammarFoldingPaperByExample,
    "Một người cầm thuyền giấy mẫu để bạn gấp theo.",
    "見本のとおりに、紙を折ってください。",
    "Hãy gấp giấy theo đúng mẫu.",
    "みほんのとおりに、かみをおってください。"
  )],
  ["grammar:1", illustration(
    libraryN5GrammarSwamYesterday,
    "Một người bơi sải trong làn bơi của bể bơi.",
    "昨日、プールで泳いだ。",
    "Hôm qua tôi đã bơi ở bể bơi.",
    "きのう、ぷーるでおよいだ。"
  )],
  ["grammar:2", illustration(
    libraryN5GrammarChairByWindow,
    "Một chiếc ghế gỗ đặt ngay cạnh cửa sổ.",
    "窓のそばにいすがあります。",
    "Có một chiếc ghế cạnh cửa sổ.",
    "まどのそばにいすがあります。"
  )],
  ["grammar:3", illustration(
    libraryN5GrammarInvitationToTea,
    "Một người chỉ vào tách trà để mời bạn cùng uống.",
    "一緒にお茶を飲みませんか。",
    "Bạn có muốn uống trà cùng mình không?",
    "いっしょにおちゃをのみませんか。"
  )],
  ["grammar:4", stationSequence],
  ["grammar:5", illustration(
    libraryN5GrammarColdSoWearACoat,
    "Một người khoác áo ở cửa nhà, ngoài phố trời lạnh.",
    "外は寒いですから、コートを着ます。",
    "Vì ngoài trời lạnh nên tôi mặc áo khoác.",
    "そとはさむいですから、こーとをきます。"
  )],
  ["grammar:6", illustration(
    libraryN5GrammarCompareRedAndBlueBags,
    "Một chiếc cặp xanh dương lớn nằm cạnh chiếc cặp đỏ nhỏ hơn.",
    "赤いかばんより、青いかばんのほうが大きいです。",
    "Cặp xanh dương lớn hơn cặp đỏ.",
    "あかいかばんより、あおいかばんのほうがおおきいです。"
  )],
  ["grammar:7", illustration(
    libraryN5GrammarGoingToFish,
    "Một người xách cần câu đi về phía bờ sông.",
    "川へ魚を釣りに行きます。",
    "Tôi ra sông để câu cá.",
    "かわへさかなをつりにいきます。"
  )],
  ["grammar:8", illustration(
    libraryGrammarBuyBreadOnOurWay,
    "Hai người bạn dừng trước tiệm bánh, một người chỉ vào bánh trong tủ kính.",
    "帰りに、パンを買おう。",
    "Trên đường về, mình mua bánh mì nhé.",
    "かえりに、ぱんをかおう。"
  )],
  ["grammar:9", bicycle],
  ["grammar:10", illustration(
    libraryGrammarWantsToAdoptPuppy,
    "Người em háo hức nhìn chú chó con trong khu nhận nuôi.",
    "弟は子犬を飼いたがっています。",
    "Em trai tôi rất muốn nuôi một chú chó con.",
    "おとうとはこいぬをかいたがっています。"
  )],
  ["grammar:11", illustration(
    libraryGrammarWalkAfterRain,
    "Hai người chuẩn bị đi dạo khi nắng vừa ló và sân còn đọng nước.",
    "雨がやんだら、散歩に行きましょう。",
    "Khi mưa tạnh, mình đi dạo nhé.",
    "あめがやんだら、さんぽにいきましょう。"
  )],
  ["grammar:12", illustration(
    libraryGrammarKnitScarfForSister,
    "Một người trao khăn đan cho em gái; cuộn len và kim đan còn trên bàn.",
    "妹にマフラーを編んであげました。",
    "Tôi đã đan khăn quàng cho em gái.",
    "いもうとにまふらーをあんであげました。"
  )],
  ["grammar:13", illustration(
    libraryGrammarCatStoleFish,
    "Một con mèo tha miếng cá đi trong lúc người ngồi cạnh chiếc đĩa trống ngạc nhiên.",
    "猫に魚を取られました。",
    "Tôi bị mèo lấy mất miếng cá.",
    "ねこにさかなをとられました。"
  )],
  ["grammar:14", cooking],
  ["grammar:15", illustration(
    libraryGrammarStudyForStudyAbroad,
    "Một người học bên bàn, cạnh bản đồ Nhật Bản và túi chuẩn bị cho chuyến đi.",
    "日本へ留学するために、日本語を勉強しています。",
    "Tôi học tiếng Nhật để đi du học ở Nhật.",
    "にほんへりゅうがくするために、にほんごをべんきょうしています。"
  )],
  ["grammar:16", packing],
  ["grammar:17", illustration(
    libraryGrammarSaidTheCakeWasGood,
    "Em gái cầm nĩa và nói với chị khi đang ăn bánh trong quán.",
    "妹は「このケーキはおいしい」と言いました。",
    "Em gái tôi nói: “Chiếc bánh này ngon quá.”",
    "いもうとは「このけーきはおいしい」といいました。"
  )],
  ["grammar:18", udon],
  ["grammar:19", illustration(
    libraryGrammarPoliteAfternoonVisit,
    "Một người mang túi công việc cúi chào người ra đón ở cửa văn phòng.",
    "明日の午後、そちらへ伺います。",
    "Chiều mai tôi sẽ đến chỗ anh chị ạ.",
    "あしたのごご、そちらへうかがいます。"
  )],
  ["grammar:20", illustration(
    libraryGrammarChoosingTheStairs,
    "Một người bước lên cầu thang ngay cạnh cửa thang máy.",
    "今日から、階段を使うことにしました。",
    "Tôi quyết định từ hôm nay sẽ đi cầu thang bộ.",
    "きょうから、かいだんをつかうことにしました。"
  )],
  ["grammar:21", knife],
  ["grammar:22", illustration(
    libraryGrammarFinishedWritingALetter,
    "Một người đặt bút xuống cạnh lá thư vừa viết xong và phong bì đang mở.",
    "手紙を書き終わりました。",
    "Tôi đã viết xong bức thư.",
    "てがみをかきおわりました。"
  )],
  ["grammar:23", illustration(
    libraryGrammarFellAsleepWithLightOn,
    "Một người ngủ gật trên ghế với quyển sách trên đùi, đèn bàn vẫn sáng.",
    "電気をつけたまま、寝てしまいました。",
    "Tôi ngủ quên mà vẫn để đèn sáng.",
    "でんきをつけたまま、ねてしまいました。"
  )],
  ["grammar:24", illustration(
    libraryGrammarCheckTheWindowLatch,
    "Một người mang túi kiểm tra chốt cửa sổ trước khi ra ngoài.",
    "窓が閉まっているかどうか、確認してください。",
    "Hãy kiểm tra xem cửa sổ đã đóng chưa.",
    "まどがしまっているかどうか、かくにんしてください。"
  )],
  ["grammar:25", umbrella]
]);
for (const [lesson, ja, vi, hiragana] of [
  [1, "あの人はだれですか。", "Người kia là ai?", "あのひとはだれですか。"],
  [2, "この本はわたしのです。", "Cuốn sách này là của tôi.", "このほんはわたしのです。"],
  [3, "ここはロビーです。", "Đây là sảnh.", "ここはろびーです。"],
  [4, "朝早く起きます。", "Tôi dậy sớm vào buổi sáng.", "あさはやくおきます。"],
  [5, "歩いて駅へ行きます。", "Tôi đi bộ đến ga.", "あるいてえきへいきます。"],
  [6, "公園でお弁当を食べます。", "Tôi ăn cơm hộp ở công viên.", "こうえんでおべんとうをたべます。"],
  [7, "友達に花をあげます。", "Tôi tặng hoa cho bạn.", "ともだちにはなをあげます。"],
  [8, "この公園は静かです。", "Công viên này yên tĩnh.", "このこうえんはしずかです。"],
  [9, "わたしは音楽が好きです。", "Tôi thích âm nhạc.", "わたしはおんがくがすきです。"],
  [10, "机の下に猫がいます。", "Có một con mèo dưới bàn.", "つくえのしたにねこがいます。"],
  [11, "りんごを三つ買います。", "Tôi mua ba quả táo.", "りんごをみっつかいます。"],
  [12, "お祭りで花火を見ました。", "Tôi đã xem pháo hoa ở lễ hội.", "おまつりではなびをみました。"],
  [13, "この店で買い物をします。", "Tôi sẽ mua đồ ở cửa hàng này.", "このみせでかいものをします。"],
  [14, "ペンを持って、名前を書いてください。", "Bạn cầm bút và viết tên vào đây nhé.", "ぺんをもって、なまえをかいてください。"],
  [15, "この花瓶はすてきですね。だれが作りましたか。", "Chiếc bình hoa này đẹp quá. Ai đã làm vậy?", "このかびんはすてきですね。だれがつくりましたか。"],
  [16, "切符を買ってから、電車に乗ります。", "Sau khi mua vé, tôi lên tàu.", "きっぷをかってから、でんしゃにのります。"],
  [17, "図書館におにぎりを持って来ました。", "Tôi đã mang cơm nắm đến thư viện.", "としょかんにおにぎりをもってきました。"],
  [18, "わたしはギターを弾くことができます。", "Tôi biết chơi guitar.", "わたしはぎたーをひくことができます。"],
  [19, "散歩は体にいいです。", "Đi dạo rất tốt cho sức khỏe.", "さんぽはからだにいいです。"],
  [20, "うん、明日も学校に行くよ。", "Ừ, mai tớ vẫn đi học.", "うん、あしたもがっこうにいくよ。"],
  [21, "この絵はきれいだと思います。", "Tôi nghĩ bức tranh này đẹp.", "このえはきれいだとおもいます。"],
  [22, "おめでとうございます。", "Xin chúc mừng!", "おめでとうございます。"],
  [23, "図書館まで歩きます。", "Tôi đi bộ đến thư viện.", "としょかんまであるきます。"],
  [24, "妹にこの漢字を説明しています。", "Tôi đang giải thích chữ kanji này cho em gái.", "いもうとにこのかんじをせつめいしています。"],
  [25, "駅に着いたら、電話してください。", "Khi đến ga, hãy gọi điện nhé.", "えきについたら、でんわしてください。"],
  [26, "服がずいぶんぬれましたね。", "Áo ướt sũng rồi nhỉ.", "ふくがずいぶんぬれましたね。"],
  [27, "店の前に自転車が見えます。", "Có thể nhìn thấy xe đạp trước cửa tiệm.", "みせのまえにじてんしゃがみえます。"],
  [28, "たいてい、音楽を聞きながら料理をします。", "Tôi thường vừa nghe nhạc vừa nấu ăn.", "たいてい、おんがくをききながらりょうりをします。"],
  [29, "電車の座席に忘れ物があります。", "Có đồ bị bỏ quên trên ghế tàu điện.", "でんしゃのざせきにわすれものがあります。"],
  [30, "切符をかばんにしまいます。", "Tôi cất vé vào túi.", "きっぷをかばんにしまいます。"],
  [31, "毎朝のランニングを続けようと思っています。", "Tôi định tiếp tục chạy bộ mỗi sáng.", "まいあさのらんにんぐをつづけようとおもっています。"],
  [32, "空が曇ってきました。", "Trời bắt đầu nhiều mây rồi.", "そらがくもってきました。"],
  [33, "このマークは「泳いではいけない」という意味です。", "Ký hiệu này có nghĩa là “không được bơi”.", "このまーくは「およいではいけない」といういみです。"],
  [34, "説明書のとおりに、棚を組み立てます。", "Tôi lắp kệ theo tờ hướng dẫn.", "せつめいしょのとおりに、たなをくみたてます。"],
  [35, "川のそばの公園に、花が咲いています。", "Hoa đang nở trong công viên bên bờ sông.", "かわのそばのこうえんに、はながさいています。"],
  [36, "このごろ、毎日日本語で日記を書いています。", "Dạo này ngày nào tôi cũng viết nhật ký bằng tiếng Nhật.", "このごろ、まいにちにほんごでにっきをかいています。"],
  [37, "先生に作文を褒められました。", "Tôi được giáo viên khen về bài văn của mình.", "せんせいにさくぶんをほめられました。"],
  [38, "小さな花の写真を撮ります。", "Tôi chụp ảnh những bông hoa nhỏ.", "ちいさなはなのしゃしんをとります。"],
  [39, "電車が遅れて、がっかりしました。", "Tôi thất vọng vì tàu đến muộn.", "でんしゃがおくれて、がっかりしました。"],
  [40, "スマートフォンで、明日の天気を確かめます。", "Tôi kiểm tra thời tiết ngày mai trên điện thoại.", "すまーとふぉんで、あしたのてんきをたしかめます。"],
  [41, "近所の方が傘を貸してくださいました。", "Một người hàng xóm đã cho tôi mượn ô.", "きんじょのかたがかさをかしてくださいました。"],
  [42, "旅行が楽しみで、お金をためています。", "Tôi háo hức chờ chuyến du lịch và đang dành dụm tiền.", "りょこうがたのしみで、おかねをためています。"],
  [43, "わあ、おいしそうなうどんですね。", "Chà, tô udon này trông ngon quá.", "わあ、おいしそうなうどんですね。"],
  [44, "トマトがうまく切れました。", "Tôi đã thái cà chua rất gọn.", "とまとがうまくきれました。"],
  [45, "雨で外の練習が中止になったので、体育館で練習しています。", "Vì buổi tập ngoài trời bị hủy do mưa, chúng tôi đang tập trong nhà thể chất.", "あめでそとのれんしゅうがちゅうしになったので、たいいくかんでれんしゅうしています。"],
  [46, "今、パンを焼いたところです。", "Tôi vừa mới nướng bánh mì xong.", "いま、ぱんをやいたところです。"],
  [47, "ラジオによると、明日は雪が降るそうです。", "Theo bản tin trên đài, ngày mai trời sẽ có tuyết.", "らじおによると、あしたはゆきがふるそうです。"],
  [48, "授業は九時に始まります。それまでに、窓を開けてください。", "Tiết học bắt đầu lúc chín giờ. Hãy mở cửa sổ trước giờ đó.", "じゅぎょうはくじにはじまります。それまでに、まどをあけてください。"],
  [49, "先生は今、新聞をご覧になっています。", "Giáo viên đang đọc báo.", "せんせいはいま、しんぶんをごらんになっています。"],
  [50, "お荷物を運ぶお手伝いをいたします。", "Tôi xin giúp quý khách mang hành lý.", "おにもつをはこぶおてつだいをいたします。"]
]) {
  const scene = illustrations.get(`minna:${lesson}`);
  if (scene) illustrations.set(`vocab:minna-${lesson}`, { ...scene, ja, vi, hiragana });
}
function getLessonIllustration(type, section) {
  const id = type === "minna" ? section == null ? void 0 : section.l : section == null ? void 0 : section.id;
  return illustrations.get(`${type}:${id}`);
}
function readerKey(type, section) {
  var _a, _b, _c, _d;
  return `reader:${type}:${(_d = (_c = (_b = (_a = section == null ? void 0 : section.id) != null ? _a : section == null ? void 0 : section.l) != null ? _b : section == null ? void 0 : section.name) != null ? _c : section == null ? void 0 : section.title) != null ? _d : "item"}`;
}
const PRACTICE_NEXT_BY_TYPE = {
  vocab: { to: "/trainer/vocab-dojo", heading: "Rèn từ vựng bằng bài luyện tổng hợp", label: "Luyện từ vựng" },
  kanji: { to: "/trainer/kanji-academy", heading: "Rèn Kanji bằng bài luyện tổng hợp", label: "Luyện Kanji" },
  grammar: { to: "/trainer/grammar-arena", heading: "Rèn ngữ pháp bằng bài luyện tổng hợp", label: "Luyện ngữ pháp" }
};
const PRACTICE_NEXT_FALLBACK = { to: "/practice", heading: "Xem gợi ý luyện tập N4", label: "Mở luyện tập chung" };
function ReaderPane({ type, section, domainLabel, onBack, featuredAction, children }) {
  const [hiragana, setHiragana] = reactExports.useState(false);
  const [vietnamese, setVietnamese] = reactExports.useState(false);
  const [romaji, setRomaji] = reactExports.useState(false);
  const [fontScale, setFontScale] = reactExports.useState(1);
  const [more, setMore] = reactExports.useState(false);
  const moreRef = reactExports.useRef(null);
  const preferences = reactExports.useMemo(() => ({ hiragana, vietnamese, romaji }), [hiragana, vietnamese, romaji]);
  const key = reactExports.useMemo(() => readerKey(type, section), [type, section]);
  const bookmarked = useLearningStore((state) => Boolean(state.bookmarks[key]));
  const toggleBookmark = useLearningStore((state) => state.toggleBookmark);
  const title = (section == null ? void 0 : section.t) || (section == null ? void 0 : section.name) || (section == null ? void 0 : section.title) || `Bài ${(section == null ? void 0 : section.l) || ""}`;
  const japaneseTitle = hasJapaneseText(title) && !/\p{Script=Latin}/u.test(title);
  const context = [domainLabel, (section == null ? void 0 : section.l) && `Bài ${section.l}`].filter(Boolean).join(" · ");
  const illustration2 = getLessonIllustration(type, section);
  reactExports.useEffect(() => {
    if (!more) return void 0;
    const closeOutside = (event) => {
      var _a;
      if (!((_a = moreRef.current) == null ? void 0 : _a.contains(event.target))) setMore(false);
    };
    const closeOnEscape = (event) => {
      var _a, _b;
      if (event.key !== "Escape" || !((_a = moreRef.current) == null ? void 0 : _a.contains(event.target))) return;
      event.preventDefault();
      (_b = moreRef.current.querySelector("button")) == null ? void 0 : _b.focus();
      setMore(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [more]);
  const practiceNext = type && Object.hasOwn(PRACTICE_NEXT_BY_TYPE, type) ? PRACTICE_NEXT_BY_TYPE[type] : PRACTICE_NEXT_FALLBACK;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("article", { className: "v5-reader-pane", "data-furigana": hiragana, "data-romaji": romaji, style: { "--v5-reader-scale": fontScale }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LessonReadingContext.Provider, { value: preferences, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "v5-reader-pane__heading", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(V5Button, { variant: "quiet", onClick: onBack, children: "← Mục lục" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        context && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-reader-pane__context", children: context }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { lang: japaneseTitle ? "ja" : void 0, children: title }),
        japaneseTitle && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: title, reading: (section == null ? void 0 : section.hiragana) || (section == null ? void 0 : section.reading), romaji: section == null ? void 0 : section.romaji })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-reading-tools", role: "toolbar", "aria-label": "Công cụ đọc", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(V5Button, { variant: "quiet", "aria-pressed": hiragana, onClick: () => setHiragana((value) => !value), children: "Hiragana" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(V5Button, { variant: "quiet", "aria-pressed": vietnamese, onClick: () => setVietnamese((value) => !value), children: "Tiếng Việt" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(V5Button, { variant: "quiet", onClick: () => setFontScale((value) => value >= 1.2 ? 0.9 : Number((value + 0.1).toFixed(1))), "aria-label": `Cỡ chữ ${Math.round(fontScale * 100)}%`, children: [
        "Aa ",
        Math.round(fontScale * 100),
        "%"
      ] }),
      japaneseTitle && /* @__PURE__ */ jsxRuntimeExports.jsx(V5IconButton, { label: "Nghe tiêu đề", onClick: () => speakJP(title), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 18, "aria-hidden": "true" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(V5IconButton, { label: bookmarked ? "Bỏ đánh dấu" : "Đánh dấu nội dung", "aria-pressed": bookmarked, onClick: () => toggleBookmark(key), children: bookmarked ? "★" : "☆" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-reading-tools__more", ref: moreRef, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(V5IconButton, { label: "Thêm công cụ", "aria-expanded": more, onClick: () => setMore((value) => !value), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { size: 20, "aria-hidden": "true" }) }),
        more && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "menu", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "menuitemcheckbox", "aria-checked": romaji, onClick: () => setRomaji((value) => !value), children: [
            "Romaji ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: romaji ? "Đang hiện" : "Đang ẩn" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { role: "menuitem", to: "/settings?section=feedback", children: "Báo nội dung" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { role: "menuitem", to: "/ai-tutor", children: [
            "Hỏi AI ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Có thể chưa chính xác" })
          ] })
        ] })
      ] })
    ] }),
    featuredAction,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-reader-paper", children: [
      illustration2 && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustration, { illustration: illustration2 }, key),
      children
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "v5-reader-pane__practice", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-eyebrow", children: "Bước tiếp theo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: practiceNext.heading })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(V5LinkButton, { variant: "primary", to: practiceNext.to, children: practiceNext.label })
    ] })
  ] }) });
}
const TYPES = new Set(LEARN_DOMAINS.map((item) => item.id));
let minnaIndexScrollSnapshot = null;
function __clearMinnaIndexScrollSnapshotForTests() {
  minnaIndexScrollSnapshot = null;
}
const FILTERS = [["all", "Tất cả"], ["saved", "Đã lưu"], ["due", "Đến hạn"], ["weak", "Chưa vững"]];
function MinnaCoursePathHero({ minnaLessons, minna, lessonProgress, onSelect }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CoursePath, { lessons: minnaLessons, minna, progress: lessonProgress, onSelect });
}
function findSection(type, stores, sectionId) {
  if (type === "minna") {
    if (!/^\d+$/.test(String(sectionId))) return null;
    const lessonNumber = Number(sectionId);
    if (!Number.isSafeInteger(lessonNumber) || lessonNumber < 1) return null;
    const metadata = (stores.minnaLessons || []).find((item) => Number(item.l) === lessonNumber);
    const hasData = Object.prototype.hasOwnProperty.call(stores.minna || {}, String(lessonNumber));
    return hasData ? metadata || { l: lessonNumber } : null;
  }
  return (stores[type] || []).find((item, index) => {
    var _a;
    return String((_a = item.id) != null ? _a : index + 1) === String(sectionId);
  }) || null;
}
function SectionDetail({ type, section, onBack }) {
  let detail = null;
  if (type === "kanji") detail = /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiDetail, { section, onBack, hideBack: true });
  if (type === "vocab") detail = /* @__PURE__ */ jsxRuntimeExports.jsx(VocabDetail, { section, onBack, hideBack: true });
  if (type === "grammar") detail = /* @__PURE__ */ jsxRuntimeExports.jsx(GrammarDetail, { section, onBack, hideBack: true });
  if (type === "minna") detail = /* @__PURE__ */ jsxRuntimeExports.jsx(MinnaDetail, { lesson: section, onBack, hideBack: true }, section == null ? void 0 : section.l);
  return detail;
}
function LearnState({ kind, title, text: text2, action }) {
  const alertProps = kind === "error" ? { role: "alert" } : {};
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "v5-learn v5-learn-state", "aria-busy": kind === "loading" || void 0, ...alertProps, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-learn-state__mark", "aria-hidden": "true", children: kind === "error" ? "!" : kind === "loading" ? "…" : "⌕" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: text2 }),
    action
  ] });
}
function Content() {
  var _a;
  const { type, section } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeType = type || "minna";
  const validType = TYPES.has(activeType);
  const { vocab, kanji, grammar, minna, minnaLessons, loaded, error, errorKind, loadFromLegacy } = useDataStore(useShallow((state) => ({
    vocab: state.vocab,
    kanji: state.kanji,
    grammar: state.grammar,
    minna: state.minna,
    minnaLessons: state.minnaLessons,
    loaded: state.loaded,
    error: state.error,
    errorKind: state.errorKind,
    loadFromLegacy: state.loadFromLegacy
  })));
  const [recent, setRecent] = reactExports.useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("n4-learn-recent") || "[]");
    } catch (e) {
      return [];
    }
  });
  const retryRef = reactExports.useRef(null);
  const contentFocusRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!(loaded && !error)) return void 0;
    const onFocusIn = (event) => {
      var _a2, _b;
      if ((_b = (_a2 = event.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b.call(_a2, ".n4-main")) contentFocusRef.current = event.target;
    };
    document.addEventListener("focusin", onFocusIn);
    return () => document.removeEventListener("focusin", onFocusIn);
  }, [loaded, error]);
  reactExports.useEffect(() => {
    if (!(error && !loaded)) return void 0;
    const active = document.activeElement;
    const lostToBody = active === document.body || active === null;
    const removedSubtree = contentFocusRef.current != null && !document.contains(contentFocusRef.current);
    if (!(lostToBody || removedSubtree && active === document.body)) return void 0;
    const frame = requestAnimationFrame(() => {
      var _a2;
      const target = ((_a2 = retryRef.current) == null ? void 0 : _a2.querySelector("button")) || retryRef.current;
      target == null ? void 0 : target.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [error, loaded]);
  const activeFilter = searchParams.get("filter") || "all";
  const lessonProgress = useLearningStore((state) => state.lessonProgress);
  useEnsureLegacyDataLoaded(loaded, loadFromLegacy);
  const stores = reactExports.useMemo(() => ({ vocab, kanji, grammar, minna, minnaLessons }), [vocab, kanji, grammar, minna, minnaLessons]);
  const sections = activeType === "minna" ? minnaLessons : stores[activeType] || [];
  const selected = validType && section ? findSection(activeType, stores, section) : null;
  const rememberAndOpen = reactExports.useCallback((nextType, sectionId, resumeStep, options) => {
    var _a2;
    const entry = { type: nextType, section: String(sectionId), label: `${((_a2 = LEARN_DOMAINS.find((item) => item.id === nextType)) == null ? void 0 : _a2.label) || nextType} · ${sectionId}` };
    setRecent((current) => {
      const next = [entry, ...current.filter((item) => item.type !== entry.type || item.section !== entry.section)].slice(0, 4);
      try {
        sessionStorage.setItem("n4-learn-recent", JSON.stringify(next));
        sessionStorage.setItem(`n4-learn-scroll:${nextType}`, String(window.scrollY));
      } catch (e) {
      }
      return next;
    });
    if ((options == null ? void 0 : options.captureIndexScroll) && nextType === "minna" && !section) {
      const scroller = document.querySelector(".n4-learning-app > .n4-main");
      if (scroller) {
        minnaIndexScrollSnapshot = {
          scrollY: Math.max(0, Math.round(scroller.scrollTop)),
          sourceKey: location.key,
          // the exact index history entry
          search: searchParams.toString(),
          // exact filter/query preserved
          reader: String(sectionId)
        };
      }
    }
    const query = searchParams.toString();
    const resumeState = nextType === "minna" && (resumeStep === "grammar" || resumeStep === "exam") ? { minnaResume: { lesson: String(sectionId), step: resumeStep } } : void 0;
    navigate(`/content/${nextType}/${sectionId}${query ? `?${query}` : ""}`, resumeState ? { state: resumeState } : void 0);
  }, [navigate, searchParams, section, location.key]);
  const goBack = reactExports.useCallback(() => {
    const query = searchParams.toString();
    const snapshot = minnaIndexScrollSnapshot;
    const returnState = activeType === "minna" && snapshot && snapshot.reader === String(section) && snapshot.search === searchParams.toString() ? { state: { minnaIndexReturn: snapshot.sourceKey } } : void 0;
    navigate(`/content/${activeType}${query ? `?${query}` : ""}`, returnState);
  }, [activeType, navigate, searchParams, section]);
  reactExports.useEffect(() => {
    var _a2;
    if (!validType) return void 0;
    if (section) return void 0;
    const snapshot = minnaIndexScrollSnapshot;
    if (activeType === "minna" && snapshot) {
      const indexRoute = location.pathname === "/content" || location.pathname === "/content/minna";
      if (!indexRoute) return void 0;
      const viaToken = ((_a2 = location.state) == null ? void 0 : _a2.minnaIndexReturn) === snapshot.sourceKey;
      const viaPop = location.key === snapshot.sourceKey;
      const searchMatches = location.search.replace(/^\?/, "") === snapshot.search;
      if (!viaToken && !viaPop || !searchMatches) {
        minnaIndexScrollSnapshot = null;
        return void 0;
      }
      if (!loaded || error) return void 0;
      let frame2 = null;
      const frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => {
          const scroller = document.querySelector(".n4-learning-app > .n4-main");
          if (scroller) {
            scroller.scrollTop = snapshot.scrollY;
            minnaIndexScrollSnapshot = null;
          } else {
            minnaIndexScrollSnapshot = null;
          }
        });
      });
      return () => {
        cancelAnimationFrame(frame1);
        if (frame2) cancelAnimationFrame(frame2);
      };
    }
    let scrollY = 0;
    try {
      scrollY = Number(sessionStorage.getItem(`n4-learn-scroll:${activeType}`) || 0);
    } catch (e) {
    }
    if (!scrollY) return void 0;
    const frame = requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: "auto" }));
    return () => cancelAnimationFrame(frame);
  }, [activeType, section, validType, loaded, error, location.key, location.pathname, location.search, location.state, searchParams]);
  if (!validType) return /* @__PURE__ */ jsxRuntimeExports.jsx(LearnState, { kind: "not-found", title: "Không tìm thấy thư viện", text: `“${activeType}” không phải là một khu vực học tập hiện có.`, action: /* @__PURE__ */ jsxRuntimeExports.jsx(V5LinkButton, { variant: "primary", to: "/content/minna", children: "Về thư viện Minna" }) });
  if (!loaded && !error) return /* @__PURE__ */ jsxRuntimeExports.jsx(LearnState, { kind: "loading", title: "Đang chuẩn bị thư viện…", text: "Ứng dụng đang kiểm tra nội dung học trên thiết bị." });
  if (error && !loaded) {
    const chunkFailure = errorKind === "module_load" || typeof error === "string" && /failed to fetch dynamically imported module|importing a module script|error loading dynamically imported module/i.test(error);
    const action = chunkFailure ? /* @__PURE__ */ jsxRuntimeExports.jsx(V5Button, { variant: "primary", onClick: () => window.location.reload(), children: "Tải lại trang để khôi phục" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(V5Button, { variant: "primary", onClick: async () => {
      try {
        await loadFromLegacy();
      } catch (e) {
      }
    }, children: "Thử tải lại" });
    const text2 = chunkFailure ? "Bộ dữ liệu chưa tải được lần này. Kiểm tra kết nối mạng rồi tải lại trang để khôi phục — tiến độ học của bạn vẫn được giữ." : "Nội dung chưa tải được. Bạn có thể thử lại mà không mất tiến độ.";
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: retryRef, tabIndex: -1, children: /* @__PURE__ */ jsxRuntimeExports.jsx(LearnState, { kind: "error", title: "Không thể mở thư viện", text: text2, action }) });
  }
  if (section && !selected) return /* @__PURE__ */ jsxRuntimeExports.jsx(LearnState, { kind: "not-found", title: "Không tìm thấy bài học", text: `Liên kết “${section}” không khớp với nội dung ${((_a = LEARN_DOMAINS.find((item) => item.id === activeType)) == null ? void 0 : _a.label) || activeType} hiện có.`, action: /* @__PURE__ */ jsxRuntimeExports.jsx(V5LinkButton, { variant: "primary", to: `/content/${activeType}`, children: "Xem mục lục" }) });
  const updateFilter = (filter) => {
    const next = new URLSearchParams(searchParams);
    if (filter === "all") next.delete("filter");
    else next.set("filter", filter);
    setSearchParams(next, { replace: true });
  };
  const domain = LEARN_DOMAINS.find((item) => item.id === activeType);
  const search = /* @__PURE__ */ jsxRuntimeExports.jsx(LearnCommandSearch, { sources: stores, onOpen: (result) => rememberAndOpen(result.type, result.section) });
  const rail = /* @__PURE__ */ jsxRuntimeExports.jsx(LibraryRail, { activeType });
  const subjectGamesLink = Object.hasOwn(SUBJECT_ARCADE_LABELS, activeType) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "n4-subject-arcade-link", to: subjectArcadePath(activeType), children: [
    "Game ",
    SUBJECT_ARCADE_LABELS[activeType]
  ] }) : null;
  const filters = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-learn-filters", role: "group", "aria-label": "Bộ lọc nội dung", children: FILTERS.map(([id, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": activeFilter === id, onClick: () => updateFilter(id), children: label }, id)) });
  const index = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    activeType === "reference" && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "v5-learn-index__title", children: domain.label }),
    !section && subjectGamesLink,
    activeType === "minna" && !section && /* @__PURE__ */ jsxRuntimeExports.jsx(
      CoursePath,
      {
        lessons: minnaLessons,
        minna,
        progress: lessonProgress,
        onSelect: (id, step) => rememberAndOpen("minna", id, step, { captureIndexScroll: true }),
        renderCurrentActions: ({ lessonId, readAction }) => /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLessonArcade, { lessonId, readAction }, lessonId)
      }
    ),
    recent.length > 0 && !section && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/content/${recent[0].type}/${recent[0].section}`, className: "v5-learn-recent", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Mở lại ",
        recent[0].label
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, "aria-hidden": "true" })
    ] }),
    activeType === "reference" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-reference-index", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceContent, {}) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      ContentIndex,
      {
        type: activeType,
        title: domain.label,
        sections,
        minna,
        filter: activeFilter,
        filters,
        selectedId: section,
        onSelect: (id) => rememberAndOpen(activeType, id, void 0, activeType === "minna" && !section ? { captureIndexScroll: true } : void 0)
      }
    )
  ] });
  const reader = selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
    ReaderPane,
    {
      type: activeType,
      section: selected,
      domainLabel: domain.label,
      onBack: goBack,
      featuredAction: activeType === "minna" ? /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLessonArcade, { lessonId: section }, section) : subjectGamesLink,
      children: [
        activeType === "minna" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-more", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Cách luyện khác" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLearningActivity, { section: "minna", sectionId: section }, section)
        ] }, section) : /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLearningActivity, { section: activeType, sectionId: section }, `${activeType}:${section}`),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionDetail, { type: activeType, section: selected, onBack: goBack })
      ]
    }
  ) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(LearnShell, { rail, index, reader, selectedMinna: activeType === "minna" && Boolean(section), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "v5-learn__header", children: [
    selected ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-learn__heading", children: "Thư viện N4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "v5-learn__heading", children: "Thư viện N4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-learn__search", children: search })
  ] }) });
}
export {
  MinnaCoursePathHero,
  __clearMinnaIndexScrollSnapshotForTests,
  Content as default,
  findSection
};
