import { S as isMistakePendingReview, a3 as selectDueSrsEntries, a4 as getStudyDateKey, a5 as normalizeSrsMap, a6 as makeVocabKey, W as vocabKey, a7 as makeKanjiKey, X as kanjiKey, U as makeGrammarKey, Y as grammarKey } from "./index-CuFKGxhw.js";
function stableHash(value) {
  let hash = 2166136261;
  for (const char of String(value || "")) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
function clean(value) {
  return String(value || "").trim();
}
function uniqueByIdentity(items) {
  const seen = /* @__PURE__ */ new Set();
  return items.filter((item) => {
    if (!(item == null ? void 0 : item.identity) || seen.has(item.identity)) return false;
    seen.add(item.identity);
    return true;
  });
}
function toVocabCandidate(item) {
  const word = clean(item == null ? void 0 : item.word);
  const meaning = clean(item == null ? void 0 : item.meaning);
  if (!word || !meaning) return null;
  return {
    identity: `vocab:${word}`,
    // Canonical content key first, legacy alias second (same order below).
    aliases: [vocabKey(word), makeVocabKey(word)],
    item: { ...item, key: item.key || makeVocabKey(word), word, reading: clean(item.reading), meaning, type: "vocab", example: clean(item.example) }
  };
}
function toKanjiCandidate(item) {
  const word = clean((item == null ? void 0 : item.kanji) || (item == null ? void 0 : item.character));
  const meaning = clean((item == null ? void 0 : item.meaning) || (item == null ? void 0 : item.title));
  if (!word || !meaning) return null;
  return {
    identity: `kanji:${word}`,
    aliases: [kanjiKey(word), makeKanjiKey(word)],
    item: { ...item, key: item.key || makeKanjiKey(word), word, reading: clean(item.on || item.kun || item.reading), meaning, type: "kanji", example: "" }
  };
}
function grammarMeaning(item) {
  const content = clean(item == null ? void 0 : item.content);
  const line = content.split("\n").find((value) => value.trim() && !value.startsWith("#") && !value.startsWith("|") && !value.startsWith("---"));
  return clean((item == null ? void 0 : item.vi) || (item == null ? void 0 : item.meaning) || line);
}
function toGrammarCandidate(item) {
  const word = clean((item == null ? void 0 : item.sentence) || (item == null ? void 0 : item.title) || (item == null ? void 0 : item.pattern));
  const meaning = grammarMeaning(item);
  if (!word || !meaning) return null;
  const stableId = clean((item == null ? void 0 : item.id) || (item == null ? void 0 : item.title) || (item == null ? void 0 : item.pattern) || word);
  return {
    identity: `grammar:${stableId}`,
    aliases: [grammarKey(stableId), makeGrammarKey(stableId)],
    item: {
      ...item,
      key: item.key || makeGrammarKey(stableId),
      word,
      reading: clean((item == null ? void 0 : item.romaji) || (item == null ? void 0 : item.reading)),
      meaning,
      type: "grammar",
      example: clean((item == null ? void 0 : item.explanation) || (item == null ? void 0 : item.title))
    }
  };
}
function rotate(items, count, seed) {
  if (!items.length || count <= 0) return [];
  const offset = stableHash(seed) % items.length;
  return Array.from({ length: Math.min(count, items.length) }, (_, index) => items[(offset + index) % items.length]);
}
function buildCandidates({ vocabItems = [], kanjiItems = [], grammarItems = [], grammarGameItems = [] } = {}) {
  return uniqueByIdentity([
    ...vocabItems.map(toVocabCandidate),
    ...kanjiItems.map(toKanjiCandidate),
    ...grammarGameItems.map(toGrammarCandidate),
    ...grammarItems.map(toGrammarCandidate)
  ].filter(Boolean));
}
function buildDailyPracticePool(input = {}) {
  return buildCandidates(input).map((candidate) => candidate.item);
}
function buildAliasIndex(candidates) {
  const byAlias = /* @__PURE__ */ new Map();
  for (const candidate of candidates) {
    for (const alias of candidate.aliases) byAlias.set(alias, candidate);
  }
  return byAlias;
}
function buildEffectiveSrsMap(candidates, srs, now) {
  const normalized = normalizeSrsMap(srs, now);
  const effective = {};
  for (const candidate of candidates) {
    for (const alias of candidate.aliases) {
      const entry = normalized[alias];
      if (!entry) continue;
      effective[alias] = entry;
      break;
    }
  }
  return effective;
}
function buildPracticeIndex(content) {
  const candidates = buildCandidates(content);
  return { candidates, byAlias: buildAliasIndex(candidates) };
}
function createPracticeSelectors(content) {
  let index;
  const getIndex = () => {
    if (!index) {
      index = buildPracticeIndex(content);
    }
    return index;
  };
  return {
    due: (input) => selectDuePracticeItems(input, getIndex),
    pending: (input) => selectPendingMistakeItems(input, getIndex)
  };
}
function selectDuePracticeItems(input = {}, getIndex = null) {
  if (!Object.keys(input.srs || {}).length) return [];
  const { candidates, byAlias } = getIndex ? getIndex() : buildPracticeIndex(input);
  const selected = [];
  const used = /* @__PURE__ */ new Set();
  for (const entry of selectDueSrsEntries(buildEffectiveSrsMap(candidates, input.srs, input.now), input.now)) {
    const candidate = byAlias.get(entry.key);
    if (!candidate || used.has(candidate.identity)) continue;
    used.add(candidate.identity);
    selected.push(candidate.item);
    if (selected.length >= (input.limit || 15)) break;
  }
  return selected;
}
function selectPendingMistakeItems(input = {}, getIndex = null) {
  if (!Object.keys(input.mistakes || {}).length) return [];
  const { byAlias } = getIndex ? getIndex() : buildPracticeIndex(input);
  const selected = [];
  const used = /* @__PURE__ */ new Set();
  const mistakesInOrder = Object.entries(input.mistakes || {}).filter(([, value]) => isMistakePendingReview(value)).sort(([leftKey, left], [rightKey, right]) => {
    const countDelta = Number((right == null ? void 0 : right.count) || right || 0) - Number((left == null ? void 0 : left.count) || left || 0);
    if (countDelta) return countDelta;
    return Number((right == null ? void 0 : right.lastWrongAt) || 0) - Number((left == null ? void 0 : left.lastWrongAt) || 0) || leftKey.localeCompare(rightKey);
  });
  for (const [key] of mistakesInOrder) {
    const candidate = byAlias.get(key);
    if (!candidate || used.has(candidate.identity)) continue;
    used.add(candidate.identity);
    selected.push(candidate.item);
    if (selected.length >= (input.limit || 15)) break;
  }
  return selected;
}
function selectDailyPracticeItems({
  vocabItems = [],
  kanjiItems = [],
  grammarItems = [],
  grammarGameItems = [],
  srs = {},
  mistakes = {},
  now = Date.now(),
  limit = 10
} = {}) {
  const candidates = buildCandidates({ vocabItems, kanjiItems, grammarItems, grammarGameItems });
  const byAlias = buildAliasIndex(candidates);
  const selected = [];
  const used = /* @__PURE__ */ new Set();
  const add = (candidate) => {
    if (!candidate || used.has(candidate.identity) || selected.length >= limit) return;
    used.add(candidate.identity);
    selected.push(candidate);
  };
  const due = selectDueSrsEntries(buildEffectiveSrsMap(candidates, srs, now), now);
  for (const entry of due) add(byAlias.get(entry.key));
  const mistakesInOrder = Object.entries(mistakes || {}).filter(([, value]) => isMistakePendingReview(value)).sort(([leftKey, left], [rightKey, right]) => {
    const countDelta = Number((right == null ? void 0 : right.count) || right || 0) - Number((left == null ? void 0 : left.count) || left || 0);
    if (countDelta) return countDelta;
    return Number((right == null ? void 0 : right.lastWrongAt) || 0) - Number((left == null ? void 0 : left.lastWrongAt) || 0) || leftKey.localeCompare(rightKey);
  });
  for (const [key] of mistakesInOrder) add(byAlias.get(key));
  const knownAliases = new Set(Object.keys(srs || {}));
  const fresh = candidates.filter((candidate) => candidate.aliases.every((alias) => !knownAliases.has(alias)) && !used.has(candidate.identity));
  const day = getStudyDateKey(now);
  for (const candidate of rotate(fresh, limit - selected.length, `${day}:fresh`)) add(candidate);
  const notDue = candidates.filter((candidate) => !used.has(candidate.identity));
  for (const candidate of rotate(notDue, limit - selected.length, `${day}:fallback`)) add(candidate);
  return selected.map((candidate) => candidate.item);
}
export {
  selectPendingMistakeItems as a,
  buildDailyPracticePool as b,
  selectDuePracticeItems as c,
  createPracticeSelectors as d,
  selectDailyPracticeItems as s
};
