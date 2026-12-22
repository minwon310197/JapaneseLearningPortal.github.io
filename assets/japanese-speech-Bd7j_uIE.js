import { a1 as preferStandaloneReading } from "./index-DEW45Ugt.js";
import { h as hasQuestionBlank } from "./presentation-D6A6N779.js";
import { g as getJapaneseHiragana } from "./japanese-learning-support-CrB5yaJG.js";
const numerals = new Map([..."一二三四五六七八九十"].map((char, index) => [char, ["いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう", "じゅう"][index]]));
function standaloneJapaneseReading(item = {}) {
  var _a, _b;
  const numeral = numerals.get(item.kanji || item.character);
  if (numeral) return numeral;
  const pick = preferStandaloneReading({
    on: item.on || item.onyomi || ((_a = item.onReadings) == null ? void 0 : _a.join("、")),
    kun: item.kun || item.kunyomi || ((_b = item.kunReadings) == null ? void 0 : _b.join("、"))
  });
  return pick ? getJapaneseHiragana(pick.base) || pick.base : "";
}
function contextualJapaneseSpeech(text, item = {}) {
  item = item || {};
  const source = typeof text === "string" ? text : "";
  const authored = [item.word, item.japanese, item.kanji, item.character, item.question, item.sentence, item.jp, item.ja, item.text].filter((value) => typeof value === "string" && value.trim());
  if (hasQuestionBlank(source) || authored.length && authored[0] !== source) return source;
  const kanji = item.kanji || item.character;
  if (kanji === source) {
    const standalone = standaloneJapaneseReading(item);
    if (standalone) return standalone;
  }
  const reading = String(item.hiragana || item.reading || item.kana || "").split(/[/／]/u)[0].trim();
  const romaji = String(item.romaji || "").split(/[/／]/u)[0].trim();
  return getJapaneseHiragana(source, reading, romaji) || source;
}
export {
  contextualJapaneseSpeech as c,
  standaloneJapaneseReading as s
};
