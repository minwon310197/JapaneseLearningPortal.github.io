import { a5 as kanjiLevel } from "./index-0axhi-jY.js";
const isN5Lesson = (id) => /^\d+$/.test(String(id)) && Number(id) >= 1 && Number(id) <= 25;
function filterN5Library(stores, n5Only) {
  if (!n5Only) return stores;
  const filterSections = (sections = [], field, predicate) => sections.map((section) => ({ ...section, [field]: (section[field] || []).filter(predicate) })).filter((section) => section[field].length > 0);
  return {
    ...stores,
    minnaLessons: (stores.minnaLessons || []).filter((lesson) => isN5Lesson(lesson.l)),
    minna: Object.fromEntries(Object.entries(stores.minna || {}).filter(([id]) => isN5Lesson(id))),
    vocab: filterSections(stores.vocab, "entries", (item) => item.level === "N5"),
    kanji: filterSections((stores.kanji || []).filter((section) => !section.level || section.level === "N5"), "entries", (item) => kanjiLevel(item.kanji) === "N5"),
    // Pattern 1.0 is a complete conjugation chart including passive/causative.
    // The legacy adapter normalizes its identifier to numeric 1.
    grammar: filterSections(stores.grammar, "patterns", (item) => item.level === "N5" && Number(item.id) !== 1)
  };
}
function libraryHasSection(stores, type, section) {
  if (type === "minna") return isN5Lesson(section) && Object.hasOwn(stores.minna || {}, String(Number(section)));
  return (stores[type] || []).some((item) => String(item.id) === String(section));
}
const N5_REFERENCE_TABS = /* @__PURE__ */ new Set(["particles", "counters", "verbs", "connectors", "radicals"]);
const N5_REFERENCE_ROWS = {
  particles: new Set("は が を に で へ と の から まで より も か ね よ や でも ぐらい だけ".split(" ")),
  counters: new Set("つ 人 枚 本 匹 台 冊 回 階 分 時 時間 日 週間 月 ヶ月 年 歳 個 杯 キロ センチ 円 ドル 番 ページ".split(" ")),
  verbs: /* @__PURE__ */ new Set(["辞書形", "ます形", "ません", "ました", "ませんでした", "て形", "ている", "た形", "ない形", "条件形 たら", "たい形", "てください", "てもいい", "てはいけない", "なければならない"]),
  connectors: /* @__PURE__ */ new Set(["でも", "しかし", "が", "だから", "ですから", "そして", "それから", "それでは"])
};
function filterN5ReferenceRows(rows, type, field, n5Only) {
  return n5Only ? rows.filter((row) => {
    var _a;
    return (_a = N5_REFERENCE_ROWS[type]) == null ? void 0 : _a.has(row[field]);
  }) : rows;
}
export {
  N5_REFERENCE_TABS as N,
  filterN5ReferenceRows as a,
  filterN5Library as f,
  isN5Lesson as i,
  libraryHasSection as l
};
