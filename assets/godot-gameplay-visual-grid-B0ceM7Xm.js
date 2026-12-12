import { ad as toHiragana, W as vocabKey } from "./index-CuFKGxhw.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const rows = (value) => Array.isArray(value) ? value : [];
function buildVisualGridConfig(source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f;
  const section = (_a = options.sectionId) != null ? _a : source.sectionId;
  const start = Number((_b = options.lessonStart) != null ? _b : source.lessonStart) || 1;
  const cap = Number((_c = options.lessonCap) != null ? _c : source.lessonCap);
  const scoped = cap > 0;
  const lessons = scoped ? Object.entries((_d = source.minna) != null ? _d : {}).filter(([id]) => Number(id) >= start && Number(id) <= cap).flatMap(([, lesson]) => rows(lesson == null ? void 0 : lesson.vocab)) : [];
  const allowed = new Set(lessons.map((item) => item == null ? void 0 : item.word));
  const entries = rows(source.vocab).flatMap((group) => {
    var _a2;
    const grouped = Array.isArray(group == null ? void 0 : group.entries);
    const id = grouped ? group.id : (_a2 = group == null ? void 0 : group.sectionId) != null ? _a2 : group == null ? void 0 : group._section;
    if (section != null && String(section) !== String(id)) return [];
    return grouped ? group.entries : [group];
  });
  if (section == null) entries.push(...lessons);
  const seen = /* @__PURE__ */ new Set();
  const items = [];
  for (const entry of entries) {
    if (!entry || scoped && !allowed.has(entry.word)) continue;
    const word = String((_e = entry.word) != null ? _e : "").trim().normalize("NFKC");
    const meaning = String((_f = entry.meaning) != null ? _f : "").trim();
    if (!meaning || seen.has(word) || !/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}][\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々]{0,2}$/u.test(word)) continue;
    const hiragana = toHiragana(String(entry.reading || word).trim());
    if (!/^[\p{Script=Hiragana}ー]+$/u.test(hiragana)) continue;
    seen.add(word);
    const support = { speechText: hiragana, hiragana, translation: meaning };
    items.push({ word, meaning, itemKey: vocabKey(word), support, answerSupport: support });
  }
  return { mode: "mind-visual-grid", items, unavailable: items.length < 3 };
}
export {
  buildVisualGridConfig
};
