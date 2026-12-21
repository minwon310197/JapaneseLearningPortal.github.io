import { b as useDataStore, a as useN5Only, d as useAppStore } from "./index-ji3B0cO_.js";
import { f as filterN5Library } from "./n5-library-_4g7Q8ub.js";
import { r as reactExports } from "./vendor-react-DMamQVB4.js";
import { c as collectMinnaVocabItems, f as flattenSectionItems, d as filterKanjiEntriesByVocab, e as collectMinnaGrammarItems, h as buildLessonSectionList } from "./lesson-filter-73wp8x2Y.js";
function useLessonRange() {
  const n5Only = useN5Only();
  const start = useAppStore((state) => state.lessonStart);
  const cap = useAppStore((state) => state.lessonCap);
  const limit = n5Only ? 25 : 50;
  return {
    lessonStart: start > 0 && start <= limit ? start : 1,
    lessonCap: Math.min(cap || 0, limit)
  };
}
function useStudyRows(key) {
  const rows = useDataStore((state) => state[key]);
  const n5Only = useN5Only();
  return reactExports.useMemo(() => n5Only ? filterN5Library({ [key]: rows }, true)[key] : rows, [key, rows, n5Only]);
}
function useVocabItems(section) {
  const vocab = useStudyRows("vocab");
  const minna = useStudyRows("minna");
  const { lessonStart, lessonCap } = useLessonRange();
  return reactExports.useMemo(() => {
    if (lessonCap > 0 && minna && Object.keys(minna).length > 0) {
      const minnaVocab = collectMinnaVocabItems(minna, lessonStart, lessonCap);
      if (!section || section === "all") return minnaVocab;
      return minnaVocab.filter((it) => it._section === section);
    }
    const all = flattenSectionItems(vocab);
    if (!section || section === "all") return all;
    return all.filter((it) => it._section === section);
  }, [vocab, minna, lessonStart, lessonCap, section]);
}
function useKanjiItems(section) {
  const kanji = useStudyRows("kanji");
  const minna = useStudyRows("minna");
  const { lessonStart, lessonCap } = useLessonRange();
  return reactExports.useMemo(() => {
    if (lessonCap > 0 && minna && Object.keys(minna).length > 0) {
      const minnaVocab = collectMinnaVocabItems(minna, lessonStart, lessonCap);
      const filtered = filterKanjiEntriesByVocab(kanji, minnaVocab);
      if (!section || section === "all") return filtered;
      return filtered.filter((it) => it._section === section);
    }
    const all = flattenSectionItems(kanji);
    if (!section || section === "all") return all;
    return all.filter((it) => it._section === section);
  }, [kanji, minna, lessonStart, lessonCap, section]);
}
function useGrammarItems(section) {
  const grammar = useStudyRows("grammar");
  const minna = useStudyRows("minna");
  const { lessonStart, lessonCap } = useLessonRange();
  return reactExports.useMemo(() => {
    if (lessonCap > 0 && minna && Object.keys(minna).length > 0) {
      const minnaGrammar = collectMinnaGrammarItems(minna, lessonStart, lessonCap);
      if (!section || section === "all") return minnaGrammar;
      return minnaGrammar.filter((it) => it._section === section);
    }
    const all = flattenSectionItems(grammar);
    if (!section || section === "all") return all;
    return all.filter((it) => it._section === section);
  }, [grammar, minna, lessonStart, lessonCap, section]);
}
function useSectionList(type) {
  const vocab = useStudyRows("vocab");
  const kanji = useStudyRows("kanji");
  const grammar = useStudyRows("grammar");
  const minna = useStudyRows("minna");
  const minnaLessons = useStudyRows("minnaLessons");
  const { lessonStart, lessonCap } = useLessonRange();
  return reactExports.useMemo(() => {
    if (lessonCap > 0 && minna && Object.keys(minna).length > 0) {
      return buildLessonSectionList(type, minna, minnaLessons, lessonStart, lessonCap);
    }
    const data = type === "kanji" ? kanji : type === "grammar" ? grammar : vocab;
    if (!(data == null ? void 0 : data.length)) return [];
    return data.map((sec) => {
      var _a, _b, _c;
      return {
        id: sec.id !== void 0 ? String(sec.id) : sec.name || sec.title || "",
        title: sec.name || sec.title || String(sec.id) || "",
        count: ((_a = sec.patterns) == null ? void 0 : _a.length) || ((_b = sec.entries) == null ? void 0 : _b.length) || ((_c = sec.items) == null ? void 0 : _c.length) || 0
      };
    });
  }, [type, vocab, kanji, grammar, minna, minnaLessons, lessonStart, lessonCap]);
}
export {
  useGrammarItems as a,
  useKanjiItems as b,
  useSectionList as c,
  useVocabItems as u
};
