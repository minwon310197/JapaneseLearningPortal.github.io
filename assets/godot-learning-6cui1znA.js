import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
function getLearningFrameUrl() {
  const directory = "game/learning/20359724da6696c7";
  return new URL(`${directory}/index.html`, document.baseURI);
}
const GAME_BOOT_TIMEOUT = 9e4;
function useGamePlayerFocus(dialog, frame, active, ready) {
  reactExports.useEffect(() => {
    if (!active) return void 0;
    const element = dialog.current;
    if (!element) return void 0;
    const keepKeysInDialog = (event) => event.stopPropagation();
    element.addEventListener("keydown", keepKeysInDialog);
    return () => element.removeEventListener("keydown", keepKeysInDialog);
  }, [active, dialog]);
  reactExports.useEffect(() => {
    var _a, _b, _c;
    if (!active || !ready || document.activeElement !== dialog.current) return;
    (_c = (_b = (_a = frame.current) == null ? void 0 : _a.contentDocument) == null ? void 0 : _b.querySelector("canvas")) == null ? void 0 : _c.focus({ preventScroll: true });
  }, [active, dialog, frame, ready]);
}
function GamePlayerLoading({ children }) {
  const [slow, setSlow] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 1e4);
    return () => clearTimeout(timer);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__loading", role: "status", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-godot-learning__loading-mark", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children }),
    slow && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Lần mở đầu có thể lâu hơn. Bạn có thể đóng và quay lại bất cứ lúc nào." })
  ] });
}
function GamePlayerNotice({ message, onRetry }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result n4-godot-learning__recovery", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: onRetry ? "alert" : "status", children: message }),
    onRetry && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", type: "button", onClick: onRetry, children: "Thử lại" })
  ] });
}
export {
  GAME_BOOT_TIMEOUT as G,
  GamePlayerLoading as a,
  GamePlayerNotice as b,
  getLearningFrameUrl as g,
  useGamePlayerFocus as u
};
