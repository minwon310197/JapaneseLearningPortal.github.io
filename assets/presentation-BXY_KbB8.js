import { a2 as kanaToRomaji } from "./index-siB6LMjd.js";
const JAPANESE_RE = /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/;
const KANJI_RE = /[\u3400-\u9fff]+/g;
const BLANK_SOURCE = "(?:＿{2,}|_{2,}|\\{\\d+\\}|★)";
const BLANK_RE = new RegExp(BLANK_SOURCE, "g");
const BLANK_TEST_RE = new RegExp(BLANK_SOURCE);
const BLANK_SENTINEL = "N4BLANKTOKEN";
function list(values) {
  return [...new Set((Array.isArray(values) ? values : [values]).flat(Infinity).map((value) => String(value || "").trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
}
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function hasJapaneseText(text) {
  return JAPANESE_RE.test(String(text || ""));
}
function hasQuestionBlank(text) {
  return BLANK_TEST_RE.test(String(text || ""));
}
function maskLearningSecrets(text, secrets, replacement = "___") {
  let output = String(text || "");
  for (const secret of list(secrets)) {
    output = output.replace(new RegExp(escapeRegExp(secret), "gi"), replacement);
  }
  return output;
}
function romajiSecrets(secrets) {
  return list(secrets).flatMap((secret) => {
    const converted = hasJapaneseText(secret) ? kanaToRomaji(secret) : secret;
    return converted && converted !== secret ? [secret, converted] : [secret];
  });
}
function safeQuestionRomaji({
  text = "",
  reading = "",
  romaji = "",
  secrets = [],
  fallback = "___"
} = {}) {
  let source = String(romaji || reading || text || "");
  if (!source) return "";
  source = source.replace(BLANK_RE, BLANK_SENTINEL);
  source = maskLearningSecrets(source, secrets, BLANK_SENTINEL);
  let output = hasJapaneseText(source) ? kanaToRomaji(source) : source;
  output = maskLearningSecrets(output, romajiSecrets(secrets), BLANK_SENTINEL);
  output = output.replace(KANJI_RE, BLANK_SENTINEL);
  output = output.replace(new RegExp(BLANK_SENTINEL, "g"), " ___ ");
  output = output.replace(/\s+/g, " ").replace(/(?:\s*___\s*)+/g, " ___ ").trim();
  return output || fallback;
}
function safeQuestionTts({ text = "", secrets = [] } = {}) {
  let output = String(text || "").replace(BLANK_RE, "、");
  output = maskLearningSecrets(output, secrets, "、");
  return output.replace(/(?:\s*、\s*)+/g, "、").replace(/^[、\s]+|[、\s]+$/g, "").trim();
}
function createAnswerPresentation({ label = "", reading = "", romaji = "", ttsText = "" } = {}) {
  const text = String(label || "");
  const isJapanese = hasJapaneseText(text);
  const readingText = String(romaji || reading || "");
  const displayRomaji = isJapanese ? safeQuestionRomaji({ text, reading: readingText }) : "";
  const spoken = String(ttsText || (hasJapaneseText(reading) ? reading : text));
  return {
    romaji: displayRomaji,
    ttsText: spoken,
    lang: hasJapaneseText(spoken) || isJapanese ? "ja" : "vi"
  };
}
export {
  safeQuestionTts as a,
  hasQuestionBlank as b,
  createAnswerPresentation as c,
  hasJapaneseText as h,
  safeQuestionRomaji as s
};
