import { P as PARTICLE_QUESTIONS } from "./particle-questions-CMIqOCrj.js";
const MODES = /* @__PURE__ */ new Set(["fill-drop", "quick-pick", "cascade", "sentence-build"]);
const PARTICLES = ["ながら", "ので", "のに", "から", "まで", "より", "は", "が", "を", "に", "で", "と", "の", "へ", "も"];
function buildParticleGameConfig(mode, source = {}, options = {}) {
  var _a, _b, _c;
  if (!MODES.has(mode)) return null;
  const questions = [...PARTICLE_QUESTIONS];
  const seen = new Set(questions.map((question) => question.sentence));
  let remainingItems = 80;
  for (const [id, lesson] of Object.entries((_a = source.minna) != null ? _a : {})) {
    if (options.lessonId != null && String(options.lessonId) !== id) continue;
    if (Number(id) < (Number(options.lessonStart) || 1) || Number(id) > (Number(options.lessonCap) || 50)) continue;
    for (const grammar of (_b = lesson == null ? void 0 : lesson.grammarItems) != null ? _b : []) {
      if (remainingItems-- <= 0) break;
      for (const example of (_c = grammar.examples) != null ? _c : []) {
        const jp = typeof example.jp === "string" ? example.jp : "";
        if (!example.vi) continue;
        const answer = PARTICLES.find((value) => jp.indexOf(value) > 0 && jp.indexOf(value) + value.length < jp.length);
        if (!answer) continue;
        const sentence = jp.replace(answer, "＿＿");
        if (seen.has(sentence)) continue;
        seen.add(sentence);
        questions.push({
          id: `dyn-${questions.length}`,
          sentence,
          answer,
          distractors: PARTICLES.filter((value) => value !== answer),
          vi: example.vi,
          grammar: grammar.title || "",
          level: "intermediate"
        });
      }
    }
    if (remainingItems <= 0) break;
  }
  return {
    questions,
    difficulty: ["easy", "hard"].includes(options.difficulty) ? options.difficulty : "normal",
    count: Math.min(50, Math.max(1, Math.floor(Number(options.itemCount) || 15)))
  };
}
export {
  buildParticleGameConfig
};
