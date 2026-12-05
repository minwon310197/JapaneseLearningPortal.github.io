const VERB_FORMS = [
  { id: "masu", label: "ます形", desc: "Thể lịch sự" },
  { id: "te", label: "て形", desc: "Thể て" },
  { id: "ta", label: "た形", desc: "Thể quá khứ" },
  { id: "tara", label: "たら形", desc: "Điều kiện hoàn thành" },
  { id: "nai", label: "ない形", desc: "Thể phủ định" },
  { id: "tai", label: "たい形", desc: "Mong muốn làm gì" },
  { id: "potential", label: "可能形", desc: "Thể khả năng" },
  { id: "volitional", label: "意向形", desc: "Thể ý chí" },
  { id: "passive", label: "受身形", desc: "Thể bị động" },
  { id: "causative", label: "使役形", desc: "Thể sai khiến" },
  { id: "causative-passive", label: "使役受身形", desc: "Sai khiến + bị động" },
  { id: "conditional", label: "条件形ば", desc: "Thể điều kiện" },
  { id: "imperative", label: "命令形", desc: "Thể mệnh lệnh" }
];
const ADJ_FORMS = [
  { id: "negative", label: "Phủ định", desc: "〜くない / 〜じゃない" },
  { id: "past", label: "Quá khứ", desc: "〜かった / 〜だった" },
  { id: "past-neg", label: "QK phủ định", desc: "〜くなかった / 〜じゃなかった" },
  { id: "te", label: "て形", desc: "〜くて / 〜で" },
  { id: "adverb", label: "Trạng từ", desc: "〜く / 〜に" },
  { id: "noun-mod", label: "Bổ nghĩa DT", desc: "〜い＋N / 〜な＋N" },
  { id: "conditional", label: "Điều kiện", desc: "〜ければ / 〜なら(ば)" }
];
const GODAN_STEMS = {
  "う": { a: "わ", i: "い", e: "え", o: "お" },
  "く": { a: "か", i: "き", e: "け", o: "こ" },
  "ぐ": { a: "が", i: "ぎ", e: "げ", o: "ご" },
  "す": { a: "さ", i: "し", e: "せ", o: "そ" },
  "つ": { a: "た", i: "ち", e: "て", o: "と" },
  "ぬ": { a: "な", i: "に", e: "ね", o: "の" },
  "ぶ": { a: "ば", i: "び", e: "べ", o: "ぼ" },
  "む": { a: "ま", i: "み", e: "め", o: "も" },
  "る": { a: "ら", i: "り", e: "れ", o: "ろ" }
};
const TE_MAP = {
  "う": { te: "って", ta: "った" },
  "つ": { te: "って", ta: "った" },
  "る": { te: "って", ta: "った" },
  "く": { te: "いて", ta: "いた" },
  "ぐ": { te: "いで", ta: "いだ" },
  "す": { te: "して", ta: "した" },
  "ぬ": { te: "んで", ta: "んだ" },
  "ぶ": { te: "んで", ta: "んだ" },
  "む": { te: "んで", ta: "んだ" }
};
const ICHIDAN_SET = /* @__PURE__ */ new Set([
  "たべる",
  "みる",
  "ねる",
  "おきる",
  "あける",
  "しめる",
  "つける",
  "きる",
  "でる",
  "いれる",
  "でかける",
  "おしえる",
  "みせる",
  "あげる",
  "くれる",
  "かりる",
  "おりる",
  "あびる",
  "できる",
  "しらべる",
  "すてる",
  "つかれる",
  "まける",
  "やめる",
  "わすれる",
  "こたえる",
  "つづける",
  "はじめる",
  "おぼえる",
  "かんがえる",
  "むかえる",
  "うまれる",
  "きめる",
  "たすける",
  "にげる",
  "あつめる",
  "ほめる",
  "しんじる",
  "かたづける",
  "きこえる",
  "みえる",
  "ならべる",
  "くらべる",
  "つたえる",
  "おくれる",
  "きえる",
  "うれる",
  "食べる",
  "見る",
  "寝る",
  "起きる",
  "開ける",
  "閉める",
  "着る",
  "出る",
  "入れる",
  "教える",
  "見せる",
  "借りる",
  "降りる",
  "浴びる",
  "出来る",
  "調べる",
  "捨てる",
  "疲れる",
  "負ける",
  "辞める",
  "忘れる",
  "答える",
  "続ける",
  "始める",
  "覚える",
  "考える",
  "迎える",
  "生まれる",
  "決める",
  "助ける",
  "逃げる",
  "集める",
  "褒める",
  "信じる",
  "片付ける",
  "聞こえる",
  "見える",
  "並べる",
  "比べる",
  "伝える",
  "遅れる",
  "消える",
  "売れる"
]);
const GODAN_RU_EXCEPTIONS = /* @__PURE__ */ new Set([
  "はいる",
  "かえる",
  "はしる",
  "のこる",
  "まわる",
  "いる",
  "入る",
  "帰る",
  "走る",
  "残る",
  "回る",
  "要る"
]);
function getPreRuKana(dictForm) {
  if (!dictForm || !dictForm.endsWith("る")) return "";
  for (let i = dictForm.length - 2; i >= 0; i--) {
    const ch = dictForm[i];
    if (/[\u3040-\u309f]/.test(ch)) return ch;
  }
  return "";
}
function getVerbGroup(dictForm) {
  if (!dictForm) return null;
  if (dictForm === "する" || dictForm.endsWith("する")) return 3;
  if (dictForm === "くる" || dictForm === "来る") return 3;
  if (GODAN_RU_EXCEPTIONS.has(dictForm)) return 1;
  if (ICHIDAN_SET.has(dictForm)) return 2;
  const last = dictForm.slice(-1);
  if (last === "る") {
    const prevKana = getPreRuKana(dictForm);
    if (prevKana && "いきしちにひみりえけせてねへめれぎじぢびぴげぜでべぺ".includes(prevKana)) return 2;
    return 1;
  }
  if (GODAN_STEMS[last]) return 1;
  return null;
}
function conjugateVerb(dictForm, form) {
  var _a, _b, _c;
  if (!dictForm || !form) return null;
  const group = getVerbGroup(dictForm);
  if (!group) return null;
  if (dictForm === "する" || dictForm.endsWith("する")) {
    const prefix = dictForm.slice(0, -2);
    const map = {
      masu: prefix + "します",
      te: prefix + "して",
      ta: prefix + "した",
      tara: prefix + "したら",
      nai: prefix + "しない",
      tai: prefix + "したい",
      potential: prefix + "できる",
      volitional: prefix + "しよう",
      passive: prefix + "される",
      causative: prefix + "させる",
      "causative-passive": prefix + "させられる",
      conditional: prefix + "すれば",
      imperative: prefix + "しろ"
    };
    return map[form] || null;
  }
  if (dictForm === "くる" || dictForm === "来る") {
    const map = {
      masu: "きます",
      te: "きて",
      ta: "きた",
      nai: "こない",
      tara: "きたら",
      tai: "きたい",
      potential: "こられる",
      volitional: "こよう",
      passive: "こられる",
      causative: "こさせる",
      "causative-passive": "こさせられる",
      conditional: "くれば",
      imperative: "こい"
    };
    return map[form] || null;
  }
  const stem = dictForm.slice(0, -1);
  const ending = dictForm.slice(-1);
  if (group === 2) {
    const map = {
      masu: stem + "ます",
      te: stem + "て",
      ta: stem + "た",
      nai: stem + "ない",
      tara: stem + "たら",
      tai: stem + "たい",
      potential: stem + "られる",
      volitional: stem + "よう",
      passive: stem + "られる",
      causative: stem + "させる",
      "causative-passive": stem + "させられる",
      conditional: stem + "れば",
      imperative: stem + "ろ"
    };
    return map[form] || null;
  }
  const stems = GODAN_STEMS[ending];
  if (!stems) return null;
  if (dictForm === "いく" || dictForm === "行く") {
    if (form === "te") return stem + "って";
    if (form === "ta") return stem + "った";
  }
  switch (form) {
    case "masu":
      return stem + stems.i + "ます";
    case "te":
      return stem + (((_a = TE_MAP[ending]) == null ? void 0 : _a.te) || "");
    case "ta":
      return stem + (((_b = TE_MAP[ending]) == null ? void 0 : _b.ta) || "");
    case "tara": {
      const ta = dictForm === "いく" || dictForm === "行く" ? stem + "った" : stem + (((_c = TE_MAP[ending]) == null ? void 0 : _c.ta) || "");
      return ta ? ta + "ら" : null;
    }
    case "nai":
      return stem + stems.a + "ない";
    case "tai":
      return stem + stems.i + "たい";
    case "potential":
      return stem + stems.e + "る";
    case "volitional":
      return stem + stems.o + "う";
    case "passive":
      return stem + stems.a + "れる";
    case "causative":
      return stem + stems.a + "せる";
    case "causative-passive":
      return stem + stems.a + "せられる";
    case "conditional":
      return stem + stems.e + "ば";
    case "imperative":
      return stem + stems.e;
    default:
      return null;
  }
}
function conjugateIAdj(dictForm, form) {
  if (!dictForm || !dictForm.endsWith("い")) return null;
  const stem = dictForm.slice(0, -1);
  const effectiveStem = dictForm === "いい" || dictForm === "よい" ? "よ" : stem;
  switch (form) {
    case "negative":
      return effectiveStem + "くない";
    case "past":
      return effectiveStem + "かった";
    case "past-neg":
      return effectiveStem + "くなかった";
    case "te":
      return effectiveStem + "くて";
    case "adverb":
      return effectiveStem + "く";
    case "noun-mod":
      return dictForm;
    case "conditional":
      return effectiveStem + "ければ";
    default:
      return null;
  }
}
function conjugateNaAdj(dictForm, form) {
  if (!dictForm) return null;
  switch (form) {
    case "negative":
      return dictForm + "じゃない";
    case "past":
      return dictForm + "だった";
    case "past-neg":
      return dictForm + "じゃなかった";
    case "te":
      return dictForm + "で";
    case "adverb":
      return dictForm + "に";
    case "noun-mod":
      return dictForm + "な";
    case "conditional":
      return dictForm + "なら";
    default:
      return null;
  }
}
function findVerbFormByAnswer(dict, answer) {
  if (!dict || !answer) return null;
  for (const form of VERB_FORMS) {
    if (conjugateVerb(dict, form.id) === answer) return form;
  }
  return null;
}
function findAdjFormByAnswer(item, answer) {
  if (!item || !answer) return null;
  const isI = item.adjType === "い形容詞";
  for (const form of ADJ_FORMS) {
    const v = isI ? conjugateIAdj(item.reading, form.id) : conjugateNaAdj(item.reading, form.id);
    if (v === answer) return form;
  }
  return null;
}
function getVerbPatternTag(dict, group) {
  if (!dict) return null;
  if (group === 3) return "irregular";
  if (group === 2) return "ichidan";
  const ending = dict.slice(-1);
  if (ending === "く") return "ku";
  if (ending === "む") return "mu";
  if (ending === "ぶ") return "bu";
  if (ending === "す") return "su";
  if (ending === "る") return "ru-godan";
  return "other";
}
function conjugateRuAsIchidan(dict, form) {
  if (!dict || !dict.endsWith("る")) return null;
  const stem = dict.slice(0, -1);
  const map = {
    masu: stem + "ます",
    te: stem + "て",
    ta: stem + "た",
    tara: stem + "たら",
    nai: stem + "ない",
    tai: stem + "たい",
    potential: stem + "られる",
    volitional: stem + "よう",
    passive: stem + "られる",
    causative: stem + "させる",
    "causative-passive": stem + "させられる",
    conditional: stem + "れば",
    imperative: stem + "ろ"
  };
  return map[form] || null;
}
function classifyConjugationError(item, selectedAnswer, correctAnswer) {
  if (!item || !selectedAnswer || !correctAnswer) return { type: "generic" };
  if (item._type !== "verb-conjugation") return { type: "unknown" };
  if ((item.reading === "いく" || item.reading === "行く") && item.formId === "te" && selectedAnswer.endsWith("いて")) {
    return { type: "ikku-exception" };
  }
  if (item.formId === "tai") {
    const masu = conjugateVerb(item.dict, "masu");
    if (selectedAnswer.includes("ましたい") || masu && selectedAnswer === `${masu}たい`) {
      return { type: "tai-fake-polite-past" };
    }
  }
  const passiveGuess = item.formId === "potential" && item.group === 1 ? conjugateVerb(item.dict, "passive") : null;
  if (item.formId === "potential" && item.group === 1 && (selectedAnswer === passiveGuess || selectedAnswer.endsWith("られる"))) {
    return { type: "potential-godan-pattern" };
  }
  if (item.formId === "causative-passive" && !selectedAnswer.includes("られ")) {
    return { type: "missing-passive-suffix" };
  }
  if (item.formId === "te" && /い[てだ]$/.test(selectedAnswer) && /いで$/.test(correctAnswer)) {
    return { type: "te-voicing" };
  }
  const mistaken = findVerbFormByAnswer(item.dict, selectedAnswer);
  if (mistaken && mistaken.id !== item.formId) {
    return { type: "similar-form", mistakenForm: mistaken };
  }
  if (item.dict && item.dict.endsWith("る")) {
    const ichidanGuess = conjugateRuAsIchidan(item.dict, item.formId);
    if (item.group === 1 && ichidanGuess && ichidanGuess === selectedAnswer) {
      return { type: "wrong-group", expected: "Nhóm 1", guessed: "Nhóm 2" };
    }
  }
  return { type: "generic" };
}
function getErrorExplanation(item, selectedAnswer, correctAnswer) {
  const err = classifyConjugationError(item, selectedAnswer, correctAnswer);
  if (err.type === "ikku-exception") return "⚠️ 「行く」là ngoại lệ: て形 là 「行って」, không phải 「行いて」.";
  if (err.type === "tai-fake-polite-past") return "⚠️ たい形 không ghép sau 「ました」 hoặc nguyên 「ます」. Hãy lấy ます形, bỏ hẳn 「ます」 để lấy thân động từ, rồi thêm 「たい」.";
  if (err.type === "potential-godan-pattern") return "⚠️ Động từ nhóm 1 chia 可能形 theo mẫu e-stem + る (vd: 飲む→飲める), không dùng られる.";
  if (err.type === "missing-passive-suffix") return "⚠️ 使役受身形 cần cả hai phần: 使役 + 受身 (vd: 書かせられる).";
  if (err.type === "te-voicing") return "⚠️ Với âm cuối ぐ/ぶ/む/ぬ, て形 dùng 〜で (vd: 泳ぐ→泳いで), không phải 〜て.";
  if (err.type === "similar-form" && err.mistakenForm) {
    return `⚠️ Bạn đã chọn đúng cách chia của động từ này nhưng nhầm dạng: đó là ${err.mistakenForm.label}, không phải ${(item == null ? void 0 : item.formLabel) || ""}.`;
  }
  if (err.type === "wrong-group") return `⚠️ Bạn đang chia theo ${err.guessed}. Động từ này thuộc ${err.expected}, cần đổi lại mẫu chia.`;
  return "⚠️ Sai mẫu chia. Hãy kiểm tra lại nhóm động từ, âm cuối và hậu tố của dạng cần chia.";
}
function isLikelyJapaneseText(v) {
  if (!v || typeof v !== "string") return false;
  return /^[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー・〜～々ゝゞぁ-ゖ゛゜]+$/u.test(v);
}
function validateConjugationItem(item) {
  if (!(item == null ? void 0 : item.id) || !(item == null ? void 0 : item.answer) || !(item == null ? void 0 : item.reading) || !(item == null ? void 0 : item.formId)) return false;
  if (!isLikelyJapaneseText(item.answer) || !isLikelyJapaneseText(item.reading)) return false;
  const options = [item.answer, ...item.wrongs || []].filter(Boolean);
  const unique = new Set(options);
  if (unique.size !== options.length) return false;
  if (item._type === "verb-conjugation") {
    const expected = conjugateVerb(item.dict, item.formId);
    if (!expected || expected !== item.answer) return false;
    const validWrongs = (item.wrongs || []).every((w) => {
      if (w === item.answer) return false;
      return Boolean(findVerbFormByAnswer(item.dict, w));
    });
    return validWrongs;
  }
  if (item._type === "adj-conjugation") {
    const expected = item.adjType === "い形容詞" ? conjugateIAdj(item.reading, item.formId) : conjugateNaAdj(item.reading, item.formId);
    if (!expected || expected !== item.answer) return false;
    const validWrongs = (item.wrongs || []).every((w) => {
      if (w === item.answer) return false;
      return Boolean(findAdjFormByAnswer(item, w));
    });
    return validWrongs;
  }
  return false;
}
function maskAnswerForHint(answer) {
  if (!answer) return "";
  if (answer.length <= 2) return `${answer.slice(0, 1)}◯`;
  const head = answer.slice(0, 2);
  const tail = answer.slice(-1);
  return `${head}${"◯".repeat(Math.max(answer.length - 3, 1))}${tail}`;
}
function buildConjugationTable(item) {
  if (!item) return [];
  if (item._type === "verb-conjugation") {
    return VERB_FORMS.map((f) => ({
      label: f.label,
      desc: f.desc,
      value: conjugateVerb(item.dict, f.id)
    })).filter((r) => r.value);
  }
  const isI = item.adjType === "い形容詞";
  return ADJ_FORMS.map((f) => ({
    label: f.label,
    desc: f.desc,
    value: isI ? conjugateIAdj(item.reading, f.id) : conjugateNaAdj(item.reading, f.id)
  })).filter((r) => r.value);
}
export {
  ADJ_FORMS as A,
  VERB_FORMS as V,
  conjugateIAdj as a,
  conjugateNaAdj as b,
  conjugateVerb as c,
  buildConjugationTable as d,
  getErrorExplanation as e,
  classifyConjugationError as f,
  getVerbPatternTag as g,
  isLikelyJapaneseText as i,
  maskAnswerForHint as m,
  validateConjugationItem as v
};
