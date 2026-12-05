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
  godotDictationTurns as g,
  hasGodotListeningDictation as h
};
