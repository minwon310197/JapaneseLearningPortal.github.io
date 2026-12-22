import { m as makeJapaneseSupport } from "./godot-learning-DWf_Jgz3.js";
import { C as CROSSWORD_POOL, W as WORDSEARCH_THEMES } from "./puzzle-word-lists-XI4gpXj5.js";
import "./japanese-learning-support-9puMpJ6g.js";
import "./index-0axhi-jY.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
import "./keys-ClJXdtfn.js";
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const FILLER = [..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほ"];
const MODES = /* @__PURE__ */ new Set(["build", "speed-type", "hangman", "wordsearch", "crossword", "speed-memory"]);
function shuffle(values, random) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.max(0, Math.min(i, Math.floor(random() * (i + 1))));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function vocabRows(source, options) {
  var _a, _b, _c;
  const sectionId = (_a = options.sectionId) != null ? _a : source.sectionId;
  const lessonId = (_b = options.lessonId) != null ? _b : source.lessonId;
  let rows;
  if (lessonId != null || Number(options.lessonCap) > 0) {
    rows = Object.entries((_c = source.minna) != null ? _c : {}).filter(([id]) => lessonId != null ? String(id) === String(lessonId) : Number(id) >= (Number(options.lessonStart) || 1) && Number(id) <= Number(options.lessonCap)).flatMap(([id, lesson]) => array(lesson == null ? void 0 : lesson.vocab).map((row) => ({ ...row, sectionId: id })));
  } else rows = array(source.vocab).flatMap((group) => array(group == null ? void 0 : group.entries).length ? group.entries.map((row) => ({ ...row, sectionId: group.id })) : [group]);
  return rows.filter((row) => {
    var _a2;
    return row && (sectionId == null || String((_a2 = row.sectionId) != null ? _a2 : row._section) === String(sectionId));
  }).map((row) => ({
    word: text(row.word),
    reading: text(row.reading),
    meaning: text(row.meaning),
    example: text(row.example),
    exMeaning: text(row.exMeaning)
  }));
}
function unique(rows, key) {
  return [...new Map(rows.map((row) => [row[key], row])).values()];
}
function searchGrid(entries, random) {
  const size = 9;
  const grid = Array.from({ length: size }, () => Array(size).fill(""));
  const placed = [];
  const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (const entry of entries) {
    const candidates = [];
    for (const [dr2, dc2] of directions) for (let r2 = 0; r2 < size; r2++) for (let c2 = 0; c2 < size; c2++) {
      const endR = r2 + dr2 * (entry.reading.length - 1);
      const endC = c2 + dc2 * (entry.reading.length - 1);
      if (endR >= 0 && endR < size && endC >= 0 && endC < size) candidates.push({ r: r2, c: c2, dr: dr2, dc: dc2 });
    }
    const location = shuffle(candidates, random).find(({ r: r2, c: c2, dr: dr2, dc: dc2 }) => [...entry.reading].every((ch, i) => !grid[r2 + dr2 * i][c2 + dc2 * i] || grid[r2 + dr2 * i][c2 + dc2 * i] === ch));
    if (!location) continue;
    const { r, c, dr, dc } = location;
    const cells = [...entry.reading].map((ch, i) => {
      grid[r + dr * i][c + dc * i] = ch;
      return (r + dr * i) * size + c + dc * i;
    });
    placed.push({ ...entry, cells });
  }
  return { grid: grid.map((row) => row.map((ch) => ch || FILLER[Math.floor(random() * FILLER.length)]).join("")), targets: placed };
}
function crosswordGrid(entries, targetCount) {
  const size = 12;
  const grid = Array.from({ length: size }, () => Array(size).fill(""));
  const placed = [];
  for (const entry of entries) {
    let placement = placed.length ? null : { row: 6, col: Math.floor((size - entry.word.length) / 2), dir: "h" };
    outer: for (const previous of placed) for (let old = 0; old < previous.word.length; old++) {
      for (let next = 0; next < entry.word.length; next++) {
        if (previous.word[old] !== entry.word[next]) continue;
        const dir2 = previous.dir === "h" ? "v" : "h";
        const row2 = previous.dir === "h" ? previous.row - next : previous.row + old;
        const col2 = previous.dir === "h" ? previous.col + old : previous.col - next;
        const endR = dir2 === "v" ? row2 + entry.word.length - 1 : row2;
        const endC = dir2 === "h" ? col2 + entry.word.length - 1 : col2;
        if (row2 < 0 || col2 < 0 || endR >= size || endC >= size) continue;
        const fits = [...entry.word].every((ch, i) => {
          const value = grid[row2 + (dir2 === "v" ? i : 0)][col2 + (dir2 === "h" ? i : 0)];
          return !value || value === ch;
        });
        if (fits) {
          placement = { row: row2, col: col2, dir: dir2 };
          break outer;
        }
      }
    }
    if (!placement) continue;
    const { row, col, dir } = placement;
    const cells = [...entry.word].map((ch, i) => {
      const r = row + (dir === "v" ? i : 0);
      const c = col + (dir === "h" ? i : 0);
      grid[r][c] = ch;
      return r * size + c;
    });
    placed.push({ ...entry, ...placement, number: placed.length + 1, cells });
    if (placed.length >= targetCount) break;
  }
  return { grid: grid.map((row) => row.map((ch) => ch || "■").join("")), clues: placed };
}
function buildPuzzleGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  if (!MODES.has(mode)) return null;
  const random = (_a = options.random) != null ? _a : Math.random;
  const rounds = options.difficulty === "easy" ? 5 : options.difficulty === "hard" ? 20 : Math.max(1, Math.min(30, Math.floor(Number((_b = options.limit) != null ? _b : options.itemCount) || 10)));
  const rows = vocabRows(source, options).map((row) => ({
    ...row,
    answerSupport: makeJapaneseSupport(row.word, source, { reading: row.reading, translation: row.meaning })
  }));
  const explicitScope = options.sectionId != null || source.sectionId != null || options.lessonId != null || source.lessonId != null || Number(options.lessonCap) > 0;
  if (mode === "speed-memory") {
    const section = (_e = (_d = (_c = options.section) != null ? _c : options.tab) != null ? _d : source.tab) != null ? _e : "vocab";
    const sectionId = (_f = options.sectionId) != null ? _f : source.sectionId;
    let kanji = array(source.kanji).flatMap((group) => array(group == null ? void 0 : group.entries).length ? group.entries.map((row) => ({ ...row, sectionId: group.id })) : [group]);
    if (options.lessonId != null || source.lessonId != null || Number(options.lessonCap) > 0) {
      const characters = new Set(rows.flatMap((row) => [...row.word]));
      kanji = kanji.filter((row) => {
        var _a2;
        return characters.has(text((_a2 = row.kanji) != null ? _a2 : row.character));
      });
    }
    const items = section === "kanji" ? kanji.filter((row) => {
      var _a2;
      return row && (sectionId == null || String((_a2 = row.sectionId) != null ? _a2 : row._section) === String(sectionId));
    }).map((row) => {
      var _a2, _b2;
      return {
        word: text((_a2 = row.kanji) != null ? _a2 : row.character),
        reading: text(row.on || row.kun || row.reading),
        meaning: text(row.title || row.meaning),
        type: "kanji",
        itemKey: `k:${text((_b2 = row.kanji) != null ? _b2 : row.character)}`
      };
    }).filter((row) => row.word && row.meaning) : rows.filter((row) => row.word && row.meaning).map((row) => ({ ...row, type: "vocab", itemKey: `v:${row.word}` }));
    const flashTimeMs = Number((_i = (_h = options.gameFlashTime) != null ? _h : (_g = options.learningState) == null ? void 0 : _g.gameFlashTime) != null ? _i : source.gameFlashTime) || 2e3;
    return {
      mode,
      items: shuffle(items, random),
      maxRounds: 15,
      flashTimeMs: Math.max(800, flashTimeMs),
      unavailable: items.length < 5 || new Set(items.map((row) => row.meaning)).size < 2
    };
  }
  if (mode === "build") {
    const items = shuffle(rows.filter((row) => row.example.length > 3), random).slice(0, rounds).flatMap((row) => {
      const sentence = row.example.split("/")[0].trim();
      if (!sentence) return [];
      const tiles = shuffle([...sentence], random);
      if (tiles.join("") === sentence && new Set(tiles).size > 1) tiles.push(tiles.shift());
      return [{
        ...row,
        sentence,
        tiles,
        answerSupport: makeJapaneseSupport(sentence, source, { reading: row.example.split("/")[1], translation: row.exMeaning })
      }];
    });
    return { mode, items, unavailable: !items.length };
  }
  if (mode === "speed-type" || mode === "hangman") {
    const items = shuffle(rows.filter((row) => row.word && row.reading && row.meaning), random).slice(0, mode === "hangman" ? 12 : rounds);
    return {
      mode,
      items,
      maxWrong: options.difficulty === "easy" ? 8 : options.difficulty === "hard" ? 4 : 6,
      unavailable: !items.length
    };
  }
  if (mode === "wordsearch") {
    const themes = Object.values(WORDSEARCH_THEMES);
    const theme = themes[Math.floor(random() * themes.length)];
    const candidates = [...rows, ...explicitScope ? [] : theme.words].filter((row) => row.reading.length >= 2 && row.reading.length <= 5 && row.meaning);
    const entries2 = shuffle(unique(candidates, "reading"), random).slice(0, Math.min(rounds, 6));
    const result2 = searchGrid(entries2.map((row) => ({ ...row, answerSupport: row.answerSupport || makeJapaneseSupport(row.reading, source, { reading: row.reading, translation: row.meaning }) })), random);
    return { mode, theme: theme.label, ...result2, unavailable: !result2.targets.length };
  }
  const entries = [...rows.filter((row) => row.reading.length >= 2 && row.reading.length <= 7 && row.meaning).map((row) => ({ word: row.reading, clue: row.meaning, answerSupport: row.answerSupport })), ...explicitScope ? [] : CROSSWORD_POOL];
  const reviewedEntries = entries.map((row) => ({ ...row, answerSupport: row.answerSupport || makeJapaneseSupport(row.word, source, { reading: row.word, translation: row.clue }) }));
  const result = crosswordGrid(shuffle(unique(reviewedEntries, "word"), random).slice(0, 96), Math.min(rounds, 8));
  return { mode, ...result, unavailable: !result.clues.length };
}
export {
  buildPuzzleGameConfig
};
