import { V as getItemLearningKey, R as parseLearningKey } from "./index-L5Hpwr9s.js";
import { v as vocabKey, k as kanjiKey, g as grammarKey, p as parseKey } from "./keys-G9tknHef.js";
function inferKind(item) {
  if (!item) return null;
  if (item.kind === "vocab" || item.kind === "kanji" || item.kind === "grammar") return item.kind;
  if (typeof item.key === "string") {
    const p = parseKey(item.key);
    if (p) return p.kind;
  }
  if (item.character || item.kanji && typeof item.kanji === "string" && [...item.kanji].length === 1) {
    return "kanji";
  }
  if (item.structure || item.pattern || item.title && !item.word) return "grammar";
  if (item.word) return "vocab";
  return null;
}
function getQuestionKey(item) {
  var _a, _b, _c;
  if (!item) return null;
  if (typeof item.key === "string" && /^[vkg]:/.test(item.key)) return item.key;
  const kind = inferKind(item);
  if (kind === "vocab") {
    const w = item.word || item.japanese || "";
    return w ? vocabKey(w) : null;
  }
  if (kind === "kanji") {
    const c = item.character || item.kanji || "";
    return c ? kanjiKey(c) : null;
  }
  if (kind === "grammar") {
    const id = (_c = (_b = (_a = item.id) != null ? _a : item.title) != null ? _b : item.pattern) != null ? _c : "";
    return id ? grammarKey(id) : null;
  }
  const legacy = getItemLearningKey(item);
  if (!legacy) return null;
  const parsed = parseLearningKey(legacy);
  if (!parsed) return null;
  if (parsed.type === "vocab") return vocabKey(parsed.label);
  if (parsed.type === "kanji") return kanjiKey(parsed.label);
  if (parsed.type === "grammar") return grammarKey(parsed.label);
  return legacy;
}
function getLegacyLearningKey(item) {
  return getItemLearningKey(item);
}
function parseExample(raw) {
  if (!raw) return null;
  if (typeof raw === "object") {
    return {
      jp: String(raw.ja || raw.jp || raw.japanese || "").trim(),
      romaji: String(raw.romaji || "").trim(),
      vi: String(raw.vi || raw.vietnamese || "").trim()
    };
  }
  if (typeof raw !== "string") return null;
  const s = raw.trim();
  if (!s) return null;
  const slashIdx = s.indexOf("/");
  if (slashIdx < 0) return { jp: s, romaji: "", vi: "" };
  const jp = s.slice(0, slashIdx).trim();
  const rest = s.slice(slashIdx + 1).trim();
  const parenIdx = rest.indexOf("(");
  if (parenIdx < 0) return { jp, romaji: rest, vi: "" };
  const romaji = rest.slice(0, parenIdx).trim();
  const vi = rest.slice(parenIdx + 1).replace(/\)\s*$/, "").trim();
  return { jp, romaji, vi };
}
function getFirstExample(item) {
  if (!item) return null;
  if (Array.isArray(item.examples) && item.examples.length) {
    const ex = parseExample(item.examples[0]);
    if (ex && ex.jp) return ex;
  }
  if (item.example) return parseExample(item.example);
  return null;
}
export {
  getQuestionKey as a,
  getFirstExample as b,
  getLegacyLearningKey as g,
  inferKind as i,
  parseExample as p
};
