import { k as kanjiAccessors } from "./adapter-CxIE_94x.js";
import "./keys-CuuYZiIk.js";
import "./index-48-LMnMz.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
const READING_DATA = [
  // ON readings (compounds - 熟語)
  { word: "学校", reading: "がっこう", type: "on", kanji: "学+校", explain: "音読み: がく+こう → がっこう", meaning: "trường học" },
  { word: "電話", reading: "でんわ", type: "on", kanji: "電+話", explain: "音読み: でん+わ", meaning: "điện thoại" },
  { word: "食堂", reading: "しょくどう", type: "on", kanji: "食+堂", explain: "音読み: しょく+どう", meaning: "nhà ăn" },
  { word: "図書館", reading: "としょかん", type: "on", kanji: "図+書+館", explain: "音読み: と+しょ+かん", meaning: "thư viện" },
  { word: "銀行", reading: "ぎんこう", type: "on", kanji: "銀+行", explain: "音読み: ぎん+こう", meaning: "ngân hàng" },
  { word: "会社", reading: "かいしゃ", type: "on", kanji: "会+社", explain: "音読み: かい+しゃ", meaning: "công ty" },
  { word: "病院", reading: "びょういん", type: "on", kanji: "病+院", explain: "音読み: びょう+いん", meaning: "bệnh viện" },
  { word: "新聞", reading: "しんぶん", type: "on", kanji: "新+聞", explain: "音読み: しん+ぶん", meaning: "báo" },
  { word: "天気", reading: "てんき", type: "on", kanji: "天+気", explain: "音読み: てん+き", meaning: "thời tiết" },
  { word: "練習", reading: "れんしゅう", type: "on", kanji: "練+習", explain: "音読み: れん+しゅう", meaning: "luyện tập" },
  { word: "旅行", reading: "りょこう", type: "on", kanji: "旅+行", explain: "音読み: りょ+こう", meaning: "du lịch" },
  { word: "料理", reading: "りょうり", type: "on", kanji: "料+理", explain: "音読み: りょう+り", meaning: "nấu ăn" },
  { word: "会議", reading: "かいぎ", type: "on", kanji: "会+議", explain: "音読み: かい+ぎ", meaning: "cuộc họp" },
  // KUN readings (single kanji with okurigana, or native Japanese)
  { word: "食べる", reading: "たべる", type: "kun", kanji: "食", explain: "訓読み: たべる (có okurigana べる)", meaning: "ăn" },
  { word: "書く", reading: "かく", type: "kun", kanji: "書", explain: "訓読み: かく (có okurigana く)", meaning: "viết" },
  { word: "読む", reading: "よむ", type: "kun", kanji: "読", explain: "訓読み: よむ (có okurigana む)", meaning: "đọc" },
  { word: "話す", reading: "はなす", type: "kun", kanji: "話", explain: "訓読み: はなす (có okurigana す)", meaning: "nói" },
  { word: "飲む", reading: "のむ", type: "kun", kanji: "飲", explain: "訓読み: のむ (có okurigana む)", meaning: "uống" },
  { word: "花", reading: "はな", type: "kun", kanji: "花", explain: "訓読み: はな (đọc đơn lẻ)", meaning: "hoa" },
  { word: "山", reading: "やま", type: "kun", kanji: "山", explain: "訓読み: やま (đọc đơn lẻ)", meaning: "núi" },
  { word: "川", reading: "かわ", type: "kun", kanji: "川", explain: "訓読み: かわ (đọc đơn lẻ)", meaning: "sông" },
  { word: "海", reading: "うみ", type: "kun", kanji: "海", explain: "訓読み: うみ (đọc đơn lẻ)", meaning: "biển" },
  { word: "空", reading: "そら", type: "kun", kanji: "空", explain: "訓読み: そら (đọc đơn lẻ)", meaning: "bầu trời" },
  { word: "手", reading: "て", type: "kun", kanji: "手", explain: "訓読み: て (đọc đơn lẻ)", meaning: "tay" },
  { word: "目", reading: "め", type: "kun", kanji: "目", explain: "訓読み: め (đọc đơn lẻ)", meaning: "mắt" },
  { word: "歩く", reading: "あるく", type: "kun", kanji: "歩", explain: "訓読み: あるく (có okurigana く)", meaning: "đi bộ" },
  // Tricky: same kanji, different reading context
  { word: "人間", reading: "にんげん", type: "on", kanji: "人+間", explain: "音読み: にん+げん (trong từ ghép)", meaning: "con người" },
  { word: "人", reading: "ひと", type: "kun", kanji: "人", explain: "訓読み: ひと (đọc đơn lẻ)", meaning: "người" },
  { word: "日本", reading: "にほん", type: "on", kanji: "日+本", explain: "音読み: に+ほん (trong từ ghép)", meaning: "Nhật Bản" },
  { word: "日", reading: "ひ", type: "kun", kanji: "日", explain: "訓読み: ひ (đọc đơn lẻ → ngày/mặt trời)", meaning: "ngày, mặt trời" }
];
const OKURIGANA_DATA = [
  // い-adjectives
  { kanji: "高", okurigana: "い", full: "高い", reading: "たかい", meaning: "đắt/cao", type: "い形" },
  { kanji: "安", okurigana: "い", full: "安い", reading: "やすい", meaning: "rẻ", type: "い形" },
  { kanji: "新", okurigana: "しい", full: "新しい", reading: "あたらしい", meaning: "mới", type: "い形" },
  { kanji: "古", okurigana: "い", full: "古い", reading: "ふるい", meaning: "cũ", type: "い形" },
  { kanji: "暑", okurigana: "い", full: "暑い", reading: "あつい", meaning: "nóng", type: "い形" },
  { kanji: "寒", okurigana: "い", full: "寒い", reading: "さむい", meaning: "lạnh", type: "い形" },
  { kanji: "長", okurigana: "い", full: "長い", reading: "ながい", meaning: "dài", type: "い形" },
  { kanji: "短", okurigana: "い", full: "短い", reading: "みじかい", meaning: "ngắn", type: "い形" },
  { kanji: "難", okurigana: "しい", full: "難しい", reading: "むずかしい", meaning: "khó", type: "い形" },
  { kanji: "易", okurigana: "しい", full: "易しい", reading: "やさしい", meaning: "dễ", type: "い形" },
  { kanji: "楽", okurigana: "しい", full: "楽しい", reading: "たのしい", meaning: "vui", type: "い形" },
  { kanji: "忙", okurigana: "しい", full: "忙しい", reading: "いそがしい", meaning: "bận", type: "い形" },
  { kanji: "広", okurigana: "い", full: "広い", reading: "ひろい", meaning: "rộng", type: "い形" },
  { kanji: "狭", okurigana: "い", full: "狭い", reading: "せまい", meaning: "hẹp", type: "い形" },
  { kanji: "若", okurigana: "い", full: "若い", reading: "わかい", meaning: "trẻ", type: "い形" },
  // Godan verbs
  { kanji: "書", okurigana: "く", full: "書く", reading: "かく", meaning: "viết", type: "五段" },
  { kanji: "読", okurigana: "む", full: "読む", reading: "よむ", meaning: "đọc", type: "五段" },
  { kanji: "飲", okurigana: "む", full: "飲む", reading: "のむ", meaning: "uống", type: "五段" },
  { kanji: "話", okurigana: "す", full: "話す", reading: "はなす", meaning: "nói", type: "五段" },
  { kanji: "聞", okurigana: "く", full: "聞く", reading: "きく", meaning: "nghe", type: "五段" },
  { kanji: "買", okurigana: "う", full: "買う", reading: "かう", meaning: "mua", type: "五段" },
  { kanji: "待", okurigana: "つ", full: "待つ", reading: "まつ", meaning: "chờ", type: "五段" },
  { kanji: "持", okurigana: "つ", full: "持つ", reading: "もつ", meaning: "cầm", type: "五段" },
  { kanji: "歩", okurigana: "く", full: "歩く", reading: "あるく", meaning: "đi bộ", type: "五段" },
  { kanji: "泳", okurigana: "ぐ", full: "泳ぐ", reading: "およぐ", meaning: "bơi", type: "五段" },
  { kanji: "遊", okurigana: "ぶ", full: "遊ぶ", reading: "あそぶ", meaning: "chơi", type: "五段" },
  { kanji: "死", okurigana: "ぬ", full: "死ぬ", reading: "しぬ", meaning: "chết", type: "五段" },
  { kanji: "立", okurigana: "つ", full: "立つ", reading: "たつ", meaning: "đứng", type: "五段" },
  { kanji: "座", okurigana: "る", full: "座る", reading: "すわる", meaning: "ngồi", type: "五段" },
  { kanji: "走", okurigana: "る", full: "走る", reading: "はしる", meaning: "chạy", type: "五段" },
  // Ichidan verbs
  { kanji: "食", okurigana: "べる", full: "食べる", reading: "たべる", meaning: "ăn", type: "一段" },
  { kanji: "見", okurigana: "る", full: "見る", reading: "みる", meaning: "xem", type: "一段" },
  { kanji: "起", okurigana: "きる", full: "起きる", reading: "おきる", meaning: "thức dậy", type: "一段" },
  { kanji: "寝", okurigana: "る", full: "寝る", reading: "ねる", meaning: "ngủ", type: "一段" },
  { kanji: "教", okurigana: "える", full: "教える", reading: "おしえる", meaning: "dạy", type: "一段" },
  { kanji: "覚", okurigana: "える", full: "覚える", reading: "おぼえる", meaning: "nhớ", type: "一段" },
  { kanji: "着", okurigana: "る", full: "着る", reading: "きる", meaning: "mặc", type: "一段" },
  { kanji: "開", okurigana: "ける", full: "開ける", reading: "あける", meaning: "mở", type: "一段" },
  { kanji: "閉", okurigana: "める", full: "閉める", reading: "しめる", meaning: "đóng", type: "一段" },
  { kanji: "降", okurigana: "りる", full: "降りる", reading: "おりる", meaning: "xuống", type: "一段" }
];
const LOOK_ALIKE_GROUPS = [
  [
    { kanji: "待", example: "待つ", reading: "まつ", meaning: "chờ" },
    { kanji: "持", example: "持つ", reading: "もつ", meaning: "cầm" },
    { kanji: "特", reading: "とく", meaning: "đặc biệt" },
    { kanji: "時", reading: "じ", meaning: "giờ" }
  ],
  [
    { kanji: "近", example: "近い", reading: "ちかい", meaning: "gần" },
    { kanji: "折", example: "折る", reading: "おる", meaning: "gấp/gãy" },
    { kanji: "断", example: "断る", reading: "ことわる", meaning: "từ chối" },
    { kanji: "所", reading: "ところ", meaning: "nơi chốn" }
  ],
  [
    { kanji: "末", reading: "まつ/すえ", meaning: "cuối" },
    { kanji: "未", reading: "み", meaning: "chưa" },
    { kanji: "本", reading: "ほん", meaning: "sách/gốc" },
    { kanji: "木", reading: "き", meaning: "cây" }
  ],
  [
    { kanji: "大", example: "大きい", reading: "おおきい", meaning: "to" },
    { kanji: "太", example: "太い", reading: "ふとい", meaning: "béo/dày" },
    { kanji: "犬", reading: "いぬ", meaning: "chó" },
    { kanji: "天", reading: "てん", meaning: "trời" }
  ],
  [
    { kanji: "土", reading: "つち", meaning: "đất" },
    { kanji: "士", reading: "し", meaning: "samurai" },
    { kanji: "工", reading: "こう", meaning: "công nhân" },
    { kanji: "王", reading: "おう", meaning: "vua" }
  ],
  [
    { kanji: "日", reading: "ひ/にち", meaning: "ngày/mặt trời" },
    { kanji: "目", reading: "め", meaning: "mắt" },
    { kanji: "田", reading: "た", meaning: "ruộng" },
    { kanji: "白", example: "白い", reading: "しろい", meaning: "trắng" }
  ],
  [
    { kanji: "人", reading: "ひと", meaning: "người" },
    { kanji: "入", example: "入る", reading: "はいる", meaning: "vào" },
    { kanji: "八", reading: "はち", meaning: "tám" },
    { kanji: "又", reading: "また", meaning: "lại/nữa" }
  ],
  [
    { kanji: "千", reading: "せん", meaning: "nghìn" },
    { kanji: "干", reading: "かん", meaning: "khô" },
    { kanji: "午", reading: "ご", meaning: "trưa" },
    { kanji: "牛", reading: "うし", meaning: "bò" }
  ],
  [
    { kanji: "言", example: "言う", reading: "いう", meaning: "nói" },
    { kanji: "計", reading: "けい", meaning: "kế hoạch" },
    { kanji: "語", reading: "ご", meaning: "ngôn ngữ" },
    { kanji: "話", reading: "はなし", meaning: "câu chuyện" }
  ],
  [
    { kanji: "校", reading: "こう", meaning: "trường" },
    { kanji: "村", reading: "むら", meaning: "làng" },
    { kanji: "林", reading: "はやし", meaning: "rừng nhỏ" },
    { kanji: "森", reading: "もり", meaning: "rừng" }
  ],
  [
    { kanji: "右", reading: "みぎ", meaning: "bên phải" },
    { kanji: "左", reading: "ひだり", meaning: "bên trái" },
    { kanji: "石", reading: "いし", meaning: "đá" },
    { kanji: "友", reading: "とも", meaning: "bạn" }
  ],
  [
    { kanji: "道", reading: "みち", meaning: "đường" },
    { kanji: "通", example: "通る", reading: "とおる", meaning: "đi qua" },
    { kanji: "達", reading: "たつ", meaning: "đạt được" },
    { kanji: "送", example: "送る", reading: "おくる", meaning: "gửi" }
  ],
  [
    { kanji: "帰", example: "帰る", reading: "かえる", meaning: "về nhà" },
    { kanji: "届", example: "届ける", reading: "とどける", meaning: "giao hàng" },
    { kanji: "届", example: "届ける", reading: "とどける", meaning: "giao" },
    { kanji: "届", example: "届ける", reading: "とどける", meaning: "giao" }
  ],
  [
    { kanji: "院", reading: "いん", meaning: "viện" },
    { kanji: "完", reading: "かん", meaning: "hoàn thành" },
    { kanji: "宅", reading: "たく", meaning: "nhà" },
    { kanji: "安", example: "安い", reading: "やすい", meaning: "rẻ/an toàn" }
  ],
  [
    { kanji: "開", example: "開ける", reading: "あける", meaning: "mở" },
    { kanji: "閉", example: "閉める", reading: "しめる", meaning: "đóng" },
    { kanji: "間", reading: "あいだ", meaning: "giữa" },
    { kanji: "関", reading: "かん", meaning: "liên quan" }
  ],
  [
    { kanji: "切", example: "切る", reading: "きる", meaning: "cắt" },
    { kanji: "初", reading: "はじめ", meaning: "lần đầu" },
    { kanji: "別", reading: "べつ", meaning: "khác/chia tay" },
    { kanji: "列", reading: "れつ", meaning: "hàng" }
  ]
];
const array = (value) => Array.isArray(value) ? value : [];
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi");
function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.max(0, Math.min(index, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function scopedKanji(source, sectionId) {
  var _a;
  const rows = Array.isArray(source) ? source : array((_a = source.kanji) != null ? _a : source.items);
  const seen = /* @__PURE__ */ new Set();
  return rows.flatMap((row) => {
    var _a2;
    if (!row || typeof row !== "object") return [];
    if (Array.isArray(row.entries)) return sectionId == null || String(row.id) === String(sectionId) ? row.entries : [];
    return sectionId == null || String((_a2 = row.sectionId) != null ? _a2 : row._section) === String(sectionId) ? [row] : [];
  }).flatMap((item) => {
    const character = kanjiAccessors.getQuestion(item);
    const meaning = kanjiAccessors.getAnswer(item);
    if (!character || !meaning || seen.has(character)) return [];
    seen.add(character);
    const onReadings = array(item.onReadings).length ? item.onReadings.map(text).filter(Boolean) : text(item.on).replace(/\([^)]*\)/g, "").split(/[、,，・/\s]+/u).map(text).filter(Boolean);
    return [{ character, meaning, reading: kanjiAccessors.getReading(item), onReadings }];
  });
}
function makeQuestion(base, answer, candidates, random, count = 4) {
  const seen = /* @__PURE__ */ new Set([key(answer)]);
  const wrongs = shuffle(candidates, random).filter((candidate) => {
    if (!key(candidate) || seen.has(key(candidate))) return false;
    seen.add(key(candidate));
    return true;
  }).slice(0, count - 1);
  if (!answer || !wrongs.length) return null;
  const options = shuffle([answer, ...wrongs], random);
  return { ...base, options, correctIndex: options.indexOf(answer), answerLabel: answer };
}
function buildKanjiGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c;
  if (!["on-kun", "okurigana", "look-alike", "family", "reading"].includes(mode)) return null;
  const random = typeof options.random === "function" ? options.random : Math.random;
  const difficulty = ["easy", "hard"].includes(options.difficulty) ? options.difficulty : "normal";
  const requested = Math.max(1, Math.min(100, Math.floor(Number((_b = (_a = options.maxQuestions) != null ? _a : options.itemCount) != null ? _b : options.limit) || 10)));
  const maxQ = difficulty === "easy" ? Math.min(5, requested) : difficulty === "hard" ? Math.min(20, requested) : requested;
  const common = { mode, difficulty, feedbackMs: 0, qualityPicker: true, speakOnShow: false };
  const sectionId = (_c = options.sectionId) != null ? _c : source.sectionId;
  const hasSource = Array.isArray(source) || Array.isArray(source.kanji) || Array.isArray(source.items);
  const items = scopedKanji(source, sectionId);
  const allowed = new Set(items.map((item) => item.character));
  const inScope = (glyphs) => !hasSource && sectionId == null || [...glyphs].some((glyph) => allowed.has(glyph));
  if (mode === "on-kun") {
    const rounds2 = shuffle(READING_DATA.filter((item) => inScope(item.kanji)), random).slice(0, maxQ).map((item) => ({
      prompt: item.word,
      instruction: "Âm ON hay KUN?",
      reading: item.reading,
      meaning: item.meaning,
      options: ["音読み (ON)", "訓読み (KUN)"],
      correctIndex: item.type === "on" ? 0 : 1,
      answerLabel: item.type === "on" ? "音読み (ON)" : "訓読み (KUN)",
      speechText: item.word,
      speakCorrect: true,
      explanation: `${item.explain} — ${item.meaning}`
    }));
    return { ...common, rounds: rounds2 };
  }
  if (mode === "okurigana") {
    const suffixes = [...new Set(OKURIGANA_DATA.map((item) => item.okurigana))];
    const rounds2 = shuffle(OKURIGANA_DATA.filter((item) => inScope(item.kanji)), random).slice(0, maxQ).map((item) => makeQuestion({
      prompt: `${item.kanji}___`,
      instruction: "Chọn okurigana đúng",
      meaning: `${item.meaning} (${item.type})`,
      speechText: item.full,
      speakCorrect: true,
      explanation: `${item.full}（${item.reading}）— ${item.meaning}`
    }, item.okurigana, suffixes, random));
    return { ...common, rounds: rounds2.filter(Boolean) };
  }
  if (mode === "look-alike") {
    const annotated = (item) => `${item.example || item.kanji}（${item.reading}）— ${item.meaning}`;
    const rounds2 = shuffle(LOOK_ALIKE_GROUPS.filter((group) => group.some((item) => inScope(item.kanji))), random).slice(0, maxQ).map((raw) => {
      const group = [...new Map(raw.map((item) => [item.kanji, item])).values()];
      if (group.length < 2) return null;
      const targets = group.filter((item) => inScope(item.kanji));
      if (!targets.length) return null;
      const target = targets[Math.min(targets.length - 1, Math.floor(random() * targets.length))];
      const options2 = shuffle(group, random);
      return {
        prompt: target.meaning,
        instruction: "Tìm chữ Hán có nghĩa này",
        reading: target.reading,
        options: options2.map((item) => item.kanji),
        correctIndex: options2.findIndex((item) => item.kanji === target.kanji),
        answerLabel: target.kanji,
        full: target.example || target.kanji,
        answerReading: target.reading,
        optionDetails: options2.map(annotated),
        explanation: annotated(target)
      };
    }).filter(Boolean);
    return rounds2.length ? { ...common, largeOptions: true, rounds: rounds2 } : null;
  }
  if (mode === "family") {
    const groups = /* @__PURE__ */ new Map();
    items.forEach((item) => [...new Set(item.onReadings)].forEach((reading) => {
      const members = groups.get(reading) || [];
      members.push(item);
      groups.set(reading, members);
    }));
    const families = [...groups].filter(([, members]) => members.length >= 2).sort((left, right) => right[1].length - left[1].length).map(([reading, members]) => ({
      reading,
      members,
      rounds: shuffle(members, random).slice(0, maxQ).map((item) => makeQuestion({
        prompt: item.meaning,
        instruction: "Kanji nào có nghĩa này?",
        reading: `音読み: ${item.onReadings.join("・")}`,
        speechText: item.character,
        explanation: `${item.character} — ${item.meaning}`
      }, item.character, items.filter((other) => other.character !== item.character && key(other.meaning) !== key(item.meaning)).map((other) => other.character), random)).filter(Boolean)
    })).filter((family) => family.rounds.length);
    return families.length ? { ...common, qualityPicker: false, feedbackMs: 1300, largeOptions: true, families } : null;
  }
  const count = difficulty === "easy" ? 3 : difficulty === "hard" ? 5 : 4;
  const readable = items.filter((item) => item.reading);
  const rounds = shuffle(readable, random).slice(0, maxQ).map((item) => makeQuestion({
    prompt: item.character,
    instruction: "Chọn cách đọc đúng",
    meaning: "",
    speechText: "",
    explanation: `${item.character}（${item.reading}）— ${item.meaning}`
  }, item.reading, readable.map((other) => other.reading), random, count)).filter(Boolean);
  return rounds.length ? { ...common, rounds } : null;
}
export {
  buildKanjiGameConfig
};
