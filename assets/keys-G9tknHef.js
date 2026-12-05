function vocabKey(word) {
  if (!word) return "";
  return "v:" + String(word).normalize("NFC");
}
function kanjiKey(ch) {
  if (!ch) return "";
  return "k:" + String(ch).normalize("NFC");
}
function grammarKey(id) {
  if (id == null) return "";
  return "g:" + String(id);
}
function parseKey(key) {
  if (typeof key !== "string" || key.length < 3) return null;
  const m = /^([vkg]):(.+)$/.exec(key);
  if (!m) return null;
  return {
    kind: m[1] === "v" ? "vocab" : m[1] === "k" ? "kanji" : "grammar",
    id: m[2]
  };
}
export {
  grammarKey as g,
  kanjiKey as k,
  parseKey as p,
  vocabKey as v
};
