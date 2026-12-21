import { m as makeJapaneseSupport } from "./godot-learning-BG_nz-O4.js";
import { a as accessorsFor } from "./adapter-CxIE_94x.js";
import { a as getQuestionKey } from "./keys-CuuYZiIk.js";
import "./japanese-learning-support-BF6oucCa.js";
import "./index-48-LMnMz.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
const KANJI_RADICALS = {
  "水": { radical: "水 (みず)", meaning: "nước", others: ["火 (ひ)", "木 (き)", "土 (つち)"] },
  "火": { radical: "火 (ひ)", meaning: "lửa", others: ["水 (みず)", "土 (つち)", "金 (かね)"] },
  "木": { radical: "木 (き)", meaning: "cây gỗ", others: ["山 (やま)", "土 (つち)", "石 (いし)"] },
  "山": { radical: "山 (やま)", meaning: "núi", others: ["川 (かわ)", "田 (た)", "木 (き)"] },
  "川": { radical: "川 (かわ)", meaning: "sông", others: ["山 (やま)", "水 (みず)", "雨 (あめ)"] },
  "日": { radical: "日 (ひ)", meaning: "mặt trời / ngày", others: ["月 (つき)", "星 (ほし)", "空 (そら)"] },
  "月": { radical: "月 (つき)", meaning: "mặt trăng / tháng", others: ["日 (ひ)", "星 (ほし)", "夜 (よる)"] },
  "口": { radical: "口 (くち)", meaning: "miệng", others: ["目 (め)", "耳 (みみ)", "鼻 (はな)"] },
  "手": { radical: "手 (て)", meaning: "tay", others: ["足 (あし)", "目 (め)", "口 (くち)"] },
  "目": { radical: "目 (め)", meaning: "mắt", others: ["耳 (みみ)", "口 (くち)", "鼻 (はな)"] },
  "人": { radical: "人 (ひと)", meaning: "người", others: ["子 (こ)", "女 (おんな)", "男 (おとこ)"] },
  "女": { radical: "女 (おんな)", meaning: "phụ nữ", others: ["男 (おとこ)", "人 (ひと)", "子 (こ)"] },
  "子": { radical: "子 (こ)", meaning: "trẻ em", others: ["女 (おんな)", "人 (ひと)", "男 (おとこ)"] },
  "大": { radical: "大 (おお)", meaning: "lớn", others: ["小 (ちい)", "中 (なか)", "高 (たか)"] },
  "小": { radical: "小 (ちい)", meaning: "nhỏ", others: ["大 (おお)", "中 (なか)", "低 (ひく)"] }
};
const ODD_GROUPS = [
  { label: "Màu sắc", meanings: ["Đỏ", "Xanh lam", "Trắng", "Đen", "Vàng", "Xanh lá", "Tím", "Nâu"], words: ["あか", "あお", "しろ", "くろ", "きいろ", "みどり", "むらさき", "ちゃいろ"] },
  { label: "Con số", meanings: ["Một", "Hai", "Ba", "Bốn", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười"], words: ["いち", "に", "さん", "し", "ご", "ろく", "なな", "はち", "きゅう", "じゅう"] },
  { label: "Thứ trong tuần", meanings: ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"], words: ["にちようび", "げつようび", "かようび", "すいようび", "もくようび", "きんようび", "どようび"] },
  { label: "Động từ chuyển động", meanings: ["Đi", "Đến", "Trở về", "Chạy", "Đi bộ", "Lên xe", "Dừng lại"], words: ["いく", "くる", "かえる", "はしる", "あるく", "のる", "とまる"] },
  { label: "Thức ăn", meanings: ["Cơm", "Bánh mì", "Cá", "Thịt", "Rau", "Trứng", "Trái cây"], words: ["ごはん", "パン", "さかな", "にく", "やさい", "たまご", "くだもの"] },
  { label: "Tính từ về kích thước", meanings: ["To", "Nhỏ", "Dài", "Ngắn", "Cao", "Thấp", "To, dày"], words: ["おおきい", "ちいさい", "ながい", "みじかい", "たかい", "ひくい", "ふとい"] },
  { label: "Nơi chốn", meanings: ["Trường học", "Bệnh viện", "Ngân hàng", "Nhà ga", "Công viên", "Thư viện", "Cửa hàng"], words: ["がっこう", "びょういん", "ぎんこう", "えき", "こうえん", "としょかん", "みせ"] }
];
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const norm = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi");
const MODES = /* @__PURE__ */ new Set(["memory", "speed", "association", "pattern", "kanji-parts", "odd-one-out", "audio-memory"]);
function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function poolFrom(source, sectionId) {
  var _a;
  const sections = Array.isArray(source) ? [["vocab", source]] : [["vocab", (_a = source.vocab) != null ? _a : source.items], ["kanji", source.kanji]];
  const seenWords = /* @__PURE__ */ new Set();
  const seenMeanings = /* @__PURE__ */ new Set();
  return sections.flatMap(([section, rows]) => array(rows).flatMap((row) => {
    var _a2, _b;
    if (!row || typeof row !== "object") return [];
    const nested = (_a2 = row.entries) != null ? _a2 : row.patterns;
    return Array.isArray(nested) ? sectionId == null || String(row.id) === String(sectionId) ? nested.map((item) => ({ ...item, kind: section })) : [] : sectionId == null || String((_b = row.sectionId) != null ? _b : row._section) === String(sectionId) ? [{ ...row, kind: row.kind || section }] : [];
  })).flatMap((item) => {
    const accessor = accessorsFor(item);
    const word = text(accessor.getQuestion(item));
    const meaning = text(accessor.getAnswer(item));
    if (!word || !meaning || norm(word) === norm(meaning) || seenWords.has(norm(word)) || seenMeanings.has(norm(meaning))) return [];
    seenWords.add(norm(word));
    seenMeanings.add(norm(meaning));
    return [{ id: getQuestionKey(item) || `mind:${word}`, word, meaning, reading: text(accessor.getReading(item)) }];
  });
}
function question(item, mode, pool, random) {
  const reversed = mode === "pattern";
  const answer = reversed ? item.word : item.meaning;
  const options = shuffle([answer, ...shuffle(pool.filter((other) => other.id !== item.id), random).map((other) => reversed ? other.word : other.meaning).filter((value) => norm(value) !== norm(answer)).slice(0, 3)], random);
  return {
    id: item.id,
    prompt: mode === "audio-memory" ? "Từ vừa nghe có nghĩa là gì?" : reversed ? item.meaning : item.word,
    options,
    correctIndex: options.indexOf(answer),
    answerLabel: answer,
    speechText: mode === "pattern" ? "" : item.word,
    explanation: `${item.word}${item.reading ? `（${item.reading}）` : ""} — ${item.meaning}`
  };
}
function buildMindGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c;
  if (!MODES.has(mode)) return null;
  const random = typeof options.random === "function" ? options.random : Math.random;
  const difficulty = ["easy", "hard"].includes(options.difficulty) ? options.difficulty : "normal";
  const itemCount = Math.max(1, Math.min(100, Math.floor(Number((_b = (_a = options.itemCount) != null ? _a : options.maxRounds) != null ? _b : options.limit) || 10)));
  const maxQ = difficulty === "easy" ? Math.min(5, itemCount) : difficulty === "hard" ? Math.min(20, itemCount) : itemCount;
  const pool = shuffle(poolFrom(source, (_c = options.sectionId) != null ? _c : source.sectionId), random);
  if (pool.length < 4) return null;
  const studyPair = (pair) => {
    const answerSupport = makeJapaneseSupport(pair.word, source, { reading: pair.reading, translation: pair.meaning });
    const support = makeJapaneseSupport(pair.word, source, { reading: pair.reading, translation: false });
    return { ...pair, support, answerSupport };
  };
  if (mode === "memory") {
    const count = difficulty === "easy" ? 3 : difficulty === "hard" ? 6 : 4;
    const studySeconds = difficulty === "easy" ? 10 : difficulty === "hard" ? 4 : 6;
    const pairs = pool.slice(0, count).map(studyPair);
    return { mode, difficulty, pairs, studySeconds, studyOptions: [3, 5, 8, 12], meanings: shuffle(pairs.map((pair) => pair.meaning), random) };
  }
  if (mode === "speed") {
    const pairs = pool.slice(0, Math.min(6, Math.floor(pool.length / 2))).map(studyPair);
    const cards = shuffle(pairs.flatMap((pair, pairIndex) => [
      { pairIndex, type: "word", text: pair.word },
      { pairIndex, type: "meaning", text: pair.meaning }
    ]), random);
    return { mode, difficulty, pairs, cards, mismatchMs: 600 };
  }
  if (mode === "odd-one-out") {
    const groups = shuffle(ODD_GROUPS, random);
    const rounds = groups.slice(0, maxQ).map((group, index) => {
      const other = groups[(index + 1 + Math.floor(random() * (groups.length - 1))) % groups.length];
      const intruder = shuffle(other.words, random)[0];
      const options2 = shuffle([...shuffle(group.words, random).slice(0, 3), intruder], random);
      return {
        prompt: "Từ nào KHÔNG thuộc cùng nhóm với các từ còn lại?",
        options: options2,
        correctIndex: options2.indexOf(intruder),
        answerLabel: intruder,
        answerTranslation: other.meanings[other.words.indexOf(intruder)],
        explanation: `${intruder} thuộc nhóm ${other.label}; ba từ còn lại thuộc nhóm ${group.label}.`
      };
    });
    return { mode, difficulty, rounds, feedbackMs: 1500 };
  }
  if (mode === "kanji-parts") {
    const known = new Map(pool.filter((item) => KANJI_RADICALS[[...item.word][0]]).map((item) => [[...item.word][0], item]));
    Object.entries(KANJI_RADICALS).forEach(([kanji, row]) => {
      if (!known.has(kanji)) known.set(kanji, { word: kanji, meaning: row.meaning });
    });
    const rounds = shuffle([...known], random).slice(0, maxQ).map(([kanji]) => {
      const row = KANJI_RADICALS[kanji];
      const options2 = shuffle([...row.others, row.radical], random);
      return {
        prompt: kanji,
        instruction: "Bộ thủ (radical) của kanji này là gì?",
        options: options2,
        correctIndex: options2.indexOf(row.radical),
        answerLabel: row.radical,
        speechText: kanji,
        explanation: `${row.radical} — ${row.meaning}`
      };
    });
    return { mode, difficulty, rounds, feedbackMs: 1400 };
  }
  const selected = pool.slice(0, maxQ);
  if (mode === "audio-memory" && selected.length < 4) return null;
  return {
    mode,
    difficulty,
    rounds: selected.map((item) => question(item, mode, mode === "audio-memory" ? selected : pool, random)),
    feedbackMs: mode === "audio-memory" ? 1500 : 0,
    autoplayMs: mode === "audio-memory" ? 400 : -1,
    speakOnShow: mode === "association",
    qualityPicker: mode !== "audio-memory"
  };
}
export {
  buildMindGameConfig
};
