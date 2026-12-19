import { ad as isN5Only } from "./index-CBGJNTyM.js";
import { a as isN5StudyActivityAvailable, g as getN5PracticeSource, b as getN5PracticeOptions, c as NUMBER_DRILL_CATEGORIES, D as DIALOGUE_SCENARIOS, r as readingData } from "./godot-learning-Did7Ef6q.js";
import conjugationVerbs from "./verbs-CUJHn3ld.js";
import { c as collectMinnaVocabItems, e as collectMinnaGrammarItems } from "./lesson-filter-BOQiNuij.js";
import { a as getQuestionKey, b as getFirstExample } from "./keys-nbaJ3Iwt.js";
import { D as DUEL_GLYPH_GROUPS, L as LADDER_VERBS, b as buildGodotPracticeGame, a as buildGodotLearningQuestions } from "./godot-learning-questions-DsREnHKW.js";
import { P as PARTICLE_QUESTIONS } from "./particle-questions-CMIqOCrj.js";
import { T as TEAHOUSE_PRACTICE_MODELS } from "./godot-teahouse-bank-DoJ9Kn9h.js";
import { E as EXTENDED_PASSAGES } from "./reading-passages-xkpPU3Mh.js";
import { puzzleMistakePriority, puzzleMistakeKey } from "./godot-minna-puzzles-rB1lDvh6.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-CBrQpjJw.js";
import "./japanese-learning-support-el9HbaaN.js";
import "./scripts-n4-BIClvD9t.js";
import "./adapter-CFahYSH_.js";
import "./vocab-extra-content-pL29sXXI.js";
const array = (value) => Array.isArray(value) ? value : [];
const clean = (value) => typeof value === "string" ? value.trim() : "";
const norm = (value) => clean(value).normalize("NFKC").toLocaleLowerCase("vi");
const kana = (value) => norm(value).replace(/[ァ-ヶ]/g, (letter) => String.fromCharCode(letter.charCodeAt(0) - 96));
const aliases = (value) => new Set([norm(value), ...clean(value).split(/[,;/、]/).map(norm)].filter(Boolean));
const overlap = (left, right) => [...aliases(left)].some((value) => aliases(right).has(value));
const same = (left, right) => String(left) === String(right);
const KANA = /^[ぁ-ゖァ-ヺー]+$/;
function shuffle(items, random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function flatten(rows, kind, sectionId) {
  return array(rows).flatMap((row) => {
    var _a, _b;
    if (!row || typeof row !== "object") return [];
    const children = (_a = row.entries) != null ? _a : row.patterns;
    if (Array.isArray(children)) return sectionId == null || same(sectionId, row.id) ? children.map((item) => ({ ...item, kind, sectionId: row.id, sectionName: row.name })) : [];
    return sectionId == null || same(sectionId, (_b = row.sectionId) != null ? _b : row._section) ? [{ ...row, kind }] : [];
  });
}
function itemsFor(section, activity, source, options) {
  var _a;
  const rows = flatten(source[section], section, activity.sectionId);
  if (activity.sectionId != null || !(Number(options.lessonCap) > 0) || !Object.keys((_a = source.minna) != null ? _a : {}).length) return boundedItems(rows, activity, options);
  const start = Math.max(1, Number(options.lessonStart) || 1);
  const cap = Math.min(50, Number(options.lessonCap) || 50);
  if (section === "vocab") return boundedItems(collectMinnaVocabItems(source.minna, start, cap).map((item) => ({ ...item, kind: "vocab" })), activity, options);
  if (section === "grammar") return boundedItems(collectMinnaGrammarItems(source.minna, start, cap).map((item) => {
    var _a2;
    return { ...item, kind: "grammar", examples: (_a2 = item._examples) != null ? _a2 : item.examples };
  }), activity, options);
  const characters = new Set(collectMinnaVocabItems(source.minna, start, cap).flatMap((item) => [...item.word]));
  return boundedItems(rows.filter((item) => characters.has(item.character || item.kanji)), activity, options);
}
function boundedItems(items, activity, options) {
  var _a, _b;
  const errors = (_b = (_a = options.learning) == null ? void 0 : _a.mistakes) != null ? _b : {};
  const recent = new Set(array(options.recentKeys));
  const priority = (item) => puzzleMistakePriority(errors, puzzleMistakeKey(errors, getQuestionKey(item)));
  return shuffle(items, options.random).sort((left, right) => priority(right) - priority(left) || Number(recent.has(getQuestionKey(left)) || recent.has(idFor(activity, getQuestionKey(left)))) - Number(recent.has(getQuestionKey(right)) || recent.has(idFor(activity, getQuestionKey(right))))).slice(0, 96);
}
function idFor(activity, key) {
  return `godot:native:${activity.trainerId}:${activity.trainerMode}:${encodeURIComponent(key)}`;
}
function audioKey(item) {
  var _a;
  let hash = 2166136261;
  for (const letter of (_a = getQuestionKey(item)) != null ? _a : clean(item.word)) hash = Math.imul(hash ^ letter.codePointAt(0), 16777619);
  return `audio-${(hash >>> 0).toString(36)}`;
}
function card(activity, key, details) {
  const id = idFor(activity, key);
  return { id, contentKeys: [id], section: activity.section, ...details };
}
function choice(base, answer, wrongs, random, count = 4) {
  const seen = /* @__PURE__ */ new Set([norm(answer)]);
  const options = shuffle(wrongs, random).filter((value) => {
    const key = norm(value);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, count - 1);
  if (!clean(answer) || !options.length) return null;
  const choices = shuffle([answer, ...options], random);
  return { ...base, kind: "choice", choices, correctIndex: choices.indexOf(answer), answerLabel: answer };
}
function input(base, answer, inputLabel = "Nhập đúng phần còn thiếu") {
  return { ...base, kind: "input", choices: [], acceptedAnswers: [answer], answerLabel: answer, answerFormat: "exact", inputLabel };
}
function puzzle(base, chunks) {
  if (chunks.length < 2 || chunks.length > 6 || chunks.some((chunk) => !clean(chunk)) || new Set(chunks).size !== chunks.length) return null;
  const choices = [...chunks.slice(1), chunks[0]];
  return { ...base, kind: "sentence", choices, targets: [], correctOrder: chunks.map((chunk) => choices.indexOf(chunk)) };
}
function vocabulary(activity, source, options) {
  const mode = activity.trainerMode;
  const items = [...new Map(itemsFor("vocab", activity, source, options).filter((item) => clean(item.word) && clean(item.meaning) && KANA.test(clean(item.reading))).map((item) => [getQuestionKey(item), item])).values()];
  const { random } = options;
  const details = (item) => ({
    itemKey: getQuestionKey(item),
    hint: "Đọc kỹ yêu cầu; có thể mở gợi ý và thử lại.",
    explanation: `${item.word}（${item.reading}）— ${item.meaning}.`
  });
  if (mode === "speed-run") return items.filter((item) => kana(item.word) !== kana(item.reading)).map((item) => ({
    ...input(card(activity, getQuestionKey(item), {
      ...details(item),
      prompt: `Gõ nhanh cách đọc bằng kana của ${item.word}.`,
      context: item.meaning,
      hint: "Nhập cách đọc của cả từ; có thể sửa và thử lại."
    }), item.reading, "Gõ cách đọc bằng kana"),
    answerFormat: "kana"
  }));
  if (mode === "speed" || mode === "true-false" || mode === "bingo") return items.flatMap((item, index) => {
    const others = items.filter((other) => other.word !== item.word && !overlap(item.meaning, other.meaning) && kana(other.reading) !== kana(item.reading));
    if (mode === "true-false") {
      const wrong = others[index % others.length];
      if (!wrong) return [];
      const correct = index % 2 === 0;
      return [{
        ...card(activity, getQuestionKey(item), {
          ...details(item),
          prompt: `“${item.word}” có nghĩa là “${correct ? item.meaning : wrong.meaning}”. Đúng hay sai?`
        }),
        kind: "choice",
        choices: ["Đúng", "Sai"],
        correctIndex: correct ? 0 : 1
      }];
    }
    const base = card(activity, mode === "bingo" ? audioKey(item) : getQuestionKey(item), {
      ...details(item),
      prompt: mode === "bingo" ? "Lô tô: nghe rồi tìm từ trên bảng." : `Chọn nhanh từ có nghĩa “${item.meaning}”.`,
      ...mode === "bingo" ? { audioText: item.reading } : {}
    });
    return [choice(base, item.word, others.map((other) => other.word), random, mode === "bingo" ? 6 : 4)].filter(Boolean);
  });
  if (mode === "word-chain") {
    const nouns = items.filter((item) => {
      var _a;
      return /^noun/.test((_a = item.partOfSpeech) != null ? _a : "") || !item.partOfSpeech;
    });
    return nouns.flatMap((seed) => {
      const reading2 = kana(seed.reading);
      const last = reading2.at(-1);
      if (!last || /[んーっゃゅょぁぃぅぇぉ]/.test(last)) return [];
      const target = nouns.find((item) => item.word !== seed.word && kana(item.reading).startsWith(last) && !kana(item.reading).endsWith("ん"));
      if (!target) return [];
      const label = (item) => `${item.word}（${item.reading}）`;
      const wrongs = nouns.filter((item) => item.word !== seed.word && !kana(item.reading).startsWith(last)).map(label);
      return [choice(card(activity, `${getQuestionKey(seed)}:${getQuestionKey(target)}`, {
        ...details(target),
        prompt: `${seed.word}（${seed.reading}）→ ?
Chọn từ bắt đầu bằng “${last}”.`,
        hint: "Âm đầu từ tiếp theo phải trùng âm cuối từ trước; tránh từ kết thúc bằng ん.",
        explanation: `${seed.reading} → ${target.reading}. Âm nối là ${last}. ${target.meaning}.`
      }), label(target), wrongs, random)].filter(Boolean);
    });
  }
  if (mode === "compound-word") return items.flatMap((item) => /^[一-龯]{2}$/.test(item.word) && item.word[0] !== item.word[1] ? [puzzle(card(activity, getQuestionKey(item), {
    ...details(item),
    prompt: `Ghép hai chữ thành từ: ${item.meaning}`,
    hint: "Đặt hai chữ đúng thứ tự để tạo từ ghép đã học."
  }), [...item.word])].filter(Boolean) : []);
  if (mode === "word-family") return items.flatMap((item) => {
    const glyph = [...item.word].find((char) => /[一-龯]/.test(char));
    if (!glyph) return [];
    const wrongs = items.filter((other) => !other.word.includes(glyph)).map((other) => other.word);
    return [choice(card(activity, `${glyph}:${getQuestionKey(item)}`, {
      ...details(item),
      prompt: `Họ từ chứa chữ ${glyph}: chọn từ thuộc họ này.`,
      hint: `Từ đúng phải chứa chính chữ ${glyph}; quan sát từng chữ trong từ ghép.`
    }), item.word, wrongs, random)].filter(Boolean);
  });
  if (mode === "cloze-passage") return passageCloze(activity, items, source);
  if (mode === "picture") {
    const places = [
      { word: "駅", reading: "えき", meaning: "nhà ga", art: "rail" },
      { word: "郵便局", reading: "ゆうびんきょく", meaning: "bưu điện", art: "sort-post" },
      { word: "川", reading: "かわ", meaning: "con sông", art: "kana-build" },
      { word: "神社", reading: "じんじゃ", meaning: "đền Thần đạo", art: "kanji-duel" },
      { word: "市場", reading: "いちば", meaning: "chợ", art: "market" },
      { word: "茶屋", reading: "ちゃや", meaning: "quán trà", art: "teahouse" }
    ];
    const scoped = activity.sectionId != null || Number(options.lessonCap) > 0;
    const allowed = new Set(items.map((item) => item.word));
    return places.filter((place) => !scoped || allowed.has(place.word)).map((place) => choice(card(activity, place.art, {
      art: place.art,
      itemKey: `v:${place.word}`,
      prompt: "Chọn từ tiếng Nhật phù hợp với địa điểm trong ảnh.",
      hint: "Quan sát đặc điểm của địa điểm: đường ray, quầy thư, dòng nước hoặc tòa nhà.",
      explanation: `${place.word}（${place.reading}）— ${place.meaning}.`
    }), place.word, places.filter((other) => other.word !== place.word).map((other) => other.word), random)).filter(Boolean);
  }
  return null;
}
function passageCloze(activity, items, source) {
  var _a;
  return array((_a = source.reading) != null ? _a : readingData.passages).flatMap((passage) => {
    if (activity.lessonId != null && !same(activity.lessonId, passage.id)) return [];
    const text = clean(passage.bodyJa || passage.text);
    if (!text) return [];
    return items.flatMap((item) => {
      const word = clean(item.word);
      if (!word || text.split(word).length !== 2) return [];
      const [before, after] = text.split(word);
      if (/[一-龯]$/.test(before) && /^[一-龯]/.test(word) || /[一-龯]$/.test(word) && /^[一-龯]/.test(after)) return [];
      return [input(card(activity, `${passage.id}:${getQuestionKey(item)}`, {
        itemKey: getQuestionKey(item),
        prompt: `Điền từ có nghĩa “${item.meaning}” vào đoạn văn.`,
        context: `${before}＿＿${after}`,
        hint: "Dùng đúng cách viết của từ trong bài học.",
        explanation: `${text}
${word}（${item.reading}）— ${item.meaning}.`
      }), word)];
    });
  });
}
function kanjiDeck(activity, source, options) {
  const items = itemsFor("kanji", activity, source, options);
  const glyph = (item) => clean(item.character || item.kanji);
  const on = (item) => array(item.onReadings).length ? item.onReadings.filter((value) => KANA.test(value)) : clean(item.on).replace(/\([^)]*\)/g, "").split(/[、,，・/\s]+/).filter((value) => KANA.test(value));
  if (activity.trainerMode === "family") return items.flatMap((item) => on(item).flatMap((reading2) => {
    if (!items.some((other) => glyph(other) !== glyph(item) && on(other).includes(reading2))) return [];
    return [choice(card(activity, `${getQuestionKey(item)}:${reading2}`, {
      itemKey: getQuestionKey(item),
      prompt: `Trong nhóm âm On “${reading2}”, chữ nào có nghĩa “${item.meaning}”?`,
      hint: "Nhóm này có chung một âm On; dùng nghĩa để phân biệt các chữ.",
      explanation: `${glyph(item)} — ${item.meaning}. Âm On: ${on(item).join("、")}.`
    }), glyph(item), items.filter((other) => glyph(other) !== glyph(item) && !overlap(item.meaning, other.meaning)).map(glyph), options.random)].filter(Boolean);
  }));
  if (activity.trainerMode === "look-alike") return items.flatMap((item) => {
    const neighbors = DUEL_GLYPH_GROUPS.find((group) => group.includes(glyph(item)));
    if (!neighbors) return [];
    const others = items.filter((other) => neighbors.includes(glyph(other)) && glyph(other) !== glyph(item) && !overlap(item.meaning, other.meaning));
    return [choice(card(activity, getQuestionKey(item), {
      itemKey: getQuestionKey(item),
      prompt: `Phân biệt chữ gần giống: chữ nào có nghĩa “${item.meaning}”?`,
      hint: "So sánh hướng, độ dài và vị trí từng nét.",
      explanation: `${glyph(item)} — ${item.meaning}.`
    }), glyph(item), others.map(glyph), options.random)].filter(Boolean);
  });
  if (activity.trainerMode === "okurigana") {
    const allowed = new Set(items.map(glyph));
    const words = itemsFor("vocab", { ...activity, sectionId: void 0 }, source, options).filter((item) => /^([一-龯]+)([ぁ-ゖ]+)$/.test(clean(item.word)) && clean(item.meaning));
    return words.flatMap((item) => {
      const [, stem, ending] = item.word.match(/^([一-龯]+)([ぁ-ゖ]+)$/);
      if (![...stem].some((char) => allowed.has(char))) return [];
      return [input(card(activity, getQuestionKey(item), {
        itemKey: getQuestionKey(item),
        prompt: `Hoàn thành okurigana: ${stem}＿＿`,
        context: item.meaning,
        hint: "Chỉ nhập phần hiragana đứng sau chữ Hán, theo dạng từ điển.",
        explanation: `${item.word}（${item.reading}）— ${item.meaning}. Okurigana: ${ending}.`
      }), ending, "Nhập phần hiragana sau chữ Hán")];
    });
  }
  if (activity.trainerMode === "detective") return items.flatMap((item) => array(Array.isArray(item.compounds) ? item.compounds : item.compoundsList).flatMap((compound) => {
    const word = clean(compound.compound);
    if (!word || word.split(glyph(item)).length !== 2 || !clean(compound.reading) || !clean(compound.meaning)) return [];
    return [choice(card(activity, `${getQuestionKey(item)}:${word}`, {
      itemKey: getQuestionKey(item),
      prompt: `Tìm chữ còn thiếu: ${word.replace(glyph(item), "□")}（${compound.reading}）`,
      context: compound.meaning,
      hint: "Dùng cách đọc và nghĩa của cả từ ghép để tìm chữ.",
      explanation: `${word}（${compound.reading}）— ${compound.meaning}. ${glyph(item)}: ${item.meaning}.`
    }), glyph(item), items.filter((other) => glyph(other) !== glyph(item) && !overlap(item.meaning, other.meaning)).map(glyph), options.random)].filter(Boolean);
  }));
  return null;
}
function grammarDeck(activity, source, options) {
  const mode = activity.trainerMode;
  if (mode === "form-transform") {
    const words = itemsFor("vocab", { ...activity, sectionId: void 0 }, source, options);
    const allowed = new Set(words.map((item) => item.word));
    return conjugationVerbs.filter((item) => LADDER_VERBS.has(item.dictionary) && item.key === `v:${item.dictionary}` && (!(Number(options.lessonCap) > 0) || allowed.has(item.dictionary) || allowed.has(item.forms.masu))).flatMap((verb) => [
      ["dictionary", "masu", "thể lịch sự"],
      ["masu", "masuNeg", "phủ định lịch sự"],
      ["masu", "masuPast", "quá khứ lịch sự"],
      ["dictionary", "te", "thể て"],
      ["dictionary", "potential", "thể khả năng"]
    ].map(([from, to, label]) => input(card(activity, `${verb.key}:${from}:${to}`, {
      itemKey: verb.key,
      prompt: `Biến đổi ${verb.forms[from]} sang ${label}.`,
      hint: "Giữ nguyên động từ, chỉ đổi thể được yêu cầu.",
      explanation: `${verb.forms[from]} → ${verb.forms[to]} (${label}).`
    }), verb.forms[to], "Nhập dạng được yêu cầu")));
  }
  if (["cloze", "fill-blank", "pattern-completion", "grammar-vs", "pattern-duel"].includes(mode)) {
    return TEAHOUSE_PRACTICE_MODELS.map((item) => {
      const base = card(activity, item.id, {
        prompt: mode === "pattern-completion" ? `Hoàn thành câu: ${item.sentence}` : item.sentence,
        context: `Mẫu N4 · ${item.translation}`,
        hint: item.hint,
        explanation: `${item.sentence.replace("___", item.answer)} — ${item.translation}
${item.hint}`
      });
      if (mode === "fill-blank") return input(base, item.answer, "Nhập mẫu còn thiếu");
      return choice(base, item.answer, item.wrongs, options.random, mode === "grammar-vs" || mode === "pattern-duel" ? 2 : 4);
    }).filter(Boolean);
  }
  if (mode === "correction") return buildGodotPracticeGame("sentence-repair", source, options).map((board) => ({
    ...board,
    id: idFor(activity, board.id),
    contentKeys: [idFor(activity, board.id)]
  }));
  const items = itemsFor("grammar", activity, source, options);
  if (mode === "sort") {
    const categories = [...new Set(items.map((item) => clean(item.sectionName)).filter(Boolean))];
    return items.flatMap((item) => {
      const example = getFirstExample(item);
      if (!clean(item.sectionName) || !clean(item.title) || !(example == null ? void 0 : example.jp) || !example.vi) return [];
      return [choice(card(activity, getQuestionKey(item), {
        itemKey: getQuestionKey(item),
        prompt: `Mẫu “${item.title}” thuộc nhóm nào trong danh mục ngữ pháp?`,
        context: `${example.jp} — ${example.vi}`,
        hint: "Phân loại theo nhóm trong tài liệu ngữ pháp đang học.",
        explanation: `${item.title} → ${item.sectionName}.`
      }), item.sectionName, categories.filter((category) => category !== item.sectionName), options.random)].filter(Boolean);
    });
  }
  if (mode === "sort-timeline") {
    const temporal = /* @__PURE__ */ new Set(["before-bed", "after-meal", "just-done"]);
    return TEAHOUSE_PRACTICE_MODELS.filter((item) => temporal.has(item.id)).map((item) => {
      const full = item.sentence.replace("___", item.answer);
      const boundary = full.indexOf("、") + 1;
      if (!boundary) return null;
      return puzzle(card(activity, item.id, {
        prompt: `Khôi phục câu theo thứ tự thời gian đã nêu: ${item.translation}`,
        hint: item.hint,
        explanation: `${full} — ${item.translation}`
      }), [full.slice(0, boundary), full.slice(boundary)]);
    }).filter(Boolean);
  }
  if (mode === "true-false") {
    const examples = items.map((item) => ({ item, example: getFirstExample(item) })).filter((row) => {
      var _a, _b;
      return ((_a = row.example) == null ? void 0 : _a.jp) && ((_b = row.example) == null ? void 0 : _b.vi) && /[。？！?!]/.test(row.example.jp) && !/[a-zA-Z{}=→]/.test(row.example.jp);
    });
    return examples.flatMap(({ item, example }, index) => {
      const wrong = examples.find((other) => other.example.jp !== example.jp && !overlap(other.example.vi, example.vi));
      if (!wrong) return [];
      const correct = index % 2 === 0;
      return [{ ...card(activity, getQuestionKey(item), {
        itemKey: getQuestionKey(item),
        prompt: `“${example.jp}” có nghĩa “${correct ? example.vi : wrong.example.vi}”. Đúng hay sai?`,
        hint: "Đối chiếu cả ý nghĩa của câu, không chỉ một từ.",
        explanation: `${example.jp} — ${example.vi}`
      }), kind: "choice", choices: ["Đúng", "Sai"], correctIndex: correct ? 0 : 1 }];
    });
  }
  return null;
}
const EXACT_PARTICLES = /* @__PURE__ */ new Set(["p005", "p006", "p007", "p017", "p020", "p037", "p043", "p044", "p051", "p066", "p075"]);
function particles(activity, source, options) {
  var _a;
  const pool = array((_a = source.particles) != null ? _a : PARTICLE_QUESTIONS).filter((item) => {
    var _a2;
    return EXACT_PARTICLES.has(item.id) && ((_a2 = item.sentence.match(/＿＿/g)) != null ? _a2 : []).length === 1;
  });
  return pool.map((item) => {
    const base = card(activity, item.id, {
      prompt: item.sentence,
      context: item.vi,
      hint: "Xét vai trò của danh từ và cách dùng của động từ trong câu.",
      explanation: `${item.sentence.replace("＿＿", item.answer)} — ${item.vi}
${item.grammar}`
    });
    if (["fill", "fill-blank", "input"].includes(activity.trainerMode)) return input(base, item.answer, "Nhập trợ từ");
    if (activity.trainerMode === "sentence-build") {
      const [before, after] = item.sentence.split("＿＿");
      return puzzle({ ...base, prompt: `Xếp câu đúng: ${item.vi}`, context: void 0 }, [before, item.answer, after]);
    }
    if (activity.trainerMode === "cascade") return choice(
      { ...base, prompt: `Thác trợ từ: ${item.sentence}` },
      item.answer,
      item.distractors,
      options.random
    );
    if (activity.trainerMode === "fill-drop") return choice(
      { ...base, prompt: `Điền trợ từ vào chỗ trống: ${item.sentence}` },
      item.answer,
      item.distractors,
      options.random
    );
    return null;
  }).filter(Boolean);
}
function listening(activity, source, options) {
  if (activity.trainerMode === "numbers") return NUMBER_DRILL_CATEGORIES.flatMap((category) => category.items.map((item, index) => choice(card(activity, `${category.id}:${index}`, {
    prompt: "Nghe số rồi chọn ý nghĩa.",
    audioText: item.jp,
    hint: "Chú ý đơn vị: giờ, tiền, ngày hoặc số lượng.",
    explanation: `${item.jp} — ${item.vi}`
  }), item.vi, category.items.filter((other) => other.jp !== item.jp).map((other) => other.vi), options.random))).filter(Boolean);
  if (activity.trainerMode === "dialogue") return DIALOGUE_SCENARIOS.flatMap((scenario) => scenario.lines.flatMap((line, index) => {
    if (!Array.isArray(line.choices) || !Number.isInteger(line.correct) || !clean(line.vi)) return [];
    const heard = scenario.lines.slice(0, index).map((turn) => turn.jp).join("\n");
    return [choice(card(activity, `${scenario.id}:${index}`, {
      prompt: `Đáp lại với ý: ${line.vi}`,
      context: scenario.situation,
      ...heard ? { audioText: heard } : {},
      hint: "Chọn câu thể hiện đúng ý tiếng Việt trong tình huống này.",
      explanation: `${line.jp} — ${line.vi}`
    }), line.choices[line.correct], line.choices.filter((_, position) => position !== line.correct), options.random)].filter(Boolean);
  }));
  if (activity.trainerMode === "drills" || activity.trainerMode === "comprehension") {
    const items = itemsFor("vocab", { ...activity, sectionId: void 0 }, source, options).filter((item) => KANA.test(clean(item.reading)) && clean(item.meaning));
    const wordTask = activity.trainerMode === "comprehension";
    return items.map((item) => choice(
      card(activity, audioKey(item), {
        itemKey: getQuestionKey(item),
        prompt: wordTask ? "Nghe rồi chọn đúng từ vừa nghe." : "Nghe nhanh rồi chọn nghĩa của từ.",
        audioText: item.reading,
        hint: "Có thể nghe lại khi cần; phân biệt cả từ thay vì đoán theo âm đầu.",
        explanation: `${item.word}（${item.reading}）— ${item.meaning}`
      }),
      wordTask ? item.word : item.meaning,
      items.filter((other) => kana(other.reading) !== kana(item.reading) && !overlap(other.meaning, item.meaning)).map((other) => wordTask ? other.word : other.meaning),
      options.random
    )).filter(Boolean);
  }
  return null;
}
function reading(activity, source, options) {
  var _a, _b;
  const passages = array((_a = source.reading) != null ? _a : readingData.passages).filter((passage) => activity.lessonId == null || same(passage.id, activity.lessonId));
  if (activity.trainerMode === "texts") return passages.filter((passage) => clean(passage.bodyJa) && clean(passage.bodyVi)).map((passage) => ({
    ...card(activity, passage.id, {
      prompt: passage.bodyJa,
      hint: "Đọc toàn bài rồi tự kể lại ý chính trước khi mở bản dịch.",
      explanation: passage.bodyVi,
      revealText: passage.bodyVi
    }),
    kind: "recall",
    choices: ["Chưa nhớ", "Đã nhớ"],
    correctIndex: 1
  }));
  if (activity.trainerMode === "sentences") {
    const sentences = passages.flatMap((passage) => {
      const japanese = clean(passage.bodyJa).split(/(?<=[。！？])\s*/).filter(Boolean);
      const vietnamese = clean(passage.bodyVi).split(/(?<=[.!?])\s+/).filter(Boolean);
      return japanese.length === vietnamese.length ? japanese.map((text, index) => ({
        id: `${passage.id}:${index}`,
        text,
        vi: vietnamese[index]
      })) : [];
    });
    return sentences.map((sentence) => choice(card(activity, sentence.id, {
      prompt: `Chọn cách hiểu đúng:
${sentence.text}`,
      hint: "Tìm chủ thể, hành động và các mốc thời gian trong câu.",
      explanation: sentence.vi
    }), sentence.vi, sentences.filter((other) => other.text !== sentence.text && !overlap(other.vi, sentence.vi)).map((other) => other.vi), options.random)).filter(Boolean);
  }
  if (activity.trainerMode === "context") return passageCloze(
    activity,
    itemsFor("vocab", { ...activity, sectionId: void 0 }, source, options),
    source
  );
  if (activity.trainerMode === "passages") return buildGodotLearningQuestions("reading", {
    reading: (_b = source.reading) != null ? _b : EXTENDED_PASSAGES
  }, { lessonId: activity.lessonId, limit: Infinity }).map((question) => ({
    ...question,
    id: idFor(activity, question.id),
    contentKeys: [idFor(activity, question.id)],
    kind: "choice"
  }));
  return null;
}
function buildNativeCoreDeck(activity, source = {}, options = {}) {
  var _a, _b, _c;
  if (isN5Only()) {
    if (!isN5StudyActivityAvailable(activity)) return [];
    source = getN5PracticeSource(source);
    options = getN5PracticeOptions(options);
  }
  if (!(activity == null ? void 0 : activity.trainerMode)) return null;
  const config = { ...options, random: (_a = options.random) != null ? _a : Math.random };
  const { trainerId } = activity;
  let pool = null;
  if (trainerId === "vocab-dojo") pool = vocabulary(activity, source, config);
  if (trainerId === "kanji-academy") pool = kanjiDeck(activity, source, config);
  if (trainerId === "grammar-arena") pool = activity.trainerMode === "particles" ? null : grammarDeck(activity, source, config);
  if (trainerId === "particle-dojo") {
    if (!["fill", "fill-blank", "fill-drop", "input", "sentence-build", "cascade"].includes(activity.trainerMode)) return null;
    pool = particles(activity, source, config);
  }
  if (trainerId === "listening-lab") pool = listening(activity, source, config);
  if (trainerId === "reading-room") pool = reading(activity, source, config);
  if (pool === null) return null;
  const seen = /* @__PURE__ */ new Set();
  const unique = pool.filter((question) => question && !seen.has(question.id) && seen.add(question.id));
  const recent = new Set(array(options.recentKeys));
  const errors = (_c = (_b = options.learning) == null ? void 0 : _b.mistakes) != null ? _c : {};
  const priority = (question) => {
    var _a2;
    return puzzleMistakePriority(errors, puzzleMistakeKey(errors, (_a2 = question.itemKey) != null ? _a2 : question.id));
  };
  return shuffle(unique, config.random).sort((left, right) => priority(right) - priority(left) || Number(recent.has(left.id) || recent.has(left.itemKey)) - Number(recent.has(right.id) || recent.has(right.itemKey))).slice(0, Number.isFinite(options.limit) ? Math.max(0, Math.floor(options.limit)) : 8);
}
export {
  buildNativeCoreDeck
};
