import { j as jsxRuntimeExports, r as reactExports } from "./vendor-react-DMamQVB4.js";
import { b as hasJapaneseText } from "./presentation-BCDDdQBT.js";
import { s as splitJapaneseReading, g as getJapaneseHiragana } from "./japanese-learning-support-BayWMcya.js";
import { s as speakJP } from "./index-DNXqOaP-.js";
import { V as Volume2 } from "./vendor-icons-C9qbQYEl.js";
const LessonReadingContext = reactExports.createContext({ hiragana: true, vietnamese: true, romaji: false });
function LessonSpeakButton({ text, speech = text, reading, romaji, onSpeak = speakJP }) {
  if (!hasJapaneseText(speech)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-lesson-speak", "aria-label": `Nghe ${text}`, onClick: () => onSpeak(getJapaneseHiragana(speech, reading, romaji) || speech), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 17, "aria-hidden": "true" }) });
}
function LessonJapaneseNotes({ text, reading, romaji, vi, hiragana, vietnamese }) {
  const preferences = reactExports.useContext(LessonReadingContext);
  const kana = (hiragana != null ? hiragana : preferences.hiragana) ? getJapaneseHiragana(text, reading, romaji) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    kana && kana !== text && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-hiragana", lang: "ja", children: kana }),
    preferences.romaji && romaji && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-romaji", lang: "ja-Latn", children: romaji }),
    (vietnamese != null ? vietnamese : preferences.vietnamese) && vi && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-translation", lang: "vi", children: vi })
  ] });
}
function LessonJapaneseExample({ example, hiragana, vietnamese }) {
  const source = (example.ja || example.jp || "").replaceAll("**", "");
  const { text, reading } = splitJapaneseReading(source);
  if (!text) return null;
  const kana = example.hiragana || example.reading || example.kana || reading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-example", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-example__content", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lesson-example__jp", lang: "ja", children: text }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LessonJapaneseNotes,
        {
          text,
          reading: kana,
          romaji: example.romaji,
          vi: example.vi,
          hiragana,
          vietnamese
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text, reading: kana, romaji: example.romaji })
  ] });
}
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
  LessonIllustration as a,
  LessonJapaneseNotes as b,
  LessonSpeakButton as c,
  LessonJapaneseExample as d,
  LessonReadingContext as e
};
