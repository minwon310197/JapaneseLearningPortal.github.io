import { aa as AJL_SUSHI_TYPES, ab as AJL_IZAKAYA_MENU, ac as AJL_ANIME_QUOTES } from "./index-CuFKGxhw.js";
import { E as EXTENDED_ADVENTURES } from "./story-scenarios-DNrL9fkM.js";
import { M as MINI_BOSSES } from "./boss-encounter-data-BN04GeS7.js";
import { a as buildGodotLearningQuestions } from "./godot-learning-questions-DKUcl7nK.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./godot-learning-DsGi2WWr.js";
import "./japanese-learning-support-B9mdRpg-.js";
import "./keys-PeIzGTeo.js";
import "./scripts-n4-BIClvD9t.js";
import "./adapter-CQlORmhF.js";
import "./godot-teahouse-bank-DoJ9Kn9h.js";
import "./verbs-CUJHn3ld.js";
import "./vocab-extra-content-pL29sXXI.js";
import "./godot-minna-puzzles-CBwiEksI.js";
const NATIVE_GAME_MODES = Object.freeze({
  "mind-tricks": Object.freeze(["association", "pattern", "speed", "odd-one-out"]),
  "adventure-arena": Object.freeze(["arena-blitz", "izakaya", "anime-quotes", "sushi-chef", "world-boss"]),
  "story-mode": Object.freeze(["palace", "adventures", "scenarios"]),
  "boss-battle": Object.freeze(["easy", "normal", "hard", "nightmare"])
});
const text = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => text(value).normalize("NFKC").toLocaleLowerCase("vi");
const JAPANESE = /[ぁ-ヺ㐀-鿿]/u;
const ROOMS = ["Phòng khách", "Thư viện", "Nhà bếp", "Khu vườn", "Sân thượng"];
const GROUPS = [
  { name: "màu sắc", words: ["あか", "あお", "しろ", "くろ", "きいろ", "みどり"] },
  { name: "ngày trong tuần", words: ["げつようび", "かようび", "すいようび", "もくようび", "きんようび", "どようび"] },
  { name: "thức ăn", words: ["ごはん", "パン", "さかな", "たまご", "やさい", "くだもの"] },
  { name: "nơi chốn", words: ["がっこう", "びょういん", "ぎんこう", "えき", "こうえん", "としょかん"] },
  { name: "động từ chuyển động", words: ["いく", "くる", "かえる", "はしる", "あるく", "のる"] },
  { name: "tính từ kích thước", words: ["おおきい", "ちいさい", "ながい", "みじかい", "たかい", "ひくい"] }
];
const SEQUENCES = [
  { name: "thứ trong tuần", values: ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"] },
  { name: "số đếm", values: ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"] },
  { name: "tháng trong năm", values: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"] }
];
const REQUESTS = {
  "post-office": { vi: "Tôi muốn gửi gói hàng này.", chunks: ["この荷物を", "送りたいです。"], hint: "Đối tượng với を đứng trước động từ 送りたいです。" },
  bank: { vi: "Tôi muốn mở tài khoản.", chunks: ["口座を", "作りたいです。"], hint: "口座を作る nghĩa là mở tài khoản." },
  "convenience-store": { vi: "Làm ơn cho tôi một chiếc túi.", chunks: ["袋を", "一枚", "ください。"], hint: "枚 dùng để đếm đồ vật mỏng như chiếc túi." },
  park: { vi: "Tôi có thể chụp ảnh ở đây không?", chunks: ["ここで", "写真を", "撮っても", "いいですか。"], hint: "〜てもいいですか dùng để xin phép." },
  library: { vi: "Tôi muốn mượn cuốn sách này.", chunks: ["この本を", "借りたいです。"], hint: "借りたいです diễn tả mong muốn mượn một vật." }
};
function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function choice(base, answer, candidates, random, excluded = []) {
  const used = /* @__PURE__ */ new Set([key(answer), ...excluded.map(key)]);
  const wrong = [];
  for (const candidate of shuffle(candidates, random)) {
    if (!key(candidate) || used.has(key(candidate))) continue;
    wrong.push(text(candidate));
    used.add(key(candidate));
    if (wrong.length === 3) break;
  }
  if (!text(answer) || wrong.length < 2) return null;
  const choices = shuffle([answer, ...wrong], random);
  return { ...base, kind: "choice", choices, correctIndex: choices.indexOf(answer), answerLabel: answer };
}
function core(source, section, random) {
  return shuffle(buildGodotLearningQuestions(section, source, { limit: 2e3, sectionId: source.sectionId }), random);
}
function wrap(question, trainerId, mode, suffix = question.id) {
  var _a;
  const id = `godot:native:${trainerId}:${mode}:${suffix}`;
  return { kind: "choice", ...question, id, contentKeys: (_a = question.contentKeys) != null ? _a : [question.itemKey || id] };
}
function foodOrders(mode, random) {
  const menu = mode === "sushi-chef" ? AJL_SUSHI_TYPES : AJL_IZAKAYA_MENU;
  return shuffle(menu, random).map((item) => choice({
    id: item.id,
    section: "vocab",
    itemKey: `native:food:${item.id}`,
    prompt: `${item.jp}をください。`,
    audioText: `${item.jp}をください。`,
    context: "Khách đang gọi món. Chọn món cần phục vụ.",
    explanation: `${item.jp} — ${item.meaning}。「〜をください」 dùng để gọi món hoặc xin một vật.`,
    hint: "Nghe lại tên món đứng trước をください。",
    stage: "Phục vụ đúng đơn"
  }, item.meaning, menu.map((row) => row.meaning), random));
}
function animeQuotes(random) {
  const pool = AJL_ANIME_QUOTES.filter((row) => row.jp !== "かめはめ波！" && row.jp.length <= 22);
  return shuffle(pool, random).map((item, index) => choice({
    id: `quote:${index}:${item.jp}`,
    itemKey: `native:quote:${item.jp}`,
    section: "reading",
    prompt: item.jp,
    context: `${item.anime} · ${item.character}
Chọn ý nghĩa của câu thoại.`,
    audioText: item.jp,
    hint: "Chú ý động từ và từ phủ định trong câu.",
    explanation: `${item.jp}
${item.meaning}`,
    stage: "Hiểu lời thoại"
  }, item.meaning, pool.map((row) => row.meaning), random));
}
function patterns(random) {
  return shuffle(SEQUENCES.flatMap((sequence, group) => sequence.values.slice(0, -3).map((_, start) => {
    const next = sequence.values[start + 3];
    return choice({
      id: `pattern:${group}:${start}`,
      section: "vocab",
      prompt: `${sequence.values.slice(start, start + 3).join(" → ")} → ？`,
      context: `Hoàn thành chuỗi ${sequence.name}.`,
      hint: `Đọc theo thứ tự ${sequence.name}.`,
      explanation: `${sequence.values.slice(start, start + 4).join(" → ")}. Đây là thứ tự ${sequence.name}.`,
      stage: "Nhận ra quy luật tiếng Nhật"
    }, next, sequence.values.filter((_2, index) => index < start || index > start + 3), random);
  })), random);
}
function oddOnes(random) {
  return shuffle(GROUPS.flatMap((group, index) => [0, 1].map((round) => {
    const neighbor = GROUPS[(index + round + 1) % GROUPS.length];
    const intruder = shuffle(neighbor.words, random)[0];
    const members = shuffle(group.words, random).slice(0, 3);
    const choices = shuffle([...members, intruder], random);
    return {
      id: `odd:${index}:${round}`,
      kind: "choice",
      section: "vocab",
      prompt: "Từ nào không cùng nhóm với ba từ còn lại?",
      choices,
      correctIndex: choices.indexOf(intruder),
      answerLabel: intruder,
      hint: "Đọc nghĩa của cả bốn từ, rồi tìm nhóm chung của ba từ.",
      explanation: `${members.join("・")} thuộc nhóm ${group.name}; ${intruder} thuộc nhóm ${neighbor.name}.`,
      stage: "Tìm từ khác nhóm"
    };
  })), random);
}
function associations(source, random) {
  const pool = core(source, "vocab", random);
  const families = /* @__PURE__ */ new Map();
  for (const item of pool) {
    for (const character of new Set(item.prompt.match(/\p{Script=Han}/gu) || [])) {
      const family = families.get(character) || [];
      family.push(item);
      families.set(character, family);
    }
  }
  return pool.map((item) => {
    const character = [...item.prompt].find((letter) => {
      var _a;
      return (((_a = families.get(letter)) == null ? void 0 : _a.length) || 0) >= 2;
    });
    const companion = character && families.get(character).find((other) => other.prompt !== item.prompt);
    return { ...item, stage: "Liên tưởng để nhớ từ", context: companion ? `Chữ ${character} nối hai từ: ${companion.prompt} và ${item.prompt}.
Từ ${item.prompt} có nghĩa gì?` : "Gắn từ này với một hình ảnh quen thuộc rồi chọn nghĩa của từ." };
  });
}
function storyVocabulary(scene, random) {
  const questions = buildGodotLearningQuestions("vocab", { vocab: scene.vocab }, { limit: 100 });
  return shuffle(questions, random).map((question, index) => ({
    ...question,
    id: `${scene.id}:${question.id}`,
    context: `${scene.theme}
${scene.intro}
${scene.steps[index % scene.steps.length].situation}`,
    hint: question.hint || "Liên hệ từ tiếng Nhật với nơi chốn và nhiệm vụ trong câu chuyện.",
    stage: scene.theme
  }));
}
function sentenceRequest(item, index, random) {
  const order = shuffle(item.chunks.map((_, position) => position), random);
  if (order.every((value, position) => value === position)) order.push(order.shift());
  return {
    id: `request:${index}`,
    kind: "sentence",
    section: "grammar",
    prompt: item.vi,
    choices: order.map((position) => item.chunks[position]),
    targets: [],
    correctOrder: item.chunks.map((_, position) => order.indexOf(position)),
    hint: item.hint,
    explanation: `${item.chunks.join("")} — ${item.vi}`,
    stage: "Nói để hoàn thành nhiệm vụ"
  };
}
function palace(source, random) {
  const pool = core(source, "vocab", random);
  const seenPrompts = /* @__PURE__ */ new Set();
  const seenAnswers = /* @__PURE__ */ new Set();
  const distinct = pool.filter((item) => {
    const aliases = item.answerLabel.split(/[;,/、]/u).map(key);
    if (seenPrompts.has(key(item.prompt)) || aliases.some((alias) => seenAnswers.has(alias))) return false;
    seenPrompts.add(key(item.prompt));
    aliases.forEach((alias) => seenAnswers.add(alias));
    return item.prompt.length <= 16 && item.answerLabel.length <= 42;
  });
  return ROOMS.flatMap((room, index) => {
    const cards = distinct.slice(index * 3, index * 3 + 3);
    if (cards.length !== 3) return [];
    const order = shuffle([0, 1, 2], random);
    return [{
      id: `palace:${index}`,
      kind: "memory",
      section: "vocab",
      prompt: `${room} · ghi nhớ và ghép ba đồ vật`,
      targets: cards.map((card) => card.prompt),
      choices: order.map((position) => cards[position].answerLabel),
      correctOrder: cards.map((_, position) => order.indexOf(position)),
      contentKeys: cards.map((card) => card.itemKey),
      hint: `Đặt từng từ vào một vị trí trong ${room.toLowerCase()}.`,
      explanation: cards.map((card) => `${card.prompt} — ${card.answerLabel}`).join("\n"),
      stage: room
    }];
  });
}
function battle(source, mode, random) {
  const sections = mode === "easy" ? ["vocab"] : mode === "normal" ? ["vocab", "kanji"] : ["vocab", "kanji", "grammar"];
  const pools = sections.map((section) => core(source, section, random));
  if (mode === "nightmare") pools.push(core(source, "reading", random));
  const result = [];
  for (let turn = 0; turn < Math.max(0, ...pools.map((pool) => pool.length)); turn++) {
    pools.forEach((pool, index) => {
      if (!pool[turn]) return;
      const boss = MINI_BOSSES[Math.floor(result.length / 4) % MINI_BOSSES.length];
      result.push({
        ...pool[turn],
        stage: `${boss.name} · ${mode} · lượt ${result.length + 1}`,
        context: [pool[turn].context, `${boss.name} xuất hiện! Trả lời đúng để phá một ấn kiến thức.`].filter(Boolean).join("\n"),
        combatDomain: sections[index] || "reading"
      });
    });
  }
  return result;
}
function supportsGodotNativeGame(trainerId, mode) {
  var _a;
  return ((_a = NATIVE_GAME_MODES[trainerId]) == null ? void 0 : _a.includes(mode)) === true;
}
function buildGodotNativeGameDeck(source = {}, options = {}) {
  const { trainerId, random = Math.random } = options;
  source = { ...source, ...options.sectionId != null ? { sectionId: options.sectionId } : {} };
  const mode = options.mode || options.trainerMode;
  if (!supportsGodotNativeGame(trainerId, mode)) return [];
  const defaultLimit = trainerId === "boss-battle" ? { easy: 8, normal: 12, hard: 16, nightmare: 20 }[mode] : 12;
  const limit = Number.isFinite(options.limit) ? Math.max(0, Math.floor(options.limit)) : defaultLimit;
  if (!limit) return [];
  let questions = [];
  if (trainerId === "mind-tricks") {
    if (mode === "association") questions = associations(source, random);
    if (mode === "pattern") questions = patterns(random);
    if (mode === "odd-one-out") questions = oddOnes(random);
    if (mode === "speed") questions = core(source, "vocab", random).map((item) => ({ ...item, stage: "Đọc nhanh · chọn nghĩa chính xác" }));
  } else if (trainerId === "adventure-arena") {
    if (["izakaya", "sushi-chef"].includes(mode)) questions = foodOrders(mode, random);
    else if (mode === "anime-quotes") questions = animeQuotes(random);
    else questions = battle(source, mode === "world-boss" ? "hard" : "normal", random);
  } else if (trainerId === "story-mode") {
    if (mode === "palace") questions = palace(source, random);
    else {
      const scenes = EXTENDED_ADVENTURES.filter((scene) => options.scenarioId == null || scene.id === options.scenarioId);
      questions = scenes.flatMap((scene) => {
        const vocabulary = storyVocabulary(scene, random);
        if (mode !== "adventures") return vocabulary;
        const request = sentenceRequest(REQUESTS[scene.id], scene.id, random);
        return [{ ...request, context: `${scene.theme}
${scene.intro}`, stage: scene.theme }, ...vocabulary.slice(0, 2)];
      });
    }
  } else questions = battle(source, mode, random);
  const seen = /* @__PURE__ */ new Set();
  return questions.filter(Boolean).filter((question) => {
    if (!question.prompt || !question.explanation || seen.has(question.id)) return false;
    seen.add(question.id);
    return question.kind !== "choice" || question.choices.some((value) => JAPANESE.test(value)) || JAPANESE.test(question.prompt);
  }).slice(0, limit).map((question) => wrap(question, trainerId, mode));
}
export {
  NATIVE_GAME_MODES,
  buildGodotNativeGameDeck,
  supportsGodotNativeGame
};
