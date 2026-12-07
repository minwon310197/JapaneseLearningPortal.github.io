import { b as accessorsByKind } from "./adapter-DVrZxCaj.js";
import { a as getQuestionKey, p as parseExample } from "./keys-CUTn9mFQ.js";
import { a7 as srs } from "./index-BdbOVKFh.js";
import "./keys-G9tknHef.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Dl70t5kR.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const MODES = /* @__PURE__ */ new Set(["vocab-flashcard", "kanji-flashcard", "grammar-flashcard", "minna-vocab", "minna-grammar", "bookmarks-flashcard"]);
function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function flatten(rows, kind, sectionId) {
  return array(rows).flatMap((row) => {
    var _a, _b;
    if (!row || typeof row !== "object") return [];
    const nested = (_a = row.entries) != null ? _a : row.patterns;
    return Array.isArray(nested) ? sectionId == null || String(sectionId) === String(row.id) ? nested.map((item) => ({ ...item, kind })) : [] : sectionId == null || String(sectionId) === String((_b = row.sectionId) != null ? _b : row._section) ? [{ ...row, kind }] : [];
  });
}
function markdownSection(content, name) {
  var _a;
  const match = text(content).match(new RegExp(`\\*\\*${name}[:：]\\*\\*\\s*([^\\n]+)`, "iu"));
  return ((_a = match == null ? void 0 : match[1]) == null ? void 0 : _a.replace(/\*\*/gu, "").trim()) || "";
}
function examples(item) {
  const structured = [...array(item._examples), ...array(item.examples), item.example].map(parseExample).filter((example) => example == null ? void 0 : example.jp);
  if (structured.length) return structured;
  return text(item.content).split("\n").flatMap((line) => {
    const arrow = line.indexOf("→");
    if (arrow < 1 || !/[ぁ-ヺ㐀-鿿]/u.test(line.slice(0, arrow))) return [];
    return [{ jp: line.slice(0, arrow).replace(/^[-*・•]\s*/u, "").replace(/\*\*/gu, "").trim(), vi: line.slice(arrow + 1).trim(), romaji: "" }];
  });
}
function compounds(item) {
  if (Array.isArray(item.compounds)) return item.compounds.flatMap((row) => {
    const jp = text((row == null ? void 0 : row.compound) || (row == null ? void 0 : row.word) || (row == null ? void 0 : row.jp));
    return jp ? [{ jp, vi: text(row.meaning || row.vi), reading: text(row.reading), speechText: jp }] : [];
  });
  return text(item.compounds).split(", ").flatMap((row) => {
    const [jp, vi] = row.split(" - ");
    return text(jp) ? [{ jp: text(jp), vi: text(vi), reading: "", speechText: text(jp).split(/[\s(]/u)[0] }] : [];
  });
}
function cardFor(item, kind) {
  const accessor = accessorsByKind(kind);
  const front = text(accessor.getDisplay(item));
  const key = getQuestionKey(item);
  if (!front || !key) return null;
  const original = accessor.getBack(item);
  const back = {
    reading: text(original.reading),
    meaning: text(original.meaning),
    romaji: text(original.romaji),
    on: kind === "kanji" ? array(original.on).join("・") : "",
    kun: kind === "kanji" ? array(original.kun).join("・") : "",
    compounds: kind === "kanji" ? compounds(item) : [],
    example: examples(item)[0] || null,
    description: text(original.description),
    sections: []
  };
  let subtitle = text(accessor.getSubtitle(item));
  if (kind === "kanji") {
    back.on || (back.on = text(item.on).replace(/\s*\([^)]*\)\s*/gu, "").trim());
    back.kun || (back.kun = text(item.kun).replace(/\s*\([^)]*\)\s*/gu, "").trim());
    subtitle = text(item.title);
  }
  if (kind === "grammar") {
    const structure = text(item._structure || item.structure) || markdownSection(item.content, "Cấu trúc");
    const explanation = text(item._explanation || item.explanation || item.usage) || markdownSection(item.content, "Giải thích");
    const purpose = text(item._purpose || item.purpose) || markdownSection(item.content, "Mục đích sử dụng");
    subtitle = purpose || structure;
    back.reading = purpose;
    back.meaning = explanation || structure || text(item.content) || back.meaning;
    if (structure) back.sections.push({ label: "Cấu trúc", content: structure });
    if (explanation) back.sections.push({ label: "Giải thích", content: explanation });
    const sample = examples(item).slice(0, 3);
    if (sample.length) back.sections.push({ label: "Ví dụ", content: sample.map((row) => `${row.jp}${row.vi ? ` → ${row.vi}` : ""}`).join("\n") });
  }
  return { key, kind, front, subtitle, speechText: front, back };
}
function srsBatch(cards, count, random, stateFor, now) {
  const due = [];
  const fresh = [];
  const review = [];
  for (const card of cards) {
    let state = null;
    try {
      state = stateFor(card.key);
    } catch (e) {
    }
    (state ? Number(state.dueAt) <= now ? due : review : fresh).push(card);
  }
  if (!due.length && !review.length) return shuffle(cards, random).slice(0, count);
  const buckets = [shuffle(due, random), shuffle(fresh, random), shuffle(review, random)];
  const targets = [Math.round(count * 0.5), Math.round(count * 0.3)];
  targets.push(Math.max(0, count - targets[0] - targets[1]));
  const selected = [];
  const leftovers = [];
  buckets.forEach((bucket, index) => {
    const take = Math.min(targets[index], bucket.length);
    selected.push(...bucket.slice(0, take));
    leftovers.push(...bucket.slice(take));
  });
  return shuffle([...selected, ...leftovers.slice(0, Math.max(0, count - selected.length))].slice(0, count), random);
}
function buildFlashcardGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  if (!MODES.has(mode)) return null;
  const minna = mode.startsWith("minna-");
  const kind = mode.startsWith("kanji") ? "kanji" : mode.includes("grammar") ? "grammar" : "vocab";
  const lessonId = (_a = options.lessonId) != null ? _a : source.lessonId;
  let items;
  if (mode === "bookmarks-flashcard") {
    const bookmarks = (_e = (_d = (_c = (_b = options.learning) == null ? void 0 : _b.bookmarks) != null ? _c : options.bookmarks) != null ? _d : source.bookmarks) != null ? _e : {};
    const normalize = (key) => String(key).replace(/^vocab:/u, "v:").replace(/^kanji:/u, "k:").replace(/^grammar:/u, "g:");
    const wanted = new Set((Array.isArray(bookmarks) ? bookmarks : Object.keys(bookmarks)).map(normalize));
    items = ["vocab", "kanji", "grammar"].flatMap((domain) => flatten(source[domain], domain));
    items = items.filter((item) => wanted.has(normalize(getQuestionKey(item))));
  } else if (minna) {
    if (lessonId == null || !((_f = source.minna) == null ? void 0 : _f[lessonId])) return null;
    const lesson = source.minna[lessonId];
    items = kind === "vocab" ? array(lesson.vocab) : array((_g = lesson.grammarItems) != null ? _g : lesson.grammar);
    items = items.filter((item) => item && typeof item === "object").map((item) => ({ ...item, kind }));
  } else items = flatten(source[kind], kind, (_h = options.sectionId) != null ? _h : source.sectionId);
  const seen = /* @__PURE__ */ new Set();
  const cards = items.map((item) => cardFor(item, mode === "bookmarks-flashcard" ? item.kind : kind)).filter((card) => {
    if (!card || seen.has(card.key)) return false;
    seen.add(card.key);
    return true;
  });
  if (!cards.length) return null;
  const difficulty = ["easy", "hard"].includes(options.difficulty) ? options.difficulty : "normal";
  const requested = Math.max(1, Math.floor(Number((_j = (_i = options.maxCards) != null ? _i : options.itemCount) != null ? _j : options.limit) || 10));
  const count = Math.min(cards.length, mode === "bookmarks-flashcard" ? 40 : minna ? cards.length : difficulty === "easy" ? Math.min(5, requested) : difficulty === "hard" ? Math.min(20, requested) : requested);
  const random = typeof options.random === "function" ? options.random : Math.random;
  const stateFor = typeof options.stateFor === "function" ? options.stateFor : options.srsStates ? (key) => options.srsStates[key] : (key) => srs.stateFor(key);
  return {
    mode,
    cards: mode === "bookmarks-flashcard" ? shuffle(cards, random).slice(0, count) : srsBatch(cards, count, random, stateFor, Number.isFinite(options.now) ? options.now : Date.now()),
    autoSpeak: Boolean(options.autoSpeak),
    lessonId: lessonId == null ? null : String(lessonId),
    ratingIds: ["again", "hard", "good", "easy"],
    retryQualities: [0, 1]
  };
}
export {
  buildFlashcardGameConfig
};
