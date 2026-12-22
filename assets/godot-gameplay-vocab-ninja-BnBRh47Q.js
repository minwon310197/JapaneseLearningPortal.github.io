import { a0 as kanaToRomaji } from "./index-BJgu26_x.js";
import { c as collectMinnaVocabItems } from "./lesson-filter-DgpXgICP.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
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
    return romaji ? [{ word: entry.word, romaji, reading: entry.reading, meaning: entry.meaning || "" }] : [];
  }).slice(0, 20);
  return { words, unavailable: !words.length };
}
export {
  buildVocabNinjaConfig
};
