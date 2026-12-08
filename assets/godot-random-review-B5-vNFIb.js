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
    front = text(data.id);
    details = [data.title, data.content];
  } else {
    front = text(data.title);
    details = [
      data.purpose && `🎯 ${data.purpose}`,
      data.explanation,
      ...rows(data.examples).map(example),
      lesson && `Bài: ${lesson}`
    ];
  }
  return { type, front, details: details.map(text).filter(Boolean), speech };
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
