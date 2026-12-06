import { j as jsxRuntimeExports, r as reactExports } from "./vendor-react-DMamQVB4.js";
import { h as hasJapaneseText } from "./presentation-Cbe4_HkH.js";
import { s as splitJapaneseReading, g as getJapaneseHiragana } from "./passages-n4-1iYiCIOU.js";
import { s as speakJP } from "./index-I18EiqIr.js";
import { V as Volume2 } from "./vendor-icons-C9qbQYEl.js";
const LessonReadingContext = reactExports.createContext({ hiragana: true, vietnamese: true, romaji: false });
function LessonSpeakButton({ text, speech = text, onSpeak = speakJP }) {
  if (!hasJapaneseText(speech)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-lesson-speak", "aria-label": `Nghe ${text}`, onClick: () => onSpeak(speech), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 17, "aria-hidden": "true" }) });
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-example", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lesson-example__content", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lesson-example__jp", lang: "ja", children: text }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LessonJapaneseNotes,
        {
          text,
          reading: example.hiragana || example.reading || example.kana || reading,
          romaji: example.romaji,
          vi: example.vi,
          hiragana,
          vietnamese
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text })
  ] });
}
function IllustrationImage({ src, alt, width, height }) {
  const [failed, setFailed] = reactExports.useState(false);
  if (failed) return null;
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
  const { src, alt, width, height } = illustration;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "n4-lesson-illustration", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(IllustrationImage, { src, alt, width, height }, src),
    /* @__PURE__ */ jsxRuntimeExports.jsx("figcaption", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseExample, { example: illustration }) })
  ] });
}
export {
  LessonIllustration as L,
  LessonJapaneseNotes as a,
  LessonSpeakButton as b,
  LessonJapaneseExample as c,
  LessonReadingContext as d
};
