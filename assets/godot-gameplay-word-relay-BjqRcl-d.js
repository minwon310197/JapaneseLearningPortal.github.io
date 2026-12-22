import { a0 as kanaToRomaji, Y as vocabKey } from "./index-P-cT01tG.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const meaningKey = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi").replace(/\s+/gu, " ");
function alternatives(value) {
  if (!value) return [];
  const match = value.match(/^(.+?)\s*([（(])([^（）()]+)([）)])\s*$/u);
  if (match) {
    if (match[2] === "（" !== (match[4] === "）") || /[/／、,，;；]/u.test(match[3])) return null;
    const first = text(match[1]), second = text(match[3]);
    if (!first || !second || /[（）()\/／、,，;；]/u.test(first)) return null;
    return [first, second];
  }
  if (/[（）()]/u.test(value)) return null;
  return value.split(/\s*[/／、;；]\s*/u).map(text).filter(Boolean);
}
function answerVariants(word, reading, romaji) {
  var _a, _b;
  const adjective = /^(.+?)(?:（な）|\(な\))$/u.exec(word);
  const wordAnnotation = (_a = word.match(/[（(]([^（）()]+)[）)]$/u)) == null ? void 0 : _a[1];
  if (wordAnnotation && !/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(wordAnnotation)) return null;
  const readingAnnotation = (_b = reading.match(/[（(]([^（）()]+)[）)]$/u)) == null ? void 0 : _b[1];
  if (readingAnnotation && !/^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u.test(readingAnnotation)) return null;
  const words = adjective ? [adjective[1], `${adjective[1]}な`] : alternatives(word);
  let readings = alternatives(reading);
  let transliterations = alternatives(romaji);
  if (!words || !readings || !transliterations) return null;
  if (readings.length > 1 && transliterations.length === 1) {
    const parts = transliterations[0].split(/\s+/u);
    if (parts.length === readings.length) transliterations = parts;
  }
  if (adjective) readings = [...readings, ...readings.map((value) => `${value}な`)];
  if (adjective) transliterations = [...transliterations, ...transliterations.map((value) => `${value}na`)];
  const latin = [...transliterations, ...readings.map((value) => kanaToRomaji(value))].filter(Boolean);
  return [...new Set([...words, ...readings, ...latin, ...latin.map((value) => value.normalize("NFKD").replace(/\p{M}/gu, ""))].filter(Boolean))];
}
function normalizationMap(items) {
  const chars = /* @__PURE__ */ new Set(["　"]);
  for (let code = 12352; code <= 12543; code++) chars.add(String.fromCodePoint(code));
  for (let code = 65281; code <= 65519; code++) chars.add(String.fromCodePoint(code));
  for (const item of items) for (const value of item.answers) {
    for (const char of value + value.toUpperCase()) chars.add(char);
  }
  return Object.fromEntries([...chars].flatMap((char) => {
    const decomposed = char.normalize("NFKD");
    return decomposed !== char ? [[char, decomposed]] : [];
  }));
}
function buildWordRelayConfig(source = {}, options = {}) {
  var _a, _b, _c;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  const sections = array(source.vocab).flatMap((section) => {
    var _a2, _b2;
    if (!section || typeof section !== "object") return [];
    if (Array.isArray(section.entries)) {
      if (sectionId != null && String(section.id) !== String(sectionId)) return [];
      return [{ name: text(section.name || section.title) || String((_a2 = section.id) != null ? _a2 : ""), entries: section.entries }];
    }
    if (sectionId != null && String((_b2 = section.sectionId) != null ? _b2 : section._section) !== String(sectionId)) return [];
    return [{ name: text(section.section || section._sectionTitle || section.sectionId || section._section), entries: [section] }];
  });
  const cap = Number((_b = options.lessonCap) != null ? _b : source.lessonCap);
  const start = Math.min(50, Math.max(1, Number((_c = options.lessonStart) != null ? _c : source.lessonStart) || 1));
  const last = Math.min(50, cap);
  const minna = source.minna && typeof source.minna === "object" ? source.minna : null;
  const lessons = cap > 0 && minna ? Object.entries(minna).filter(([id]) => Number(id) >= start && Number(id) <= last) : [];
  const allowed = new Set(lessons.flatMap(([, lesson]) => array(lesson == null ? void 0 : lesson.vocab).map((row) => row == null ? void 0 : row.word).filter(Boolean)));
  let selected = sections;
  if (cap > 0 && minna) {
    const filtered = sections.map((section) => ({ ...section, entries: section.entries.filter((row) => allowed.has(row == null ? void 0 : row.word)) })).filter((section) => section.entries.length);
    if (filtered.length) selected = filtered;
  }
  const groups = /* @__PURE__ */ new Map();
  function add(name, raw) {
    const word = text(raw == null ? void 0 : raw.word), meaning = text(raw == null ? void 0 : raw.meaning);
    if (!word || !meaning) return;
    const reading = text(raw.reading);
    if (/[~〜～]/u.test(word) || word.startsWith("ー") || /[~〜～]/u.test(reading) || reading.startsWith("ー")) return;
    const romaji = text(raw.romaji) || (reading && !/[（）()]/u.test(reading) ? kanaToRomaji(reading) : "");
    const answers = answerVariants(word, reading, romaji);
    if (!(answers == null ? void 0 : answers.length)) return;
    const item = { word, meaning, reading, romaji, answers, itemKey: vocabKey(word) };
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(item);
  }
  for (const section of selected) for (const row of section.entries) add(section.name, row);
  const all = () => [...groups.values()].flat();
  if (sectionId == null && cap > 0 && minna && all().length < 3) {
    const known = new Set(all().map((item) => item.word));
    for (const [id, lesson] of lessons) for (const row of array(lesson == null ? void 0 : lesson.vocab)) {
      if (known.has(row == null ? void 0 : row.word)) continue;
      const before = all().length;
      add(`Minna Bài ${id}`, row);
      if (all().length > before) known.add(row.word);
    }
  }
  const wordsByMeaning = /* @__PURE__ */ new Map();
  for (const item of all()) {
    const key = meaningKey(item.meaning);
    if (!wordsByMeaning.has(key)) wordsByMeaning.set(key, /* @__PURE__ */ new Set());
    wordsByMeaning.get(key).add(item.word.normalize("NFKC"));
  }
  const categories = [...groups].map(([label, words]) => {
    const seen = /* @__PURE__ */ new Set();
    return { label, items: words.filter((item) => {
      const identity = item.word.normalize("NFKC");
      if (wordsByMeaning.get(meaningKey(item.meaning)).size !== 1 || seen.has(identity)) return false;
      seen.add(identity);
      return true;
    }) };
  }).filter((group) => group.items.length >= 3);
  const items = categories.flatMap((group) => group.items);
  const seconds = Number(options.timerSeconds);
  const timerSeconds = Number.isFinite(seconds) && seconds > 0 ? Math.max(1, Math.min(3600, Math.floor(seconds))) : 60;
  return {
    mode: "word-relay",
    items,
    categories,
    normalizationMap: normalizationMap(items),
    timerSeconds,
    unavailable: all().length < 5 || !categories.length
  };
}
export {
  buildWordRelayConfig
};
