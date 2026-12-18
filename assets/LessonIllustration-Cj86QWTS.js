import { j as jsxRuntimeExports, r as reactExports, R as React } from "./vendor-react-DMamQVB4.js";
import { b as hasJapaneseText } from "./presentation-L3MleVKT.js";
import { s as splitJapaneseReading, g as getJapaneseHiragana } from "./japanese-learning-support-C3qfEJgy.js";
import { ad as toHiragana, s as speakJP, bs as isSpeaking, bt as onSpeakingChange } from "./index-CmGcJhnI.js";
import { V as Volume2 } from "./vendor-icons-gY7r2GcS.js";
const HAN = /^[\p{Script=Han}々〆]+$/u;
const normalize = (value) => toHiragana(value.normalize("NFKC")).replace(/\s/gu, "");
function preserveLessonKatakana(text, reading) {
  if (!text || !reading) return "";
  let result = reading;
  for (const written of new Set(text.match(/[\p{Script=Katakana}ー]+/gu) || [])) {
    const kana = normalize(written);
    const start = result.indexOf(kana);
    if (start < 0 || result.indexOf(kana, start + kana.length) >= 0) return "";
    result = result.slice(0, start) + written + result.slice(start + kana.length);
  }
  return result;
}
function segmentLessonRuby(text, reading) {
  if (typeof text !== "string" || typeof reading !== "string" || text.length > 420 || reading.length > 840) return null;
  const units = text.match(/[\p{Script=Han}々〆]+|[^\p{Script=Han}々〆]+/gu) || [];
  const kana = normalize(reading);
  if (!units.some((unit) => HAN.test(unit)) || !kana || /\p{Script=Han}/u.test(kana)) return null;
  const memo = /* @__PURE__ */ new Map();
  const align = (index, offset) => {
    if (index === units.length) return offset === kana.length ? [[]] : [];
    const key = `${index}:${offset}`;
    if (memo.has(key)) return memo.get(key);
    const unit = units[index];
    const solutions = [];
    if (HAN.test(unit)) {
      for (let end = offset + 1; end <= Math.min(kana.length, offset + unit.length * 12); end++) {
        const pronunciation = kana.slice(offset, end);
        if (!/^[\p{Script=Hiragana}ー]+$/u.test(pronunciation)) break;
        for (const rest of align(index + 1, end)) {
          solutions.push([{ text: unit, reading: pronunciation }, ...rest]);
          if (solutions.length > 1) break;
        }
        if (solutions.length > 1) break;
      }
    } else {
      const anchor = normalize(unit);
      if (kana.startsWith(anchor, offset)) {
        for (const rest of align(index + 1, offset + anchor.length)) solutions.push([{ text: unit }, ...rest]);
      }
    }
    memo.set(key, solutions);
    return solutions;
  };
  const matches = align(0, 0);
  return matches.length === 1 ? matches[0] : null;
}
const LESSON_GRAMMAR_TERMS = Object.freeze({
  名詞: ["めいし", "Danh từ"],
  動詞: ["どうし", "Động từ"],
  助詞: ["じょし", "Trợ từ"],
  形容詞: ["けいようし", "Tính từ"],
  副詞: ["ふくし", "Trạng từ"],
  疑問詞: ["ぎもんし", "Từ nghi vấn"],
  自動詞: ["じどうし", "Tự động từ"],
  他動詞: ["たどうし", "Tha động từ"],
  普通形: ["ふつうけい", "Thể thông thường"],
  丁寧形: ["ていねいけい", "Thể lịch sự"],
  辞書形: ["じしょけい", "Thể từ điển"],
  否定形: ["ひていけい", "Thể phủ định"],
  肯定形: ["こうていけい", "Thể khẳng định"],
  過去形: ["かこけい", "Thể quá khứ"],
  現在形: ["げんざいけい", "Thể hiện tại"],
  可能形: ["かのうけい", "Thể khả năng"],
  意向形: ["いこうけい", "Thể ý chí"],
  命令形: ["めいれいけい", "Thể mệnh lệnh"],
  禁止形: ["きんしけい", "Thể cấm đoán"],
  条件形: ["じょうけんけい", "Thể điều kiện"],
  受身形: ["うけみけい", "Thể bị động"],
  使役形: ["しえきけい", "Thể sai khiến"],
  主語: ["しゅご", "Chủ ngữ"],
  述語: ["じゅつご", "Vị ngữ"],
  目的語: ["もくてきご", "Tân ngữ"]
});
function grammarTermSegments(text) {
  return (text.match(/[\p{Script=Han}々〆]+|[^\p{Script=Han}々〆]+/gu) || []).map((unit) => ({
    text: unit,
    ...LESSON_GRAMMAR_TERMS[unit] ? { reading: LESSON_GRAMMAR_TERMS[unit][0], vi: LESSON_GRAMMAR_TERMS[unit][1] } : {}
  }));
}
const LessonReadingContext = reactExports.createContext({ hiragana: true, vietnamese: true, romaji: false });
let clearPreviousSpeechIndicator;
function LessonSpeakButton({ text, speech = text, reading, romaji, onSpeak = speakJP }) {
  const [playing, setPlaying] = reactExports.useState(false);
  const cleanup = reactExports.useRef(() => {
  });
  reactExports.useEffect(() => () => cleanup.current(), []);
  if (!hasJapaneseText(speech)) return null;
  const play = () => {
    var _a, _b, _c;
    clearPreviousSpeechIndicator == null ? void 0 : clearPreviousSpeechIndicator();
    cleanup.current();
    let unsubscribe;
    let timer;
    let utterance;
    let disposed = false;
    const finish = () => {
      var _a2, _b2;
      if (disposed) return;
      disposed = true;
      clearTimeout(timer);
      unsubscribe == null ? void 0 : unsubscribe();
      (_a2 = utterance == null ? void 0 : utterance.removeEventListener) == null ? void 0 : _a2.call(utterance, "end", finish);
      (_b2 = utterance == null ? void 0 : utterance.removeEventListener) == null ? void 0 : _b2.call(utterance, "error", finish);
      if (clearPreviousSpeechIndicator === finish) clearPreviousSpeechIndicator = void 0;
      setPlaying(false);
    };
    cleanup.current = finish;
    clearPreviousSpeechIndicator = finish;
    try {
      const result = onSpeak(getJapaneseHiragana(speech, reading, romaji) || speech);
      const completion = (_a = result == null ? void 0 : result.promise) != null ? _a : typeof (result == null ? void 0 : result.then) === "function" ? result : null;
      if (completion) {
        setPlaying(true);
        Promise.resolve(completion).then(finish, finish);
      } else {
        utterance = result;
        (_b = utterance == null ? void 0 : utterance.addEventListener) == null ? void 0 : _b.call(utterance, "end", finish);
        (_c = utterance == null ? void 0 : utterance.addEventListener) == null ? void 0 : _c.call(utterance, "error", finish);
        setPlaying(Boolean(result || isSpeaking()));
        unsubscribe = onSpeakingChange((speaking) => {
          if (speaking) {
            clearTimeout(timer);
            setPlaying(true);
          } else finish();
        });
        timer = setTimeout(() => {
          if (!isSpeaking()) finish();
        }, 1500);
      }
    } catch (e) {
      finish();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      className: `n4-lesson-speak${playing ? " is-playing" : ""}`,
      "aria-label": `Nghe ${text}`,
      "aria-busy": playing,
      title: playing ? "Đang phát tiếng Nhật" : "Nghe tiếng Nhật",
      onClick: play,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 17, "aria-hidden": "true" })
    }
  );
}
function LessonJapaneseLine({ text = "", reading, romaji, vi, hiragana, vietnamese, grammar = false }) {
  const preferences = reactExports.useContext(LessonReadingContext);
  const source = typeof text === "string" ? text : "";
  const showKana = hiragana != null ? hiragana : preferences.hiragana;
  const showVi = vietnamese != null ? vietnamese : preferences.vietnamese;
  const kana = getJapaneseHiragana(source, reading, romaji);
  const aligned = showKana ? segmentLessonRuby(source, kana) : null;
  const terms = grammar ? grammarTermSegments(source) : [];
  const segments = aligned || (grammar && showKana ? terms : null);
  const glosses = [...new Map(terms.filter((term) => term.vi).map((term) => [term.text, term])).values()];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-lesson-line", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-source n4-lesson-example__jp", lang: "ja", children: segments ? segments.map((segment, index) => segment.reading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("ruby", { children: [
      segment.text,
      /* @__PURE__ */ jsxRuntimeExports.jsx("rp", { children: "(" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rt", { children: segment.reading }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rp", { children: ")" })
    ] }, index) : /* @__PURE__ */ jsxRuntimeExports.jsx(React.Fragment, { children: segment.text }, index)) : source }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: source, reading: reading || kana, romaji, vi, hiragana: showKana && !aligned, vietnamese }),
    grammar && showVi && glosses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-translation n4-lesson-grammar-gloss", lang: "vi", children: glosses.map((term) => `${glosses.length === 1 && source === term.text ? "" : `${term.text}: `}${term.vi}`).join(" · ") })
  ] });
}
function LessonJapaneseNotes({ text, reading, romaji, vi, hiragana, vietnamese }) {
  const preferences = reactExports.useContext(LessonReadingContext);
  const kana = (hiragana != null ? hiragana : preferences.hiragana) ? preserveLessonKatakana(text, getJapaneseHiragana(text, reading, romaji)) : "";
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lesson-example__content", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      LessonJapaneseLine,
      {
        text,
        reading: kana,
        romaji: example.romaji,
        vi: example.vi,
        hiragana,
        vietnamese
      }
    ) }),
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
  LessonJapaneseExample as b,
  LessonReadingContext as c,
  LessonJapaneseLine as d,
  LessonSpeakButton as e,
  LessonJapaneseNotes as f
};
