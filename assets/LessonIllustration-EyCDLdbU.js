import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { L as LessonJapaneseExample } from "./LessonJapaneseText-AbJ0xLpv.js";
function IllustrationImage({ src: initialSrc, loadSrc, alt, width, height }) {
  const [failed, setFailed] = reactExports.useState(false);
  const [src, setSrc] = reactExports.useState(initialSrc);
  reactExports.useEffect(() => {
    if (!loadSrc) return;
    let active = true;
    loadSrc().then(({ default: url }) => {
      if (active) setSrc(url);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [loadSrc]);
  if (failed || !src) return null;
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- onError handles image loading.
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
    )
  );
}
function LessonIllustration({ illustration }) {
  const { src, loadSrc, alt, width, height, examples } = illustration;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "n4-lesson-illustration", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(IllustrationImage, { src, loadSrc, alt, width, height }, src || alt),
    /* @__PURE__ */ jsxRuntimeExports.jsx("figcaption", { children: (examples || [illustration]).map((example) => /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example }, example.ja)) })
  ] });
}
function LessonIllustrationPreview({ illustration, label = "Xem tranh và câu mẫu" }) {
  const [open, setOpen] = reactExports.useState(false);
  if (!illustration) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-lesson-illustration-preview", onToggle: (event) => setOpen(event.currentTarget.open), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: label }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustration, { illustration })
  ] });
}
export {
  LessonIllustrationPreview as L,
  LessonIllustration as a
};
