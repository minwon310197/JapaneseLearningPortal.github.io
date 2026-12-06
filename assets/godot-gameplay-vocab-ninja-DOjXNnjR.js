import { a2 as kanaToRomaji } from "./index-siB6LMjd.js";
import { c as collectMinnaVocabItems } from "./lesson-filter-BQJMgB_L.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-D8ruK48X.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-DTEAj5J1.js";
function buildVocabNinjaConfig(source = {}, { sectionId, lessonStart, lessonCap } = {}) {
  var _a, _b;
  const entries = lessonCap > 0 && Object.keys((_a = source.minna) != null ? _a : {}).length ? collectMinnaVocabItems(source.minna, lessonStart || 1, lessonCap).filter((row) => sectionId == null || String(row._section) === String(sectionId)) : ((_b = source.vocab) != null ? _b : []).flatMap((section) => {
    var _a2, _b2;
    if (sectionId != null && String((_a2 = section.id) != null ? _a2 : section._section) !== String(sectionId)) return [];
    return (_b2 = section.entries) != null ? _b2 : [section];
  });
  const words = entries.flatMap((entry) => {
    if (!entry.word || !entry.reading) return [];
    const romaji = (entry.romaji || kanaToRomaji(entry.reading)).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z]/g, "");
    return romaji ? [{ word: entry.word, romaji }] : [];
  }).slice(0, 20);
  return { words, unavailable: !words.length };
}
export {
  buildVocabNinjaConfig
};
