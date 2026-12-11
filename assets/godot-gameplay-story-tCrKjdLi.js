import { E as EXTENDED_ADVENTURES } from "./story-scenarios-DNrL9fkM.js";
import { B as BOSS_DIFFICULTY_EXT, M as MINI_BOSSES, S as SPECIAL_ATTACKS } from "./boss-encounter-data-BN04GeS7.js";
const ROOMS = [
  "Phòng khách",
  "Phòng ngủ",
  "Bếp",
  "Thư viện",
  "Vườn",
  "Phòng tắm",
  "Phòng chơi",
  "Sân thượng",
  "Phòng ăn",
  "Văn phòng",
  "Phòng khám",
  "Sảnh ga"
];
const STORY_BOSS_CONFIG = Object.freeze({
  "boss-easy": { name: "Slime", hp: 30, damage: 15, options: 3, timeLimit: 0 },
  "boss-normal": { name: "Goblin", hp: 50, damage: 10, options: 4, timeLimit: 0 },
  "boss-hard": { name: "Dragon", hp: 120, damage: 8, options: 4, timeLimit: 35 },
  "boss-nightmare": { name: "Demon King", hp: 200, damage: 5, options: 5, timeLimit: 30 }
});
const clean = (value) => typeof value === "string" ? value.trim() : "";
const norm = (value) => clean(value).normalize("NFKC").toLocaleLowerCase("vi");
const array = (value) => Array.isArray(value) ? value : [];
function shuffled(values, random) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.max(0, Math.min(i, Math.floor(random() * (i + 1))));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function flatten(rows, sectionId) {
  return array(rows).flatMap((row) => {
    var _a, _b;
    if (!row || typeof row !== "object") return [];
    const children = (_a = row.entries) != null ? _a : row.patterns;
    if (Array.isArray(children)) return sectionId == null || String(row.id) === String(sectionId) ? children : [];
    return sectionId == null || String((_b = row.sectionId) != null ? _b : row._section) === String(sectionId) ? [row] : [];
  });
}
function vocabulary(source, options) {
  var _a;
  const rows = flatten(source.vocab, (_a = options.sectionId) != null ? _a : source.sectionId);
  const seen = /* @__PURE__ */ new Set();
  return rows.flatMap((row) => {
    const word = clean(row.word);
    const meaning = clean(row.meaning);
    if (!word || !meaning || seen.has(norm(word))) return [];
    seen.add(norm(word));
    return [{
      id: `story:vocab:${word}`,
      word,
      meaning,
      reading: clean(row.reading),
      example: clean(row.example),
      altMeanings: array(row.altMeanings),
      type: "vocab"
    }];
  });
}
function scopedSource(source, options) {
  var _a, _b;
  const lessonId = (_a = options.lessonId) != null ? _a : source.lessonId;
  if (lessonId == null && !(Number(options.lessonCap) > 0)) return source;
  const start = Math.max(1, Number(options.lessonStart) || 1);
  const cap = Math.min(50, Number(options.lessonCap) || 50);
  const lessons = Object.entries((_b = source.minna) != null ? _b : {}).filter(([id]) => lessonId != null ? String(id) === String(lessonId) : Number(id) >= start && Number(id) <= cap);
  const vocab = lessons.flatMap(([id, lesson]) => flatten(lesson == null ? void 0 : lesson.vocab).map((row) => ({ ...row, sectionId: id })));
  const grammar = lessons.flatMap(([id, lesson]) => {
    var _a2;
    return array((_a2 = lesson == null ? void 0 : lesson.grammarItems) != null ? _a2 : lesson == null ? void 0 : lesson.grammar).map((row) => ({
      ...row,
      sectionId: id,
      content: row.content || (row.purpose ? `**Mục đích sử dụng:** ${row.purpose}` : row.explanation || "")
    }));
  });
  const characters = new Set(vocab.flatMap((row) => [...clean(row.word)]));
  const kanji = flatten(source.kanji).filter((row) => {
    var _a2;
    return characters.has(clean((_a2 = row.kanji) != null ? _a2 : row.character));
  });
  return { ...source, vocab, grammar, kanji };
}
function choicesFor(item, pool, count, random, reverse = false) {
  const label = reverse ? "word" : "meaning";
  const answer = item[label];
  const seen = /* @__PURE__ */ new Set([norm(answer), ...reverse ? [] : array(item.altMeanings).map(norm)]);
  const samePrompt = new Set(pool.filter((row) => norm(row.word) === norm(item.word)).map((row) => norm(row[label])));
  const candidates = [
    ...shuffled(pool.filter((row) => row.type === item.type), random),
    ...shuffled(pool.filter((row) => row.type !== item.type), random)
  ];
  const wrong = [];
  for (const row of candidates) {
    const value = clean(row[label]);
    if (!value || seen.has(norm(value)) || samePrompt.has(norm(value)) || !reverse && array(row.altMeanings).some((alias) => norm(alias) === norm(answer))) continue;
    seen.add(norm(value));
    wrong.push(value);
    if (wrong.length >= count - 1) break;
  }
  const choices = shuffled([answer, ...wrong], random);
  return { ...item, choices, correctIndex: choices.indexOf(answer), answerLabel: answer };
}
function buildStoryGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c, _d, _e, _f;
  source = scopedSource(source, options);
  const random = (_a = options.random) != null ? _a : Math.random;
  const boss = STORY_BOSS_CONFIG[mode];
  const count = options.difficulty === "easy" ? 5 : options.difficulty === "hard" ? 20 : Math.max(4, Math.min(30, Math.floor(Number((_b = options.limit) != null ? _b : options.itemCount) || 10)));
  let pool = shuffled(vocabulary(source, options), random);
  if (boss) {
    const scope = (_c = options.sectionId) != null ? _c : source.sectionId;
    const kanji = flatten(source.kanji, scope).filter((row) => {
      var _a2, _b2;
      return clean((_a2 = row.kanji) != null ? _a2 : row.character) && clean((_b2 = row.meaning) != null ? _b2 : row.title);
    }).map((row) => {
      var _a2, _b2;
      return { word: clean((_a2 = row.kanji) != null ? _a2 : row.character), meaning: clean((_b2 = row.meaning) != null ? _b2 : row.title), type: "kanji" };
    });
    const grammar = flatten(source.grammar, scope).flatMap((row) => {
      const content = clean(row.content);
      const lines = content.split("\n").map((line) => line.replace(/\*\*/g, "").trim());
      const purpose = lines.find((line) => /^(?:Mục đích sử dụng|Giải thích|Cách dùng)[:：]\s*\S/i.test(line));
      const description = (purpose == null ? void 0 : purpose.replace(/^[^:：]+[:：]\s*/, "")) || lines.find((line) => line && !/^[#|]|[:：]$/.test(line));
      const meaning = clean(row.meaning) || clean(row.purpose) || clean(description).slice(0, 50);
      return clean(row.title) && meaning ? [{ word: clean(row.title), meaning, type: "grammar" }] : [];
    });
    pool = shuffled([...pool, ...kanji, ...grammar], random).slice(0, 30);
    const questions2 = pool.map((item) => choicesFor(item, pool, boss.options, random)).filter((item) => item.choices.length >= 2);
    return {
      mode,
      questions: questions2,
      boss: { ...boss, ...BOSS_DIFFICULTY_EXT[mode.slice(5)] },
      specialAttacks: SPECIAL_ATTACKS.map((row) => ({ ...row })),
      miniBosses: MINI_BOSSES.map((row) => ({ ...row })),
      unavailable: pool.length < 4 || questions2.length < 4
    };
  }
  if (mode === "scenarios") {
    const filtered = options.sectionId != null || source.sectionId != null || options.lessonId != null || source.lessonId != null || Number(options.lessonCap) > 0;
    const scenes = EXTENDED_ADVENTURES.map((scene) => {
      const local = scene.vocab.map((row) => ({ ...row, type: "vocab" }));
      const vocab = pool.length >= 4 || filtered ? pool : local;
      const thematic = shuffled(vocab.filter((row) => scene.keywords.some((keyword) => row.word.includes(keyword) || clean(row.example).includes(keyword))), random);
      const rest = shuffled(vocab.filter((row) => !thematic.includes(row)), random);
      const scenePool = [...thematic, ...rest];
      const make = (branch) => {
        var _a2, _b2, _c2, _d2;
        const keywords = (_d2 = (_c2 = (_b2 = (_a2 = scene.steps[1]) == null ? void 0 : _a2.branchChoice) == null ? void 0 : _b2[`opt${branch}`]) == null ? void 0 : _c2.vocabKeywords) != null ? _d2 : [];
        const preferred = scenePool.filter((row) => keywords.some((keyword) => row.word.includes(keyword)));
        const branchPool = [...preferred, ...scenePool.filter((row) => !preferred.includes(row))];
        return scene.steps.slice(0, Math.min(scene.steps.length, scenePool.length)).map((step, index) => {
          var _a3, _b3, _c3, _d3, _e2;
          const item = index === 0 ? scenePool[0] : (_a3 = branchPool[index - 1]) != null ? _a3 : scenePool[index];
          if (!item) return null;
          return {
            ...choicesFor(item, scenePool, 4, random, true),
            situation: (_c3 = (_b3 = step[`branch${branch}`]) == null ? void 0 : _b3.situation) != null ? _c3 : step.situation,
            prompt: (_e2 = (_d3 = step[`branch${branch}`]) == null ? void 0 : _d3.situation) != null ? _e2 : step.situation,
            hint: item.meaning
          };
        }).filter(Boolean);
      };
      return {
        id: scene.id,
        theme: scene.theme,
        intro: scene.intro,
        branchChoice: scene.steps[1].branchChoice,
        questions: make(""),
        branches: { A: make("A"), B: make("B") }
      };
    }).filter((scene) => scene.questions.length >= 4);
    return { mode, scenes, sceneId: (_f = (_e = options.sceneId) != null ? _e : (_d = scenes[0]) == null ? void 0 : _d.id) != null ? _f : "", unavailable: !scenes.length };
  }
  pool = pool.slice(0, mode === "palace" ? 12 : count);
  const questions = pool.map((item, index) => {
    var _a2;
    return { ...choicesFor(item, pool, 4, random), room: (_a2 = ROOMS[index]) != null ? _a2 : "" };
  });
  return { mode, questions, unavailable: !["palace", "adventures"].includes(mode) || questions.length < 4 };
}
export {
  STORY_BOSS_CONFIG,
  buildStoryGameConfig
};
