const rows = (value) => Array.isArray(value) ? value : [];
const clean = (value) => typeof value === "string" ? value.trim() : "";
const KANA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
const MODES = /* @__PURE__ */ new Set(["hangman", "wordsearch", "crossword"]);
const normalized = (value) => clean(value).normalize("NFKC").replace(/[ァ-ヶ]/gu, (letter) => String.fromCharCode(letter.charCodeAt(0) - 96)).replace(/\s/gu, "");
function shuffled(items, random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}
function vocabulary(source, activity, options) {
  var _a;
  const flat = rows(source.vocab).flatMap((section) => rows(section == null ? void 0 : section.entries).length ? rows(section.entries).map((item) => ({ ...item, sectionId: section.id })) : [section]);
  const minna = Object.entries((_a = source.minna) != null ? _a : {}).flatMap(([lessonId, lesson]) => {
    const start = Number(options.lessonStart) || 1;
    const end = Number(options.lessonCap) || 50;
    if (Number(lessonId) < start || Number(lessonId) > end) return [];
    return rows(lesson.vocab).map((item) => ({ ...item, lessonId }));
  });
  const sourceRows = options.lessonCap > 0 && minna.length ? minna : flat;
  const seen = /* @__PURE__ */ new Set();
  return sourceRows.flatMap((item) => {
    if (!item || activity.sectionId != null && String(item.sectionId) !== String(activity.sectionId)) return [];
    const word = clean(item.word);
    const reading = normalized(item.reading || item.hiragana || word);
    const meaning = clean(item.meaning || item.vi);
    if (!word || !meaning || !/^[ぁ-ゖー]{2,6}$/u.test(reading) || seen.has(reading)) return [];
    seen.add(reading);
    return [{ word, reading, meaning, itemKey: `v:${word}` }];
  });
}
function keyboard(answers, random) {
  const needed = [...new Set(Array.from(answers.join("")))];
  const filler = shuffled(Array.from(KANA).filter((letter) => !needed.includes(letter)), random);
  return shuffled([...needed, ...filler.slice(0, Math.max(4, 16 - needed.length))], random);
}
function base(mode, item) {
  return {
    id: `godot:puzzle-world:${mode}:${item.itemKey}`,
    itemKey: item.itemKey,
    section: "vocab",
    kind: "input",
    choices: [],
    inputLabel: "Thao tác trên bảng câu đố",
    answerFormat: "kana",
    answerLabel: item.reading,
    acceptedAnswers: [item.reading],
    explanation: `${item.word}（${item.reading}）— ${item.meaning}`
  };
}
function hangman(item, random) {
  const keys = keyboard([item.reading], random);
  const letters = Array.from(item.reading);
  return {
    ...base("hangman", item),
    prompt: `Đoán cách đọc: ${item.meaning}`,
    wordPuzzle: {
      mode: "hangman",
      slotCount: letters.length,
      keyboard: keys,
      maxMistakes: 8,
      keySlots: keys.map((key) => letters.flatMap((letter, index) => letter === key ? [index] : []))
    }
  };
}
function wordsearch(item, index, random) {
  const size = Math.max(4, item.reading.length);
  const grid = Array.from({ length: size }, () => Array.from({ length: size }, () => KANA[Math.floor(random() * KANA.length)]));
  const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
  const [dr, dc] = directions[index % directions.length];
  const row = dr ? Math.floor(random() * (size - item.reading.length + 1)) : Math.floor(random() * size);
  const col = dc < 0 ? size - 1 : dc ? Math.floor(random() * (size - item.reading.length + 1)) : Math.floor(random() * size);
  Array.from(item.reading).forEach((letter, offset) => {
    grid[row + dr * offset][col + dc * offset] = letter;
  });
  return {
    ...base("wordsearch", item),
    prompt: `Tìm từ: ${item.reading} — ${item.meaning}`,
    wordPuzzle: { mode: "wordsearch", target: item.reading, grid: grid.map((line) => line.join("")) }
  };
}
function crossword(item, candidates, random) {
  const across = Array.from(item.reading);
  let match;
  for (const other2 of candidates) {
    if (other2.reading === item.reading) continue;
    const down2 = Array.from(other2.reading);
    for (let a2 = 0; a2 < across.length && !match; a2++) {
      const b2 = down2.indexOf(across[a2]);
      if (b2 >= 0) match = { other: other2, down: down2, a: a2, b: b2 };
    }
    if (match) break;
  }
  if (!match) return null;
  const { other, down, a, b } = match;
  const width = across.length;
  const height = down.length;
  const grid = Array.from({ length: height }, () => Array(width).fill("■"));
  const answerCells = /* @__PURE__ */ new Map();
  const horizontal = across.map((letter, column) => {
    const cell = b * width + column;
    grid[b][column] = "□";
    answerCells.set(cell, letter);
    return cell;
  });
  const vertical = down.map((letter, row) => {
    const cell = row * width + a;
    grid[row][a] = "□";
    answerCells.set(cell, letter);
    return cell;
  });
  const answer = [...answerCells].sort(([left], [right]) => left - right).map(([, letter]) => letter).join("");
  return {
    ...base("crossword", item),
    id: `godot:puzzle-world:crossword:${item.itemKey}:${other.itemKey}`,
    prompt: "Điền hai từ giao nhau theo gợi ý.",
    answerLabel: answer,
    acceptedAnswers: [answer],
    explanation: `${item.word}（${item.reading}）— ${item.meaning}
${other.word}（${other.reading}）— ${other.meaning}`,
    wordPuzzle: {
      mode: "crossword",
      grid: grid.map((line) => line.join("")),
      keyboard: keyboard([item.reading, other.reading], random),
      clues: [{ label: `1 ngang: ${item.meaning}`, cells: horizontal }, { label: `2 dọc: ${other.meaning}`, cells: vertical }]
    }
  };
}
function buildNativeWordPuzzleDeck(activity = {}, source = {}, options = {}) {
  var _a, _b;
  const mode = activity.trainerMode || activity.mode || "hangman";
  if (!MODES.has(mode)) return [];
  const random = options.random || activity.random || Math.random;
  const requested = (_b = (_a = options.limit) != null ? _a : activity.limit) != null ? _b : 8;
  const limit = Math.max(1, Math.min(30, Number(requested) || 8));
  const pool = shuffled(vocabulary(source, activity, options), random);
  const recent = new Set(rows(options.recentKeys));
  const ordered = [
    ...pool.filter((item) => !recent.has(`godot:puzzle-world:${mode}:${item.itemKey}`)),
    ...pool.filter((item) => recent.has(`godot:puzzle-world:${mode}:${item.itemKey}`))
  ];
  const deck = [];
  for (const [index, item] of ordered.entries()) {
    const question = mode === "hangman" ? hangman(item, random) : mode === "wordsearch" ? wordsearch(item, index, random) : crossword(item, pool, random);
    if (question) deck.push(question);
    if (deck.length >= limit) break;
  }
  return deck;
}
function gradeNativeWordPuzzle(question, value) {
  var _a;
  if ((question == null ? void 0 : question.kind) !== "input" || !MODES.has((_a = question.wordPuzzle) == null ? void 0 : _a.mode) || typeof value !== "string") return false;
  const puzzle = question.wordPuzzle;
  if (puzzle.mode !== "wordsearch") {
    const answer = normalized(value);
    return Boolean(answer) && rows(question.acceptedAnswers).some((expected) => normalized(expected) === answer);
  }
  if (!/^path:\d+(?:,\d+)+$/u.test(value)) return false;
  const grid = rows(puzzle.grid);
  const width = typeof grid[0] === "string" ? Array.from(grid[0]).length : 0;
  if (!width || grid.some((line) => typeof line !== "string" || Array.from(line).length !== width)) return false;
  const path = value.slice(5).split(",").map(Number);
  if (path.length !== Array.from(puzzle.target || "").length || new Set(path).size !== path.length || path.some((cell) => !Number.isSafeInteger(cell) || cell < 0 || cell >= grid.length * width)) return false;
  const rowStep = Math.floor(path[1] / width) - Math.floor(path[0] / width);
  const colStep = path[1] % width - path[0] % width;
  if (Math.max(Math.abs(rowStep), Math.abs(colStep)) !== 1 || path.some((cell, index) => index > 0 && (Math.floor(cell / width) - Math.floor(path[index - 1] / width) !== rowStep || cell % width - path[index - 1] % width !== colStep))) return false;
  const selected = path.map((cell) => Array.from(grid[Math.floor(cell / width)])[cell % width]).join("");
  return normalized(selected) === normalized(puzzle.target) || normalized(Array.from(selected).reverse().join("")) === normalized(puzzle.target);
}
export {
  buildNativeWordPuzzleDeck,
  gradeNativeWordPuzzle
};
