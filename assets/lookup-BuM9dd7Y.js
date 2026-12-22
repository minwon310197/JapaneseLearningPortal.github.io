const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./DetailPanels-DJ946vU6.js","./vendor-react-DMamQVB4.js","./japanese-speech-7NOmqX0C.js","./index-BJgu26_x.js","./vendor-supabase-WVQeR_KI.js","./vendor-runtime-BbOs9S9B.js","./vendor-router-Cim16nvG.js","./vendor-icons-D18u9Vg3.js","./index-DaoL8tyb.css","./presentation-D-aVhEGJ.js","./japanese-learning-support-D5nCFF3F.js","./KanjiFlashcards-CIjRzu0h.js","./LessonJapaneseText-DaKererb.js","./LessonJapaneseText-BG6tdBsX.css","./n5-library-CljKm8ol.js","./useDataHelper-5e9rMX1p.js","./lesson-filter-DgpXgICP.js","./useScoreEngine-BsHfO6p5.js","./KanjiFlashcards-DC2z5OEt.css","./LessonIllustration-CiD1pmjL.js","./LessonIllustration-DEYVHxYc.css","./story-lesson-illustrations-BQQQ-wea.js"])))=>i.map(i=>d[i]);
import { r as reactExports, j as jsxRuntimeExports, R as React, u as useShallow } from "./vendor-react-DMamQVB4.js";
import { b as useDataStore, bP as PRIMARY_DESTINATIONS, bC as getVisibleTrainers, g as getTrainerModeLabel, bQ as N5_PRIMARY_DESTINATIONS, d as useAppStore, bR as safeRemoveItem, an as safeSetItem, aj as safeGetItem, bS as extractStandaloneReadingKana, s as speakJP } from "./index-BJgu26_x.js";
import { u as useEnsureLegacyDataLoaded } from "./useEnsureLegacyDataLoaded-9QrA_p_S.js";
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { u as useReadingPreferences, a as LessonReadingContext, R as ReadingToggles, e as LessonJapaneseNotes } from "./LessonJapaneseText-DaKererb.js";
import { i as isOnline, a as apiFetch } from "./api-BAg1LJRR.js";
import { c as contextualJapaneseSpeech } from "./japanese-speech-7NOmqX0C.js";
import { X, D as Search, V as Volume2, o as PenLine, B as BookOpen, p as GraduationCap, x as ChevronUp, w as ChevronDown, F as ChevronLeft, e as ChevronRight, i as Sparkles, U as UserRound } from "./vendor-icons-D18u9Vg3.js";
import { b as useSearchParams, L as Link } from "./vendor-router-Cim16nvG.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./presentation-D-aVhEGJ.js";
import "./japanese-learning-support-D5nCFF3F.js";
function useDebouncedValue(value, delayMs = 120) {
  const [debounced, setDebounced] = reactExports.useState(value);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}
const APP_QUERY_CACHE_MAX = 120;
const LOCAL_QUERY_CACHE_MAX = 120;
let _searchCorpusCache = {
  vocabRef: null,
  kanjiRef: null,
  grammarRef: null,
  minnaRef: null,
  entries: [],
  queryCache: /* @__PURE__ */ new Map()
};
let _localSearchCorpusCache = {
  vocabRef: null,
  kanjiRef: null,
  entries: [],
  queryCache: /* @__PURE__ */ new Map()
};
function getCachedQueryResult(cacheMap, cacheKey) {
  const value = cacheMap.get(cacheKey);
  if (!value) return null;
  cacheMap.delete(cacheKey);
  cacheMap.set(cacheKey, value);
  return value;
}
function setCachedQueryResult(cacheMap, cacheKey, value, maxSize) {
  if (cacheMap.has(cacheKey)) cacheMap.delete(cacheKey);
  cacheMap.set(cacheKey, value);
  while (cacheMap.size > maxSize) {
    const oldestKey = cacheMap.keys().next().value;
    cacheMap.delete(oldestKey);
  }
}
function snapshotData(source) {
  const state = source || useDataStore.getState();
  return {
    vocab: (state == null ? void 0 : state.vocab) || [],
    kanji: (state == null ? void 0 : state.kanji) || [],
    grammar: (state == null ? void 0 : state.grammar) || [],
    minna: (state == null ? void 0 : state.minna) || {}
  };
}
function searchAppData(query, source, limit = 20) {
  var _a, _b, _c;
  if (!(query == null ? void 0 : query.trim())) return [];
  const { vocab, kanji, grammar, minna } = snapshotData(source);
  const q = query.trim().toLowerCase();
  if (_searchCorpusCache.vocabRef !== vocab || _searchCorpusCache.kanjiRef !== kanji || _searchCorpusCache.grammarRef !== grammar || _searchCorpusCache.minnaRef !== minna) {
    const entries = [];
    for (const sec of vocab) {
      for (const item of sec.entries || []) {
        const label = item.word || item.reading || "";
        const desc = item.meaning || "";
        const searchText = `${item.word || ""} ${item.reading || ""} ${item.romaji || ""} ${item.meaning || ""}`.toLowerCase();
        entries.push({
          searchText,
          result: { icon: "📝", label, desc, path: `/content/vocab/${(_a = sec.id) != null ? _a : 0}`, cat: "data" }
        });
      }
    }
    for (const sec of kanji) {
      for (const item of sec.entries || []) {
        const label = item.kanji || "";
        const desc = item.meaning || "";
        const searchText = `${item.kanji || ""} ${item.title || ""} ${item.meaning || ""}`.toLowerCase();
        entries.push({
          searchText,
          result: { icon: "🈲", label, desc, path: `/content/kanji/${(_b = sec.id) != null ? _b : 0}`, cat: "data" }
        });
      }
    }
    for (const sec of grammar) {
      for (const item of sec.patterns || sec.entries || []) {
        const label = item.title || item.id || "";
        const desc = item.meaning || "";
        const searchText = `${item.title || ""} ${item.id || ""} ${item.meaning || ""}`.toLowerCase();
        entries.push({
          searchText,
          result: { icon: "📐", label, desc, path: `/content/grammar/${(_c = sec.id) != null ? _c : 0}`, cat: "data" }
        });
      }
    }
    for (const [lesson, data] of Object.entries(minna)) {
      for (const item of data.vocab || []) {
        const label = item.word || item.reading || "";
        const desc = `Bài ${lesson} — ${item.meaning || ""}`;
        const searchText = `${item.word || ""} ${item.reading || ""} ${item.meaning || ""}`.toLowerCase();
        entries.push({
          searchText,
          result: { icon: "📚", label, desc, path: `/content/minna/${lesson}`, cat: "data" }
        });
      }
    }
    _searchCorpusCache = {
      vocabRef: vocab,
      kanjiRef: kanji,
      grammarRef: grammar,
      minnaRef: minna,
      entries,
      queryCache: /* @__PURE__ */ new Map()
    };
  }
  const cacheKey = `${q}|${limit}`;
  const cachedResults = getCachedQueryResult(_searchCorpusCache.queryCache, cacheKey);
  if (cachedResults) return cachedResults;
  const results = [];
  for (const entry of _searchCorpusCache.entries) {
    if (entry.searchText.includes(q)) {
      results.push(entry.result);
      if (results.length >= limit) {
        setCachedQueryResult(_searchCorpusCache.queryCache, cacheKey, results, APP_QUERY_CACHE_MAX);
        return results;
      }
    }
  }
  setCachedQueryResult(_searchCorpusCache.queryCache, cacheKey, results, APP_QUERY_CACHE_MAX);
  return results;
}
function searchLocalStudyData(query, source, limit = 20) {
  if (!(query == null ? void 0 : query.trim())) return [];
  const { vocab, kanji } = snapshotData(source);
  const q = query.trim().toLowerCase();
  if (_localSearchCorpusCache.vocabRef !== vocab || _localSearchCorpusCache.kanjiRef !== kanji) {
    const entries = [];
    for (const section of vocab) {
      const items = section.entries || section.items || section.data || [];
      for (const item of items) {
        const searchText = `${item.word || ""} ${item.reading || ""} ${item.meaning || ""} ${item.romaji || ""}`.toLowerCase();
        entries.push({ searchText, item: { ...item, sectionId: section.id, source: "vocab" } });
      }
    }
    for (const section of kanji) {
      const items = section.entries || section.items || section.data || [];
      for (const item of items) {
        const searchText = `${item.kanji || ""} ${item.title || ""} ${item.meaning || ""}`.toLowerCase();
        entries.push({ searchText, item: { ...item, sectionId: section.id, source: "kanji" } });
      }
    }
    _localSearchCorpusCache = {
      vocabRef: vocab,
      kanjiRef: kanji,
      entries,
      queryCache: /* @__PURE__ */ new Map()
    };
  }
  const cacheKey = `${q}|${limit}`;
  const cachedResults = getCachedQueryResult(_localSearchCorpusCache.queryCache, cacheKey);
  if (cachedResults) return cachedResults;
  const results = [];
  for (const entry of _localSearchCorpusCache.entries) {
    if (entry.searchText.includes(q)) {
      results.push(entry.item);
      if (results.length >= limit) {
        setCachedQueryResult(_localSearchCorpusCache.queryCache, cacheKey, results, LOCAL_QUERY_CACHE_MAX);
        return results;
      }
    }
  }
  setCachedQueryResult(_localSearchCorpusCache.queryCache, cacheKey, results, LOCAL_QUERY_CACHE_MAX);
  return results;
}
const CONTENT_DESTINATIONS = [
  { label: "Minna no Nihongo", desc: "Bài học theo giáo trình", path: "/content/minna", marker: "MIN" },
  { label: "Từ vựng", desc: "Từ vựng tiếng Nhật", path: "/content/vocab", marker: "TỪ" },
  { label: "Kanji", desc: "Kanji tiếng Nhật", path: "/content/kanji", marker: "漢" },
  { label: "Ngữ pháp", desc: "Mẫu ngữ pháp tiếng Nhật", path: "/content/grammar", marker: "NGỮ" },
  { label: "Bảng tham khảo", desc: "Bảng chia và trợ từ", path: "/content/reference", marker: "BẢNG" }
];
const primaryItems = PRIMARY_DESTINATIONS.map((destination) => ({
  icon: destination.shortcut,
  label: destination.label,
  desc: "Điểm đến chính",
  path: destination.path,
  cat: "destination",
  local: true
}));
const trainerItems = getVisibleTrainers().flatMap(([id, trainer]) => [
  {
    icon: trainer.icon,
    label: trainer.title,
    desc: trainer.description,
    path: `/trainer/${id}`,
    cat: "trainer",
    local: true
  },
  ...trainer.primaryModes.map((mode) => ({
    icon: trainer.icon,
    label: `${trainer.title} · ${getTrainerModeLabel(mode)}`,
    desc: `Chế độ ${getTrainerModeLabel(mode)}`,
    path: `/trainer/${id}/${mode}`,
    cat: "trainer-mode",
    local: true
  }))
]);
const NAV_ITEMS = Object.freeze([
  ...primaryItems,
  ...CONTENT_DESTINATIONS.map((item) => ({ icon: item.marker, ...item, cat: "content", local: true })),
  ...trainerItems,
  { icon: "TRA", label: "Từ điển", desc: "Tra cứu tiếng Nhật", path: "/dictionary", cat: "learn", local: true },
  { icon: "AI", label: "AI hỗ trợ học tập", desc: "Công cụ AI được nhóm theo nhiệm vụ", path: "/ai-tutor", cat: "ai", local: false }
]);
const emptyExtraItems = primaryItems.some((item) => item.path === "/dictionary") ? [] : [{ icon: "TRA", label: "Tra từ", desc: "Tìm trong từ điển", path: "/dictionary", cat: "learn", local: true }];
const EMPTY_SEARCH_ITEMS = Object.freeze([
  ...primaryItems,
  ...emptyExtraItems
]);
Object.freeze([
  ...N5_PRIMARY_DESTINATIONS.map((destination) => ({ icon: destination.shortcut, label: destination.label, desc: "Điểm đến N5", path: destination.path, cat: "destination", local: true })),
  ...CONTENT_DESTINATIONS.filter((item) => !["/content/minna", "/content/kanji"].includes(item.path)).map((item) => ({ icon: item.marker, ...item, cat: "content", local: true })),
  { icon: "👤", label: "Hồ sơ", desc: "Tiến độ và tài khoản", path: "/profile", cat: "destination", local: true }
]);
const JISHO_API = "https://jisho.org/api/v1/search/words";
const KANJI_API = "https://kanjiapi.dev/v1/kanji";
async function searchJisho(query, { throwOnError = false } = {}) {
  const term = query == null ? void 0 : query.trim();
  if (!term || !isOnline()) return [];
  try {
    const data = await apiFetch(`${JISHO_API}?keyword=${encodeURIComponent(term)}`, {
      timeout: 8e3,
      retries: 1,
      useProxy: false,
      cacheKey: `jisho:${term}`,
      cacheTTL: 10 * 60 * 1e3
    });
    if (!Array.isArray(data == null ? void 0 : data.data)) return [];
    return data.data.slice(0, 20).map((entry) => ({
      slug: entry.slug,
      isCommon: entry.is_common || false,
      jlptLevels: entry.jlpt || [],
      tags: entry.tags || [],
      japanese: (entry.japanese || []).map((jp) => ({
        word: jp.word || "",
        reading: jp.reading || ""
      })),
      senses: (entry.senses || []).map((s) => ({
        partsOfSpeech: s.parts_of_speech || [],
        englishDefinitions: s.english_definitions || [],
        info: s.info || [],
        restrictions: s.restrictions || []
      }))
    }));
  } catch (e) {
    if (throwOnError) throw e;
    console.warn("[Jisho] Search error:", e.message);
    return [];
  }
}
async function fetchKanjiDetail(char, { throwOnError = false } = {}) {
  if (!char || !isOnline()) return null;
  try {
    const data = await apiFetch(`${KANJI_API}/${encodeURIComponent(char)}`, {
      timeout: 5e3,
      retries: 1,
      useProxy: false,
      cacheKey: `kanji:${char}`,
      cacheTTL: 60 * 60 * 1e3
      // 1 hour
    });
    if (typeof (data == null ? void 0 : data.kanji) !== "string") return null;
    return {
      kanji: data.kanji,
      meanings: data.meanings || [],
      onReadings: data.on_readings || [],
      kunReadings: data.kun_readings || [],
      grade: data.grade || null,
      strokeCount: data.stroke_count || 0,
      jlpt: data.jlpt || null,
      unicode: data.unicode || ""
    };
  } catch (error) {
    if (throwOnError && (error == null ? void 0 : error.message) !== "HTTP 404") throw error;
    return null;
  }
}
function searchLocal(query) {
  return searchLocalStudyData(query);
}
const RECENT_SEARCHES_KEY = "n4_dictionary_recent_searches";
const QUICK_WORDS = [
  { word: "学校", reading: "がっこう", meaning: "trường học", level: "N5" },
  { word: "食べる", reading: "たべる", meaning: "ăn", level: "N5" },
  { word: "約束", reading: "やくそく", meaning: "lời hứa, cuộc hẹn", level: "N4" },
  { word: "準備", reading: "じゅんび", meaning: "sự chuẩn bị", level: "N4" }
];
function readRecentSearches() {
  try {
    const stored = JSON.parse(safeGetItem(RECENT_SEARCHES_KEY) || "[]");
    return Array.isArray(stored) ? [...new Set(stored.filter((item) => typeof item === "string" && item.trim() && item.length <= 120).map((item) => item.trim()))].slice(0, 6) : [];
  } catch (e) {
    return [];
  }
}
const LessonDetail = React.lazy(async () => {
  const { KanjiEntry, VocabDetail } = await __vitePreload(async () => {
    const { KanjiEntry: KanjiEntry2, VocabDetail: VocabDetail2 } = await import("./DetailPanels-DJ946vU6.js").then((n) => n.D);
    return { KanjiEntry: KanjiEntry2, VocabDetail: VocabDetail2 };
  }, true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]) : void 0, import.meta.url);
  return { default: function ResultDetail({ item }) {
    if (item.source === "kanji") return /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiEntry, { entry: item, section: { id: item.sectionId } });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(VocabDetail, { hideBack: true, section: { id: item.sectionId, name: "Từ vựng", entries: [item] } });
  } };
});
function speakEntry(entry) {
  const text = entry.word || entry.kanji || entry.reading;
  const reading = entry.reading || extractStandaloneReadingKana(entry.on);
  speakJP(contextualJapaneseSpeech(text, { word: text, reading }));
}
const JISHO_PART_OF_SPEECH_LABELS = {
  Noun: "Danh từ",
  Pronoun: "Đại từ",
  Adverb: "Trạng từ",
  Adjective: "Tính từ",
  "Adverbial noun": "Danh từ trạng ngữ",
  "Adjectival nouns or quasi-adjectives (keiyodoshi)": "Tính từ đuôi na",
  "Godan verb with u ending": "Động từ nhóm 1 đuôi u",
  "Godan verb with ru ending": "Động từ nhóm 1 đuôi ru",
  "Godan verb with mu ending": "Động từ nhóm 1 đuôi mu",
  "Godan verb with bu ending": "Động từ nhóm 1 đuôi bu",
  "Godan verb with ku ending": "Động từ nhóm 1 đuôi ku",
  "Godan verb with gu ending": "Động từ nhóm 1 đuôi gu",
  "Godan verb with tsu ending": "Động từ nhóm 1 đuôi tsu",
  "Godan verb with su ending": "Động từ nhóm 1 đuôi su",
  "Ichidan verb": "Động từ nhóm 2",
  "Suru verb": "Động từ する",
  "Kuru verb - special class": "Động từ 来る",
  "Transitive verb": "Tha động từ",
  "Intransitive verb": "Tự động từ",
  "Expression (phrase, clause, etc.)": "Biểu thức",
  "Counter": "Trợ số từ",
  "Particle": "Trợ từ",
  "No-adjective (keiyodoshi)": "Tính từ na",
  "I-adjective (keiyoushi)": "Tính từ i",
  "Na-adjective (keiyodoshi)": "Tính từ na",
  "Suffix": "Hậu tố",
  "Prefix": "Tiền tố"
};
function translatePartsOfSpeech(parts = []) {
  return parts.map((part) => JISHO_PART_OF_SPEECH_LABELS[part] || part).join(", ");
}
function DictionaryCard({ result }) {
  var _a, _b, _c, _d;
  const primary = ((_a = result.japanese) == null ? void 0 : _a[0]) || {};
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-dict-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-card-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-card-word", lang: "ja", children: primary.word || primary.reading }),
        primary.word && primary.reading && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-card-reading", lang: "ja", children: primary.reading })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-card-badges", children: [
        result.isCommon && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-badge n4-dict-card-badge-common", children: "Phổ biến" }),
        (_b = result.jlptLevels) == null ? void 0 : _b.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-badge n4-dict-card-badge", children: l.toUpperCase() }, l)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": `Nghe ${primary.word || primary.reading}`, className: "n4-btn n4-btn-ghost n4-btn-sm n4-dict-card-speak", onClick: () => speakEntry(primary), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 18, "aria-hidden": "true" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-dict-card-senses", children: (_c = result.senses) == null ? void 0 : _c.slice(0, 3).map((sense, i) => {
      var _a2;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-card-sense", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-card-pos", children: translatePartsOfSpeech(sense.partsOfSpeech) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-card-def", lang: "en", children: (_a2 = sense.englishDefinitions) == null ? void 0 : _a2.join("; ") })
      ] }, i);
    }) }),
    ((_d = result.japanese) == null ? void 0 : _d.length) > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-card-alt", children: [
      "Khác: ",
      result.japanese.slice(1, 4).map((jp) => jp.word || jp.reading).join("、 ")
    ] })
  ] });
}
function KanjiDetailCard({ kanji }) {
  var _a, _b, _c;
  if (!kanji) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-dict-kanji", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-dict-kanji-char", children: kanji.kanji }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-kanji-readings", children: [
      ((_a = kanji.onReadings) == null ? void 0 : _a.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-kanji-label", children: "音: " }),
        kanji.onReadings.join("、 ")
      ] }),
      ((_b = kanji.kunReadings) == null ? void 0 : _b.length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-kanji-label", children: "訓: " }),
        kanji.kunReadings.join("、 ")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-dict-kanji-meaning", children: (_c = kanji.meanings) == null ? void 0 : _c.join(", ") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-kanji-meta", children: [
      kanji.strokeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 15, "aria-hidden": "true" }),
        " ",
        kanji.strokeCount,
        " nét"
      ] }),
      kanji.grade && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 15, "aria-hidden": "true" }),
        " Cấp ",
        kanji.grade
      ] }),
      kanji.jlpt && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 15, "aria-hidden": "true" }),
        " N",
        kanji.jlpt
      ] })
    ] })
  ] });
}
function LocalResultCard({ item }) {
  const { hiragana, vietnamese } = React.useContext(LessonReadingContext);
  const [expanded, setExpanded] = reactExports.useState(false);
  const word = item.word || item.kanji || item.reading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-card n4-dict-local", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "n4-lookup-result",
        "aria-expanded": expanded,
        onClick: () => setExpanded((open) => !open),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-local-word", lang: "ja", children: word }),
            hiragana && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-local-reading", lang: "ja", children: item.reading || item.on || "" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(LessonJapaneseNotes, { text: word, hiragana: false, reading: item.reading || extractStandaloneReadingKana(item.on), romaji: item.romaji }),
            vietnamese && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-dict-local-meaning", children: item.meaning || item.title || "" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-badge n4-dict-card-badge", children: [
            item.source === "kanji" ? "Kanji" : "Từ vựng",
            " ",
            expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14, "aria-hidden": "true" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14, "aria-hidden": "true" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-label": `Nghe ${word}`, className: "n4-btn n4-btn-ghost n4-btn-sm n4-dict-card-speak", onClick: () => speakEntry(item), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { size: 18, "aria-hidden": "true" }) }),
    expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lookup-detail", children: /* @__PURE__ */ jsxRuntimeExports.jsx(React.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "status", children: "Đang mở chi tiết…" }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(LessonDetail, { item }) }) })
  ] });
}
function Dictionary({ appSearchAction }) {
  const preferences = useReadingPreferences();
  const [query, setQuery] = reactExports.useState("");
  const [composing, setComposing] = reactExports.useState(false);
  const normalized = query.trim();
  const debouncedQuery = useDebouncedValue(normalized, 350);
  const [submittedQuery, setSubmittedQuery] = reactExports.useState("");
  const [onlineResults, setOnlineResults] = reactExports.useState([]);
  const [kanjiDetail, setKanjiDetail] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [jishoFailed, setJishoFailed] = reactExports.useState(false);
  const [kanjiFailed, setKanjiFailed] = reactExports.useState(false);
  const [tab, setTab] = reactExports.useState("all");
  const [recentSearches, setRecentSearches] = reactExports.useState(readRecentSearches);
  const dailyWord = QUICK_WORDS[Math.floor(Date.now() / 864e5) % QUICK_WORDS.length];
  const inputRef = reactExports.useRef(null);
  const searchRequestRef = reactExports.useRef(0);
  const lastQueryRef = reactExports.useRef("");
  const loaded = useDataStore((state) => state.loaded);
  const dataError = useDataStore((state) => state.error);
  reactExports.useEffect(() => {
    var _a, _b, _c;
    if (!((_b = (_a = window.matchMedia) == null ? void 0 : _a.call(window, "(pointer: coarse)")) == null ? void 0 : _b.matches)) (_c = inputRef.current) == null ? void 0 : _c.focus({ preventScroll: true });
    return () => {
      searchRequestRef.current += 1;
    };
  }, []);
  reactExports.useEffect(() => {
    const forgetSearch = () => {
      searchRequestRef.current += 1;
      lastQueryRef.current = "";
      setQuery("");
      setComposing(false);
      setSubmittedQuery("");
      setOnlineResults([]);
      setKanjiDetail(null);
      setLoading(false);
      setJishoFailed(false);
      setKanjiFailed(false);
      setRecentSearches([]);
    };
    const unsubscribe = useAppStore.subscribe((state, previous) => {
      var _a, _b, _c, _d;
      if (((_b = (_a = state.user) == null ? void 0 : _a.id) != null ? _b : null) === ((_d = (_c = previous.user) == null ? void 0 : _c.id) != null ? _d : null)) return;
      forgetSearch();
      safeRemoveItem(RECENT_SEARCHES_KEY);
    });
    const syncHistory = (event) => {
      if (event.storageArea && event.storageArea !== window.localStorage) return;
      if (event.key !== null && event.key !== RECENT_SEARCHES_KEY) return;
      if (event.newValue === null) forgetSearch();
      else setRecentSearches(readRecentSearches());
    };
    window.addEventListener("storage", syncHistory);
    return () => {
      unsubscribe();
      window.removeEventListener("storage", syncHistory);
    };
  }, []);
  const doSearch = reactExports.useCallback(async (q, forceImmediate = false) => {
    if (!forceImmediate && lastQueryRef.current === q) return;
    lastQueryRef.current = q;
    const requestId = ++searchRequestRef.current;
    setSubmittedQuery(q);
    setOnlineResults([]);
    setKanjiDetail(null);
    setJishoFailed(false);
    setKanjiFailed(false);
    const searchOnline = Boolean(q && isOnline());
    setLoading(searchOnline);
    if (!searchOnline) return;
    const kanji = /^[\u4e00-\u9faf]$/.test(q) ? fetchKanjiDetail(q, { throwOnError: true }).then((data) => {
      if (searchRequestRef.current === requestId) setKanjiDetail(data);
    }, () => {
      if (searchRequestRef.current === requestId) setKanjiFailed(true);
    }) : Promise.resolve();
    const words = searchJisho(q, { throwOnError: true }).then((results) => {
      if (searchRequestRef.current === requestId) setOnlineResults(results);
    }, () => {
      if (searchRequestRef.current === requestId) setJishoFailed(true);
    });
    await Promise.all([kanji, words]);
    if (searchRequestRef.current === requestId) setLoading(false);
  }, []);
  reactExports.useEffect(() => {
    if (!composing && debouncedQuery === normalized) doSearch(debouncedQuery);
  }, [composing, debouncedQuery, normalized, doSearch]);
  const localResults = reactExports.useMemo(() => {
    if (!submittedQuery || !loaded) return [];
    const queryKey = submittedQuery.normalize("NFC").toLowerCase();
    const exact = (item) => [item.word, item.kanji, item.reading, item.romaji, item.meaning].some((value) => typeof value === "string" && value.normalize("NFC").trim().toLowerCase() === queryKey);
    return [...searchLocal(submittedQuery)].sort((a, b) => Number(exact(b)) - Number(exact(a)));
  }, [submittedQuery, loaded]);
  const current = Boolean(normalized && !composing && normalized === submittedQuery);
  const local = current && tab !== "online" ? localResults : [];
  const online = current && tab !== "local" ? onlineResults : [];
  const detail = current && tab !== "local" ? kanjiDetail : null;
  const waitingForLocal = tab !== "online" && !loaded && !dataError;
  const busy = Boolean(normalized && !composing && (!current || waitingForLocal || tab !== "local" && loading));
  const connected = isOnline();
  const onlineError = current && tab !== "local" && !loading && (jishoFailed ? "Chưa tra được trên Jisho." : kanjiFailed ? "Chưa tải được chi tiết Kanji." : "");
  const sourceUnavailable = onlineError || tab !== "online" && dataError || tab === "online" && !connected;
  const noResults = current && !sourceUnavailable && !local.length && !online.length && !detail;
  const clear = () => {
    var _a;
    setQuery("");
    doSearch("");
    (_a = inputRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
  };
  const retry = () => {
    var _a;
    (_a = inputRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
    doSearch(submittedQuery, true);
  };
  const submitSearch = (value) => {
    const term = value.trim();
    if (!term || composing) return;
    setQuery(term);
    if (term.length <= 120) {
      const updated = [term, ...recentSearches.filter((item) => item !== term)].slice(0, 6);
      setRecentSearches(updated);
      safeSetItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    }
    doSearch(term, true);
  };
  const renderLocal = (items, offset = 0) => items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(LocalResultCard, { item }, `${item.source}-${item.word || item.kanji || item.reading}-${offset + index}`));
  const jishoResults = online.map((result, i) => {
    var _a, _b, _c, _d;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(DictionaryCard, { result }, result.slug || `${((_b = (_a = result.japanese) == null ? void 0 : _a[0]) == null ? void 0 : _b.word) || ((_d = (_c = result.japanese) == null ? void 0 : _c[0]) == null ? void 0 : _d.reading) || "result"}-${i}`);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "n4-dict-search-card", role: "search", onSubmit: (event) => {
      event.preventDefault();
      submitSearch(normalized);
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "n4-dict-title", children: "Từ điển" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-query-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-query-field", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: inputRef,
              className: "n4-input n4-dict-search-input",
              type: "search",
              "aria-label": "Tra từ Nhật, romaji hoặc tiếng Việt",
              enterKeyHint: "search",
              autoComplete: "off",
              value: query,
              onChange: (event) => setQuery(event.target.value),
              onCompositionStart: () => setComposing(true),
              onCompositionEnd: (event) => {
                setQuery(event.currentTarget.value);
                setComposing(false);
              },
              placeholder: "Tiếng Nhật, romaji, tiếng Việt"
            }
          ),
          query && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-dict-clear", type: "button", onClick: clear, "aria-label": "Xóa từ đang tra", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18, "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "n4-dict-submit", type: "submit", disabled: !normalized || composing, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 20, "aria-hidden": "true" }),
          " Tra"
        ] })
      ] })
    ] }),
    !normalized && !composing && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-dict-welcome", "aria-label": "Gợi ý tra cứu", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Bạn muốn tra từ nào?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Nhập từ tiếng Nhật, romaji hoặc nghĩa tiếng Việt để bắt đầu. Thử một từ quen thuộc bên dưới." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-dict-suggestions", "aria-label": "Tra nhanh N5 và N4", children: QUICK_WORDS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => submitSearch(item.word), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: item.word }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
          item.level,
          " · ",
          item.meaning
        ] })
      ] }, item.word)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-daily", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { children: [
          "Từ hôm nay ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: dailyWord.level })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { lang: "ja", children: dailyWord.word }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: dailyWord.reading }),
          " · ",
          dailyWord.meaning
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", onClick: () => submitSearch(dailyWord.word), children: "Tra từ hôm nay" })
      ] }),
      recentSearches.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-recent", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-recent-heading", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Đã tra gần đây" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost", onClick: () => {
            setRecentSearches([]);
            safeRemoveItem(RECENT_SEARCHES_KEY);
          }, children: "Xóa lịch sử tra cứu" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Chỉ lưu trên thiết bị này." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-dict-suggestions", "aria-label": "Từ đã tra gần đây", children: recentSearches.map((term) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => submitSearch(term), children: term }, term)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-lookup-disclosure n4-dict-tools", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: tab === "all" ? "Tùy chọn tra cứu" : `Tùy chọn tra cứu · ${tab === "local" ? "Dữ liệu N4" : "Jisho"}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "n4-dict-sources", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { children: "Nguồn kết quả" }),
        [["all", "Tất cả"], ["local", "Dữ liệu N4"], ["online", "Jisho"]].map(([value, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "radio", name: "dictionary-source", value, checked: tab === value, onChange: () => setTab(value) }),
          " ",
          label
        ] }, value))
      ] }),
      appSearchAction
    ] }),
    !connected && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-dict-offline", children: "Đang ngoại tuyến. Bạn vẫn có thể tra dữ liệu N4." }),
    normalized && tab !== "online" && dataError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-dict-offline", children: "Chưa tải được dữ liệu N4." }),
    local.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "study-results", style: { "--v5-reader-scale": preferences.percent / 100 }, "aria-label": "Dữ liệu N4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "n4-dict-section-title", children: [
        "Dữ liệu N4 ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: local.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(LessonReadingContext.Provider, { value: preferences, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "reading-switches", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReadingToggles, {}) }),
        renderLocal(local.slice(0, 5)),
        local.length > 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-lookup-disclosure", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
            "Xem thêm ",
            local.length - 5,
            " kết quả N4"
          ] }),
          renderLocal(local.slice(5), 5)
        ] })
      ] })
    ] }, submittedQuery),
    online.length > 0 && (local.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-lookup-disclosure", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
        "Jisho.org · ",
        online.length,
        " kết quả"
      ] }),
      jishoResults
    ] }, `jisho:${submittedQuery}`) : /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": "Jisho.org", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "n4-dict-section-title", children: "Jisho.org" }),
      jishoResults
    ] })),
    detail && (local.length || online.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "n4-lookup-disclosure", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
        "Chi tiết Kanji ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { lang: "ja", children: detail.kanji })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiDetailCard, { kanji: detail })
    ] }, `kanji:${submittedQuery}`) : /* @__PURE__ */ jsxRuntimeExports.jsx(KanjiDetailCard, { kanji: detail })),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "n4-dict-status", role: "status", children: onlineError || (busy ? local.length ? "Đang tra thêm trên Jisho…" : "Đang tra cứu…" : noResults ? `Không tìm thấy kết quả cho “${normalized}”.` : "") }),
    onlineError && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-recovery", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: retry, children: "Thử tra lại" }),
      jishoFailed && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          className: "n4-btn n4-btn-ghost",
          href: `https://jisho.org/search/${encodeURIComponent(submittedQuery)}`,
          target: "_blank",
          rel: "noreferrer",
          children: "Tra trên Jisho.org"
        }
      )
    ] })
  ] });
}
const NAV_SEARCH_ITEMS = NAV_ITEMS.map((item) => ({
  ...item,
  _searchText: `${item.label || ""} ${item.desc || ""}`.toLowerCase()
}));
function LookupResultIcon({ item }) {
  const Icon = item.path.startsWith("/content/kanji") ? PenLine : item.path.startsWith("/content/grammar") ? GraduationCap : item.path.startsWith("/content") ? BookOpen : item.path.startsWith("/trainer") || item.path === "/practice" ? GraduationCap : item.cat === "ai" ? Sparkles : item.path === "/profile" ? UserRound : Search;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, "aria-hidden": "true" });
}
function SearchResultList({ title, items, showDescriptions = true }) {
  if (!items.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-lookup-results", "aria-label": title, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "n4-lookup-result", to: item.path, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "n4-lookup-result__icon", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LookupResultIcon, { item }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-lookup-result__text", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.label }),
        showDescriptions && item.desc && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: item.desc }),
        item.local === false && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Trực tuyến" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "n4-lookup-result__arrow", size: 16, "aria-hidden": "true" })
    ] }) }, `${item.path}-${item.label}-${index}`)) })
  ] });
}
function InAppSearch({ onBack }) {
  const [query, setQuery] = reactExports.useState("");
  const term = query.trim();
  const debouncedQuery = useDebouncedValue(term, 120);
  const inputRef = reactExports.useRef(null);
  const { vocab, kanji, grammar, minna } = useDataStore(useShallow((s) => ({
    vocab: s.vocab,
    kanji: s.kanji,
    grammar: s.grammar,
    minna: s.minna
  })));
  reactExports.useEffect(() => {
    var _a, _b, _c;
    if (!((_b = (_a = window.matchMedia) == null ? void 0 : _a.call(window, "(pointer: coarse)")) == null ? void 0 : _b.matches)) (_c = inputRef.current) == null ? void 0 : _c.focus({ preventScroll: true });
  }, []);
  const results = reactExports.useMemo(() => {
    if (!debouncedQuery) return EMPTY_SEARCH_ITEMS;
    const q = debouncedQuery.toLowerCase();
    const navMatches = NAV_SEARCH_ITEMS.filter((item) => item._searchText.includes(q));
    const dataMatches = searchAppData(q, { vocab, kanji, grammar, minna }, 20);
    return [...navMatches, ...dataMatches];
  }, [debouncedQuery, vocab, kanji, grammar, minna]);
  const currentResults = term ? results : EMPTY_SEARCH_ITEMS;
  const navResults = currentResults.filter((item) => item.cat !== "data");
  const dataResults = currentResults.filter((item) => item.cat === "data");
  const settled = term === debouncedQuery;
  const showingShortcuts = !term || !debouncedQuery;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-lookup-app-search", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "n4-dict-search-card", role: "search", "aria-labelledby": "lookup-search-title", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "n4-lookup-search-header", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { id: "lookup-search-title", className: "n4-dict-title", children: "Tìm kiếm trong ứng dụng" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "n4-btn n4-btn-ghost n4-lookup-app-link", onClick: onBack, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16, "aria-hidden": "true" }),
          " Từ điển"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-dict-query-field n4-lookup-search-field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 18, "aria-hidden": "true" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: inputRef,
            type: "search",
            className: "n4-input n4-dict-search-input",
            "aria-label": "Từ khóa tìm kiếm",
            enterKeyHint: "search",
            autoComplete: "off",
            placeholder: "Từ vựng, kanji, ngữ pháp hoặc trang",
            value: query,
            onChange: (event) => setQuery(event.target.value)
          }
        ),
        query && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-dict-clear", "aria-label": "Xóa từ khóa", onClick: () => {
          var _a;
          setQuery("");
          (_a = inputRef.current) == null ? void 0 : _a.focus();
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18, "aria-hidden": "true" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "v6-sr-only v5-visually-hidden", "aria-live": "polite", children: term && settled ? `${currentResults.length} kết quả` : "" }),
    term && settled && !currentResults.length && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "n4-lookup-empty", children: [
      "Không tìm thấy kết quả cho “",
      term,
      "”."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SearchResultList, { title: showingShortcuts ? "Lối tắt" : "Trang và công cụ", items: navResults, showDescriptions: !showingShortcuts }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SearchResultList, { title: "Nội dung học", items: dataResults })
  ] });
}
function Lookup() {
  const [searchParams, setSearchParams] = useSearchParams();
  const loaded = useDataStore((state) => state.loaded);
  const loadFromLegacy = useDataStore((state) => state.loadFromLegacy);
  useEnsureLegacyDataLoaded(loaded, loadFromLegacy);
  const activeTab = searchParams.get("tab") === "search" ? "search" : "dictionary";
  const switchTab = (tab) => {
    setSearchParams(tab === "search" ? { tab: "search" } : {});
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "n4-lookup-page", children: activeTab === "dictionary" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Dictionary, { appSearchAction: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "n4-btn n4-btn-ghost n4-lookup-app-link", onClick: () => switchTab("search"), children: "Tìm kiếm trong ứng dụng" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(InAppSearch, { onBack: () => switchTab("dictionary") }) });
}
export {
  Lookup as default
};
