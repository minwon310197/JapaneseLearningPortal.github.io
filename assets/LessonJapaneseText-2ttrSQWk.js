import { r as reactExports, j as jsxRuntimeExports, R as React } from "./vendor-react-DMamQVB4.js";
import { b as hasJapaneseText } from "./presentation-CKv-NoqZ.js";
import { s as splitJapaneseReading, g as getJapaneseHiragana, a as getJapaneseRomaji } from "./japanese-learning-support-h3JpDfj-.js";
import { ad as toHiragana, bq as V5Button, ag as safeGetItem, ak as safeSetItem, s as speakJP, br as isSpeaking, bs as onSpeakingChange } from "./index-Do888gHo.js";
import { V as Volume2 } from "./vendor-icons-gY7r2GcS.js";
const exampleReadings = /* @__PURE__ */ new Map([
  ["私は学生です。", ["わたしはがくせいです。", "Watashi wa gakusei desu."]],
  ["わたしは学生です。", ["わたしはがくせいです。", "Watashi wa gakusei desu."]],
  ["りんごを一つ落としてしまいました。", ["りんごをひとつおとしてしまいました。", "Ringo o hitotsu otoshite shimaimashita."]],
  ["昨日、プールで泳いだ。", ["きのう、ぷーるでおよいだ。", "Kinou, puuru de oyoida."]],
  ["雨が降っています。", ["あめがふっています。", "Ame ga futte imasu."]],
  ["ご飯を食べる。", ["ごはんをたべる。", "Gohan o taberu."]],
  ["東京に行く。", ["とうきょうにいく。", "Toukyou ni iku."]],
  ["カフェで勉強する。", ["かふぇでべんきょうする。", "Kafe de benkyou suru."]],
  ["学校へ行く。", ["がっこうへいく。", "Gakkou e iku."]],
  ["友達と映画を見た。", ["ともだちとえいがをみた。", "Tomodachi to eiga o mita."]],
  ["私の本", ["わたしのほん", "Watashi no hon"]],
  ["9時から働く。", ["くじからはたらく。", "Kuji kara hataraku."]],
  ["5時まで働く。", ["ごじまではたらく。", "Goji made hataraku."]],
  ["ケーキよりアイスクリームが好き。", ["けーきよりあいすくりーむがすき。", "Keeki yori aisukuriimu ga suki."]],
  ["私も学生です。", ["わたしもがくせいです。", "Watashi mo gakusei desu."]],
  ["元気ですか。", ["げんきですか。", "Genki desu ka."]],
  ["いい天気ですね。", ["いいてんきですね。", "Ii tenki desu ne."]],
  ["気をつけてよ。", ["きをつけてよ。", "Ki o tsukete yo."]],
  ["りんごやみかんを買った。", ["りんごやみかんをかった。", "Ringo ya mikan o katta."]],
  ["お茶でも飲みませんか。", ["おちゃでものみませんか。", "Ocha demo nomimasen ka."]],
  ["10分ぐらいかかる。", ["じゅっぷんぐらいかかる。", "Juppun gurai kakaru."]],
  ["水だけ飲む。", ["みずだけのむ。", "Mizu dake nomu."]],
  ["一つしかない。", ["ひとつしかない。", "Hitotsu shika nai."]],
  ["テレビばかり見ている。", ["てれびばかりみている。", "Terebi bakari mite iru."]],
  ["一人一つずつ。", ["ひとりひとつずつ。", "Hitori hitotsu zutsu."]],
  ["日本について話す。", ["にほんについてはなす。", "Nihon ni tsuite hanasu."]],
  ["人によって違う。", ["ひとによってちがう。", "Hito ni yotte chigau."]],
  ["雨なのに、出かけた。", ["あめなのに、でかけた。", "Ame na noni, dekaketa."]]
]);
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
const storageKey = "n4_reader_size";
const listeners = /* @__PURE__ */ new Set();
let sessionValue;
function readSize() {
  const value = Number(sessionValue != null ? sessionValue : safeGetItem(storageKey));
  return Number.isInteger(value / 10) && value >= 80 && value <= 150 ? value : 100;
}
function subscribe(listener) {
  listeners.add(listener);
  const sync = (event) => {
    if (event.key === storageKey || event.key === null) {
      sessionValue = void 0;
      listener();
    }
  };
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", sync);
  };
}
function cycle() {
  const current = readSize();
  const next = current >= 150 ? 80 : current + 10;
  safeSetItem(storageKey, String(next));
  sessionValue = safeGetItem(storageKey) === String(next) ? void 0 : next;
  listeners.forEach((listener) => listener());
}
function useStudySize() {
  const percent = reactExports.useSyncExternalStore(subscribe, readSize, () => 100);
  return { percent, cycle };
}
function StudySizeButton({ percent, onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    V5Button,
    {
      variant: "quiet",
      onClick,
      "aria-label": `Cỡ chữ ${percent}%`,
      title: "Tăng 10% mỗi lần, sau 150% quay về 80%",
      children: [
        "Aa ",
        percent,
        "%"
      ]
    }
  );
}
const LessonReadingContext = reactExports.createContext({ hiragana: true, vietnamese: true, romaji: false });
const readingLabels = { hiragana: "Hiragana", romaji: "Romaji", vietnamese: "Tiếng Việt" };
function useReadingPreferences() {
  const { percent, cycle: cycle2 } = useStudySize();
  const [settings, setSettings] = reactExports.useState(() => ({
    hiragana: safeGetItem("n4_reader_hiragana") !== "0",
    vietnamese: safeGetItem("n4_reader_vietnamese") !== "0",
    romaji: safeGetItem("n4_reader_romaji") === "1"
  }));
  reactExports.useEffect(() => {
    for (const [key, enabled] of Object.entries(settings)) safeSetItem("n4_reader_" + key, enabled ? "1" : "0");
  }, [settings]);
  return React.useMemo(() => ({
    ...settings,
    percent,
    cycle: cycle2,
    toggle: (key) => setSettings((previous) => ({ ...previous, [key]: !previous[key] }))
  }), [settings, percent, cycle2]);
}
function ReadingToggles() {
  const preferences = reactExports.useContext(LessonReadingContext);
  if (!preferences.toggle) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    Object.entries(readingLabels).map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(V5Button, { variant: "quiet", "aria-pressed": preferences[key], onClick: () => preferences.toggle(key), children: label }, key)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StudySizeButton, { percent: preferences.percent, onClick: preferences.cycle })
  ] });
}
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
function LessonJapaneseLine({ text = "", reading, romaji, vi, hiragana, vietnamese, showRomaji, grammar = false }) {
  const preferences = reactExports.useContext(LessonReadingContext);
  const source = typeof text === "string" ? text : "";
  const showKana = hiragana != null ? hiragana : preferences.hiragana;
  const showVi = vietnamese != null ? vietnamese : preferences.vietnamese;
  const [exampleKana, exampleLatin] = exampleReadings.get(source) || [];
  const kana = getJapaneseHiragana(source, reading || exampleKana, romaji);
  const aligned = showKana ? segmentLessonRuby(source, kana) : null;
  const terms = grammar ? grammarTermSegments(source) : [];
  const grammarReading = terms.map((term) => term.reading || term.text.replace(/(?<!\S)は(?!\S)/gu, "わ").replace(/(?<!\S)へ(?!\S)/gu, "え")).join("");
  const segments = aligned || (grammar && showKana ? terms : null);
  const glosses = [...new Map(terms.filter((term) => term.vi).map((term) => [term.text, term])).values()];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-lesson-line", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-source n4-lesson-example__jp", lang: "ja", children: segments ? segments.map((segment, index) => segment.reading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("ruby", { children: [
      segment.text,
      /* @__PURE__ */ jsxRuntimeExports.jsx("rp", { children: "(" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rt", { children: segment.reading }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("rp", { children: ")" })
    ] }, index) : /* @__PURE__ */ jsxRuntimeExports.jsx(React.Fragment, { children: segment.text }, index)) : source }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: source, reading: reading || kana || grammarReading, romaji: romaji || exampleLatin, showRomaji, vi, hiragana: showKana && !aligned, vietnamese }),
    grammar && showVi && glosses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-translation n4-lesson-grammar-gloss", lang: "vi", children: glosses.map((term) => `${glosses.length === 1 && source === term.text ? "" : `${term.text}: `}${term.vi}`).join(" · ") })
  ] });
}
function LessonJapaneseNotes({ text, reading, romaji, vi, hiragana, vietnamese, showRomaji }) {
  const preferences = reactExports.useContext(LessonReadingContext);
  const showKana = hiragana != null ? hiragana : preferences.hiragana;
  const latin = showRomaji != null ? showRomaji : preferences.romaji;
  const fullReading = showKana || latin ? getJapaneseHiragana(text, reading, romaji) : "";
  const kana = showKana ? preserveLessonKatakana(text, fullReading) : "";
  const transcription = latin ? typeof romaji === "string" && romaji.trim() || getJapaneseRomaji(fullReading, "", text) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    kana && kana !== text && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-hiragana", lang: "ja", children: kana }),
    transcription && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-romaji", lang: "ja-Latn", children: transcription }),
    (vietnamese != null ? vietnamese : preferences.vietnamese) && vi && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lesson-translation", lang: "vi", children: vi })
  ] });
}
function LessonJapaneseExample({ example, hiragana, vietnamese, showRomaji }) {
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
        showRomaji,
        hiragana,
        vietnamese
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text, reading: kana, romaji: example.romaji })
  ] });
}
export {
  LessonJapaneseExample as L,
  ReadingToggles as R,
  StudySizeButton as S,
  LessonReadingContext as a,
  LessonJapaneseLine as b,
  LessonSpeakButton as c,
  useReadingPreferences as d,
  LessonJapaneseNotes as e,
  exampleReadings as f,
  grammarTermSegments as g,
  segmentLessonRuby as s,
  useStudySize as u
};
