import { m as makeJapaneseSupport } from "./godot-learning-CGxoHmoS.js";
import { ag as AJL_ANIME_QUOTES, af as AJL_IZAKAYA_MENU, ae as AJL_SUSHI_TYPES, a0 as kanaToRomaji } from "./index-BmHm0vGk.js";
import { K as KANJI_CONTEXT_READINGS } from "./kanji-context-readings-Cw9fphx2.js";
import "./japanese-learning-support-Bnn86aac.js";
import "./keys-BqQpRhIm.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-D18u9Vg3.js";
const QUOTE_READINGS = {
  "おれは海賊王になる！": "おれはかいぞくおうになる！",
  "だってばよ！": "だってばよ！",
  "真実はいつもひとつ！": "しんじつはいつもひとつ！",
  "お前はもう死んでいる": "おまえはもうしんでいる",
  "なんでもは知らないわよ、知ってることだけ": "なんでもはしらないわよ、しってることだけ",
  "逃げちゃだめだ": "にげちゃだめだ",
  "人は誰かに必要とされた時に強くなれる": "ひとはだれかにひつようとされたときにつよくなれる",
  "あきらめたらそこで試合終了ですよ": "あきらめたらそこでしあいしゅうりょうですよ",
  "私の名前はキラです": "わたしのなまえはきらです",
  "この世界は残酷だ。そして美しい": "このせかいはざんこくだ。そしてうつくしい",
  "等価交換だ": "とうかこうかんだ",
  "月がきれいですね": "つきがきれいですね",
  "俺の屍を超えてゆけ": "おれのしかばねをこえてゆけ",
  "さすがお兄様です": "さすがおにいさまです"
};
const text = (value) => typeof value === "string" ? value.trim() : "";
function adventureRomajiVariants(raw) {
  let base = text(raw).toLowerCase().replace(/\s/g, "");
  const vowels = { "ā": "aa", "â": "aa", "ī": "ii", "î": "ii", "ū": "uu", "û": "uu", "ē": "ee", "ê": "ee", "ō": "oo", "ô": "oo" };
  base = [...base].map((char) => vowels[char] || char).join("");
  const candidates = /* @__PURE__ */ new Set([base]);
  const add = (value) => {
    const cleaned = value.replace(/[^a-z0-9-]/g, "");
    if (cleaned) candidates.add(cleaned);
    if (cleaned.replaceAll("-", "")) candidates.add(cleaned.replaceAll("-", ""));
  };
  for (const value of [...candidates]) {
    let expanded = value;
    for (const vowel of ["a", "i", "u", "e", "o"]) expanded = expanded.replaceAll(`${vowel}-`, vowel.repeat(2));
    add(expanded);
  }
  for (const value of [...candidates]) {
    for (const [from, alternatives] of Object.entries({ ii: ["ee", "i"], ee: ["ii", "e"], oo: ["ou", "o"], ou: ["oo", "o"], uu: ["u"], aa: ["a"] })) {
      if (value.includes(from)) for (const alternative of alternatives) add(value.replaceAll(from, alternative));
    }
  }
  for (const value of [...candidates]) {
    for (const [left, right] of [["shi", "si"], ["chi", "ti"], ["tsu", "tu"], ["ji", "zi"], ["fu", "hu"]]) {
      if (value.includes(left)) add(value.replaceAll(left, right));
      if (value.includes(right)) add(value.replaceAll(right, left));
    }
    if (value.includes("wo")) add(value.replaceAll("wo", "o"));
    if (value.endsWith("n") && !value.endsWith("nn")) add(`${value}n`);
  }
  return [...candidates].map((value) => value.replace(/[^a-z0-9-]/g, "")).filter(Boolean);
}
function wordsFrom(source) {
  const rows = Array.isArray(source) ? source : (source == null ? void 0 : source.items) || (source == null ? void 0 : source.vocab) || [];
  return rows.flatMap((row) => (row == null ? void 0 : row.entries) || [row]).flatMap((item, index) => {
    if (!item || typeof item !== "object") return [];
    const reading = text(item.romaji || item.reading || item.hiragana || item.kana);
    const romaji = (/[ぁ-ヺ]/u.test(reading) ? kanaToRomaji(reading) : reading).toLowerCase().replace(/\s/g, "");
    const variants = adventureRomajiVariants(romaji);
    const jp = text(item.word || item.kanji || item.hiragana || item.jp || item.kana);
    if (!jp || !variants.length) return [];
    return [{
      id: String(item.id || `ninja:${index}:${jp}`),
      jp,
      romaji,
      primary_romaji: romaji.replaceAll("-", ""),
      variants,
      meaning: text(item.meaning || item.vi || item.en),
      answerSupport: makeJapaneseSupport(jp, source, { reading: item.reading || item.hiragana || item.kana, romaji, translation: text(item.meaning || item.vi || item.en) })
    }];
  });
}
function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.max(0, Math.min(index, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function combatQuestions(mode, source, options) {
  var _a;
  const random = options.random || Math.random;
  const rows = Array.isArray(source) ? source : (source == null ? void 0 : source.items) || (source == null ? void 0 : source[mode === "kanji-battle" ? "kanji" : "vocab"]) || [];
  const pool = rows.flatMap((row) => (row == null ? void 0 : row.entries) || [row]).filter((row) => row && typeof row === "object");
  const character = (item) => text(item.kanji || item.character || item.word);
  const reading = (item) => {
    var _a2, _b;
    return text(KANJI_CONTEXT_READINGS[character(item)] || item.reading || ((_a2 = item.kunReadings) == null ? void 0 : _a2[0]) || ((_b = item.onReadings) == null ? void 0 : _b[0]));
  };
  const meaning = (item) => text(item.meaning || item.vi);
  if (mode === "arena-blitz" && pool.filter((item) => character(item) && meaning(item)).length < 4) return [];
  const compounds = (item) => Array.isArray(item.compounds) ? item.compounds : text(item.compounds).split(/,\s*/).map((value) => {
    var _a2, _b, _c;
    return {
      compound: ((_a2 = value.match(/^([^\s(]+)/)) == null ? void 0 : _a2[1]) || "",
      reading: ((_c = (_b = value.match(/\(([^)\/]+)/)) == null ? void 0 : _b[1]) == null ? void 0 : _c.trim()) || ""
    };
  });
  const questions = [];
  for (const item of shuffle(pool, random)) {
    const char = character(item);
    if (!char || !meaning(item)) continue;
    let prompt = char;
    let context = "Chọn nghĩa của từ để tấn công.";
    let answer = meaning(item);
    let distractors = pool.map(meaning);
    let audio = char;
    let reviewReading = reading(item);
    let reviewMeaning = meaning(item);
    if (mode === "kanji-battle") {
      const example = (_a = item.examples) == null ? void 0 : _a[0];
      const legacy = text(item.example).split(" / ");
      const sentence = text((example == null ? void 0 : example.ja) || (example == null ? void 0 : example.jp) || legacy[0]).replaceAll("**", "");
      const compound = compounds(item).find((row) => row.compound && row.reading && sentence.includes(row.compound));
      const target = (compound == null ? void 0 : compound.compound) || char;
      const targetReading = text(compound == null ? void 0 : compound.reading) || reading(item);
      const isReading = random() < 0.5;
      audio = target;
      reviewReading = targetReading;
      if (target !== char) reviewMeaning = text((compound == null ? void 0 : compound.meaning) || (compound == null ? void 0 : compound.vi));
      if (targetReading && sentence.includes(target)) {
        if (isReading) {
          context = `Chọn cách đọc của từ「${target}」trong câu.`;
          prompt = sentence.replace(target, `「${target}」`);
          answer = targetReading;
          distractors = pool.map(reading);
        } else {
          context = "Chọn chữ Hán thích hợp của từ trong「 」.";
          prompt = sentence.replace(target, `「${targetReading}」`);
          answer = target;
          distractors = pool.map((other) => {
            var _a2;
            return compound ? ((_a2 = compounds(other)[0]) == null ? void 0 : _a2.compound) || character(other) : character(other);
          });
        }
      } else if (isReading && reading(item)) {
        context = "Chọn cách đọc đúng của chữ Hán.";
        answer = reading(item);
        distractors = pool.map(reading);
      } else {
        context = "Chọn nghĩa đúng của chữ Hán.";
      }
    }
    const wrong = shuffle([...new Set(distractors.map(text).filter((value) => value && value !== answer))], random).slice(0, 3);
    if (wrong.length < 1 || !answer) continue;
    const choices = shuffle([answer, ...wrong], random);
    questions.push({
      id: String(item.key || item.id || `${mode}:${char}`),
      prompt,
      context,
      choices,
      correct_index: choices.indexOf(answer),
      audio_text: audio,
      answerSupport: makeJapaneseSupport(audio, source, { reading: reviewReading, translation: reviewMeaning }),
      reading: mode === "arena-blitz" ? text(item.reading) : "",
      explanation: `${audio} — ${answer}`
    });
    if (questions.length >= (mode === "kanji-battle" ? 1e3 : 25)) break;
  }
  return questions;
}
function buildAdventureGameConfig(mode, source, options = {}) {
  const state = options.learningState || options;
  const skills = state.unlockedSkills || state.skills || [];
  const hasSkill = (skill) => typeof state.hasSkill === "function" ? state.hasSkill(skill) : Array.isArray(skills) ? skills.includes(skill) : Boolean(skills[skill]);
  if (mode === "kanji-battle" || mode === "arena-blitz") {
    const pool = combatQuestions(mode, source, options);
    const roundSize = mode === "kanji-battle" ? 5 : 25;
    return {
      questions: pool.slice(0, roundSize),
      question_pool: pool,
      round_size: roundSize,
      can_revive: mode === "kanji-battle" && hasSkill("skill_isekai")
    };
  }
  if (mode === "anime-quotes") {
    const random = options.random || Math.random;
    const quotes = AJL_ANIME_QUOTES.filter((quote) => quote.meaning !== quote.romaji);
    const pool = shuffle(quotes, random).map((quote, index) => {
      const wrong = shuffle([...new Set(quotes.map((row) => row.meaning))].filter((value) => value !== quote.meaning), random).slice(0, 3);
      const choices = shuffle([quote.meaning, ...wrong], random);
      return {
        id: `quote:${index}:${quote.jp}`,
        prompt: `“${quote.romaji}”
${quote.jp}`,
        context: `${quote.anime} · Câu này nghĩa là gì?`,
        choices,
        correct_index: choices.indexOf(quote.meaning),
        audio_text: quote.jp,
        reading: "",
        answerReading: QUOTE_READINGS[quote.jp],
        answerRomaji: quote.romaji,
        answerTranslation: quote.meaning,
        explanation: `${quote.jp}
${quote.meaning} (${quote.anime})`
      };
    });
    return { questions: pool.slice(0, 10), question_pool: pool, round_size: 10 };
  }
  if (mode === "ninja-typing") return {
    words: wordsFrom(source),
    difficulty: ["easy", "normal", "hard"].includes(options.difficulty) ? options.difficulty : "easy",
    start_lives: hasSkill("skill_ninja") ? 4 : 3
  };
  if (mode === "world-boss") return {
    boss_max_hp: 1e5,
    attack_cooldown: 0.5,
    party_interval: 2,
    equipped_weapon: text(state.equippedWeapon),
    equipped_armor: text(state.equippedArmor),
    lifetime_damage: Math.max(0, Number(state.bossDamage) || 0)
  };
  if (mode === "izakaya" || mode === "sushi-chef") return {
    session_seconds: mode === "izakaya" ? hasSkill("skill_chef") ? 75 : 60 : 30,
    menu: (mode === "izakaya" ? AJL_IZAKAYA_MENU : AJL_SUSHI_TYPES).map((item) => ({
      id: item.id,
      jp: item.jp,
      name: item.name || item.meaning,
      icon: item.icon,
      romaji: item.romaji,
      points: item.score || 10,
      support: makeJapaneseSupport(item.jp, source, { romaji: item.romaji, translation: false }),
      answerSupport: makeJapaneseSupport(item.jp, source, { romaji: item.romaji, translation: item.name || item.meaning })
    }))
  };
  return null;
}
export {
  adventureRomajiVariants,
  buildAdventureGameConfig
};
