function normalizeDictationText(value) {
  return String(value || "").normalize("NFKC").trim().replace(/\s+/gu, "").replace(/[ァ-ヶ]/gu, (char) => String.fromCodePoint(char.codePointAt(0) - 96));
}
function sourceDictationReadings(item) {
  return [item == null ? void 0 : item.reading, ...Array.isArray(item == null ? void 0 : item.kunReadings) ? item.kunReadings : [], ...Array.isArray(item == null ? void 0 : item.onReadings) ? item.onReadings : []].flatMap((value) => String(value || "").replace(/\([^)]*\)/g, "").split(/[、,，/]/u)).map((value) => value.trim().replace(/\./g, "")).filter((value) => /[ぁ-ゖァ-ヶーｦ-ﾟ]/u.test(value));
}
function assessDictation(input, item) {
  const typed = normalizeDictationText(input);
  if (!typed) return false;
  return [item == null ? void 0 : item.word, ...sourceDictationReadings(item)].some((value) => value && normalizeDictationText(value) === typed);
}
function godotDictationTurns(script) {
  if (!Array.isArray(script == null ? void 0 : script.turns)) return [];
  return script.turns.flatMap((turn, index) => {
    const text = typeof (turn == null ? void 0 : turn.text) === "string" ? turn.text.trim() : "";
    return text.length >= 5 && text.length <= 36 && /^[ぁ-ゖァ-ヺー]+[ぁ-ゖァ-ヺー 、。？！!?　]*$/u.test(text.normalize("NFKC")) ? [{ text, index }] : [];
  });
}
function hasGodotListeningDictation(script) {
  return godotDictationTurns(script).length > 0;
}
export {
  assessDictation as a,
  godotDictationTurns as g,
  hasGodotListeningDictation as h,
  normalizeDictationText as n,
  sourceDictationReadings as s
};
