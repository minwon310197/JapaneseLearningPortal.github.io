import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
function LessonIllustration({ illustration }) {
  const { src, alt, ja, vi, width, height } = illustration;
  const [failed, setFailed] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "n4-lesson-illustration", children: [
    !failed && // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- onError handles image loading.
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src,
        alt,
        width,
        height,
        loading: "lazy",
        decoding: "async",
        onError: () => setFailed(true)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "ja", children: ja }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { lang: "vi", children: vi })
    ] })
  ] });
}
export {
  LessonIllustration as L
};
