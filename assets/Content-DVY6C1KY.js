const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./content-srs-bootstrap-qP1Qx8FY.js","./vendor-runtime-BbOs9S9B.js","./index-BL46NoA9.js","./vendor-react-DMamQVB4.js","./vendor-supabase-WVQeR_KI.js","./vendor-router-Cim16nvG.js","./vendor-icons-D18u9Vg3.js","./index-DaoL8tyb.css"])))=>i.map(i=>d[i]);
import { r as reactExports, j as jsxRuntimeExports, R as React, u as useShallow } from "./vendor-react-DMamQVB4.js";
import { au as content, a5 as kanjiLevel, bv as V5Button, c as useLearningStore, A as getSrsLevel, a9 as makeVocabKey, C as getVocabLabel, W as makeGrammarKey, B as getGrammarLabel, aa as makeKanjiKey, c7 as V5IconButton, s as speakJP, c8 as V5LinkButton, a as useN5Only, b as useDataStore, c9 as SUBJECT_ARCADE_LABELS, ca as subjectArcadePath } from "./index-BL46NoA9.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { l as lessonExamCount, M as MinnaDetail, K as KanjiDetail, V as VocabDetail, G as GrammarDetail } from "./DetailPanels-DSBuEuma.js";
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { N as N5_REFERENCE_TABS, a as filterN5ReferenceRows, f as filterN5Library, l as libraryHasSection } from "./n5-library-CEYPwTm2.js";
import { a as KanjiReadings } from "./KanjiFlashcards-xMX-8d94.js";
import { s as standaloneJapaneseReading } from "./japanese-speech-JXao0-ac.js";
import { u as useReadingPreferences, a as LessonReadingContext, R as ReadingToggles, f as exampleReadings, d as LessonJapaneseLine, b as LessonSpeakButton, g as grammarTermSegments, s as segmentLessonRuby } from "./LessonJapaneseText-CETVtZnf.js";
import { z as Languages, Q as Hash, q as Pencil, Y as Link2, _ as Handshake, $ as Shuffle, a0 as Blocks, a1 as Scale, a2 as Network, a3 as Puzzle, a4 as ClipboardList, u as Library, v as Ruler, N as NotebookPen, B as BookOpen, F as ChevronLeft, e as ChevronRight, D as Search, X, V as Volume2, a5 as Bookmark, a6 as Ellipsis } from "./vendor-icons-D18u9Vg3.js";
import { d as NavLink, L as Link, u as useParams, a as useNavigate, c as useLocation, b as useSearchParams } from "./vendor-router-Cim16nvG.js";
import { b as hasJapaneseText } from "./presentation-gOtQVrai.js";
import { g as getJapaneseHiragana } from "./japanese-learning-support-BmOGlgDO.js";
import { g as getLessonIllustration } from "./lesson-illustrations-DU9Iv2tJ.js";
import { a as LessonIllustration } from "./LessonIllustration-D12qHxdZ.js";
import { d as GodotLessonArcade, c as GodotLearningActivity } from "./GodotLearningActivity-CLfi41OQ.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./story-lesson-illustrations-BQQQ-wea.js";
import "./useDataHelper-CtCGMkXi.js";
import "./lesson-filter-DevUlgtd.js";
import "./useScoreEngine-WKaglSaa.js";
import "./godot-learning-Cu0atD08.js";
import "./keys-WD0HTt1o.js";
import "./godot-learning-web-or2qhft4.js";
import "./godot-minna-puzzles-LqW96Yy_.js";
const stems = {
  行: "い",
  参: "まい",
  来る: "くる",
  食: "た",
  召: "め",
  上: "あ",
  飲: "の",
  見: "み",
  覧: "らん",
  拝見: "はいけん",
  言: "い",
  申: "もう",
  聞: "き",
  伺: "うかが",
  知: "し",
  存: "ぞん",
  会: "あ",
  目: "め",
  与: "あた",
  差: "さ",
  受: "う",
  取: "と",
  思: "おも",
  寝: "ね",
  休: "やす",
  借: "か",
  拝借: "はいしゃく",
  読: "よ",
  拝読: "はいどく",
  書: "か",
  帰: "かえ",
  失礼: "しつれい",
  使: "つか",
  持: "も",
  座: "すわ",
  立: "た",
  送: "おく",
  待: "ま",
  決: "き",
  教: "おし",
  忘: "わす",
  失念: "しつねん",
  買: "か",
  売: "う",
  始: "はじ",
  終: "お",
  住: "す",
  働: "はたら",
  勤: "つと",
  答: "こた",
  話: "はな",
  訪: "たず",
  走: "はし",
  勉強: "べんきょう"
};
function referenceVerbReading(text2) {
  const kana = text2.replace(/来る|[\p{Script=Han}]+/gu, (word) => stems[word] || word);
  return /\p{Script=Han}/u.test(kana) ? "" : kana;
}
function ReferenceJapanese({ text: text2, reading, romaji, vi, verb = false }) {
  var _a;
  if (!text2) return null;
  const kana = reading || ((_a = exampleReadings.get(text2)) == null ? void 0 : _a[0]) || (verb ? referenceVerbReading(text2) : "");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "reference-japanese", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseLine, { text: text2, reading: kana, romaji, vi }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonSpeakButton, { text: text2, reading: kana, romaji })
  ] });
}
function CounterExamples({ text: text2 }) {
  const { vietnamese } = reactExports.useContext(LessonReadingContext);
  const parts = text2.split(/([一-龯々ぁ-んァ-ヶー]+\s*\([ぁ-んー]+\))/gu);
  return parts.map((part, index) => {
    const pair = part.match(/^(.+?)\s*\(([ぁ-んー]+)\)$/u);
    if (pair) return /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: pair[1], reading: pair[2] }, index);
    if (vietnamese) return part;
    return part.replace(/\([^)]*\p{Script=Latin}[^)]*\)/gu, "").replace(/[\p{Script=Latin}\s]+:\s*|\p{Script=Latin}+/gu, "");
  });
}
function formReading(verb, form) {
  if (!verb || !form) return "";
  if (verb.word === "来る") {
    return form.replace(/^来/u, /^来(?:る|れ)/u.test(form) ? "く" : /^来(?:ま|た|て|なさい|たい|そう)/u.test(form) ? "き" : "こ");
  }
  const segments = segmentLessonRuby(verb.word, verb.reading);
  if (!segments) return "";
  let result = form;
  for (const { text: text2, reading } of segments) {
    if (reading) result = result.replace(text2, reading);
  }
  return /\p{Script=Han}/u.test(result) ? "" : result;
}
function ComparedPattern({ title }) {
  const parts = title.split(/([ぁ-んァ-ヶー一-龯々]+)/gu);
  return parts.map((part, i) => {
    var _a;
    return i % 2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: part, reading: (_a = grammarTermSegments(part)[0]) == null ? void 0 : _a.reading }, i) : part;
  });
}
function ReferenceMeaning({ children }) {
  const preferences = reactExports.useContext(LessonReadingContext);
  return preferences.vietnamese ? children : "—";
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: p.vi }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { verb: true, text: p.plain }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { verb: true, text: p.respectful }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { verb: true, text: p.humble }) })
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ComparedPattern, { title: a.title }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ComparedPattern, { title: (b == null ? void 0 : b.title) || cw.partnerKey }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: cw.distinction || "—" }) })
        ] }, `${a.key}-${i}`);
      })) })
    ] })
  ] });
}
function WordFamilyTable() {
  var _a, _b, _c;
  const { vietnamese } = reactExports.useContext(LessonReadingContext);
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
            vietnamese && k.meaning ? ` — ${k.meaning}` : ""
          ] }, k.key))
        }
      )
    ] }),
    selectedKanji && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0.8rem 1rem", background: "rgba(255,179,71,0.08)", borderRadius: 10, marginBottom: "0.8rem" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "2.4rem", lineHeight: 1 }, children: selectedKanji.character }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 4 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: selectedKanji.meaning }) }),
        selectedKanji.hanviet ? ` · ${selectedKanji.hanviet}` : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--n4-text-dim)", fontSize: ".85rem", marginTop: 2 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiReadings, { entry: { on: (_b = selectedKanji.onReadings) == null ? void 0 : _b.join("、"), kun: (_c = selectedKanji.kunReadings) == null ? void 0 : _c.join("、") } }) })
    ] }),
    family.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Chưa tìm thấy từ chứa kanji này." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("caption", { children: [
        "Họ từ của kanji ",
        selectedChar
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Từ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Hán Việt" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: family.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: v.word, reading: v.reading, romaji: v.romaji }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: v.meaning }) }),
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
  const { hiragana, vietnamese } = reactExports.useContext(LessonReadingContext);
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
            hiragana && v.reading ? ` (${v.reading})` : "",
            vietnamese && v.meaning ? ` — ${v.meaning}` : ""
          ] }, v.key))
        }
      )
    ] }),
    !conj ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Từ này chưa có bảng chia chi tiết. Thử động từ khác." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "0.8rem 1rem", background: "rgba(75,179,255,0.08)", borderRadius: 10, marginBottom: "0.8rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontWeight: 700, fontSize: "1.1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: selectedVerb == null ? void 0 : selectedVerb.word, reading: selectedVerb == null ? void 0 : selectedVerb.reading, romaji: selectedVerb == null ? void 0 : selectedVerb.romaji, vi: selectedVerb == null ? void 0 : selectedVerb.meaning }),
        " · ",
        conj.group
      ] }) }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: value, reading: formReading(selectedVerb, value) }) })
        ] }, form)) })
      ] })
    ] })
  ] });
}
function RadicalsTable({ n5Only = false }) {
  var _a, _b;
  const radicals = (((_b = (_a = content).getRadicals) == null ? void 0 : _b.call(_a)) || []).filter((row) => {
    var _a2;
    return !n5Only || kanjiLevel((_a2 = row.example) == null ? void 0 : _a2.character) === "N5";
  });
  const characters = React.useMemo(() => new Map(content.allItems().filter((item) => item.kind === "kanji").map((item) => [item.character, item])), []);
  if (!radicals.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "1rem", color: "var(--n4-text-dim)" }, children: "Đang tải danh sách bộ thủ…" }) });
  }
  const sorted = [...radicals].sort((a, b) => (a.number || 0) - (b.number || 0));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
      sorted.length,
      " bộ thủ Khang Hi — sắp xếp theo số thứ tự chuẩn."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.8rem", color: "var(--n4-text-dim)", fontSize: ".85rem", lineHeight: 1.6 }, children: [
      "Một chữ kanji có thể gồm nhiều thành phần, nhưng chỉ có một bộ thủ chính để tra từ điển. Ví dụ minh họa bộ thủ làm thành phần của chữ kanji hoặc làm bộ thủ chính. ",
      !n5Only && "Nhãn N5/N4 theo dữ liệu của ứng dụng. “Mở rộng” là ví dụ ngoài danh sách N5/N4 của ứng dụng."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", style: { minWidth: 0, tableLayout: "fixed", overflowWrap: "anywhere" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { children: n5Only ? "Bộ thủ với ví dụ kanji N5" : "Bảng 214 bộ thủ Khang Hi và ví dụ kanji" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("colgroup", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("col", { style: { width: "24%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("col", { style: { width: "16%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("col", { style: { width: "40%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("col", { style: { width: "20%" } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Bộ thủ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Số nét" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa / Ví dụ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Hán Việt" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((r) => {
        var _a2, _b2, _c;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "n4-ct-ref-td-jp", style: { fontSize: "1.4rem" }, children: [
            r.r,
            ((_a2 = r.variants) == null ? void 0 : _a2.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { style: { display: "block", fontSize: ".9rem" }, children: [
              "(",
              r.variants.join(", "),
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { style: { display: "block", fontSize: ".75rem", color: "var(--n4-text-dim)" }, children: [
              "#",
              r.number
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "n4-ct-ref-td-muted", children: [
            r.stroke,
            " nét",
            r.variantStroke && /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
              " (",
              (_b2 = r.variants) == null ? void 0 : _b2[0],
              ": ",
              r.variantStroke,
              " nét)"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "n4-ct-ref-td", style: { whiteSpace: "normal", overflowWrap: "anywhere" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: r.meaning || "—" }),
            ((_c = r.example) == null ? void 0 : _c.character) && /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { style: { display: "block", marginTop: 4, lineHeight: 1.5, color: "var(--n4-text-dim)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: r.example.character, reading: standaloneJapaneseReading(characters.get(r.example.character)) }),
              " — ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: r.example.meaning }),
              " · ",
              r.example.level || "Mở rộng"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: r.vi || "—" })
        ] }, r.key);
      }) })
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: items.map((it, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(React.Fragment, { children: [
            index > 0 && " ↔ ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: it.word || it.character, reading: it.reading, romaji: it.romaji, vi: it.meaning })
          ] }, it.key || index)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: p.note || p.distinction || "" }) })
        ] }, p.key || i);
      }) })
    ] })
  ] });
}
function ReferenceContent({ n5Only = false }) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const preferences = useReadingPreferences();
  const [refTab, setRefTab] = reactExports.useState("particles");
  const [status, setStatus] = reactExports.useState("loading");
  reactExports.useEffect(() => {
    let active = true;
    __vitePreload(async () => {
      const { ensureReferenceTablesReady } = await import("./content-srs-bootstrap-qP1Qx8FY.js");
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
    { id: "particles", Icon: Languages, label: "Trợ từ" },
    { id: "counters", Icon: Hash, label: "Trợ số từ" },
    { id: "verbs", Icon: Pencil, label: "Chia động từ" },
    { id: "connectors", Icon: Link2, label: "Liên từ" },
    { id: "keigo", Icon: Handshake, label: "Kính ngữ" },
    { id: "confusables", Icon: Shuffle, label: "Dễ nhầm" },
    { id: "radicals", Icon: Blocks, label: "Bộ thủ" },
    { id: "compare", Icon: Scale, label: "So sánh mẫu" },
    { id: "wordfamily", Icon: Network, label: "Họ từ" },
    { id: "conjugation", Icon: Puzzle, label: "Chia chi tiết" }
  ].filter((tab) => !n5Only || N5_REFERENCE_TABS.has(tab.id));
  const particlesData = filterN5ReferenceRows(((_b = (_a = content).getParticles) == null ? void 0 : _b.call(_a)) || [], "particles", "particle", n5Only);
  const particlesRows = particlesData.map((p) => {
    const u = (p.usages || [])[0] || {};
    return { p: p.particle, use: p.role || u.context || "—", ex: u.ja || "", reading: u.hiragana || u.reading || u.kana, romaji: u.romaji, vi: u.vi || "" };
  });
  const countersData = filterN5ReferenceRows(((_d = (_c = content).getCounters) == null ? void 0 : _d.call(_c)) || [], "counters", "counter", n5Only);
  const countersRows = countersData.map((c) => ({
    c: c.counter,
    reading: c.reading,
    romaji: c.romaji,
    use: c.vi || "—",
    ex: c.attachRule || c.example || ""
  }));
  const verbForms = filterN5ReferenceRows(((_f = (_e = content).getVerbForms) == null ? void 0 : _f.call(_e)) || [], "verbs", "form", n5Only);
  const connectors = filterN5ReferenceRows(((_h = (_g = content).getConnectors) == null ? void 0 : _h.call(_g)) || [], "connectors", "word", n5Only);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(LessonReadingContext.Provider, { value: preferences, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "study-reference", style: { "--v5-reader-scale": preferences.percent / 100 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "n4-section-title", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { size: 17, "aria-hidden": "true" }),
      " Bảng tham khảo nhanh"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-ct-ref-tabs", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: `n4-btn n4-btn-sm ${refTab === t.id ? "n4-btn-primary" : "n4-btn-ghost"}`, onClick: () => setRefTab(t.id), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(t.Icon, { size: 16, "aria-hidden": "true" }),
      " ",
      t.label
    ] }, t.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "reading-switches", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReadingToggles, {}) }),
    refTab === "particles" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
        particlesRows.length,
        " trợ từ ",
        n5Only ? "N5" : "N5/N4",
        " — vai trò ngữ pháp và ví dụ thực tế."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("caption", { children: [
          "Bảng trợ từ tiếng Nhật ",
          n5Only ? "N5" : "N5 và N4"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Trợ từ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Chức năng" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: particlesRows.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: p.p }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: p.use }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: p.ex, reading: p.reading, romaji: p.romaji }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: p.vi }) })
        ] }, i)) })
      ] })
    ] }),
    refTab === "counters" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-ct-ref-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "0 0 0.6rem", color: "var(--n4-text-dim)", fontSize: ".9rem" }, children: [
        countersRows.length,
        " trợ số từ — chọn đúng counter theo loại vật đếm."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("caption", { children: [
          "Bảng trợ số từ tiếng Nhật ",
          n5Only ? "N5" : "N5 và N4"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Trợ số từ" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Dùng cho" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ / Quy tắc" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: countersRows.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: c.c, reading: c.reading, romaji: c.romaji }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: c.use }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CounterExamples, { text: c.ex }) })
        ] }, i)) })
      ] })
    ] }),
    refTab === "radicals" && /* @__PURE__ */ jsxRuntimeExports.jsx(RadicalsTable, { n5Only }),
    refTab === "verbs" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("caption", { children: [
        "Bảng các thể động từ ",
        n5Only ? "N5" : "N5 và N4"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Thể" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Chức năng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: verbForms.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-form", children: v.form }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: v.description }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { verb: true, text: v.example }) })
      ] }, i)) })
    ] }) }),
    refTab === "connectors" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-card n4-ct-ref-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "n4-ct-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("caption", { children: [
        "Bảng liên từ tiếng Nhật ",
        n5Only ? "N5" : "N5 và N4"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-thead", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Liên từ" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Nghĩa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: "n4-ct-ref-th", children: "Ví dụ" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: connectors.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "n4-ct-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-jp", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: c.word, reading: c.reading, romaji: c.romaji }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceMeaning, { children: c.meaning }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "n4-ct-ref-td-example", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceJapanese, { text: c.example, reading: c.exampleReading, romaji: c.exampleRomaji, vi: c.exampleVi }) })
      ] }, i)) })
    ] }) }),
    refTab === "keigo" && /* @__PURE__ */ jsxRuntimeExports.jsx(KeigoTable, {}),
    refTab === "confusables" && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfusablesTable, {}),
    refTab === "compare" && /* @__PURE__ */ jsxRuntimeExports.jsx(GrammarCompareTable, {}),
    refTab === "wordfamily" && /* @__PURE__ */ jsxRuntimeExports.jsx(WordFamilyTable, {}),
    refTab === "conjugation" && /* @__PURE__ */ jsxRuntimeExports.jsx(ConjugationInteractive, {})
  ] }) });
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
          !reader && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "v5-learn__rail", "aria-label": "Thư viện học tập", children: rail }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "v5-learn__index", "aria-label": "Mục lục nội dung", children: index })
          ] }),
          reader && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "v5-learn__reader", "aria-label": "Nội dung đang đọc", children: reader })
        ] })
      ]
    }
  );
}
const domainIcons = { minna: BookOpen, vocab: NotebookPen, kanji: Languages, grammar: Ruler, reading: Library };
const LEARN_DOMAINS = [
  { id: "minna", label: "Minna", note: "Lộ trình bài học", domain: "minna" },
  { id: "vocab", label: "Từ vựng", note: "Từ và cụm từ tiếng Nhật", domain: "vocab" },
  { id: "kanji", label: "Kanji", note: "Ký tự và âm đọc", domain: "kanji" },
  { id: "grammar", label: "Ngữ pháp", note: "Mẫu câu và cấu trúc", domain: "grammar" },
  { id: "reference", label: "Tham khảo", note: "Bảng tra nhanh", domain: "reading" }
];
function LibraryRail({ activeType }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "v5-library-rail", "aria-label": "Danh mục thư viện", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "v5-library-rail__heading", children: "Danh mục" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-library-rail__links", children: LEARN_DOMAINS.map((item) => {
      const Icon = domainIcons[item.domain];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        NavLink,
        {
          to: `/content/${item.id}`,
          className: `v5-library-link ${activeType === item.id ? "is-active" : ""}`,
          "aria-current": activeType === item.id ? "page" : void 0,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-library-link__icon", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 19 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: item.note })
            ] })
          ]
        },
        item.id
      );
    }) })
  ] });
}
function lessonCompletion(progress) {
  if (!progress) return 0;
  return (progress.vocabViewed ? 30 : 0) + (progress.grammarViewed ? 30 : 0) + (Number(progress.quizScore) >= 80 ? 40 : 0);
}
function CoursePath({ lessons = [], minna = {}, progress = {}, onSelect, renderCurrentActions }) {
  var _a, _b, _c;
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
  const examAvailable = lessonExamCount(data.vocab, data.grammarItems) >= 3;
  let resumeStep;
  if (percent !== 100 && vocabViewed && grammarViewed && quizScore < 80 && examAvailable) {
    resumeStep = "exam";
  } else if (percent !== 100 && vocabViewed && !grammarViewed && grammarAvailable) {
    resumeStep = "grammar";
  }
  const readAction = /* @__PURE__ */ jsxRuntimeExports.jsxs(V5Button, { variant: "primary", onClick: () => resumeStep ? onSelect(currentNumber, resumeStep) : onSelect(currentNumber), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 17, "aria-hidden": "true" }),
    percent === 0 ? "Bắt đầu bài học" : percent === 100 ? "Ôn lại bài" : "Tiếp tục bài học"
  ] });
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
              ((_b = data.vocab) == null ? void 0 : _b.length) || 0,
              " từ"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              ((_c = data.grammarItems) == null ? void 0 : _c.length) || 0,
              " mẫu câu"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "v5-course-checklist", "aria-label": "Điều kiện hoàn thành", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-done": Boolean(currentProgress == null ? void 0 : currentProgress.vocabViewed), children: "Đánh dấu đã học từ vựng · 30%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-done": Boolean(currentProgress == null ? void 0 : currentProgress.grammarViewed), children: "Đánh dấu đã học ngữ pháp · 30%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-done": Number(currentProgress == null ? void 0 : currentProgress.quizScore) >= 80, children: "Kiểm tra đạt 80% · 40%" })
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Gợi ý học sau bài hiện tại. Bạn vẫn có thể mở bài này từ mục lục." })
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
function kanjiReaderId(id) {
  return String(id) === "23" ? "21" : String(id);
}
const groupNames = {
  "CON NGƯỜI & CƠ THỂ": "Gia đình và cơ thể",
  "TỰ NHIÊN & THỜI TIẾT": "Thiên nhiên và động vật",
  "ĐỘNG TÁC & HÀNH VI": "Động từ cơ bản",
  "NƠI CHỐN & DI CHUYỂN": "Địa điểm và giao thông",
  "ĐỜI SỐNG & XÃ HỘI": "Công việc, tiền bạc và giác quan",
  "HÀNH ĐỘNG & ĐỘNG TÁC": "Động từ mở rộng",
  "NƠI CHỐN & KIẾN TRÚC": "Đô thị và kiến trúc",
  "CON NGƯỜI & XÃ HỘI": "Quan hệ và vai trò xã hội",
  "ĐỜI SỐNG HÀNG NGÀY": "Ăn uống, trang phục và giải trí",
  "THỜI TIẾT & ĐỜI SỐNG": "Thời tiết và cảnh vật"
};
function kanjiLibrarySections(sections) {
  const focus = [
    { id: "n5", name: "Tập trung N5", level: "N5", entries: [] },
    { id: 21, name: "Tập trung N4", level: "N4", entries: [] },
    { id: "extended", name: "Kanji mở rộng", level: "extended", entries: [] }
  ];
  const seen = /* @__PURE__ */ new Set();
  for (const section of sections) {
    for (const entry of section.entries || []) {
      const level = kanjiLevel(entry.kanji);
      const group = focus.find((item) => item.level === level);
      if (!group || !entry.kanji || seen.has(entry.kanji)) continue;
      seen.add(entry.kanji);
      group.entries.push({ ...entry, level, sourceSectionId: section.id });
    }
  }
  return [
    ...focus.filter((group) => group.entries.length),
    ...sections.filter((section) => kanjiReaderId(section.id) !== "21").map((section) => groupNames[section.name] ? { ...section, name: groupNames[section.name] } : section)
  ];
}
function readerKeys(type, section) {
  var _a, _b, _c, _d;
  const id = (_d = (_c = (_b = (_a = section == null ? void 0 : section.id) != null ? _a : section == null ? void 0 : section.l) != null ? _b : section == null ? void 0 : section.name) != null ? _c : section == null ? void 0 : section.title) != null ? _d : "item";
  const key = `reader:${type}:${id}`;
  return type === "kanji" && String(id) === "21" ? [key, "reader:kanji:23"] : [key];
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
  if (filter === "saved") return readerKeys(type, section).some((key) => bookmarks[key]) || keys.some((key) => bookmarks[key]);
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
const PRACTICE_NEXT_BY_TYPE = {
  vocab: { to: "/trainer/vocab-dojo", heading: "Rèn từ vựng bằng bài luyện tổng hợp", label: "Luyện từ vựng" },
  kanji: { to: "/trainer/kanji-academy", heading: "Rèn Kanji bằng bài luyện tổng hợp", label: "Luyện Kanji" },
  grammar: { to: "/trainer/grammar-arena", heading: "Rèn ngữ pháp bằng bài luyện tổng hợp", label: "Luyện ngữ pháp" }
};
const PRACTICE_NEXT_FALLBACK = { to: "/practice", heading: "Xem gợi ý luyện tập", label: "Mở luyện tập chung" };
function ReaderPane({ type, section, domainLabel, switcher, onBack, featuredAction, children }) {
  const preferences = useReadingPreferences();
  const { hiragana, romaji } = preferences;
  const fontScale = preferences.percent / 100;
  const [more, setMore] = reactExports.useState(false);
  const moreRef = reactExports.useRef(null);
  const keys = reactExports.useMemo(() => readerKeys(type, section), [type, section]);
  const savedKeys = useLearningStore((state) => state.bookmarks);
  const bookmarked = keys.some((key) => savedKeys[key]);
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lesson-navigation", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(V5Button, { variant: "quiet", onClick: onBack, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 17, "aria-hidden": "true" }),
          " Mục lục"
        ] }),
        switcher
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        context && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "v5-reader-pane__context", children: context }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { lang: japaneseTitle ? "ja" : void 0, children: japaneseTitle ? /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseLine, { text: title, reading: (section == null ? void 0 : section.hiragana) || (section == null ? void 0 : section.reading), romaji: section == null ? void 0 : section.romaji, vi: section == null ? void 0 : section.vi }) : title })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-reading-tools", role: "toolbar", "aria-label": "Công cụ đọc", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ReadingToggles, {}),
      japaneseTitle && /* @__PURE__ */ jsxRuntimeExports.jsx(V5IconButton, { label: "Nghe tiêu đề", onClick: () => speakJP(getJapaneseHiragana(title, (section == null ? void 0 : section.hiragana) || (section == null ? void 0 : section.reading), section == null ? void 0 : section.romaji) || title), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 18, "aria-hidden": "true" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(V5IconButton, { label: bookmarked ? "Bỏ đánh dấu" : "Đánh dấu nội dung", "aria-pressed": bookmarked, onClick: () => bookmarked ? keys.filter((key) => savedKeys[key]).forEach(toggleBookmark) : toggleBookmark(keys[0]), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 18, fill: bookmarked ? "currentColor" : "none", "aria-hidden": "true" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-reading-tools__more", ref: moreRef, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(V5IconButton, { label: "Thêm công cụ", "aria-expanded": more, onClick: () => setMore((value) => !value), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { size: 20, "aria-hidden": "true" }) }),
        more && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "menu", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { role: "menuitem", to: "/settings?section=feedback", children: "Báo nội dung" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { role: "menuitem", to: "/ai-tutor", children: [
            "Hỏi AI ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Có thể chưa chính xác" })
          ] })
        ] })
      ] })
    ] }),
    type !== "minna" && featuredAction,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "v5-reader-paper", children: [
      illustration && /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustration, { illustration }, keys[0]),
      children
    ] }),
    type === "minna" && featuredAction && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-more", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Luyện thêm bằng game của bài này" }),
      featuredAction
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
  var _a, _b, _c;
  const { type, section } = useParams();
  const n5Only = useN5Only();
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
      var _a2, _b2;
      if ((_b2 = (_a2 = event.target) == null ? void 0 : _a2.closest) == null ? void 0 : _b2.call(_a2, ".n4-main")) contentFocusRef.current = event.target;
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
  const libraryKanji = reactExports.useMemo(() => kanjiLibrarySections(kanji), [kanji]);
  const stores = reactExports.useMemo(() => filterN5Library({ vocab, kanji: libraryKanji, grammar, minna, minnaLessons }, n5Only), [vocab, libraryKanji, grammar, minna, minnaLessons, n5Only]);
  const visibleRecent = n5Only ? recent.filter((item) => libraryHasSection(stores, item.type, item.section)) : recent;
  const sections = activeType === "minna" ? stores.minnaLessons : stores[activeType] || [];
  const readerId = activeType === "kanji" && section ? kanjiReaderId(section) : section;
  const selected = validType && readerId ? findSection(activeType, stores, readerId) : null;
  const focusSource = reactExports.useMemo(() => activeType === "kanji" && (selected == null ? void 0 : selected.level) ? { kanji: [selected] } : n5Only ? stores : void 0, [activeType, selected, n5Only, stores]);
  const rememberAndOpen = reactExports.useCallback((nextType, sectionId, resumeStep, options2) => {
    var _a2;
    const entry = { type: nextType, section: String(sectionId), label: `${((_a2 = LEARN_DOMAINS.find((item) => item.id === nextType)) == null ? void 0 : _a2.label) || nextType} · ${sectionId}` };
    setRecent((current2) => {
      const next = [entry, ...current2.filter((item) => item.type !== entry.type || item.section !== entry.section)].slice(0, 4);
      try {
        sessionStorage.setItem("n4-learn-recent", JSON.stringify(next));
      } catch (e) {
      }
      return next;
    });
    if ((options2 == null ? void 0 : options2.captureIndexScroll) && nextType === "minna" && !section) {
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
  }, [activeType, section, validType, loaded, error, location.key, location.pathname, location.search, location.state, searchParams]);
  if (!validType) return /* @__PURE__ */ jsxRuntimeExports.jsx(LearnState, { kind: "not-found", title: "Không tìm thấy thư viện", text: `“${activeType}” không phải là một khu vực học tập hiện có.`, action: /* @__PURE__ */ jsxRuntimeExports.jsx(V5LinkButton, { variant: "primary", to: "/content/minna", children: "Về thư viện Minna" }) });
  if (activeType !== "reference" && !loaded && !error) return /* @__PURE__ */ jsxRuntimeExports.jsx(LearnState, { kind: "loading", title: "Đang chuẩn bị thư viện…", text: "Ứng dụng đang kiểm tra nội dung học trên thiết bị." });
  if (activeType !== "reference" && error && !loaded) {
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
  const contentIndex = /* @__PURE__ */ jsxRuntimeExports.jsx(
    ContentIndex,
    {
      type: activeType,
      title: domain.label,
      sections,
      minna: stores.minna,
      filter: activeFilter,
      filters,
      selectedId: readerId,
      onSelect: (id) => rememberAndOpen(activeType, id, void 0, activeType === "minna" && !section ? { captureIndexScroll: true } : void 0)
    }
  );
  const index = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    activeType === "reference" && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "v5-learn-index__title", children: domain.label }),
    !section && subjectGamesLink && /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "learn-links", "aria-label": "Lối tắt học tập", children: [
      subjectGamesLink,
      visibleRecent.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/content/${visibleRecent[0].type}/${visibleRecent[0].section}`, className: "v5-learn-recent", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Mở lại ",
          visibleRecent[0].label
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, "aria-hidden": "true" })
      ] })
    ] }),
    activeType === "minna" && !section && /* @__PURE__ */ jsxRuntimeExports.jsx(
      CoursePath,
      {
        lessons: stores.minnaLessons,
        minna: stores.minna,
        progress: lessonProgress,
        onSelect: (id, step) => rememberAndOpen("minna", id, step, { captureIndexScroll: true })
      }
    ),
    visibleRecent.length > 0 && !subjectGamesLink && !section && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/content/${visibleRecent[0].type}/${visibleRecent[0].section}`, className: "v5-learn-recent", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Mở lại ",
        visibleRecent[0].label
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, "aria-hidden": "true" })
    ] }),
    activeType === "minna" && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-more", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Luyện thêm bằng game của bài hiện tại" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLessonArcade, { lessonId: ((_b = stores.minnaLessons.find((item) => lessonCompletion(lessonProgress[String(item.l)]) < 100)) == null ? void 0 : _b.l) || ((_c = stores.minnaLessons.at(-1)) == null ? void 0 : _c.l) })
    ] }),
    activeType === "reference" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "v5-reference-index", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceContent, { n5Only }, n5Only ? "n5" : "all") }) : activeType === "minna" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { open: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
        "Danh sách bài · Mục lục (",
        sections.length,
        " bài)"
      ] }),
      contentIndex
    ] }) : contentIndex
  ] });
  const options = selected ? sections.map((item, i) => {
    var _a2;
    return {
      value: String(activeType === "minna" ? item.l : (_a2 = item.id) != null ? _a2 : i + 1),
      label: activeType === "minna" ? `Bài ${item.l} · ${item.t || ""}` : item.name || item.title || `Phần ${i + 1}`
    };
  }) : [];
  const current = sections.indexOf(selected);
  const switcher = current >= 0 && options.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "lesson-switcher", "aria-label": "Chuyển bài", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": "Bài trước", disabled: !current, onClick: () => rememberAndOpen(activeType, options[current - 1].value), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": `Chọn bài · ${domain.label}`, value: options[current].value, onChange: (event) => rememberAndOpen(activeType, event.target.value), children: options.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: item.value, children: item.label }, item.value)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": "Bài sau", disabled: current === options.length - 1, onClick: () => rememberAndOpen(activeType, options[current + 1].value), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 }) })
  ] });
  const reader = selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
    ReaderPane,
    {
      type: activeType,
      section: selected,
      switcher,
      domainLabel: domain.label,
      onBack: goBack,
      featuredAction: activeType === "minna" ? /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLessonArcade, { lessonId: section }, section) : subjectGamesLink,
      children: [
        activeType !== "minna" && /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLearningActivity, { section: activeType, sectionId: readerId, source: focusSource }, `${activeType}:${section}`),
        activeType === "kanji" && (selected == null ? void 0 : selected.level) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-muted", children: selected.level === "extended" ? "Các chữ ngoài danh sách N5 và N4 của JLPT Sensei, gồm cả hai nhóm ôn tập cũ." : selected.level === "N4" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "Danh sách N4 của JLPT Sensei, không lặp lại chữ N5. ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/content/kanji/extended", children: "Xem hai nhóm ôn tập cũ trong Kanji mở rộng" })
        ] }) : "Danh sách N5 theo JLPT Sensei." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionDetail, { type: activeType, section: selected, onBack: goBack }, `reader:${activeType}:${readerId}`),
        activeType === "minna" && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-godot-more", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Cách luyện khác" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GodotLearningActivity, { section: "minna", sectionId: section })
        ] }, section)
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
