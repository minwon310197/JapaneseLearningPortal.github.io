import { T as TEAHOUSE_PRACTICE_MODELS } from "./godot-teahouse-bank-DoJ9Kn9h.js";
const PATTERNS = [
  { start: "雨が降っている", ending: "ので、傘を持っていきます", full: "雨が降っているので、傘を持っていきます", pattern: "〜ので", vi: "Vì trời đang mưa nên mang ô đi" },
  { start: "日本語が上手に", ending: "なりたいです", full: "日本語が上手になりたいです", pattern: "〜たい", vi: "Muốn giỏi tiếng Nhật" },
  { start: "明日は早く起き", ending: "なければなりません", full: "明日は早く起きなければなりません", pattern: "〜なければならない", vi: "Ngày mai phải dậy sớm" },
  { start: "友達が来る", ending: "かもしれません", full: "友達が来るかもしれません", pattern: "〜かもしれない", vi: "Có lẽ bạn sẽ đến" },
  { start: "薬を飲んだ", ending: "のに、まだ熱があります", full: "薬を飲んだのに、まだ熱があります", pattern: "〜のに", vi: "Dù đã uống thuốc nhưng vẫn còn sốt" },
  { start: "先生が話している", ending: "あいだ、静かにしてください", full: "先生が話しているあいだ、静かにしてください", pattern: "〜あいだ", vi: "Trong lúc thầy nói, hãy im lặng" },
  { start: "漢字を覚える", ending: "ために、毎日練習します", full: "漢字を覚えるために、毎日練習します", pattern: "〜ために", vi: "Để nhớ chữ Hán, luyện tập mỗi ngày" },
  { start: "食べすぎた", ending: "せいで、お腹が痛いです", full: "食べすぎたせいで、お腹が痛いです", pattern: "〜せいで", vi: "Vì ăn quá nhiều nên đau bụng" },
  { start: "日本に行った", ending: "ことがあります", full: "日本に行ったことがあります", pattern: "〜ことがある", vi: "Đã từng đi Nhật" },
  { start: "映画を見", ending: "ながら、ご飯を食べました", full: "映画を見ながら、ご飯を食べました", pattern: "〜ながら", vi: "Vừa xem phim vừa ăn cơm" },
  { start: "宿題を", ending: "してから、遊びに行きます", full: "宿題をしてから、遊びに行きます", pattern: "〜てから", vi: "Làm bài tập xong rồi đi chơi" },
  { start: "天気が良ければ", ending: "、散歩に行きましょう", full: "天気が良ければ、散歩に行きましょう", pattern: "〜ば", vi: "Nếu thời tiết đẹp thì đi dạo nhé" },
  { start: "電車に乗る", ending: "まえに、切符を買います", full: "電車に乗るまえに、切符を買います", pattern: "〜まえに", vi: "Trước khi lên tàu, mua vé" },
  { start: "部屋を掃除した", ending: "あとで、出かけます", full: "部屋を掃除したあとで、出かけます", pattern: "〜あとで", vi: "Sau khi dọn phòng, sẽ ra ngoài" },
  { start: "母に料理の作り方を", ending: "教えてもらいました", full: "母に料理の作り方を教えてもらいました", pattern: "〜てもらう", vi: "Được mẹ dạy cách nấu ăn" },
  { start: "あの店のケーキは", ending: "食べたことがありますか", full: "あの店のケーキは食べたことがありますか", pattern: "〜ことがある", vi: "Bạn đã bao giờ ăn bánh ở quán đó chưa?" },
  { start: "忙しくても", ending: "、日本語の勉強を続けます", full: "忙しくても、日本語の勉強を続けます", pattern: "〜ても", vi: "Dù bận cũng tiếp tục học tiếng Nhật" },
  { start: "彼は日本人の", ending: "ように日本語を話します", full: "彼は日本人のように日本語を話します", pattern: "〜ように", vi: "Anh ấy nói tiếng Nhật như người Nhật" },
  { start: "この本は読み", ending: "やすいです", full: "この本は読みやすいです", pattern: "〜やすい", vi: "Cuốn sách này dễ đọc" },
  { start: "あの漢字は覚え", ending: "にくいです", full: "あの漢字は覚えにくいです", pattern: "〜にくい", vi: "Chữ Hán đó khó nhớ" },
  { start: "窓を開けて", ending: "もいいですか", full: "窓を開けてもいいですか", pattern: "〜てもいい", vi: "Mở cửa sổ được không?" },
  { start: "ここで写真を撮って", ending: "はいけません", full: "ここで写真を撮ってはいけません", pattern: "〜てはいけない", vi: "Không được chụp ảnh ở đây" },
  { start: "毎日運動する", ending: "ようにしています", full: "毎日運動するようにしています", pattern: "〜ようにする", vi: "Tôi cố gắng tập thể dục mỗi ngày" },
  { start: "子供が一人で行ける", ending: "ようになりました", full: "子供が一人で行けるようになりました", pattern: "〜ようになる", vi: "Trẻ đã có thể tự đi một mình" }
];
const TRANSFORMS = [
  // Plain → Polite (丁寧語)
  { source: "食べる", target: "食べます", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Ăn" },
  { source: "飲む", target: "飲みます", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Uống" },
  { source: "行く", target: "行きます", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Đi" },
  { source: "読む", target: "読みます", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Đọc" },
  { source: "書く", target: "書きます", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Viết" },
  { source: "話す", target: "話します", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Nói" },
  { source: "買う", target: "買います", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Mua" },
  // Affirmative → Negative
  { source: "食べます", target: "食べません", type: "affirm→neg", hint: "Đổi sang thể phủ định", meaning: "Ăn" },
  { source: "行きます", target: "行きません", type: "affirm→neg", hint: "Đổi sang thể phủ định", meaning: "Đi" },
  { source: "飲みます", target: "飲みません", type: "affirm→neg", hint: "Đổi sang thể phủ định", meaning: "Uống" },
  { source: "高い", target: "高くない", type: "affirm→neg", hint: "い形 phủ định: bỏ い → くない", meaning: "Đắt/Cao" },
  { source: "きれいです", target: "きれいじゃありません", type: "affirm→neg", hint: "な形 phủ định: じゃありません", meaning: "Đẹp" },
  { source: "静かです", target: "静かじゃありません", type: "affirm→neg", hint: "な形 phủ định: じゃありません", meaning: "Yên tĩnh" },
  // Present → Past
  { source: "食べます", target: "食べました", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Ăn" },
  { source: "行きます", target: "行きました", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Đi" },
  { source: "飲みます", target: "飲みました", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Uống" },
  { source: "高いです", target: "高かったです", type: "present→past", hint: "い形 quá khứ: い → かった", meaning: "Đắt/Cao" },
  { source: "きれいです", target: "きれいでした", type: "present→past", hint: "な形 quá khứ: です → でした", meaning: "Đẹp" },
  { source: "書きます", target: "書きました", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Viết" },
  // Dict → Te-form
  { source: "食べる", target: "食べて", type: "dict→te", hint: "Đổi sang thể て", meaning: "Ăn" },
  { source: "飲む", target: "飲んで", type: "dict→te", hint: "む → んで", meaning: "Uống" },
  { source: "行く", target: "行って", type: "dict→te", hint: "く → って (ngoại lệ)", meaning: "Đi" },
  { source: "読む", target: "読んで", type: "dict→te", hint: "む → んで", meaning: "Đọc" },
  { source: "書く", target: "書いて", type: "dict→te", hint: "く → いて", meaning: "Viết" },
  { source: "話す", target: "話して", type: "dict→te", hint: "す → して", meaning: "Nói" },
  { source: "待つ", target: "待って", type: "dict→te", hint: "つ → って", meaning: "Chờ" },
  { source: "死ぬ", target: "死んで", type: "dict→te", hint: "ぬ → んで", meaning: "Chết" },
  { source: "遊ぶ", target: "遊んで", type: "dict→te", hint: "ぶ → んで", meaning: "Chơi" },
  // Active → Passive
  { source: "食べる", target: "食べられる", type: "active→passive", hint: "Đổi sang thể bị động (受身形)", meaning: "Ăn" },
  { source: "読む", target: "読まれる", type: "active→passive", hint: "む → まれる", meaning: "Đọc" },
  { source: "書く", target: "書かれる", type: "active→passive", hint: "く → かれる", meaning: "Viết" },
  { source: "話す", target: "話される", type: "active→passive", hint: "す → される", meaning: "Nói" },
  // Dict → Potential
  { source: "食べる", target: "食べられる", type: "dict→potential", hint: "Đổi sang thể khả năng (可能形)", meaning: "Ăn" },
  { source: "読む", target: "読める", type: "dict→potential", hint: "む → める", meaning: "Đọc" },
  { source: "書く", target: "書ける", type: "dict→potential", hint: "く → ける", meaning: "Viết" },
  { source: "話す", target: "話せる", type: "dict→potential", hint: "す → せる", meaning: "Nói" },
  { source: "泳ぐ", target: "泳げる", type: "dict→potential", hint: "ぐ → げる", meaning: "Bơi" },
  // Dict → Tai-form
  { source: "食べる", target: "食べたい", type: "dict→tai", hint: "ます形「食べます」→ bỏ ます → 食べ + たい", meaning: "Ăn" },
  { source: "行く", target: "行きたい", type: "dict→tai", hint: "ます形「行きます」→ bỏ ます → 行き + たい", meaning: "Đi" },
  { source: "書く", target: "書きたい", type: "dict→tai", hint: "ます形「書きます」→ bỏ ます → 書き + たい", meaning: "Viết" },
  { source: "飲む", target: "飲みたい", type: "dict→tai", hint: "ます形「飲みます」→ bỏ ます → 飲み + たい", meaning: "Uống" },
  { source: "勉強する", target: "勉強したい", type: "dict→tai", hint: "ます形「勉強します」→ bỏ ます → 勉強し + たい", meaning: "Học" }
];
const CATEGORIES = [
  { id: "time", label: "🕐 Thời gian", desc: "Chỉ thời điểm, trình tự, khoảng thời gian" },
  { id: "reason", label: "🔍 Lý do", desc: "Chỉ nguyên nhân, lý do" },
  { id: "condition", label: "🔀 Điều kiện", desc: "Chỉ điều kiện, giả định" },
  { id: "purpose", label: "🎯 Mục đích", desc: "Chỉ mục đích, ý định" },
  { id: "contrast", label: "↩️ Đối lập", desc: "Chỉ sự đối lập, tương phản" },
  { id: "compare", label: "📊 So sánh", desc: "Chỉ so sánh mức độ" },
  { id: "ability", label: "💪 Khả năng", desc: "Chỉ khả năng, cho phép" },
  { id: "request", label: "🙏 Nhờ vả / Cho phép", desc: "Chỉ lời nhờ, xin phép, ra lệnh" },
  { id: "change", label: "🔄 Thay đổi", desc: "Chỉ sự thay đổi, trở thành" },
  { id: "experience", label: "⭐ Kinh nghiệm", desc: "Chỉ trải nghiệm, đã từng" },
  { id: "obligation", label: "⚠️ Bắt buộc", desc: "Chỉ nghĩa vụ, phải làm" },
  { id: "other", label: "📌 Khác", desc: "Các mẫu khác" }
];
const CAT_KEYWORDS = [
  { id: "time", kws: ["thời gian", "thời điểm", "trước khi", "sau khi", "trong khi", "từ khi", "khi", "lúc", "trình tự", "khoảng thời", "đồng thời", "suốt"] },
  { id: "reason", kws: ["lý do", "nguyên nhân", "bởi vì", "vì", "do", "vì vậy", "nên"] },
  { id: "condition", kws: ["điều kiện", "giả định", "nếu", "nếu như", "khi nào", "giả sử", "hễ"] },
  { id: "purpose", kws: ["mục đích", "ý định", "để", "nhằm", "để mà", "cố gắng"] },
  { id: "contrast", kws: ["đối lập", "tương phản", "mặc dù", "dù", "nhưng", "tuy nhiên", "trái lại", "ngược lại", "dù vậy", "thế mà", "dẫu"] },
  { id: "compare", kws: ["so sánh", "hơn", "kém hơn", "bằng", "mức độ", "càng", "không bằng"] },
  { id: "ability", kws: ["khả năng", "có thể", "được", "không thể", "có khả năng"] },
  { id: "request", kws: ["nhờ", "xin phép", "ra lệnh", "yêu cầu", "cho phép", "cấm", "mệnh lệnh", "đề nghị", "căn dặn"] },
  { id: "change", kws: ["thay đổi", "trở thành", "trở nên", "biến thành", "trở"] },
  { id: "experience", kws: ["kinh nghiệm", "đã từng", "từng", "đã làm", "trải nghiệm"] },
  { id: "obligation", kws: ["bắt buộc", "nghĩa vụ", "phải", "cần phải", "bắt buộc phải", "không được"] }
];
const text = (value) => typeof value === "string" ? value.trim() : "";
const shuffle = (values, random) => {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
};
const TIMELINES = [
  { title: "Một buổi học: bắt đầu → học → tiếp tục → kết thúc", parts: ["勉強を始めます", "勉強しています", "勉強を続けます", "勉強が終わります"], meanings: ["Bắt đầu học", "Đang học", "Tiếp tục học", "Học xong"] },
  { title: "Nấu cơm: chuẩn bị → nấu → ăn → rửa bát", parts: ["料理の前に、野菜を洗います", "野菜を切ってから、料理します", "料理ができたら、食べます", "食べた後で、お皿を洗います"], meanings: ["Trước khi nấu, rửa rau", "Cắt rau rồi nấu", "Nấu xong thì ăn", "Ăn xong rồi rửa bát"] },
  { title: "Đi tàu: mua vé → lên tàu → đến nơi → xuống tàu", parts: ["乗る前に、切符を買います", "切符を買ってから、電車に乗ります", "電車が駅に着きます", "着いたら、電車を降ります"], meanings: ["Mua vé trước khi lên", "Mua vé xong thì lên", "Tàu đến ga", "Đến nơi thì xuống tàu"] },
  { title: "Buổi sáng: thức dậy → ăn sáng → rời nhà → đến trường", parts: ["朝、起きます", "起きてから、朝ご飯を食べます", "食べた後で、家を出ます", "学校に着きます"], meanings: ["Thức dậy", "Dậy xong ăn sáng", "Ăn xong rời nhà", "Đến trường"] },
  { title: "Mượn sách: xin phép → được đồng ý → mượn → trả", parts: ["本を借りてもいいですか", "はい、いいですよ", "本を借ります", "読んだ後で、本を返します"], meanings: ["Xin phép mượn sách", "Được đồng ý", "Mượn sách", "Đọc xong trả sách"] }
];
const VS = [
  ["熱があります__、学校を休みます。", ["ので", "のに"], 0, "Vì bị sốt, tôi nghỉ học.", "ので chỉ lý do; のに chỉ kết quả trái kỳ vọng."],
  ["毎日練習している__、なかなか上手になりません。", ["のに", "ので"], 0, "Dù luyện mỗi ngày nhưng vẫn chưa giỏi.", "のに diễn tả kết quả trái với kỳ vọng."],
  ["友達が来る__、部屋を掃除しました。", ["前に", "ながら"], 0, "Tôi dọn phòng trước khi bạn đến.", "Động từ thể từ điển + 前に diễn tả việc làm trước một sự kiện."],
  ["試験に合格する__、毎日勉強しています。", ["ために", "のに"], 0, "Tôi học mỗi ngày để đỗ kỳ thi.", "ために nối mục đích với hành động để đạt mục đích ấy."],
  ["彼女は歌__、踊りも上手です。", ["だけでなく", "しか"], 0, "Cô ấy không chỉ hát hay mà còn múa giỏi.", "だけでなく…も = không chỉ…mà còn. しか cần vị ngữ phủ định."],
  ["毎朝六時に起きる__にしています。", ["よう", "ことが"], 0, "Tôi cố gắng dậy lúc sáu giờ mỗi sáng.", "ようにしています diễn tả nỗ lực duy trì thói quen."],
  ["財布を忘れた__、買い物ができませんでした。", ["ので", "のに"], 0, "Vì quên ví nên tôi không mua sắm được.", "Quên ví dẫn đến không mua được: quan hệ nguyên nhân và kết quả."],
  ["薬を飲んだ__、まだ熱があります。", ["のに", "ために"], 0, "Dù uống thuốc nhưng vẫn còn sốt.", "Uống thuốc mà vẫn sốt là kết quả trái kỳ vọng: のに."],
  ["音楽を聞き__、料理をします。", ["ながら", "まえに"], 0, "Tôi vừa nghe nhạc vừa nấu ăn.", "Bỏ ます rồi thêm ながら để nối hai hành động đồng thời."],
  ["この本は漢字が少なくて、読み__です。", ["やすい", "にくい"], 0, "Sách ít chữ Hán nên dễ đọc.", "Động từ bỏ ます + やすい = dễ làm; にくい = khó làm."]
];
const CORRECTIONS = [
  ["昨日は学校に行きないでした。", "行きないでした", ["行きませんでした", "行きないでした", "行かないでした", "行くませんでした"], "昨日は学校に行きませんでした。", "Hôm qua tôi không đến trường.", "Phủ định quá khứ lịch sự dùng 〜ませんでした."],
  ["田中さんはまだ学校にあります。", "あります", ["います", "あります", "します", "なります"], "田中さんはまだ学校にいます。", "Tanaka vẫn còn ở trường.", "Người và động vật dùng います; đồ vật dùng あります."],
  ["寒いので、コートを来ます。", "来ます", ["着ます", "来ます", "切ります", "聞きます"], "寒いので、コートを着ます。", "Vì lạnh nên tôi mặc áo khoác.", "着る（きる）là mặc; 来る（くる）là đến."],
  ["このかばんは高いでした。", "高いでした", ["高かったです", "高いでした", "高くでした", "高いかったです"], "このかばんは高かったです。", "Chiếc cặp này đã từng đắt.", "Tính từ đuôi い: bỏ い rồi thêm かったです để nói quá khứ."],
  ["音楽を聞くながら勉強します。", "聞くながら", ["聞きながら", "聞くながら", "聞いてながら", "聞いたながら"], "音楽を聞きながら勉強します。", "Tôi vừa nghe nhạc vừa học.", "Bỏ ます: 聞きます → 聞き + ながら."],
  ["食べる前に、手を洗ってくださいでした。", "くださいでした", ["ください", "くださいでした", "くださいますでした", "くださいましたです"], "食べる前に、手を洗ってください。", "Hãy rửa tay trước khi ăn.", "Lời nhờ trực tiếp dùng thể て + ください, không thêm でした."],
  ["この本は読みにやすいです。", "読みにやすい", ["読みやすい", "読みにやすい", "読むやすい", "読んでやすい"], "この本は読みやすいです。", "Cuốn sách này dễ đọc.", "Bỏ ます rồi thêm やすい: 読みます → 読みやすい."],
  ["日本へ行ったことがありますでした。", "ありますでした", ["あります", "ありますでした", "あるます", "ありましたです"], "日本へ行ったことがあります。", "Tôi đã từng đến Nhật.", "Kinh nghiệm: thể た + ことがあります."]
];
const TYPE_NAMES = { "plain→polite": "Thể thường → Lịch sự", "affirm→neg": "Khẳng định → Phủ định", "present→past": "Hiện tại → Quá khứ", "dict→te": "Từ điển → Thể て", "active→passive": "Chủ động → Bị động", "dict→potential": "Từ điển → Khả năng", "dict→tai": "Từ điển → Muốn làm" };
function rowsFrom(source, options = {}) {
  const rows = Array.isArray(source) ? source : (source == null ? void 0 : source.grammar) || (source == null ? void 0 : source.items) || [];
  return rows.flatMap((row) => {
    if (!row || typeof row !== "object") return [];
    const children = row.patterns || row.entries;
    return Array.isArray(children) ? children.map((item) => ({ ...item, sectionId: row.id })) : [row];
  }).filter((row) => {
    var _a;
    return options.sectionId == null || String((_a = row.sectionId) != null ? _a : row._section) === String(options.sectionId);
  });
}
const MARKERS = ["てもいいですか", "てはいけません", "なければなりません", "なければならない", "なくてもいいです", "ないでください", "てください", "ています", "てあります", "てしまいました", "てしまう", "ているところ", "たばかり", "たことがある", "ようになる", "ようにする", "ことにする", "ことになる", "ことができる", "つもりです", "たいです", "ましょうか", "ましょう", "ませんか", "でしょう", "かもしれません", "そうです", "ようです", "らしいです", "はずです", "みたいです", "ということ", "のために", "ために", "ながら", "たり", "ので", "のに", "から", "けど", "けれど", "ている", "ておく", "てある", "てみる", "てくる", "ていく", "すぎる", "やすい", "にくい"];
const PARTICLES = ["ながら", "ので", "のに", "から", "まで", "より", "は", "が", "を", "に", "で", "と", "の", "へ", "も"];
function sentenceItems(source, options) {
  if (Array.isArray(source == null ? void 0 : source.grammarGameItems)) return source.grammarGameItems;
  let items = rowsFrom(source, options);
  if ((source == null ? void 0 : source.minna) && options.sectionId == null) {
    items = Object.entries(source.minna).flatMap(([id, lesson]) => {
      if (options.lessonId != null ? String(options.lessonId) !== id : Number(id) < (Number(options.lessonStart) || 1) || Number(id) > (Number(options.lessonCap) || 50)) return [];
      return ((lesson == null ? void 0 : lesson.grammarItems) || []).map((item) => ({ ...item, lesson: id }));
    });
  }
  return items.flatMap((item) => {
    if (item.sentence && item.vi) return [item];
    return (item.allExamples || item.examples || item._examples || []).flatMap((example) => {
      const jp = text(example.jp || example.ja).replaceAll("**", "");
      if (!jp || !text(example.vi) || /→|[{}]/.test(jp)) return [];
      return [{ ...item, sentence: jp, vi: example.vi }];
    });
  });
}
function blankItems(source, options) {
  const seen = /* @__PURE__ */ new Set();
  return sentenceItems(source, options).flatMap((item) => {
    let sentence = text(item.sentenceBlank);
    let answer = text(item.blankAnswer);
    if (!sentence || !answer) {
      const marker = MARKERS.find((value) => text(item.sentence).includes(value));
      if (!marker) return [];
      sentence = item.sentence.replace(marker, "＿＿");
      answer = marker;
    }
    if (!sentence.includes("＿＿") || seen.has(sentence)) return [];
    seen.add(sentence);
    return [{ sentence, answer, full: text(item.sentence), vi: text(item.vi), title: text(item.title || item.pattern), item_key: text(item.key) }];
  });
}
function blankRound(item, index, all, random) {
  return choice(`blank:${index}`, item.sentence, item.vi, item.answer, all.map((row) => row.answer), random, {
    hint: item.title || "Đối chiếu cách nối và nghĩa của mẫu với tình huống tiếng Việt.",
    explanation: `${item.full}
${item.vi}
${item.title}`,
    audio_text: item.sentence.replace("＿＿", "…"),
    answer_audio: item.full,
    item_key: item.item_key || ""
  });
}
function category(item) {
  var _a;
  const title = text(item.title || item.pattern || item.structure);
  for (const [id, expression] of [
    ["obligation", /なければ|なくては|なきゃ/],
    ["experience", /たことが|たことか/],
    ["request", /ください|てもいい|はいけない/],
    ["contrast", /のに|ても|けれど|しかし/],
    ["purpose", /ために|ようにする|つもり/],
    ["reason", /ので|から|おかげ|せい/],
    ["condition", /たら|なら|〜ば|～ば/],
    ["time", /前に|まえに|後で|あとで|ながら|とき|あいだ/],
    ["change", /ようになる|になる/],
    ["request", /ください|てもいい|はいけない/],
    ["ability", /できる|られる/],
    ["compare", /より|ほど|ほうが/]
  ]) if (expression.test(title)) return id;
  const description = [item._purpose, item.purpose, item.meaning, item.explanation, item.content].map(text).join(" ").toLowerCase();
  return ((_a = CAT_KEYWORDS.find((row) => row.kws.some((keyword) => description.includes(keyword)))) == null ? void 0 : _a.id) || "other";
}
function choice(id, prompt, context, answer, wrong, random, extra = {}) {
  const choices = shuffle([answer, ...shuffle([...new Set(wrong)].filter((value) => value && value !== answer), random).slice(0, 3)], random);
  return { id, kind: "choice", prompt, context, choices, correct_index: choices.indexOf(answer), answer, ...extra };
}
function buildGrammarGameConfig(mode, source, options = {}) {
  const random = options.random || Math.random;
  const requested = Number(options.maxQuestions || options.itemCount || options.limit) || 10;
  const limit = Math.max(1, Math.min(50, Math.floor(requested)));
  let rounds = [];
  if (mode === "sort-timeline") rounds = TIMELINES.map((row, index) => ({
    id: `timeline:${index}`,
    kind: "order",
    prompt: row.title,
    context: "Nhấn các thẻ theo thứ tự. Nhấn thẻ đã xếp để lấy lại.",
    tokens: row.parts,
    answer: row.parts.join(""),
    meanings: row.meanings,
    audio_text: row.parts.join("。"),
    explanation: row.parts.map((part, i) => `${i + 1}. ${part} — ${row.meanings[i]}`).join("\n")
  }));
  else if (mode === "grammar-vs") rounds = VS.map((row, index) => ({
    id: `vs:${index}`,
    kind: "choice",
    prompt: row[0].replace("__", "＿＿"),
    context: row[3],
    choices: row[1],
    correct_index: row[2],
    answer: row[1][row[2]],
    explanation: row[4],
    hint: "So sánh nghĩa và cách nối của hai mẫu với tình huống tiếng Việt.",
    audio_text: row[0].replace("__", "…"),
    answer_audio: row[0].replace("__", row[1][row[2]])
  }));
  else if (mode === "pattern-completion") rounds = PATTERNS.map((row, index) => choice(`pattern:${index}`, `${row.start}＿＿`, "Chọn phần kết thúc phù hợp.", row.ending, PATTERNS.map((other) => other.ending), random, {
    hint: row.pattern,
    explanation: `${row.full}
${row.vi}
${row.pattern}`,
    audio_text: row.full
  }));
  else if (mode === "form-transform") rounds = TRANSFORMS.map((row, index) => choice(`transform:${index}`, row.source, `${TYPE_NAMES[row.type]} · ${row.meaning}`, row.target, TRANSFORMS.filter((other) => other.type === row.type).map((other) => other.target), random, {
    hint: row.hint,
    explanation: `${row.source} → ${row.target}
${row.hint}`,
    audio_text: row.source,
    answer_audio: row.target,
    auto_seconds: 1.5
  }));
  else if (mode === "correction") rounds = CORRECTIONS.map((row, index) => ({
    id: `correction:${index}`,
    kind: "choice",
    prompt: row[0].replace(row[1], `【${row[1]}】`),
    context: `Sửa phần trong【 】. ${row[4]}`,
    choices: row[2],
    correct_index: 0,
    answer: row[2][0],
    hint: "Chú ý thể của từ và cách nối với phần trước, phần sau.",
    explanation: `${row[3]}
${row[5]}`,
    audio_text: row[0],
    answer_audio: row[3]
  }));
  else if (mode === "sort") rounds = rowsFrom(source, options).filter((row) => text(row.title || row.pattern)).map((row, index) => {
    const target = CATEGORIES.find((item) => item.id === category(row));
    return choice(`sort:${index}`, text(row.title || row.pattern), text(row._purpose || row.purpose || row.meaning || row.explanation), target.label, CATEGORIES.map((item) => item.label), random, {
      hint: "Xác định mẫu nói về thời gian, lý do, điều kiện hay mục đích.",
      explanation: `${target.label}: ${target.desc}`,
      audio_text: text(row.title || row.pattern)
    });
  });
  else if (mode === "scramble") rounds = rowsFrom(source, options).flatMap((row, index) => {
    const examples = row.allExamples || row.examples || row._examples || [];
    const candidates = examples.length ? examples : row.sentence ? [{ jp: row.sentence, vi: row.vi }] : [];
    return candidates.flatMap((example, exIndex) => {
      const sentence = text(example.jp || example.ja).replaceAll("**", "");
      if (!sentence || !/[ぁ-ヺ㐀-鿿]/u.test(sentence) || /→|\*\*|＿＿/.test(sentence)) return [];
      const tokens = typeof Intl.Segmenter === "function" ? [...new Intl.Segmenter("ja", { granularity: "word" }).segment(sentence)].map((part) => part.segment).filter(Boolean) : [...sentence];
      if (tokens.length < 2 || tokens.length > 22) return [];
      return [{
        id: `scramble:${index}:${exIndex}`,
        kind: "order",
        prompt: text(example.vi || row.vi || row.meaning) || "Sắp xếp thành câu tiếng Nhật đúng.",
        context: text(row.title || row.pattern),
        tokens,
        answer: sentence,
        explanation: `${sentence}
${text(example.vi)}`,
        audio_text: sentence,
        auto_seconds: 1.4
      }];
    });
  });
  else if (mode === "fill-blank" || mode === "cloze") {
    let items = blankItems(source, options);
    if (!items.length && !Object.keys((source == null ? void 0 : source.minna) || {}).length && options.lessonId == null && options.sectionId == null) items = TEAHOUSE_PRACTICE_MODELS.map((item) => ({
      sentence: item.sentence.replace("___", "＿＿"),
      answer: item.answer,
      full: item.sentence.replace("___", item.answer),
      vi: item.translation,
      title: item.hint,
      wrongs: item.wrongs
    }));
    let bank = items.map((item, index) => item.wrongs ? choice(`blank:${index}`, item.sentence, item.vi, item.answer, item.wrongs, random, {
      hint: item.title,
      explanation: `${item.full}
${item.vi}`,
      audio_text: item.sentence.replace("＿＿", "…"),
      answer_audio: item.full
    }) : blankRound(item, index, items, random)).filter((round) => round.choices.length > 1);
    if (mode === "fill-blank") rounds = bank;
    else {
      const blankCount = options.difficulty === "hard" ? 3 : options.difficulty === "normal" ? 2 : 1;
      bank = shuffle(bank, random);
      if (blankCount === 1) rounds = bank;
      else for (let index = 0; index + blankCount <= bank.length; index += blankCount) {
        rounds.push({
          id: `cloze:${index}`,
          kind: "cloze",
          prompt: "Điền lần lượt từng chỗ trống.",
          blanks: bank.slice(index, index + blankCount),
          explanation: bank.slice(index, index + blankCount).map((round) => round.explanation).join("\n")
        });
      }
    }
  } else if (mode === "particles") {
    const seen = /* @__PURE__ */ new Set();
    rounds = sentenceItems(source, options).flatMap((item, index) => {
      const sentence = text(item.sentence);
      const marker = PARTICLES.find((value) => sentence.indexOf(value) > 0 && sentence.indexOf(value) + value.length < sentence.length);
      if (!marker || seen.has(sentence)) return [];
      seen.add(sentence);
      return [choice(`particle:${index}`, sentence.replace(marker, "＿＿"), item.vi, marker, PARTICLES, random, {
        hint: text(item.title || item.pattern),
        explanation: `${sentence}
${item.vi}`,
        audio_text: sentence.replace(marker, "…"),
        answer_audio: sentence
      })];
    });
  } else if (mode === "true-false") {
    const items = sentenceItems(source, options);
    const translations = [...new Set(items.map((item) => text(item.vi)).filter(Boolean))];
    const meaningsBySentence = /* @__PURE__ */ new Map();
    for (const item of items) {
      const meanings = meaningsBySentence.get(item.sentence) || /* @__PURE__ */ new Set();
      meanings.add(text(item.vi));
      meaningsBySentence.set(item.sentence, meanings);
    }
    rounds = items.flatMap((item, index) => {
      const wrong = translations.find((value) => !meaningsBySentence.get(item.sentence).has(value));
      if (!wrong) return [];
      return [{
        id: `grammar-tf:${index}`,
        kind: "choice",
        prompt: item.sentence,
        context: `Nghĩa: ${item.vi}`,
        choices: ["Sai", "Đúng"],
        correct_index: 1,
        answer: "Đúng",
        true_meaning: item.vi,
        false_meaning: wrong,
        explanation: `${item.sentence}
${item.vi}`,
        audio_text: item.sentence,
        auto_seconds: 1.2
      }];
    });
  } else return null;
  const pool = shuffle(rounds, random).slice(0, Math.max(limit, 160));
  return { rounds: pool.slice(0, limit), round_pool: pool, round_size: Math.min(limit, pool.length) };
}
export {
  buildGrammarGameConfig
};
