import { p as parseExample } from "./keys-B_YpHaVW.js";
import { makeJapaneseSupport } from "./godot-learning-support-C3PmqaVz.js";
import "./index-DOS1cwHB.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./passages-n4-88DQzx3O.js";
import "./japanese-learning-support-C1zeexxW.js";
import "./godot-learning-DiSD91Dy.js";
const rows = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
const reading = (value) => /^[\s\-‐‑‒–—―−ー]+$/u.test(text(value)) ? "" : text(value);
const line = (label, value) => text(value) ? `${label}${text(value)}` : "";
const example = (value) => typeof value === "string" ? value : [text(value == null ? void 0 : value.jp), text(value == null ? void 0 : value.vi)].filter(Boolean).join(" — ");
const filters = ["all", "kanji", "vocab", "grammar", "minna", "minna-vocab", "minna-grammar"];
function makeCard(type, data, lesson = "") {
  const speech = type === "grammar" || type === "minna-grammar" ? "" : [data.reading, data.on, data.kun, data.word, data.kanji].map(reading).find(Boolean) || "";
  let front = "", details = [];
  if (type === "kanji") {
    front = text(data.kanji || data.word);
    details = [
      data.title && data.meaning ? `${data.title} — ${data.meaning}` : data.title || data.meaning,
      line("音 On: ", data.on),
      line("訓 Kun: ", data.kun),
      line("Số nét: ", data.strokes),
      line("Ghi chú: ", data.description),
      line("Từ ghép: ", data.compounds),
      example(data.example)
    ];
  } else if (type === "vocab" || type === "minna-vocab") {
    front = text(data.word);
    details = [data.reading, data.romaji, data.meaning, example(data.example), lesson && `Bài: ${lesson}`];
  } else if (type === "grammar") {
    front = text(data.title) || text(data.id);
    details = [data.content];
  } else {
    front = text(data.title);
    details = [
      data.purpose && `🎯 ${data.purpose}`,
      data.explanation,
      ...rows(data.examples).map(example),
      lesson && `Bài: ${lesson}`
    ];
  }
  const grammar = type === "grammar" || type === "minna-grammar";
  const notation = grammar && /[A-Za-z〜～…+＋→/／_＿□{}[\]<>＜＞（）()]/u.test(front);
  const authoredExample = [
    ...rows(data.examples),
    ...rows(data._examples),
    data.example,
    ...data.sentence ? [{ jp: data.sentence, vi: data.vi, romaji: data.romaji }] : []
  ].map(parseExample).find((row) => row == null ? void 0 : row.jp);
  const target = notation ? authoredExample == null ? void 0 : authoredExample.jp : front;
  const support = makeJapaneseSupport(target, void 0, {
    reading: notation ? void 0 : data.reading || data.on || data.kun,
    romaji: notation ? authoredExample == null ? void 0 : authoredExample.romaji : data.romaji,
    translation: notation ? authoredExample == null ? void 0 : authoredExample.vi : data.meaning || data.purpose,
    speech: !speech
  });
  return { type, front, details: details.map(text).filter(Boolean), speech, ...support ? {
    support,
    ...notation ? { supportCaption: target } : {}
  } : {} };
}
function buildRandomReviewConfig(source = {}, options = {}) {
  const cards = [];
  for (const section of rows(source.kanji)) {
    for (const item of rows((section == null ? void 0 : section.entries) || (section == null ? void 0 : section.items) || (section == null ? void 0 : section.kanji))) {
      if (item && (item.kanji || item.word)) cards.push(makeCard("kanji", item));
    }
  }
  for (const section of rows(source.vocab)) {
    for (const item of rows(section == null ? void 0 : section.entries)) if (item == null ? void 0 : item.word) cards.push(makeCard("vocab", item));
  }
  for (const section of rows(source.grammar)) {
    for (const item of rows(section == null ? void 0 : section.patterns)) if (item) cards.push(makeCard("grammar", item));
  }
  for (const [lesson, data] of Object.entries(source.minna || {})) {
    for (const item of rows(data == null ? void 0 : data.vocab)) if (item == null ? void 0 : item.word) cards.push(makeCard("minna-vocab", item, lesson));
    for (const item of rows(data == null ? void 0 : data.grammarItems)) if (item) cards.push(makeCard("minna-grammar", item, lesson));
  }
  return {
    mode: "random-review",
    passive: true,
    cards,
    initialFilter: filters.includes(options.initialFilter) ? options.initialFilter : "all",
    unavailable: !cards.length
  };
}
export {
  buildRandomReviewConfig
};
