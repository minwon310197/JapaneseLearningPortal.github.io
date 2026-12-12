import { W as vocabKey, ae as srs, af as content } from "./index-DNXqOaP-.js";
import { s as safeQuestionRomaji, a as safeQuestionTts, c as createAnswerPresentation } from "./presentation-BCDDdQBT.js";
import { S as SCENE_DESCRIPTIONS, M as MINIMAL_PAIRS, T as TOPIC_CATEGORIES, V as VERB_GROUP_CATEGORIES, d as detectVerbGroup, F as FORMALITY_GROUPS, a as FORMALITY_MARKERS } from "./vocab-extra-content-pL29sXXI.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
const rows = (value) => Array.isArray(value) ? value : [];
const clean = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => clean(value).normalize("NFKC").replace(/\s+/gu, " ").toLowerCase();
const MODES = /* @__PURE__ */ new Set(["bingo", "legacy-bingo", "word-chain", "speed-run", "category-sort", "compound-word", "word-family", "cloze-passage", "minimal-pair", "true-false", "speed", "listening", "picture", "fill-blank"]);
function buildVocabGameConfig(mode, source = {}, options = {}) {
  var _a;
  if (!MODES.has(mode)) return null;
  const scope = { sectionId: source.sectionId, lessonId: source.lessonId, ...options };
  let pool = rows(source.vocab).flatMap((group) => {
    var _a2;
    if (!group || typeof group !== "object") return [];
    if (Array.isArray(group.entries)) return scope.sectionId == null || String(scope.sectionId) === String(group.id) ? group.entries.map((item) => ({ ...item, sectionId: group.id, _section: group.id, _sectionTitle: group.name || group.title || group.id })) : [];
    return scope.sectionId == null || String(scope.sectionId) === String((_a2 = group.sectionId) != null ? _a2 : group._section) ? [group] : [];
  });
  if (scope.lessonId != null || Number(scope.lessonCap) > 0 && scope.sectionId == null) {
    const start = Number(scope.lessonStart) || 1;
    const end = Number(scope.lessonCap) || 50;
    pool = Object.entries((_a = source.minna) != null ? _a : {}).flatMap(([id, lesson]) => {
      if (scope.lessonId != null ? String(id) !== String(scope.lessonId) : Number(id) < start || Number(id) > end) return [];
      return rows(lesson == null ? void 0 : lesson.vocab).map((item) => ({ ...item, _section: String(id) }));
    });
  }
  if (mode === "picture") {
    const normalized = buildRecognitionConfig("speed", pool, scope).items;
    return {
      mode,
      items: normalized.map((item) => ({ ...item, emoji: WORD_EMOJI[item.word] || WORD_EMOJI[item.reading] || "" })),
      scenes: structuredClone(SCENE_DESCRIPTIONS.filter((scene) => scene.items.length >= 4)),
      subMode: scope.subMode === "scene" ? "scene" : "picture"
    };
  }
  if (mode === "fill-blank") {
    const examples = pool.filter((item) => typeof (item == null ? void 0 : item.example) === "string" && item.example.includes("/"));
    const fallback = examples.length < 4;
    const config = buildRecognitionConfig(mode, fallback ? pool : examples, scope);
    return { ...config, fillBlankFallback: fallback, items: config.items.map((item) => {
      const sentence = item.example.split("/")[0].trim() || item.word;
      const blanked = sentence.replace(item.word, "＿＿＿＿");
      return {
        ...item,
        blanked,
        blankValid: sentence.includes(item.word),
        blankedSpeech: safeQuestionTts({ text: blanked }),
        blankedRomaji: safeQuestionRomaji({ text: blanked })
      };
    }) };
  }
  if (["true-false", "speed", "listening"].includes(mode)) return buildRecognitionConfig(mode, pool, scope);
  if (mode === "word-family") return buildFamilyConfig(source, scope);
  if (mode === "cloze-passage") return { mode, passages: structuredClone(PASSAGES), items: pool.filter(Boolean).map((item) => ({ word: clean(item.word || item.kanji) })).filter((item) => item.word) };
  if (mode === "minimal-pair") return { mode, pairs: [...MINIMAL_PAIRS.map((pair) => ({ ...pair })), ...dynamicPairs(pool)] };
  if (mode === "compound-word") return { mode, compounds: COMPOUNDS.map((item) => ({ ...item, parts: [...item.parts] })) };
  if (mode === "category-sort") return {
    mode,
    sortPools: buildSortPools(pool),
    sortType: ["section", "topic", "verb-group", "formality"].includes(scope.sortType) ? scope.sortType : "section",
    maxQuestions: Math.max(1, Math.floor(Number(scope.maxQuestions) || 16)),
    daySeed: Number((/* @__PURE__ */ new Date()).toISOString().slice(0, 10).replaceAll("-", "")),
    items: []
  };
  const seen = /* @__PURE__ */ new Set();
  const bingoMeanings = /* @__PURE__ */ new Set();
  const bingoReadings = /* @__PURE__ */ new Set();
  const items = pool.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const word = clean(item.word || item.kanji);
    const meaning = clean(item.meaning || item.vi || item.title);
    const reading = clean(item.reading || item.hiragana);
    const answerKey = key(word);
    const identity = mode === "word-chain" ? reading : answerKey;
    if (!word || !meaning || !identity || seen.has(identity)) return [];
    if (mode === "legacy-bingo") {
      const exampleStart = meaning.indexOf(" (");
      const annotation = exampleStart < 0 ? "" : meaning.slice(exampleStart);
      const gloss = annotation.includes("～") || annotation.includes("：") ? meaning.slice(0, exampleStart) : meaning;
      const meaningKey = key(gloss);
      const readingKey = key(reading || word).replace(/[ァ-ヶ]/gu, (char) => String.fromCodePoint(char.codePointAt(0) - 96));
      if (bingoMeanings.has(meaningKey) || bingoReadings.has(readingKey)) return [];
      bingoMeanings.add(meaningKey);
      bingoReadings.add(readingKey);
    }
    seen.add(identity);
    return [{ word, reading, meaning, answerKey, ...mode === "legacy-bingo" ? { itemKey: vocabKey(word) } : {}, romaji: createAnswerPresentation({ label: word }).romaji }];
  });
  return {
    mode,
    items,
    difficulty: scope.difficulty === "hard" ? "hard" : "normal",
    personalBest: Number.isFinite(Number(scope.personalBest)) ? Math.max(0, Math.floor(Number(scope.personalBest))) : 0
  };
}
const COMPOUNDS = [
  { compound: "学校", reading: "がっこう", parts: ["学", "校"], meaning: "Trường học" },
  { compound: "先生", reading: "せんせい", parts: ["先", "生"], meaning: "Giáo viên" },
  { compound: "電車", reading: "でんしゃ", parts: ["電", "車"], meaning: "Tàu điện" },
  { compound: "天気", reading: "てんき", parts: ["天", "気"], meaning: "Thời tiết" },
  { compound: "病院", reading: "びょういん", parts: ["病", "院"], meaning: "Bệnh viện" },
  { compound: "図書", reading: "としょ", parts: ["図", "書"], meaning: "Sách vở" },
  { compound: "新聞", reading: "しんぶん", parts: ["新", "聞"], meaning: "Báo" },
  { compound: "会社", reading: "かいしゃ", parts: ["会", "社"], meaning: "Công ty" },
  { compound: "食堂", reading: "しょくどう", parts: ["食", "堂"], meaning: "Căng-tin" },
  { compound: "映画", reading: "えいが", parts: ["映", "画"], meaning: "Phim" },
  { compound: "銀行", reading: "ぎんこう", parts: ["銀", "行"], meaning: "Ngân hàng" },
  { compound: "大学", reading: "だいがく", parts: ["大", "学"], meaning: "Đại học" },
  { compound: "空港", reading: "くうこう", parts: ["空", "港"], meaning: "Sân bay" },
  { compound: "家族", reading: "かぞく", parts: ["家", "族"], meaning: "Gia đình" },
  { compound: "問題", reading: "もんだい", parts: ["問", "題"], meaning: "Câu hỏi/Vấn đề" },
  { compound: "地図", reading: "ちず", parts: ["地", "図"], meaning: "Bản đồ" },
  { compound: "自転", reading: "じてん", parts: ["自", "転"], meaning: "Tự xoay (自転車)" },
  { compound: "料理", reading: "りょうり", parts: ["料", "理"], meaning: "Nấu ăn" },
  { compound: "旅行", reading: "りょこう", parts: ["旅", "行"], meaning: "Du lịch" },
  { compound: "練習", reading: "れんしゅう", parts: ["練", "習"], meaning: "Luyện tập" },
  { compound: "勉強", reading: "べんきょう", parts: ["勉", "強"], meaning: "Học" },
  { compound: "説明", reading: "せつめい", parts: ["説", "明"], meaning: "Giải thích" },
  { compound: "注意", reading: "ちゅうい", parts: ["注", "意"], meaning: "Chú ý" },
  { compound: "準備", reading: "じゅんび", parts: ["準", "備"], meaning: "Chuẩn bị" },
  { compound: "質問", reading: "しつもん", parts: ["質", "問"], meaning: "Câu hỏi" },
  { compound: "心配", reading: "しんぱい", parts: ["心", "配"], meaning: "Lo lắng" },
  { compound: "特別", reading: "とくべつ", parts: ["特", "別"], meaning: "Đặc biệt" },
  { compound: "安全", reading: "あんぜん", parts: ["安", "全"], meaning: "An toàn" },
  { compound: "運動", reading: "うんどう", parts: ["運", "動"], meaning: "Vận động" },
  { compound: "交通", reading: "こうつう", parts: ["交", "通"], meaning: "Giao thông" },
  { compound: "教室", reading: "きょうしつ", parts: ["教", "室"], meaning: "Lớp học" },
  { compound: "授業", reading: "じゅぎょう", parts: ["授", "業"], meaning: "Tiết học" },
  { compound: "宿題", reading: "しゅくだい", parts: ["宿", "題"], meaning: "Bài tập" },
  { compound: "卒業", reading: "そつぎょう", parts: ["卒", "業"], meaning: "Tốt nghiệp" },
  { compound: "受験", reading: "じゅけん", parts: ["受", "験"], meaning: "Thi cử" },
  { compound: "結婚", reading: "けっこん", parts: ["結", "婚"], meaning: "Kết hôn" },
  { compound: "生活", reading: "せいかつ", parts: ["生", "活"], meaning: "Cuộc sống" },
  { compound: "約束", reading: "やくそく", parts: ["約", "束"], meaning: "Hứa hẹn" },
  { compound: "経験", reading: "けいけん", parts: ["経", "験"], meaning: "Kinh nghiệm" },
  { compound: "文化", reading: "ぶんか", parts: ["文", "化"], meaning: "Văn hóa" }
];
function buildSortPools(items) {
  if (items.length < 6) return {};
  const valid = items.filter((item) => item && typeof item === "object" && clean(item.word || item.kanji) && clean(item.meaning));
  const pack = (item) => ({ word: clean(item.word || item.kanji), reading: clean(item.reading), meaning: clean(item.meaning) });
  const bySection = /* @__PURE__ */ new Map();
  for (const item of valid) {
    const sec = String(item._section || item.section || item.sectionId || "?");
    if (!bySection.has(sec)) bySection.set(sec, { sec, label: clean(item._sectionTitle) || sec, words: [] });
    bySection.get(sec).words.push(pack(item));
  }
  const section = [...bySection.values()].filter((group) => group.words.length >= 3).sort((a, b) => b.words.length - a.words.length).slice(0, 3);
  const topic = TOPIC_CATEGORIES.map((group) => ({
    sec: group.id,
    label: group.labelVi,
    words: valid.filter((item) => group.keywords.some((keyword) => `${item.word || ""}${item.reading || ""}${item.meaning || ""}`.toLowerCase().includes(keyword))).map(pack)
  })).filter((group) => group.words.length >= 3).sort((a, b) => b.words.length - a.words.length).slice(0, 3);
  const verb = VERB_GROUP_CATEGORIES.map((group) => ({
    sec: group.id,
    label: group.labelVi,
    words: valid.filter((item) => detectVerbGroup(item.word || "", item.reading || "") === group.id).map(pack)
  })).filter((group) => group.words.length >= 2);
  const formalGroups = Object.fromEntries(FORMALITY_GROUPS.map((group) => [group.id, []]));
  for (const item of valid) {
    const text = `${item.word || ""}${item.reading || ""}${item.meaning || ""}`;
    const group = Object.entries(FORMALITY_MARKERS).find(([, markers]) => markers.some((marker) => text.includes(marker)));
    if (group) formalGroups[group[0]].push(pack(item));
  }
  const formality = FORMALITY_GROUPS.map((group) => ({ sec: group.id, label: group.labelVi, words: formalGroups[group.id] })).filter((group) => group.words.length >= 2);
  return { section, topic, "verb-group": verb, formality };
}
const PASSAGES = [
  {
    id: "p1",
    text: "毎朝{0}に起きます。{1}を浴びてから、朝ごはんを{2}ます。朝ごはんはパンと{3}です。",
    blankReading: "まいあさ＿＿におきます。＿＿をあびてから、あさごはんを＿＿ます。あさごはんはぱんと＿＿です。",
    vi: "Mỗi sáng tôi thức dậy lúc __. Sau khi __, tôi __ bữa sáng. Bữa sáng là bánh mì và __.",
    blanks: [
      { answer: "7時", meaning: "7 giờ" },
      { answer: "シャワー", meaning: "tắm vòi" },
      { answer: "食べ", meaning: "ăn" },
      { answer: "コーヒー", meaning: "cà phê" }
    ]
  },
  {
    id: "p2",
    text: "先週の{0}に友達と{1}に行きました。天気がよかったので{2}をしました。とても{3}かったです。",
    blankReading: "せんしゅうの＿＿にともだちと＿＿にいきました。てんきがよかったので＿＿をしました。とても＿＿かったです。",
    vi: "Vào __ tuần trước, tôi đi __ với bạn. Vì thời tiết đẹp nên chúng tôi __. Hôm đó rất __.",
    blanks: [
      { answer: "日曜日", meaning: "chủ nhật" },
      { answer: "公園", meaning: "công viên" },
      { answer: "散歩", meaning: "đi dạo" },
      { answer: "楽し", meaning: "vui" }
    ]
  },
  {
    id: "p3",
    text: "来月、{0}に旅行します。{1}で東京から大阪まで行きます。大阪で{2}を食べたいです。{3}がとても楽しみです。",
    blankReading: "らいげつ、＿＿にりょこうします。＿＿でとうきょうからおおさかまでいきます。おおさかで＿＿をたべたいです。＿＿がとてもたのしみです。",
    vi: "Tháng sau tôi sẽ đi du lịch __. Tôi sẽ đi __ từ Tokyo đến Osaka. Ở Osaka, tôi muốn ăn __. Tôi rất mong chờ __.",
    blanks: [
      { answer: "日本", meaning: "Nhật Bản" },
      { answer: "新幹線", meaning: "tàu cao tốc" },
      { answer: "たこ焼き", meaning: "takoyaki" },
      { answer: "旅行", meaning: "du lịch" }
    ]
  },
  {
    id: "p4",
    text: "私の{0}はとても静かです。{1}の近くに大きい{2}があります。毎日そこで{3}を読みます。",
    blankReading: "わたしの＿＿はとてもしずかです。＿＿のちかくにおおきい＿＿があります。まいにちそこで＿＿をよみます。",
    vi: "__ của tôi rất yên tĩnh. Gần __ có một __ lớn. Tôi đọc __ ở đó mỗi ngày.",
    blanks: [
      { answer: "アパート", meaning: "căn hộ" },
      { answer: "家", meaning: "nhà" },
      { answer: "図書館", meaning: "thư viện" },
      { answer: "本", meaning: "sách" }
    ]
  },
  {
    id: "p5",
    text: "{0}は日本語の{1}があります。今日は{2}を20個覚えなければなりません。{3}は難しいです。",
    blankReading: "＿＿はにほんごの＿＿があります。きょうは＿＿をにじゅっこおぼえなければなりません。＿＿はむずかしいです。",
    vi: "__ có __ tiếng Nhật. Hôm nay tôi phải học thuộc 20 __. Việc __ khá khó.",
    blanks: [
      { answer: "明日", meaning: "ngày mai" },
      { answer: "試験", meaning: "kỳ thi" },
      { answer: "漢字", meaning: "kanji" },
      { answer: "勉強", meaning: "học" }
    ]
  },
  {
    id: "p6",
    text: "駅の前に新しい{0}ができました。二階に{1}があって、三階に{2}があります。{3}にたくさんの人が来ます。",
    blankReading: "えきのまえにあたらしい＿＿ができました。にかいに＿＿があって、さんかいに＿＿があります。＿＿にたくさんのひとがきます。",
    vi: "Trước ga vừa có một __ mới. Tầng 2 có __, còn tầng 3 có __. __ đều có nhiều người đến.",
    blanks: [
      { answer: "デパート", meaning: "trung tâm thương mại" },
      { answer: "レストラン", meaning: "nhà hàng" },
      { answer: "映画館", meaning: "rạp chiếu phim" },
      { answer: "毎日", meaning: "hàng ngày" }
    ]
  },
  {
    id: "p7",
    text: "田中さんは{0}で働いています。毎朝{1}時に出かけて、{2}時に帰ります。{3}はとても忙しいです。",
    blankReading: "たなかさんは＿＿ではたらいています。まいあさ＿＿じにでかけて、＿＿じにかえります。＿＿はとてもいそがしいです。",
    vi: "Anh Tanaka làm việc ở __. Mỗi sáng anh ấy đi lúc __ giờ và về lúc __ giờ. __ rất bận rộn.",
    blanks: [
      { answer: "会社", meaning: "công ty" },
      { answer: "8", meaning: "8" },
      { answer: "7", meaning: "7" },
      { answer: "仕事", meaning: "công việc" }
    ]
  },
  {
    id: "p8",
    text: "日本の{0}は四つあります。{1}は暑いですが、{2}は寒いです。{3}には桜がきれいに咲きます。",
    blankReading: "にほんの＿＿はよっつあります。＿＿はあついですが、＿＿はさむいです。＿＿にはさくらがきれいにさきます。",
    vi: "Nhật Bản có bốn __. __ nóng còn __ lạnh. Vào __, hoa anh đào nở rất đẹp.",
    blanks: [
      { answer: "季節", meaning: "mùa" },
      { answer: "夏", meaning: "mùa hè" },
      { answer: "冬", meaning: "mùa đông" },
      { answer: "春", meaning: "mùa xuân" }
    ]
  },
  {
    id: "p9",
    text: "先生に{0}を書きました。来週{1}があるので、質問が{2}つあります。先生は{3}に答えてくれました。",
    blankReading: "せんせいに＿＿をかきました。らいしゅう＿＿があるので、しつもんが＿＿つあります。せんせいは＿＿にこたえてくれました。",
    vi: "Tôi đã viết __ cho thầy cô. Tuần sau có __ nên tôi có __ câu hỏi. Thầy cô đã trả lời __.",
    blanks: [
      { answer: "メール", meaning: "email" },
      { answer: "テスト", meaning: "bài kiểm tra" },
      { answer: "三", meaning: "3" },
      { answer: "丁寧", meaning: "lịch sự" }
    ]
  },
  {
    id: "p10",
    text: "週末に{0}でパーティーをします。{1}を10人招待しました。{2}を作って、{3}も買います。",
    blankReading: "しゅうまつに＿＿でぱーてぃーをします。＿＿をじゅうにんしょうたいしました。＿＿をつくって、＿＿もかいます。",
    vi: "Cuối tuần tôi sẽ tổ chức tiệc ở __. Tôi đã mời 10 __. Tôi sẽ làm __ và mua thêm __.",
    blanks: [
      { answer: "家", meaning: "nhà" },
      { answer: "友達", meaning: "bạn bè" },
      { answer: "料理", meaning: "món ăn" },
      { answer: "飲み物", meaning: "đồ uống" }
    ]
  },
  {
    id: "p11",
    text: "{0}から日本に来ました。最初は{1}が分かりませんでしたが、毎日{2}して、今は少し{3}ができます。",
    blankReading: "＿＿からにほんにきました。さいしょは＿＿がわかりませんでしたが、まいにち＿＿して、いまはすこし＿＿ができます。",
    vi: "Tôi từ __ đến Nhật. Lúc đầu tôi không hiểu __. Nhờ __ mỗi ngày nên giờ tôi đã có thể __ một chút.",
    blanks: [
      { answer: "ベトナム", meaning: "Việt Nam" },
      { answer: "日本語", meaning: "tiếng Nhật" },
      { answer: "練習", meaning: "luyện tập" },
      { answer: "会話", meaning: "hội thoại" }
    ]
  },
  {
    id: "p12",
    text: "病院に{0}に行きました。{1}が痛くて、{2}もありました。{3}に薬をもらいました。",
    blankReading: "びょういんに＿＿にいきました。＿＿がいたくて、＿＿もありました。＿＿にくすりをもらいました。",
    vi: "Tôi đến bệnh viện để __. Tôi bị đau __ và còn bị __. Tôi được __ cho thuốc.",
    blanks: [
      { answer: "検査", meaning: "khám" },
      { answer: "頭", meaning: "đầu" },
      { answer: "熱", meaning: "sốt" },
      { answer: "医者", meaning: "bác sĩ" }
    ]
  }
];
function buildFamilyConfig(source, options) {
  var _a, _b;
  const canonical = ((_b = (_a = content).allItems) == null ? void 0 : _b.call(_a)) || [];
  const flatten = (bank) => rows(bank).flatMap((group) => Array.isArray(group == null ? void 0 : group.entries) ? group.entries : [group]).filter(Boolean);
  const rawVocab = canonical.length ? canonical.filter((item) => item.kind === "vocab") : flatten(source.vocab);
  const kanji = canonical.length ? canonical.filter((item) => item.kind === "kanji") : flatten(source.kanji);
  const seen = /* @__PURE__ */ new Set();
  const vocab = rawVocab.flatMap((item) => {
    const word = clean(item.word);
    const identity = clean(item.key) || `v:${word}`;
    if (!word || seen.has(identity)) return [];
    seen.add(identity);
    return [{ key: identity, word, reading: clean(item.reading), meaning: clean(item.meaning) }];
  });
  const byKey = new Map(vocab.map((item) => [item.key, item]));
  const families = kanji.flatMap((item) => {
    const character = clean(item.character || item.kanji);
    if (!character) return [];
    const words = rows(item.wordFamily).length ? item.wordFamily.map((identity) => byKey.get(identity)).filter(Boolean) : vocab.filter((word) => word.word.includes(character)).slice(0, 50);
    if (words.length < 5) return [];
    return [{ target: {
      character,
      meaning: clean(item.meaning),
      hanviet: clean(item.hanviet),
      onReadings: rows(item.onReadings).map(clean),
      kunReadings: rows(item.kunReadings).map(clean)
    }, words }];
  });
  return { mode: "word-family", families, vocab, maxRounds: Math.max(1, Math.floor(Number(options.maxRounds) || 8)) };
}
function dynamicPairs(items) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of items) {
    if (!item || clean(item.reading).length < 2) continue;
    const prefix = item.reading.slice(0, 2);
    if (!groups.has(prefix)) groups.set(prefix, []);
    groups.get(prefix).push(item);
  }
  const pairs = [];
  for (const group of groups.values()) {
    for (let index = 0; index < group.length - 1 && pairs.length < 20; index++) {
      const a = group[index], b = group[index + 1];
      if (a.word === b.word || !clean(a.word) || !clean(b.word)) continue;
      pairs.push({
        a: a.word,
        b: b.word,
        readingA: clean(a.reading),
        readingB: clean(b.reading),
        meaningA: clean(a.meaning),
        meaningB: clean(b.meaning),
        hint: `${a.reading} ≠ ${b.reading}`
      });
    }
  }
  return pairs;
}
function buildRecognitionConfig(mode, pool, options) {
  var _a, _b;
  const difficulty = ["easy", "hard"].includes(options.difficulty) ? options.difficulty : "normal";
  const count = Math.max(1, Math.floor(Number((_b = (_a = options.questionCount) != null ? _a : options.maxQuestions) != null ? _b : options.limit) || 10));
  const maxQuestions = mode === "speed" ? 20 : difficulty === "easy" ? Math.min(5, count) : difficulty === "hard" ? Math.min(20, count) : count;
  const optionCount = mode === "speed" ? 4 : difficulty === "easy" ? 3 : difficulty === "hard" ? 5 : 4;
  const now = Number(options.now) || Date.now();
  const seen = /* @__PURE__ */ new Set();
  const items = pool.flatMap((item) => {
    var _a2, _b2, _c, _d, _e, _f, _g;
    if (!item || !clean(item.word) || !clean(item.meaning || item.vi)) return [];
    const word = clean(item.word), meaning = clean(item.meaning || item.vi);
    const itemKey = clean(item.key) || `v:${word}`;
    if (seen.has(itemKey)) return [];
    seen.add(itemKey);
    let state = null;
    if (options.srsStates) state = options.srsStates[itemKey];
    else {
      try {
        state = srs.stateFor(itemKey);
      } catch (e) {
      }
    }
    const hints = [
      [clean(item.partOfSpeech) && `Từ loại: ${item.partOfSpeech}.`, rows(item.topicTags).length && `Chủ đề: ${item.topicTags.slice(0, 2).join(", ")}.`].filter(Boolean).join(" "),
      [clean(item.hanviet) && `Hán Việt: ${item.hanviet}.`, clean(item.register) && `Sắc thái: ${item.register}.`].filter(Boolean).join(" "),
      clean((_b2 = (_a2 = item.examples) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.vi) ? `Ví dụ (VI): ${item.examples[0].vi}` : "",
      `Nghĩa: ${meaning}`
    ];
    return [{
      itemKey,
      word,
      reading: clean(item.reading || item.hiragana),
      meaning,
      romaji: createAnswerPresentation({ label: word, reading: clean(item.reading || item.hiragana) }).romaji,
      wordKey: key(word),
      meaningKey: key(meaning),
      altMeanings: rows(item.altMeanings).map(clean).filter(Boolean),
      altMeaningKeys: rows(item.altMeanings).map(key).filter(Boolean),
      sectionId: String((_e = (_d = (_c = item.sectionId) != null ? _c : item._section) != null ? _d : item.section) != null ? _e : ""),
      confusableKeys: [...rows(item.confusableKeys), ...rows(item.synonymKeys), ...rows(item.antonymKeys)],
      example: clean(item.example) || clean((_g = (_f = item.examples) == null ? void 0 : _f[0]) == null ? void 0 : _g.jp),
      hints,
      reviewBucket: state ? Number(state.dueAt) <= now ? "due" : "review" : "fresh"
    }];
  });
  return { mode, items, maxQuestions, optionCount, difficulty, autoAdvance: !!options.autoAdvance };
}
const WORD_EMOJI = {
  // Animals
  "犬": "🐕",
  "いぬ": "🐕",
  "猫": "🐈",
  "ねこ": "🐈",
  "魚": "🐟",
  "さかな": "🐟",
  "鳥": "🐦",
  "とり": "🐦",
  "馬": "🐴",
  "うま": "🐴",
  "牛": "🐄",
  "うし": "🐄",
  "豚": "🐷",
  "ぶた": "🐷",
  "象": "🐘",
  "ぞう": "🐘",
  "うさぎ": "🐰",
  "兎": "🐰",
  "虫": "🐛",
  "むし": "🐛",
  // Nature & Weather
  "花": "🌸",
  "はな": "🌸",
  "木": "🌳",
  "き": "🌳",
  "山": "⛰️",
  "やま": "⛰️",
  "川": "🏞️",
  "かわ": "🏞️",
  "海": "🌊",
  "うみ": "🌊",
  "雨": "🌧️",
  "あめ": "🌧️",
  "雪": "❄️",
  "ゆき": "❄️",
  "風": "💨",
  "かぜ": "💨",
  "月": "🌙",
  "つき": "🌙",
  "星": "⭐",
  "ほし": "⭐",
  "太陽": "☀️",
  "たいよう": "☀️",
  "空": "🌤️",
  "そら": "🌤️",
  "森": "🌲",
  "もり": "🌲",
  // Buildings & Places
  "家": "🏠",
  "いえ": "🏠",
  "うち": "🏠",
  "学校": "🏫",
  "がっこう": "🏫",
  "病院": "🏥",
  "びょういん": "🏥",
  "銀行": "🏦",
  "ぎんこう": "🏦",
  "駅": "🚉",
  "えき": "🚉",
  "図書館": "📚",
  "としょかん": "📚",
  "公園": "🌳",
  "こうえん": "🌳",
  "レストラン": "🍽️",
  "ホテル": "🏨",
  "スーパー": "🏪",
  "空港": "✈️",
  "くうこう": "✈️",
  "郵便局": "📮",
  "ゆうびんきょく": "📮",
  "会社": "🏢",
  "かいしゃ": "🏢",
  "お寺": "⛩️",
  "てら": "⛩️",
  "神社": "⛩️",
  "じんじゃ": "⛩️",
  // Transportation
  "電車": "🚂",
  "でんしゃ": "🚂",
  "自動車": "🚗",
  "じどうしゃ": "🚗",
  "車": "🚗",
  "くるま": "🚗",
  "自転車": "🚲",
  "じてんしゃ": "🚲",
  "バス": "🚌",
  "タクシー": "🚕",
  "飛行機": "✈️",
  "ひこうき": "✈️",
  "船": "⛵",
  "ふね": "⛵",
  "地下鉄": "🚇",
  "ちかてつ": "🚇",
  // Food & Drink
  "ご飯": "🍚",
  "ごはん": "🍚",
  "パン": "🍞",
  "肉": "🥩",
  "にく": "🥩",
  "野菜": "🥦",
  "やさい": "🥦",
  "果物": "🍎",
  "くだもの": "🍎",
  "りんご": "🍎",
  "みかん": "🍊",
  "バナナ": "🍌",
  "水": "💧",
  "みず": "💧",
  "お茶": "🍵",
  "おちゃ": "🍵",
  "コーヒー": "☕",
  "牛乳": "🥛",
  "ぎゅうにゅう": "🥛",
  "ビール": "🍺",
  "すし": "🍣",
  "寿司": "🍣",
  "らーめん": "🍜",
  "ラーメン": "🍜",
  "たまご": "🥚",
  "卵": "🥚",
  // Body parts
  "頭": "🧠",
  "あたま": "🧠",
  "目": "👁️",
  "め": "👁️",
  "鼻": "👃",
  // はな reading omitted — already used for 花 (flower)
  "口": "👄",
  "くち": "👄",
  "耳": "👂",
  "みみ": "👂",
  "手": "✋",
  "て": "✋",
  "足": "🦶",
  "あし": "🦶",
  "顔": "😊",
  "かお": "😊",
  "体": "🧍",
  "からだ": "🧍",
  "歯": "🦷",
  "は": "🦷",
  // Clothing & Items
  "服": "👕",
  // ふく reading omitted — avoids homophone collision with 拭く (to wipe)
  "シャツ": "👕",
  "ズボン": "👖",
  "靴": "👟",
  "くつ": "👟",
  "帽子": "🎩",
  "ぼうし": "🎩",
  "眼鏡": "👓",
  "めがね": "👓",
  "傘": "☂️",
  "かさ": "☂️",
  "財布": "👛",
  "さいふ": "👛",
  "鍵": "🔑",
  "かぎ": "🔑",
  "かばん": "👜",
  "鞄": "👜",
  "ネクタイ": "👔",
  // School & Office
  "本": "📖",
  "ほん": "📖",
  "鉛筆": "✏️",
  "えんぴつ": "✏️",
  "ペン": "🖊️",
  "辞書": "📕",
  "じしょ": "📕",
  "ノート": "📓",
  "紙": "📄",
  "かみ": "📄",
  "机": "🪑",
  "つくえ": "🪑",
  "椅子": "🪑",
  "いす": "🪑",
  "カレンダー": "📅",
  // Electronics
  "テレビ": "📺",
  "電話": "📞",
  "でんわ": "📞",
  "コンピューター": "💻",
  "カメラ": "📷",
  "スマホ": "📱",
  "冷蔵庫": "🧊",
  "れいぞうこ": "🧊",
  // Actions & Activities
  "勉強": "📚",
  "べんきょう": "📚",
  "仕事": "💼",
  "しごと": "💼",
  "旅行": "🧳",
  "りょこう": "🧳",
  "料理": "🍳",
  "りょうり": "🍳",
  "掃除": "🧹",
  "そうじ": "🧹",
  "拭く": "🧽",
  "買い物": "🛍️",
  "かいもの": "🛍️",
  "運動": "🏃",
  "うんどう": "🏃",
  "音楽": "🎵",
  "おんがく": "🎵",
  "映画": "🎬",
  "えいが": "🎬",
  "写真": "📷",
  "しゃしん": "📷",
  "歌": "🎤",
  "うた": "🎤",
  "踊り": "💃",
  "おどり": "💃",
  "スポーツ": "⚽",
  "サッカー": "⚽",
  "野球": "⚾",
  "やきゅう": "⚾",
  "水泳": "🏊",
  "すいえい": "🏊",
  // People
  "先生": "👩‍🏫",
  "せんせい": "👩‍🏫",
  "学生": "🎓",
  "がくせい": "🎓",
  "友達": "👫",
  "ともだち": "👫",
  "家族": "👨‍👩‍👧",
  "かぞく": "👨‍👩‍👧",
  "父": "👨",
  "ちち": "👨",
  "母": "👩",
  "はは": "👩",
  "兄": "🧑",
  "あに": "🧑",
  "姉": "👩",
  "あね": "👩",
  "弟": "👦",
  "おとうと": "👦",
  "妹": "👧",
  "いもうと": "👧",
  "子供": "👧",
  "こども": "👧",
  "赤ちゃん": "👶",
  "あかちゃん": "👶",
  "医者": "👨‍⚕️",
  "いしゃ": "👨‍⚕️",
  // Colors
  "赤": "🔴",
  "あか": "🔴",
  "青": "🔵",
  "あお": "🔵",
  "白": "⬜",
  "しろ": "⬜",
  "黒": "⬛",
  "くろ": "⬛",
  "黄色": "🟡",
  "きいろ": "🟡",
  "緑": "🟢",
  "みどり": "🟢",
  "オレンジ": "🟠",
  "むらさき": "🟣",
  "紫": "🟣",
  // Time & Dates
  "朝": "🌅",
  "あさ": "🌅",
  "昼": "☀️",
  "ひる": "☀️",
  "夜": "🌙",
  "よる": "🌙",
  "時間": "⏰",
  "じかん": "⏰",
  "今日": "📅",
  "きょう": "📅",
  "明日": "📅",
  "あした": "📅",
  "週": "📆",
  "しゅう": "📆",
  "月曜日": "📅",
  "げつようび": "📅",
  "誕生日": "🎂",
  "たんじょうび": "🎂",
  "お正月": "🎍",
  // Misc
  "お金": "💴",
  "おかね": "💴",
  "時計": "⏰",
  "とけい": "⏰",
  "電気": "💡",
  "でんき": "💡",
  "病気": "🤒",
  "びょうき": "🤒",
  "薬": "💊",
  "くすり": "💊",
  "地図": "🗺️",
  "ちず": "🗺️",
  "ゴミ": "🗑️",
  "世界": "🌍",
  "せかい": "🌍",
  "国": "🌐",
  "くに": "🌐"
};
export {
  buildVocabGameConfig
};
