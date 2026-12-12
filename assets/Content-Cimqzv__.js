const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./content-srs-bootstrap-C0x1OySm.js","./vendor-runtime-BbOs9S9B.js","./index-CuFKGxhw.js","./vendor-react-DMamQVB4.js","./vendor-router-Cim16nvG.js","./vendor-icons-C9qbQYEl.js","./vendor-supabase-WVQeR_KI.js","./index-DUNJZWes.css"])))=>i.map(i=>d[i]);
import { j as jsxRuntimeExports, r as reactExports, R as React, u as useShallow } from "./vendor-react-DMamQVB4.js";
import { b_ as fetchKanjiSVG, s as speakJP, b as useLearningStore, a8 as playSFX, a as useDataStore, ak as safeSetItem, at as STORAGE_KEYS, c as useAppStore, p as logActivity, ad as toHiragana, b$ as splitRow, af as content, c0 as V5Button, z as getSrsLevel, a6 as makeVocabKey, B as getVocabLabel, U as makeGrammarKey, A as getGrammarLabel, a7 as makeKanjiKey, c1 as V5IconButton, c2 as V5LinkButton, bw as SUBJECT_ARCADE_LABELS, c3 as subjectArcadePath } from "./index-CuFKGxhw.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { s as standaloneJapaneseReading, c as contextualJapaneseSpeech } from "./japanese-speech-Dj0SRo4t.js";
import { g as getJapaneseHiragana } from "./japanese-learning-support-B9mdRpg-.js";
import { d as LessonJapaneseExample, e as LessonReadingContext, b as LessonJapaneseNotes, L as LessonIllustrationPreview, c as LessonSpeakButton, a as LessonIllustration } from "./LessonIllustration-P9jFaJIf.js";
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { g as getStoryIllustration } from "./story-lesson-illustrations-BQQQ-wea.js";
import { a as useNavigate, c as useLocation, d as NavLink, L as Link, u as useParams, b as useSearchParams } from "./vendor-router-Cim16nvG.js";
import { n as ChevronLeft, e as ChevronRight, o as Search, X, V as Volume2, E as Ellipsis } from "./vendor-icons-C9qbQYEl.js";
import { b as hasJapaneseText } from "./presentation-DiPPCL-A.js";
import { g as getLessonIllustration } from "./lesson-illustrations-DU9Iv2tJ.js";
import { d as GodotLessonArcade, b as GodotLearningActivity } from "./GodotLearningActivity-DGVqRpH6.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./godot-learning-DsGi2WWr.js";
import "./keys-PeIzGTeo.js";
import "./godot-minna-puzzles-CBwiEksI.js";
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
          entry && standaloneJapaneseReading(entry) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { lang: "ja", children: [
            "🔊 ",
            standaloneJapaneseReading(entry)
          ] }),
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost n4-ct-kw-tts", onClick: () => speakJP(contextualJapaneseSpeech(kanji, entry || { kanji })), title: "Nghe phát âm", children: "🔊" })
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-compounds-list", children: entry.compoundsList.map((compound, ci) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "n4-badge n4-ct-kw-compound-badge", onClick: () => speakJP(contextualJapaneseSpeech(compound.compound, { reading: compound.reading, romaji: compound.romaji })), children: [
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
        const example2 = entry.examples[0];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-ct-kw-example-jp", onClick: () => speakJP(contextualJapaneseSpeech(example2.ja, example2)), children: renderHighlightedText2(example2.ja) }),
          example2.romaji && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-example-romaji", children: example2.romaji }),
          example2.vi && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-kw-example-vi", children: example2.vi })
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
    const correct = opt === ((_a = questions[qIdx]) == null ? void 0 : _a.answer);
    playSFX(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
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
    q.options ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-answer-choices", children: q.options.map((opt, i) => {
      let bg = "";
      if (answered) {
        if (opt === q.answer) bg = "var(--n4-neon-green)";
        else if (opt === selected) bg = "var(--n4-danger, #f44)";
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "n4-btn n4-btn-ghost",
          style: { textAlign: "left", border: bg ? `2px solid ${bg}` : void 0, color: bg || void 0 },
          onClick: () => handleAnswer(opt),
          "data-answer-action": "",
          disabled: answered,
          children: opt
        },
        i
      );
    }) }) : (
      /* Grammar: self-assessment before showing the pattern. */
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", onClick: () => handleAnswer(q.answer), "data-answer-action": "", disabled: answered, children: "✓ Biết rồi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", onClick: () => handleAnswer(null), "data-answer-action": "", disabled: answered, children: "✕ Chưa biết" })
        ] }),
        answered && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 8, padding: 8, borderRadius: 8, background: "var(--n4-surface-2)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Đáp án:" }),
          " ",
          q.answer
        ] })
      ] })
    ),
    answered && q.options && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-lesson-answer-status", role: "status", children: selected === q.answer ? "Đúng rồi!" : `Chưa đúng. Đáp án là “${q.answer}”.` }),
    answered && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", style: { marginTop: "var(--n4-sp-3)", width: "100%" }, onClick: nextQ, children: qIdx + 1 >= questions.length ? "📊 Xem kết quả" : "Câu tiếp theo →" })
  ] });
}
const n5Examples = {
  "vocab:1:合う": { "image": "n4-example-action-fit.webp", "alt": "Cô gái ngắm đôi giày đỏ vừa chân.", "ja": "サイズが合う", "vi": "Vừa cỡ.", "hiragana": "さいずがあう" },
  "vocab:1:上がる": { "image": "n4-example-action-stairs.webp", "alt": "Chàng trai đeo ba lô bước lên những bậc đá.", "ja": "階段を上がる", "vi": "Đi lên cầu thang.", "hiragana": "かいだんをあがる" },
  "vocab:1:開く": { "image": "n4-example-action-open.webp", "alt": "Hai cánh cửa kính trượt sang hai bên.", "ja": "ドアが開く", "vi": "Cửa mở ra.", "hiragana": "どあがあく" },
  "vocab:1:集まる": { "image": "n4-example-action-gather.webp", "alt": "Nhóm bạn gặp nhau bên đài phun nước.", "ja": "人が集まる", "vi": "Mọi người tụ tập.", "hiragana": "ひとがあつまる" },
  "vocab:1:謝る": { "image": "n4-example-action-sorry.webp", "alt": "Nữ sinh cúi đầu xin lỗi cô giáo.", "ja": "先生に謝る", "vi": "Xin lỗi cô giáo.", "hiragana": "せんせいにあやまる" },
  "vocab:1:洗う": { "image": "n4-example-action-wash.webp", "alt": "Đôi tay đầy bọt xà phòng dưới vòi nước.", "ja": "手を洗う", "vi": "Rửa tay.", "hiragana": "てをあらう" },
  "vocab:1:歩く": { "image": "n4-example-action-walk.webp", "alt": "Nữ sinh đi bộ đến trường dưới hàng anh đào.", "ja": "学校まで歩く", "vi": "Đi bộ đến trường.", "hiragana": "がっこうまであるく" },
  "vocab:1:急ぐ": { "image": "n4-example-action-hurry.webp", "alt": "Một người vội chạy dọc sân ga.", "ja": "急いで行く", "vi": "Đi vội.", "hiragana": "いそいでいく" },
  "vocab:1:打つ": { "image": "n4-example-action-type.webp", "alt": "Hai bàn tay đang gõ bàn phím máy tính.", "ja": "キーボードを打つ", "vi": "Gõ bàn phím.", "hiragana": "きーぼーどをうつ" },
  "vocab:1:売る": { "image": "n4-example-action-sell.webp", "alt": "Người bán hàng trao sách cho khách.", "ja": "本を売る", "vi": "Bán sách.", "hiragana": "ほんをうる" },
  "vocab:1:送る": { "image": "n4-example-action-letter.webp", "alt": "Một bàn tay bỏ thư vào hòm thư đỏ.", "ja": "手紙を送る", "vi": "Gửi thư.", "hiragana": "てがみをおくる" },
  "vocab:1:踊る": { "image": "n4-example-action-dance.webp", "alt": "Đôi bạn khiêu vũ dưới ánh đèn.", "ja": "ダンスを踊る", "vi": "Khiêu vũ.", "hiragana": "だんすをおどる" },
  "vocab:1:返す": { "image": "n4-example-action-return.webp", "alt": "Bạn đọc trả sách cho thủ thư.", "ja": "本を返す", "vi": "Trả sách.", "hiragana": "ほんをかえす" }
};
const n4Examples = {
  "vocab:1:会う": { "image": "n4-example-meeting-a-friend.webp", "alt": "Hai người bạn mỉm cười chào nhau ở lối vào công viên.", "ja": "友達に会う", "vi": "Gặp bạn.", "hiragana": "ともだちにあう" },
  "vocab:14:ぴったり": { "image": "n4-example-jacket-fits.webp", "alt": "Một người thử áo khoác vừa vặn và nhìn phần tay áo trong cửa hàng.", "ja": "この服はぴったりです", "vi": "Bộ đồ này vừa vặn.", "hiragana": "このふくはぴったりです" },
  "vocab:1:忘れる": { "image": "n4-example-wallet-left-on-train.webp", "alt": "Một chiếc ví nằm lại trên ghế tàu.", "ja": "財布を電車に忘れてしまいました。", "vi": "Tôi lỡ quên ví trên tàu.", "hiragana": "さいふをでんしゃにわすれてしまいました。" },
  "vocab:1:走る": { "image": "n4-example-running-in-park.webp", "alt": "Một người chạy bộ trên lối đi trong công viên.", "ja": "公園を走る", "vi": "Chạy trong công viên.", "hiragana": "こうえんをはしる" },
  "vocab:2:酸っぱい": { "image": "n4-example-sour-lemon.webp", "alt": "Một người chun mặt khi nếm miếng chanh vàng.", "ja": "レモンが酸っぱい", "vi": "Chanh có vị chua.", "hiragana": "れもんがすっぱい" },
  "vocab:4:赤ちゃん": { "image": "n4-example-crying-baby.webp", "alt": "Em bé bật khóc trong vòng tay người đang bế.", "ja": "赤ちゃんが急に泣き出しました", "vi": "Em bé bỗng bật khóc.", "hiragana": "あかちゃんがきゅうになきだしました" },
  "vocab:8:石鹸": { "image": "n4-example-washing-with-soap.webp", "alt": "Hai bàn tay xoa bánh xà phòng tạo bọt bên bồn rửa.", "ja": "石鹸で洗う", "vi": "Rửa bằng xà phòng.", "hiragana": "せっけんであらう" },
  "vocab:9:おにぎり": { "image": "n4-example-shaping-onigiri.webp", "alt": "Một người dùng tay nặn cơm thành nắm hình tam giác.", "ja": "おにぎりを作る", "vi": "Làm cơm nắm.", "hiragana": "おにぎりをつくる" },
  "vocab:11:黒板": { "image": "n4-example-chalk-on-blackboard.webp", "alt": "Một bàn tay dùng phấn trắng viết lên bảng đen trong lớp.", "ja": "黒板に書く", "vi": "Viết lên bảng đen.", "hiragana": "こくばんにかく" },
  "vocab:12:横断歩道": { "image": "n4-example-zebra-crossing.webp", "alt": "Một người đi qua những vạch trắng trên đường.", "ja": "横断歩道を渡る", "vi": "Sang đường ở vạch dành cho người đi bộ.", "hiragana": "おうだんほどうをわたる" },
  "vocab:20:手袋": { "image": "n4-example-put-on-glove.webp", "alt": "Một người kéo chiếc găng tay len lên bàn tay còn lại.", "ja": "手袋をする", "vi": "Đeo găng tay.", "hiragana": "てぶくろをする" },
  "vocab:22:葉書": { "image": "n4-example-mail-a-postcard.webp", "alt": "Một bàn tay đưa tấm bưu thiếp vào khe hòm thư màu đỏ.", "ja": "葉書を出す", "vi": "Gửi bưu thiếp.", "hiragana": "はがきをだす" },
  "vocab:23:登山": { "image": "n4-example-mountain-hiking.webp", "alt": "Một người đeo ba lô đang leo dốc theo lối mòn trên núi.", "ja": "登山が趣味です", "vi": "Leo núi là sở thích của tôi.", "hiragana": "とざんがしゅみです" },
  "kanji:2:風": { "image": "n4-example-windy-day.webp", "alt": "Một người giữ ô trong gió mạnh, lá cây bay tạt sang một phía.", "ja": "今日は風が強いです。", "vi": "Hôm nay gió thổi mạnh.", "hiragana": "きょうはかぜがつよいです。" },
  "kanji:5:届": { "image": "n4-example-parcel-arrival.webp", "alt": "Nhân viên giao hàng đưa bưu kiện cho người nhận ở cửa nhà.", "ja": "荷物が届きました。", "vi": "Bưu kiện đã được giao đến.", "hiragana": "にもつがとどきました。" },
  "kanji:17:池": { "image": "n4-example-pond-in-park.webp", "alt": "Một lối đi uốn quanh hồ nước rộng trong công viên.", "ja": "公園に大きな池があります。", "vi": "Trong công viên có một hồ nước lớn.", "hiragana": "こうえんにおおきないけがあります。" },
  "kanji:20:取": { "image": "n4-example-take-book-from-shelf.webp", "alt": "Một bàn tay đang rút cuốn sách đỏ ra khỏi kệ.", "ja": "棚から本を取ってください。", "vi": "Hãy lấy cuốn sách trên kệ xuống.", "hiragana": "たなからほんをとってください。" },
  "kanji:13:建": { "image": "n4-example-plan-to-build-house.webp", "alt": "Hai người xem bản vẽ ngôi nhà trên khu đất đã đóng cọc đánh dấu.", "ja": "新しい家を建てたいです。", "vi": "Tôi muốn xây một ngôi nhà mới.", "hiragana": "あたらしいいえをたてたいです。" },
  "kanji:21:絵": { "image": "n4-example-drawing-an-animal.webp", "alt": "Một em nhỏ hào hứng vẽ hình con thỏ bằng bút sáp.", "ja": "子どもが動物の絵を楽しそうに描いています。", "vi": "Một em nhỏ đang vẽ hình con vật, trông rất vui.", "hiragana": "こどもがどうぶつのえをたのしそうにかいています。" },
  "kanji:22:橋": { "image": "n4-example-bridge-to-station.webp", "alt": "Một cây cầu bắc qua sông dẫn đến nhà ga có tàu đang đỗ.", "ja": "あの橋を渡ると駅があります。", "vi": "Qua cây cầu đó là đến ga.", "hiragana": "あのはしをわたるとえきがあります。" },
  "kanji:23:割": { "image": "n4-example-dropped-broken-plate.webp", "alt": "Chiếc đĩa sứ vỡ thành vài mảnh dưới sàn bếp, ngay dưới hai bàn tay vừa buông.", "ja": "お皿を落として割ってしまいました。", "vi": "Tôi lỡ tay làm rơi vỡ cái đĩa.", "hiragana": "おさらをおとしてわってしまいました。" },
  "grammar:11.4": { "image": "n4-example-button-opens-door.webp", "alt": "Hai cảnh liên tiếp: bấm nút cạnh cửa, rồi hai cánh cửa tự trượt mở.", "ja": "このボタンを押すと、ドアが開きます。", "vi": "Bấm nút này thì cửa sẽ mở.", "hiragana": "このぼたんをおすと、どあがあきます。" },
  "grammar:13.1": { "image": "n4-example-praised-by-teacher.webp", "alt": "Giáo viên mỉm cười khen học viên khi trả bài có đánh dấu sao.", "ja": "先生に褒められました。", "vi": "Tôi được giáo viên khen.", "hiragana": "せんせいにほめられました。" },
  "grammar:14.2": { "image": "n4-example-study-with-music.webp", "alt": "Một người đeo tai nghe trong lúc viết bài vào vở.", "ja": "音楽を聞きながら、勉強します。", "vi": "Tôi vừa nghe nhạc vừa học bài.", "hiragana": "おんがくをききながら、べんきょうします。" },
  "grammar:16.2": { "image": "n4-example-book-hotel-in-advance.webp", "alt": "Một người đặt khách sạn trước ở nhà rồi đến quầy lễ tân nhận phòng.", "ja": "ホテルを予約しておきます。", "vi": "Tôi sẽ đặt khách sạn trước.", "hiragana": "ほてるをよやくしておきます。" },
  "grammar:10.1": { "image": "n4-example-wants-to-buy-a-game.webp", "alt": "Cậu em trai hào hứng chỉ vào hộp trò chơi trong tủ kính.", "ja": "弟はゲームを買いたがっています。", "vi": "Em trai tôi đang muốn mua một trò chơi điện tử.", "hiragana": "おとうとはげーむをかいたがっています。" },
  "grammar:20.2": { "image": "n4-example-daily-morning-jog.webp", "alt": "Một người chạy bộ ven sông lúc bình minh, cạnh khung nhỏ buộc giày và đánh dấu lịch luyện tập.", "ja": "毎朝ジョギングすることにしています。", "vi": "Tôi tự đặt cho mình thói quen chạy bộ mỗi sáng.", "hiragana": "まいあさじょぎんぐすることにしています。" },
  "grammar:22.3": { "image": "n4-example-finish-the-marathon.webp", "alt": "Cùng một vận động viên ở hai thời điểm: đã thấm mệt trên đường chạy rồi vượt vạch đích.", "ja": "マラソンを走り切りました。", "vi": "Tôi đã chạy hết cự ly marathon.", "hiragana": "まらそんをはしりきりました。" },
  "grammar:23.3": { "image": "n4-example-scared-of-dog.webp", "alt": "Cô bé lùi lại và bám tay áo chị khi thấy một chú chó có dây dắt.", "ja": "妹は犬を怖がっています。", "vi": "Em gái tôi đang sợ con chó.", "hiragana": "いもうとはいぬをこわがっています。" },
  "vocab:1:押す": { "image": "n4-example-press-for-change.webp", "alt": "Một ngón tay ấn nút máy bán hàng trong lúc tiền xu rơi xuống khay trả tiền thừa.", "ja": "このボタンを押すと、お釣りが出ます。", "vi": "Ấn nút này thì máy sẽ trả tiền thừa.", "hiragana": "このぼたんをおすと、おつりがでます。" },
  "vocab:4:息子": { "image": "n4-example-paper-plane-for-son.webp", "alt": "Một người cha đưa chiếc máy bay giấy vừa gấp cho con trai.", "ja": "わたしは息子に紙飛行機を作ってやりました。", "vi": "Tôi đã gấp máy bay giấy cho con trai.", "hiragana": "わたしはむすこにかみひこうきをつくってやりました。" },
  "vocab:6:海岸": { "image": "n4-example-walk-along-shore.webp", "alt": "Một người đi bộ trên bờ cát, để lại dấu chân cạnh mép sóng.", "ja": "海岸を歩く", "vi": "Đi bộ dọc bờ biển.", "hiragana": "かいがんをあるく" },
  "vocab:8:壁": { "image": "n4-example-hang-picture-on-wall.webp", "alt": "Một người dùng hai tay treo khung tranh phong cảnh lên tường.", "ja": "壁に絵を掛ける", "vi": "Treo tranh lên tường.", "hiragana": "かべにえをかける" },
  "vocab:9:弁当": { "image": "n4-example-pack-a-lunch-box.webp", "alt": "Một người mẹ xếp trứng cuộn vào hộp cơm cùng cơm và rau.", "ja": "母は毎日お弁当を作っています。", "vi": "Ngày nào mẹ tôi cũng chuẩn bị cơm hộp.", "hiragana": "はははまいにちおべんとうをつくっています。" },
  "vocab:12:ホーム": { "image": "n4-example-wait-on-platform.webp", "alt": "Vài hành khách đứng sau dải gạch nổi trên sân ga để chờ tàu.", "ja": "ホームで電車を待つ", "vi": "Chờ tàu ở sân ga.", "hiragana": "ほーむででんしゃをまつ" },
  "vocab:21:玄関": { "image": "n4-example-take-shoes-off-in-genkan.webp", "alt": "Một người cởi giày ở phần sàn gạch thấp trước khi bước lên sàn gỗ trong nhà.", "ja": "玄関で靴を脱ぐ", "vi": "Cởi giày ở lối vào nhà.", "hiragana": "げんかんでくつをぬぐ" },
  "vocab:23:マラソン": { "image": "n4-example-join-the-marathon.webp", "alt": "Một nhóm vận động viên cùng chạy trên đường đua, khán giả đứng sau rào chắn.", "ja": "マラソンに参加する", "vi": "Tham gia chạy marathon.", "hiragana": "まらそんにさんかする" },
  "kanji:2:草": { "image": "n4-example-sit-on-grass.webp", "alt": "Một người ngồi xếp bằng trên bãi cỏ, tay chạm những ngọn cỏ.", "ja": "草の上に座りました。", "vi": "Tôi đã ngồi trên cỏ.", "hiragana": "くさのうえにすわりました。" },
  "kanji:5:走": { "image": "n4-example-run-with-music.webp", "alt": "Một người đeo tai nghe và chạy bộ theo lối đi trong công viên.", "ja": "走りながら音楽を聞くのが好きです。", "vi": "Tôi thích vừa chạy bộ vừa nghe nhạc.", "hiragana": "はしりながらおんがくをきくのがすきです。" },
  "kanji:6:答": { "image": "n4-example-write-an-answer.webp", "alt": "Giáo viên chỉ vào chỗ trả lời trên phiếu bài tập trong lúc học viên viết.", "ja": "答えを書いてください。", "vi": "Hãy viết câu trả lời.", "hiragana": "こたえをかいてください。" },
  "kanji:11:発": { "image": "n4-example-discover-cafe.webp", "alt": "Một người đi bộ ngạc nhiên khi phát hiện một quán cà phê nhỏ bên đường.", "ja": "新しいカフェを発見した", "vi": "Tôi phát hiện một quán cà phê mới.", "hiragana": "あたらしいかふぇをはっけんした" },
  "kanji:12:決": { "image": "n4-example-choose-a-travel-date.webp", "alt": "Hai người cùng chọn một ngày trên lịch, bên cạnh có bản đồ và va li.", "ja": "旅行の日を決めましょう。", "vi": "Mình cùng chọn ngày đi du lịch nhé.", "hiragana": "りょこうのひをきめましょう。" },
  "kanji:16:工": { "image": "n4-example-work-at-car-factory.webp", "alt": "Một công nhân đeo kính bảo hộ kiểm tra thân ô tô trên dây chuyền lắp ráp.", "ja": "父は自動車工場で働いています", "vi": "Bố tôi làm việc ở nhà máy ô tô.", "hiragana": "ちちはじどうしゃこうじょうではたらいています" },
  "kanji:21:育": { "image": "n4-example-grow-herbs-on-balcony.webp", "alt": "Một người mẹ tưới các chậu rau thơm ở ban công căn hộ.", "ja": "母はベランダでハーブを育てるのが好きです。", "vi": "Mẹ tôi thích trồng rau thơm ngoài ban công.", "hiragana": "はははべらんだではーぶをそだてるのがすきです。" },
  "kanji:23:皿": { "image": "n4-example-five-plates-on-table.webp", "alt": "Năm chiếc đĩa đặt tách biệt trên mặt bàn gỗ.", "ja": "テーブルの上に皿が五枚あります。", "vi": "Trên bàn có năm cái đĩa.", "hiragana": "てーぶるのうえにさらがごまいあります。" },
  "grammar:9.3": { "image": "n4-example-mountain-visible-from-here.webp", "alt": "Một người đứng ở đài quan sát và chỉ về ngọn núi nhìn thấy rõ phía xa.", "ja": "ここから山が見えます。", "vi": "Từ đây có thể nhìn thấy núi.", "hiragana": "ここからやまがみえます。" },
  "grammar:10.4": { "image": "n4-example-ask-to-open-window.webp", "alt": "Một học viên lịch sự ra hiệu về phía cửa sổ để bạn cùng lớp mở giúp.", "ja": "窓を開けてくれませんか。", "vi": "Bạn mở cửa sổ giúp tôi được không?", "hiragana": "まどをあけてくれませんか。" },
  "grammar:11.5": { "image": "n4-example-soccer-despite-rain.webp", "alt": "Các em vẫn đá bóng dưới mưa, nước bắn lên quanh quả bóng.", "ja": "雨が降っても、サッカーをします。", "vi": "Dù trời mưa, chúng tôi vẫn chơi bóng đá.", "hiragana": "あめがふっても、さっかーをします。" },
  "grammar:13.4": { "image": "n4-example-foot-stepped-on-train.webp", "alt": "Một hành khách nhăn mặt khi người bên cạnh giẫm lên mũi giày mình trên tàu.", "ja": "電車で足を踏まれました。", "vi": "Tôi bị người khác giẫm lên chân trên tàu điện.", "hiragana": "でんしゃであしをふまれました。" },
  "grammar:14.5": { "image": "n4-example-follow-the-instructions.webp", "alt": "Một người lắp xong ghế đẩu gỗ theo hình hướng dẫn trong quyển sách mở cạnh đó.", "ja": "説明書のとおりに作りました。", "vi": "Tôi đã làm đúng theo sách hướng dẫn.", "hiragana": "せつめいしょのとおりにつくりました。" },
  "grammar:16.4": { "image": "n4-example-try-on-jacket.webp", "alt": "Một khách đưa chiếc áo khoác lên và ra hiệu hỏi nhân viên về phòng thử đồ.", "ja": "この服を着てみてもいいですか。", "vi": "Tôi mặc thử chiếc áo này được không?", "hiragana": "このふくをきてみてもいいですか。" },
  "grammar:21.7": { "image": "n4-example-smell-fresh-bread.webp", "alt": "Một người mỉm cười hít hương thơm bốc lên từ khay bánh mì nóng.", "ja": "いいにおいがします。", "vi": "Thơm quá.", "hiragana": "いいにおいがします。" },
  "grammar:22.4": { "image": "n4-example-fell-asleep-during-homework.webp", "alt": "Một học viên ngủ gục bên quyển vở còn làm dở.", "ja": "宿題をやりかけて、寝てしまいました。", "vi": "Tôi đang làm dở bài tập thì ngủ quên mất.", "hiragana": "しゅくだいをやりかけて、ねてしまいました。" },
  "vocab:1:喜ぶ": { "image": "n4-example-delighted-at-zoo.webp", "alt": "Các em nhỏ reo vui khi một con hươu cao cổ cúi đầu về phía hàng rào.", "ja": "動物園で子どもたちがきりんを見て喜びました", "vi": "Các em nhỏ reo vui khi nhìn thấy hươu cao cổ ở sở thú.", "hiragana": "どうぶつえんでこどもたちがきりんをみてよろこびました" },
  "vocab:6:港": { "image": "n4-example-boat-in-harbor.webp", "alt": "Một chiếc tàu đang neo cạnh cầu tàu trong vùng nước yên của cảng.", "ja": "港に船がある", "vi": "Trong cảng có một chiếc tàu.", "hiragana": "みなとにふねがある" },
  "vocab:18:バイオリン": { "image": "n4-example-learning-the-violin.webp", "alt": "Một em nhỏ tập kéo vĩ cầm dưới sự hướng dẫn của giáo viên.", "ja": "娘はバイオリンを習っています。", "vi": "Con gái tôi đang học chơi đàn vĩ cầm.", "hiragana": "むすめはばいおりんをならっています。" },
  "vocab:21:屋上": { "image": "n4-example-rooftop-laundry.webp", "alt": "Một người kẹp quần áo vừa giặt lên dây phơi trên sân thượng.", "ja": "屋上で洗濯物を干す", "vi": "Phơi đồ giặt trên sân thượng.", "hiragana": "おくじょうでせんたくものをほす" },
  "vocab:8:畳": { "image": "n4-example-room-with-tatami.webp", "alt": "Một căn phòng kiểu Nhật có bàn thấp và sàn trải các tấm tatami.", "ja": "畳の部屋", "vi": "Căn phòng trải chiếu tatami.", "hiragana": "たたみのへや" },
  "vocab:12:渋滞": { "image": "n4-example-street-traffic-jam.webp", "alt": "Nhiều ô tô xếp hàng sát nhau trên con phố đang ùn tắc.", "ja": "道が渋滞している", "vi": "Đường đang ùn tắc.", "hiragana": "みちがじゅうたいしている" },
  "vocab:19:〜頭": { "image": "n4-example-five-cows-in-pasture.webp", "alt": "Năm con bò đứng tách biệt trong đồng cỏ có hàng rào.", "ja": "牛が五頭いる", "vi": "Có năm con bò.", "hiragana": "うしがごとういる" },
  "vocab:23:柔道": { "image": "n4-example-learn-judo-at-dojo.webp", "alt": "Người hướng dẫn và học viên mặc võ phục judo, cúi chào nhau trên thảm tập.", "ja": "柔道を習う", "vi": "Học judo.", "hiragana": "じゅうどうをならう" },
  "kanji:1:声": { "image": "n4-example-listen-to-birdsong.webp", "alt": "Một người áp tay vào tai khi nghe chim hót trên cành thấp.", "ja": "鳥の声が聞こえますか。", "vi": "Bạn có nghe thấy tiếng chim hót không?", "hiragana": "とりのこえがきこえますか。" },
  "kanji:2:石": { "image": "n4-example-bridge-made-of-stone.webp", "alt": "Hai người nhìn về cây cầu vòm được xây bằng các khối đá ghép.", "ja": "あの橋は石で作られました。", "vi": "Cây cầu kia được xây bằng đá.", "hiragana": "あのはしはいしでつくられました。" },
  "kanji:3:夕": { "image": "n4-example-return-home-at-dusk.webp", "alt": "Một người đeo túi đi về nhà khi trời chạng vạng.", "ja": "夕方に帰ります。", "vi": "Tôi về nhà lúc chiều tối.", "hiragana": "ゆうがたにかえります。" },
  "kanji:7:村": { "image": "n4-example-living-in-a-small-village.webp", "alt": "Một người chăm chậu cây trước nhà, quanh đó là vài mái nhà và ruộng nhỏ.", "ja": "小さい村に住んでいます。", "vi": "Tôi sống ở một ngôi làng nhỏ.", "hiragana": "ちいさいむらにすんでいます。" },
  "kanji:8:色": { "image": "n4-example-buy-brown-shoes.webp", "alt": "Nhân viên cửa hàng đưa cho khách hộp đựng một đôi giày màu nâu.", "ja": "茶色い靴を買った", "vi": "Tôi đã mua một đôi giày màu nâu.", "hiragana": "ちゃいろいくつをかった" },
  "kanji:21:歯": { "image": "n4-example-brush-teeth-before-bed.webp", "alt": "Một người mặc đồ ngủ đánh răng trước gương, ngoài cửa sổ có trăng.", "ja": "寝る前に必ず歯を磨いてから寝ます。", "vi": "Tối nào tôi cũng đánh răng rồi mới đi ngủ.", "hiragana": "ねるまえにかならずはをみがいてからねます。" },
  "kanji:22:消": { "image": "n4-example-erase-a-pencil-line.webp", "alt": "Một bàn tay dùng cục tẩy xóa một đoạn nét bút chì trên giấy.", "ja": "消しゴムで消す", "vi": "Xóa bằng cục tẩy.", "hiragana": "けしごむでけす" },
  "kanji:23:帽": { "image": "n4-example-put-on-hat-and-go-out.webp", "alt": "Một người đội mũ có vành và bước ra khỏi cửa nhà.", "ja": "帽子をかぶって出かけました。", "vi": "Tôi đội mũ rồi đi ra ngoài.", "hiragana": "ぼうしをかぶってでかけました。" },
  "grammar:8.3": { "image": "n4-example-do-not-touch.webp", "alt": "Nhân viên bảo tàng giơ tay ngăn khách chạm vào bình gốm.", "ja": "触るな！", "vi": "Không được chạm vào!", "hiragana": "さわるな！" },
  "grammar:9.4": { "image": "n4-example-contrast-two-room-views.webp", "alt": "Một phòng nhìn ra biển, còn cửa sổ phòng kia nhìn ra bức tường đối diện.", "ja": "この部屋からは海が見えますが、あの部屋からは見えません。", "vi": "Từ phòng này có thể nhìn thấy biển, còn từ phòng kia thì không.", "hiragana": "このへやからはうみがみえますが、あのへやからはみえません。" },
  "grammar:10.6": { "image": "n4-example-which-bus-should-i-take.webp", "alt": "Một hành khách cầm bản đồ hỏi nhân viên ở bến có hai chiếc xe buýt.", "ja": "どのバスに乗ればいいですか。", "vi": "Tôi nên đi xe buýt nào?", "hiragana": "どのばすにのればいいですか。" },
  "grammar:11.3": { "image": "n4-example-recommend-a-japanese-book.webp", "alt": "Một người bạn chỉ vào cuốn sách mình giới thiệu cho người đang học tiếng Nhật.", "ja": "日本語を勉強するなら、この本がいいです。", "vi": "Nếu bạn định học tiếng Nhật, cuốn này hay đấy.", "hiragana": "にほんごをべんきょうするなら、このほんがいいです。" },
  "grammar:13.3": { "image": "n4-example-made-to-work-overtime.webp", "alt": "Người quản lý đặt thêm hồ sơ trước một nhân viên mệt mỏi trong văn phòng đã tối.", "ja": "毎日残業をさせられます。", "vi": "Ngày nào tôi cũng bị bắt làm thêm giờ.", "hiragana": "まいにちざんぎょうをさせられます。" },
  "grammar:14.6": { "image": "n4-example-school-without-breakfast.webp", "alt": "Bữa sáng còn nguyên trên bàn, còn học sinh đã đeo cặp và đi tới cổng trường.", "ja": "朝ごはんを食べないで学校に行きました。", "vi": "Tôi đi học mà chưa ăn sáng.", "hiragana": "あさごはんをたべないでがっこうにいきました。" },
  "grammar:16.1": { "image": "n4-example-calendar-already-hung.webp", "alt": "Một tờ lịch đã được treo ngay ngắn trên tường phía trên bàn làm việc.", "ja": "壁にカレンダーが掛けてあります。", "vi": "Lịch đã được treo sẵn trên tường.", "hiragana": "かべにかれんだーがかけてあります。" },
  "grammar:21.6": { "image": "n4-example-ask-room-size.webp", "alt": "Một người hỏi về diện tích căn phòng khi nhân viên đo chiều dài sàn bằng thước dây.", "ja": "この部屋の広さはどのぐらいですか。", "vi": "Diện tích căn phòng này khoảng bao nhiêu?", "hiragana": "このへやのひろさはどのぐらいですか。" },
  "vocab:1:歌う": { "image": "n4-example-action-sing.webp", "alt": "Cô gái cầm micro hát.", "ja": "歌を歌う", "vi": "Hát một bài.", "hiragana": "うたをうたう" },
  "vocab:1:選ぶ": { "image": "n4-example-action-gift.webp", "alt": "Cô gái phân vân giữa hai hộp quà.", "ja": "プレゼントを選ぶ", "vi": "Chọn quà.", "hiragana": "ぷれぜんとをえらぶ" },
  "vocab:1:乾く": { "image": "n4-example-action-dry.webp", "alt": "Áo và khăn phơi dưới nắng.", "ja": "洗濯物が乾く", "vi": "Quần áo giặt xong đã khô.", "hiragana": "せんたくものがかわく" },
  "vocab:1:切る": { "image": "n4-example-action-cut.webp", "alt": "Đôi tay dùng kéo cắt tờ giấy đỏ.", "ja": "紙を切る", "vi": "Cắt giấy.", "hiragana": "かみをきる" },
  "vocab:1:滑る": { "image": "n4-example-action-slip.webp", "alt": "Người đi bộ bị trượt chân trên đường đóng băng.", "ja": "道で滑る", "vi": "Trượt chân trên đường.", "hiragana": "みちですべる" },
  "vocab:1:足す": { "image": "n4-example-action-water.webp", "alt": "Một người rót thêm nước vào cốc.", "ja": "水を足す", "vi": "Thêm nước.", "hiragana": "みずをたす" },
  "vocab:1:届く": { "image": "n4-example-action-delivery.webp", "alt": "Người phụ nữ nhận bưu kiện ở cửa nhà.", "ja": "荷物が届く", "vi": "Hàng được giao đến.", "hiragana": "にもつがとどく" },
  "vocab:1:飛ぶ": { "image": "n4-example-action-fly.webp", "alt": "Đàn chim én bay trên nền trời xanh.", "ja": "鳥が飛ぶ", "vi": "Chim bay.", "hiragana": "とりがとぶ" },
  "vocab:1:泣く": { "image": "n4-example-action-cry.webp", "alt": "Em bé khóc, nước mắt lăn trên má.", "ja": "赤ちゃんが泣く", "vi": "Em bé khóc.", "hiragana": "あかちゃんがなく" },
  "vocab:1:運ぶ": { "image": "n4-example-action-carry.webp", "alt": "Chàng trai bê thùng đồ bên xe tải.", "ja": "荷物を運ぶ", "vi": "Chuyển đồ.", "hiragana": "にもつをはこぶ" },
  "vocab:1:拾う": { "image": "n4-example-action-litter.webp", "alt": "Cô gái nhặt chai nhựa trong công viên.", "ja": "ゴミを拾う", "vi": "Nhặt rác.", "hiragana": "ごみをひろう" }
};
const n4Images = /* @__PURE__ */ Object.assign({ "../assets/lesson-illustrations/n4-example-action-carry.webp": () => __vitePreload(() => import("./n4-example-action-carry-CBi-7elQ.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-cry.webp": () => __vitePreload(() => import("./n4-example-action-cry-DC2a-_JB.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-cut.webp": () => __vitePreload(() => import("./n4-example-action-cut-5GYqvz7K.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-dance.webp": () => __vitePreload(() => import("./n4-example-action-dance-CQn0SMPi.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-delivery.webp": () => __vitePreload(() => import("./n4-example-action-delivery-BLVVpQB2.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-dry.webp": () => __vitePreload(() => import("./n4-example-action-dry-1og5Gsi_.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-fit.webp": () => __vitePreload(() => import("./n4-example-action-fit-9r-kYFIc.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-fly.webp": () => __vitePreload(() => import("./n4-example-action-fly-q62B808E.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-gather.webp": () => __vitePreload(() => import("./n4-example-action-gather-B2FEkHH6.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-gift.webp": () => __vitePreload(() => import("./n4-example-action-gift-B7ven5so.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-hurry.webp": () => __vitePreload(() => import("./n4-example-action-hurry-lqoXMGWW.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-letter.webp": () => __vitePreload(() => import("./n4-example-action-letter-DjeTxceQ.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-litter.webp": () => __vitePreload(() => import("./n4-example-action-litter-B9UdsOq_.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-open.webp": () => __vitePreload(() => import("./n4-example-action-open-C7zSMf9L.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-return.webp": () => __vitePreload(() => import("./n4-example-action-return-BiRI8zgM.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-sell.webp": () => __vitePreload(() => import("./n4-example-action-sell-CQQaFVP5.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-sing.webp": () => __vitePreload(() => import("./n4-example-action-sing-CrC-6RU3.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-slip.webp": () => __vitePreload(() => import("./n4-example-action-slip-B_UnKjn4.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-sorry.webp": () => __vitePreload(() => import("./n4-example-action-sorry-D0AkahcY.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-stairs.webp": () => __vitePreload(() => import("./n4-example-action-stairs-BudPUowb.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-type.webp": () => __vitePreload(() => import("./n4-example-action-type-CZzIiLm5.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-walk.webp": () => __vitePreload(() => import("./n4-example-action-walk-CVPOq7g6.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-wash.webp": () => __vitePreload(() => import("./n4-example-action-wash-Bvuhp49D.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-action-water.webp": () => __vitePreload(() => import("./n4-example-action-water-D9O8tg51.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-ask-room-size.webp": () => __vitePreload(() => import("./n4-example-ask-room-size-5Rnawe9A.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-ask-to-open-window.webp": () => __vitePreload(() => import("./n4-example-ask-to-open-window-CfgTE_f9.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-boat-in-harbor.webp": () => __vitePreload(() => import("./n4-example-boat-in-harbor-MPLXn_sX.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-book-hotel-in-advance.webp": () => __vitePreload(() => import("./n4-example-book-hotel-in-advance-R7dEEdic.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-bridge-made-of-stone.webp": () => __vitePreload(() => import("./n4-example-bridge-made-of-stone-BLncWfYg.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-bridge-to-station.webp": () => __vitePreload(() => import("./n4-example-bridge-to-station-C6kJLGzz.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-brush-teeth-before-bed.webp": () => __vitePreload(() => import("./n4-example-brush-teeth-before-bed-cGaAZAo-.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-button-opens-door.webp": () => __vitePreload(() => import("./n4-example-button-opens-door-D6WxGkzb.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-buy-brown-shoes.webp": () => __vitePreload(() => import("./n4-example-buy-brown-shoes-D9YTu6Cl.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-calendar-already-hung.webp": () => __vitePreload(() => import("./n4-example-calendar-already-hung-CGj7-DEG.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-chalk-on-blackboard.webp": () => __vitePreload(() => import("./n4-example-chalk-on-blackboard-Db2auwuY.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-choose-a-travel-date.webp": () => __vitePreload(() => import("./n4-example-choose-a-travel-date-BvqyJC02.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-contrast-two-room-views.webp": () => __vitePreload(() => import("./n4-example-contrast-two-room-views-BCqaXiSV.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-crying-baby.webp": () => __vitePreload(() => import("./n4-example-crying-baby-DD3DKluf.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-daily-morning-jog.webp": () => __vitePreload(() => import("./n4-example-daily-morning-jog-BP9udscQ.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-delighted-at-zoo.webp": () => __vitePreload(() => import("./n4-example-delighted-at-zoo-TWNAL3F9.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-discover-cafe.webp": () => __vitePreload(() => import("./n4-example-discover-cafe-BQ4s3Js3.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-do-not-touch.webp": () => __vitePreload(() => import("./n4-example-do-not-touch-ogTbUjfU.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-drawing-an-animal.webp": () => __vitePreload(() => import("./n4-example-drawing-an-animal-ZljsFOXR.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-dropped-broken-plate.webp": () => __vitePreload(() => import("./n4-example-dropped-broken-plate-DH8-bDn6.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-erase-a-pencil-line.webp": () => __vitePreload(() => import("./n4-example-erase-a-pencil-line-RtCm1Nay.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-fell-asleep-during-homework.webp": () => __vitePreload(() => import("./n4-example-fell-asleep-during-homework-QRw-xtLd.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-finish-the-marathon.webp": () => __vitePreload(() => import("./n4-example-finish-the-marathon-Cv9f1r5G.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-five-cows-in-pasture.webp": () => __vitePreload(() => import("./n4-example-five-cows-in-pasture-BByvC9Jp.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-five-plates-on-table.webp": () => __vitePreload(() => import("./n4-example-five-plates-on-table-BpvZceXd.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-follow-the-instructions.webp": () => __vitePreload(() => import("./n4-example-follow-the-instructions-BkN_1OYR.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-foot-stepped-on-train.webp": () => __vitePreload(() => import("./n4-example-foot-stepped-on-train-CSJae93W.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-grow-herbs-on-balcony.webp": () => __vitePreload(() => import("./n4-example-grow-herbs-on-balcony-BN7C7j5n.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-hang-picture-on-wall.webp": () => __vitePreload(() => import("./n4-example-hang-picture-on-wall-B9DY1xR5.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-jacket-fits.webp": () => __vitePreload(() => import("./n4-example-jacket-fits-9JYIgShK.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-join-the-marathon.webp": () => __vitePreload(() => import("./n4-example-join-the-marathon-BDK2Vk2W.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-learn-judo-at-dojo.webp": () => __vitePreload(() => import("./n4-example-learn-judo-at-dojo-DCNKrFSA.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-learning-the-violin.webp": () => __vitePreload(() => import("./n4-example-learning-the-violin-DnoK3Nly.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-listen-to-birdsong.webp": () => __vitePreload(() => import("./n4-example-listen-to-birdsong-DDaV6Cw4.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-living-in-a-small-village.webp": () => __vitePreload(() => import("./n4-example-living-in-a-small-village-BFFYkroX.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-made-to-work-overtime.webp": () => __vitePreload(() => import("./n4-example-made-to-work-overtime-C2zrSfaI.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-mail-a-postcard.webp": () => __vitePreload(() => import("./n4-example-mail-a-postcard-VDpLlb9d.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-meeting-a-friend.webp": () => __vitePreload(() => import("./n4-example-meeting-a-friend-D9rVyI-K.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-mountain-hiking.webp": () => __vitePreload(() => import("./n4-example-mountain-hiking--QXCzUUL.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-mountain-visible-from-here.webp": () => __vitePreload(() => import("./n4-example-mountain-visible-from-here-Dy_dGf4l.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-pack-a-lunch-box.webp": () => __vitePreload(() => import("./n4-example-pack-a-lunch-box-BxxjDdeg.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-paper-plane-for-son.webp": () => __vitePreload(() => import("./n4-example-paper-plane-for-son-Cg3Aojwc.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-parcel-arrival.webp": () => __vitePreload(() => import("./n4-example-parcel-arrival-DKiFAvog.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-plan-to-build-house.webp": () => __vitePreload(() => import("./n4-example-plan-to-build-house-BtUgU_G1.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-pond-in-park.webp": () => __vitePreload(() => import("./n4-example-pond-in-park-DsWcG2Mt.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-praised-by-teacher.webp": () => __vitePreload(() => import("./n4-example-praised-by-teacher-C2iwDW5G.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-press-for-change.webp": () => __vitePreload(() => import("./n4-example-press-for-change-DvdoneOT.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-put-on-glove.webp": () => __vitePreload(() => import("./n4-example-put-on-glove-rc6sn5jc.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-put-on-hat-and-go-out.webp": () => __vitePreload(() => import("./n4-example-put-on-hat-and-go-out-Cpz2Lqla.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-recommend-a-japanese-book.webp": () => __vitePreload(() => import("./n4-example-recommend-a-japanese-book-CYDhbr3q.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-return-home-at-dusk.webp": () => __vitePreload(() => import("./n4-example-return-home-at-dusk-q_zNgpgz.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-rooftop-laundry.webp": () => __vitePreload(() => import("./n4-example-rooftop-laundry-dsee7uTI.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-room-with-tatami.webp": () => __vitePreload(() => import("./n4-example-room-with-tatami-_Bybr6-W.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-run-with-music.webp": () => __vitePreload(() => import("./n4-example-run-with-music-CPB6O1tr.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-running-in-park.webp": () => __vitePreload(() => import("./n4-example-running-in-park-D56NGIj3.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-scared-of-dog.webp": () => __vitePreload(() => import("./n4-example-scared-of-dog-qPwVt-hh.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-school-without-breakfast.webp": () => __vitePreload(() => import("./n4-example-school-without-breakfast-BWQTm_7H.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-shaping-onigiri.webp": () => __vitePreload(() => import("./n4-example-shaping-onigiri-DSxZkIcu.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-sit-on-grass.webp": () => __vitePreload(() => import("./n4-example-sit-on-grass-BNFQMJHO.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-smell-fresh-bread.webp": () => __vitePreload(() => import("./n4-example-smell-fresh-bread-B942jE9M.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-soccer-despite-rain.webp": () => __vitePreload(() => import("./n4-example-soccer-despite-rain-CNHxOFnm.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-sour-lemon.webp": () => __vitePreload(() => import("./n4-example-sour-lemon-BCXaO3d7.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-street-traffic-jam.webp": () => __vitePreload(() => import("./n4-example-street-traffic-jam-D6QPqHof.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-study-with-music.webp": () => __vitePreload(() => import("./n4-example-study-with-music-D7gfKx5W.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-take-book-from-shelf.webp": () => __vitePreload(() => import("./n4-example-take-book-from-shelf-BIJzwsme.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-take-shoes-off-in-genkan.webp": () => __vitePreload(() => import("./n4-example-take-shoes-off-in-genkan-DTvuhGqc.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-try-on-jacket.webp": () => __vitePreload(() => import("./n4-example-try-on-jacket-B1XlV9bp.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-wait-on-platform.webp": () => __vitePreload(() => import("./n4-example-wait-on-platform-Dn-tiE_5.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-walk-along-shore.webp": () => __vitePreload(() => import("./n4-example-walk-along-shore-D6_D_GQQ.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-wallet-left-on-train.webp": () => __vitePreload(() => import("./n4-example-wallet-left-on-train-DLgkfrCq.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-wants-to-buy-a-game.webp": () => __vitePreload(() => import("./n4-example-wants-to-buy-a-game-CJyKy7dq.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-washing-with-soap.webp": () => __vitePreload(() => import("./n4-example-washing-with-soap-DOu6XRip.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-which-bus-should-i-take.webp": () => __vitePreload(() => import("./n4-example-which-bus-should-i-take-1J3vJHOD.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-windy-day.webp": () => __vitePreload(() => import("./n4-example-windy-day-BYA6bdef.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-work-at-car-factory.webp": () => __vitePreload(() => import("./n4-example-work-at-car-factory-D17iKgAW.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-write-an-answer.webp": () => __vitePreload(() => import("./n4-example-write-an-answer-DMeHB7uP.js"), true ? [] : void 0, import.meta.url), "../assets/lesson-illustrations/n4-example-zebra-crossing.webp": () => __vitePreload(() => import("./n4-example-zebra-crossing-CH55e8BZ.js"), true ? [] : void 0, import.meta.url) });
const itemIllustrations = Object.entries({ ...n4Examples, ...n5Examples }).map(([key, { image, ...caption }]) => [key, {
  ...caption,
  loadSrc: n4Images[`../assets/lesson-illustrations/${image}`],
  width: 600,
  height: 400
}]);
function example(ja, vi, hiragana) {
  return { ja, vi, hiragana };
}
function scene(loadSrc, alt, ...examples) {
  return { loadSrc, alt, examples, width: 720, height: 480 };
}
const existence = scene(
  () => __vitePreload(() => import("./example-existence-BEpDfcw5.js"), true ? [] : void 0, import.meta.url),
  "Hai cảnh: máy tính trên bàn và mèo trong vườn.",
  example("机の上にコンピューターがあります。", "Có một chiếc máy tính trên bàn.", "つくえのうえにこんぴゅーたーがあります。"),
  example("庭に猫がいます。", "Có một con mèo trong vườn.", "にわにねこがいます。")
);
const umbrellaFavor = scene(
  () => __vitePreload(() => import("./example-umbrella-favor-DWoWZXi-.js"), true ? [] : void 0, import.meta.url),
  "Chị Kimura đưa chiếc ô đỏ cho người đứng đối diện ở cửa nhà.",
  example("木村さんがわたしに傘を貸してくれました。", "Chị Kimura đã cho tôi mượn ô.", "きむらさんがわたしにかさをかしてくれました。"),
  example("わたしは木村さんに傘を貸してもらいました。", "Tôi được chị Kimura cho mượn ô.", "わたしはきむらさんにかさをかしてもらいました。")
);
const door = scene(
  () => __vitePreload(() => import("./example-door-transitivity-BPgY77Zl.js"), true ? [] : void 0, import.meta.url),
  "Bên trái có người mở cửa. Bên phải, cửa đang mở và không có ai.",
  example("私がドアを開けました。", "Tôi đã mở cửa.", "わたしがどあをあけました。"),
  example("ドアが開いています。", "Cửa đang mở.", "どあがあいています。")
);
const breadTiming = scene(
  () => __vitePreload(() => import("./example-bread-timing-CObGOjl3.js"), true ? [] : void 0, import.meta.url),
  "Ba cảnh theo thứ tự: người thợ chuẩn bị cho bánh vào lò, bánh đang nướng, bánh vừa ra lò.",
  example("パンを焼くところです。", "Tôi sắp nướng bánh mì.", "ぱんをやくところです。"),
  example("パンを焼いているところです。", "Tôi đang nướng bánh mì.", "ぱんをやいているところです。"),
  example("パンを焼いたところです。", "Tôi vừa nướng bánh mì xong.", "ぱんをやいたところです。")
);
const examplesByItem = new Map([
  ...itemIllustrations,
  ["minna-grammar:10:Danh từ があります / います", existence],
  ["minna-grammar:24:Động từ thể て もらいます", umbrellaFavor],
  ["minna-grammar:24:Động từ thể て くれます", umbrellaFavor],
  ["minna-grammar:29:Tự động từ và Tha động từ", door],
  ["minna-grammar:46:Động từ thể từ điển / thể ている / thể た + ところです", breadTiming],
  ["minna-11:りんご", scene(
    () => __vitePreload(() => import("./three-apples-at-the-market-Bpnkf7MI.js"), true ? [] : void 0, import.meta.url),
    "Ba quả táo được chọn ở quầy trái cây.",
    example("りんごを三つ買います。", "Tôi mua ba quả táo.", "りんごをみっつかいます。")
  )],
  ["minna-27:台所", scene(
    () => __vitePreload(() => import("./library-vocab-kitchen-location-BkSLi_cW.js"), true ? [] : void 0, import.meta.url),
    "Một người chỉ về phía gian bếp ở cuối hành lang.",
    example("台所は廊下の奥にあります。", "Gian bếp nằm ở cuối hành lang.", "だいどころはろうかのおくにあります。")
  )],
  ["vocab:1:落とす", scene(
    () => __vitePreload(() => import("./example-drop-wallet-BGmIm5Bc.js"), true ? [] : void 0, import.meta.url),
    "Chiếc ví nâu rơi ra khỏi túi áo khi một người đang đi bộ.",
    example("財布を落としてしまいました。", "Tôi lỡ làm rơi ví.", "さいふをおとしてしまいました。")
  )],
  ["vocab:8:鍵", scene(
    () => __vitePreload(() => import("./example-lock-door-Bkehe0kz.js"), true ? [] : void 0, import.meta.url),
    "Một bàn tay xoay chìa khóa ở ổ khóa cửa.",
    example("玄関の鍵をかけます。", "Tôi khóa cửa ra vào.", "げんかんのかぎをかけます。")
  )],
  ["vocab:12:切符", { ...scene(
    () => __vitePreload(() => import("./station-grammar-VZeEVNBw.js"), true ? [] : void 0, import.meta.url),
    "Một hành khách lấy vé rồi bước lên tàu.",
    example("切符を買ってから、電車に乗ります。", "Sau khi mua vé, tôi lên tàu.", "きっぷをかってから、でんしゃにのります。")
  ), height: 360 }],
  ["vocab:13:祭り", scene(
    () => __vitePreload(() => import("./last-night-fireworks-CCcLstjv.js"), true ? [] : void 0, import.meta.url),
    "Người đi lễ hội ngước nhìn pháo hoa.",
    example("お祭りで花火を見ました。", "Tôi đã xem pháo hoa ở lễ hội.", "おまつりではなびをみました。")
  )],
  ["vocab:22:郵便局", getStoryIllustration("post-office")],
  ["vocab:22:小包", getStoryIllustration("post-office")],
  ["kanji:17:貸", scene(
    () => __vitePreload(() => import("./example-loan-pen-DoyYvVE_.js"), true ? [] : void 0, import.meta.url),
    "Một học viên đưa bút cho bạn mượn qua bàn học.",
    example("友達にペンを貸しました。", "Tôi đã cho bạn mượn bút.", "ともだちにぺんをかしました。")
  )],
  ["kanji:17:借", scene(
    () => __vitePreload(() => import("./story-library-B4zVQN0S.js"), true ? [] : void 0, import.meta.url),
    "Độc giả nhận hai cuốn sách ở quầy thư viện.",
    example("図書館で本を借りました。", "Tôi đã mượn sách ở thư viện.", "としょかんでほんをかりました。")
  )],
  ["kanji:20:返", scene(
    () => __vitePreload(() => import("./example-return-book-DaNcwp7R.js"), true ? [] : void 0, import.meta.url),
    "Một độc giả đưa cuốn sách cho thủ thư ở quầy trả sách.",
    example("借りた本を返しました。", "Tôi đã trả cuốn sách mình mượn.", "かりたほんをかえしました。")
  )],
  ["kanji:22:船", scene(
    () => __vitePreload(() => import("./example-ferry-island-Bt_Ut_U4.js"), true ? [] : void 0, import.meta.url),
    "Một chuyến phà chở khách tiến về hòn đảo nhỏ.",
    example("島まで船で行きました。", "Tôi đã đi thuyền ra đảo.", "しままでふねでいきました。")
  )],
  ["kanji:7:駅", scene(
    () => __vitePreload(() => import("./station-cover-Ch3QOLY0.js"), true ? [] : void 0, import.meta.url),
    "Một hành khách đi bộ về phía ga.",
    example("歩いて駅へ行きます。", "Tôi đi bộ đến ga.", "あるいてえきへいきます。")
  )],
  ["kanji:20:遊", scene(
    () => __vitePreload(() => import("./library-kanji-children-playing-in-park-CSaXHM0Q.js"), true ? [] : void 0, import.meta.url),
    "Các em nhỏ chơi bóng trên bãi cỏ trong công viên.",
    example("子供たちは公園で遊んでいます。", "Các em nhỏ đang chơi trong công viên.", "こどもたちはこうえんであそんでいます。")
  )],
  ["grammar:2.4", existence],
  ["grammar:12.2", umbrellaFavor],
  ["grammar:12.3", umbrellaFavor],
  ["grammar:14.1", scene(
    () => __vitePreload(() => import("./example-clean-while-sleeping-DIgw_7mg.js"), true ? [] : void 0, import.meta.url),
    "Mẹ ngủ ở phòng bên trong lúc người con lau bàn.",
    example("母が寝ている間に、部屋を掃除しました。", "Trong lúc mẹ ngủ, tôi đã dọn phòng.", "ははがねているあいだに、へやをそうじしました。")
  )],
  ["grammar:14.4", breadTiming],
  ["grammar:18.1", scene(
    () => __vitePreload(() => import("./example-rain-looks-likely-Dm6rpdnz.js"), true ? [] : void 0, import.meta.url),
    "Một người nhìn đám mây đen bên ngoài khi mặt đường vẫn khô.",
    example("雨が降りそうです。", "Trời có vẻ sắp mưa.", "あめがふりそうです。")
  )],
  ["grammar:18.2", scene(
    () => __vitePreload(() => import("./snow-on-radio-BcwrETEL.js"), true ? [] : void 0, import.meta.url),
    "Một người nghe radio cạnh cửa sổ.",
    example("ラジオによると、明日は雪が降るそうです。", "Theo bản tin trên đài, ngày mai trời sẽ có tuyết.", "らじおによると、あしたはゆきがふるそうです。")
  )],
  ["grammar:23.1", scene(
    () => __vitePreload(() => import("./example-shoes-still-on-CPiAVPIC.js"), true ? [] : void 0, import.meta.url),
    "Một người vẫn mang giày thể thao khi bước lên sàn gỗ trong nhà.",
    example("靴を履いたまま、部屋に入りました。", "Tôi vẫn mang giày khi bước vào phòng.", "くつをはいたまま、へやにはいりました。")
  )]
]);
function getLessonExampleIllustration(scope, item) {
  return examplesByItem.get(`${scope}:${item}`);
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text: entry.kanji, reading: standaloneJapaneseReading(entry) })
          ] }),
          hiragana && (entry.on || entry.kun) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-kanji-readings", children: [
            standaloneJapaneseReading(entry) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-kanji-reading", lang: "ja", children: [
              "🔊 ",
              standaloneJapaneseReading(entry)
            ] }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustrationPreview, { illustration: getLessonExampleIllustration(`kanji:${section.id}`, entry.kanji) }),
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
function LessonVocabularyTable({ entries, caption, illustrationScope }) {
  const [expanded, setExpanded] = reactExports.useState(null);
  const { vietnamese } = reactExports.useContext(LessonReadingContext);
  const rows = reactExports.useMemo(() => entries.map((entry) => ({
    entry,
    examples: vocabularyExamples(entry),
    illustration: getLessonExampleIllustration(illustrationScope, entry.word)
  })), [entries, illustrationScope]);
  const hasExamples = rows.some(({ examples, illustration }) => examples.length > 0 || illustration);
  const columns = 2 + Number(vietnamese) + Number(hasExamples);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-lesson-word-card", style: { padding: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-table-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table n4-lesson-word-table", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: caption }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th-tts", "aria-label": "Phát âm", children: "🔊" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th", children: "Từ" }),
      vietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th", children: "Nghĩa" }),
      hasExamples && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-th n4-lesson-word-table__examples", "aria-label": "Ví dụ", children: "ⓘ" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map(({ entry, examples, illustration }, i) => {
      const isOpen = expanded === i;
      const hasDetails = examples.length > 0 || illustration;
      const illustratedIndex = isOpen && (illustration == null ? void 0 : illustration.ja) ? examples.findIndex((example2) => example2.ja === illustration.ja) : -1;
      const word = entry.word || entry.japanese || entry.kanji || entry.reading || "";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-vocab-row n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-td-tts", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text: word, reading: entry.reading || entry.hiragana || entry.kana, romaji: entry.romaji }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "n4-ct-td-jp", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: word }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: word, reading: entry.reading || entry.hiragana || entry.kana, romaji: entry.romaji })
          ] }),
          vietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-td-meaning", lang: "vi", children: entry.meaning || entry.vietnamese || "" }),
          hasExamples && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-td-muted n4-lesson-word-table__examples", children: hasDetails && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "n4-btn n4-btn-ghost n4-btn-sm",
              "aria-expanded": isOpen,
              "aria-label": `${isOpen ? "Ẩn" : "Hiện"} ví dụ của ${word}`,
              onClick: () => setExpanded(isOpen ? null : i),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: isOpen ? "▲" : illustration ? "🖼️" : "▼" }),
                examples.length || ""
              ]
            }
          ) })
        ] }),
        isOpen && hasDetails && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns, className: "n4-lesson-word-table__expanded", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-example-list", children: [
          examples.map((example2, k) => k === illustratedIndex ? /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustration, { illustration: { ...example2, ...illustration } }, k) : /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example: example2 }, k)),
          illustratedIndex < 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustrationPreview, { illustration }),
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
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      LessonVocabularyTable,
      {
        entries,
        caption: `Từ vựng trong phần ${section.name || section.title}`,
        illustrationScope: String(section.id).startsWith("minna-") ? section.id : `vocab:${section.id}`
      }
    )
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
    const columns = splitRow(heading);
    const rows = lines.slice(2).map(splitRow);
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
          /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustrationPreview, { illustration: getLessonExampleIllustration("grammar", item.id) }),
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
    view === "vocab" && (vocab.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-empty-msg", children: "Không có dữ liệu từ vựng cho bài này." }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LessonVocabularyTable, { entries: vocab, caption: `Từ vựng Minna bài ${lesson.l}`, illustrationScope: `minna-${lesson.l}` })),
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
          /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustrationPreview, { illustration: getLessonExampleIllustration(`minna-grammar:${lesson.l}`, item.title) }),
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
  const verbs = (content.allItems ? content.allItems() : []).filter((it) => it.kind === "vocab" && content.getConjugation(it.key));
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: "n4-reference-verb", style: { display: "block", marginBottom: 6, color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
        "Chọn động từ (",
        verbs.length,
        " từ có sẵn):"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "n4-reference-verb",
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
  const [status, setStatus] = reactExports.useState("loading");
  reactExports.useEffect(() => {
    let active = true;
    __vitePreload(async () => {
      const { ensureReferenceTablesReady } = await import("./content-srs-bootstrap-C0x1OySm.js");
      return { ensureReferenceTablesReady };
    }, true ? __vite__mapDeps([0,1,2,3,4,5,6,7]) : void 0, import.meta.url).then(({ ensureReferenceTablesReady }) => ensureReferenceTablesReady()).then(
      () => {
        if (active) setStatus("ready");
      },
      () => {
        if (active) setStatus("error");
      }
    );
    return () => {
      active = false;
    };
  }, []);
  if (status === "loading") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "status", children: "Đang tải bảng tham khảo…" });
  }
  if (status === "error") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Không thể tải bảng tham khảo. Hãy kiểm tra kết nối rồi tải lại trang." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-primary", onClick: () => window.location.reload(), children: "Tải lại trang" })
    ] });
  }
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
  const illustration = getLessonIllustration(type, section);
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
      japaneseTitle && /* @__PURE__ */ jsxRuntimeExports.jsx(V5IconButton, { label: "Nghe tiêu đề", onClick: () => speakJP(getJapaneseHiragana(title, (section == null ? void 0 : section.hiragana) || (section == null ? void 0 : section.reading), section == null ? void 0 : section.romaji) || title), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 18, "aria-hidden": "true" }) }),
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
      illustration && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustration, { illustration }, key),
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
    selected ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-learn__heading", children: "Thư viện tiếng Nhật" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "v5-learn__heading", children: "Thư viện tiếng Nhật" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-learn__search", children: search })
  ] }) });
}
export {
  MinnaCoursePathHero,
  __clearMinnaIndexScrollSnapshotForTests,
  Content as default,
  findSection
};
