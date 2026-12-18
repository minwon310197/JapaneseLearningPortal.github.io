import { T as TEAHOUSE_PRACTICE_MODELS } from "./godot-teahouse-bank-DoJ9Kn9h.js";
const PATTERNS = [
  { start: "雨が降っている", ending: "ので、傘を持っていきます", full: "雨が降っているので、傘を持っていきます", reading: "あめがふっているので、かさをもっていきます", pattern: "〜ので", vi: "Vì trời đang mưa nên mang ô đi" },
  { start: "日本語が上手に", ending: "なりたいです", full: "日本語が上手になりたいです", reading: "にほんごがじょうずになりたいです", pattern: "〜たい", vi: "Muốn giỏi tiếng Nhật" },
  { start: "明日は早く起き", ending: "なければなりません", full: "明日は早く起きなければなりません", reading: "あしたははやくおきなければなりません", pattern: "〜なければならない", vi: "Ngày mai phải dậy sớm" },
  { start: "友達が来る", ending: "かもしれません", full: "友達が来るかもしれません", reading: "ともだちがくるかもしれません", pattern: "〜かもしれない", vi: "Có lẽ bạn sẽ đến" },
  { start: "薬を飲んだ", ending: "のに、まだ熱があります", full: "薬を飲んだのに、まだ熱があります", reading: "くすりをのんだのに、まだねつがあります", pattern: "〜のに", vi: "Dù đã uống thuốc nhưng vẫn còn sốt" },
  { start: "先生が話している", ending: "あいだ、静かにしてください", full: "先生が話しているあいだ、静かにしてください", reading: "せんせいがはなしているあいだ、しずかにしてください", pattern: "〜あいだ", vi: "Trong lúc thầy nói, hãy im lặng" },
  { start: "漢字を覚える", ending: "ために、毎日練習します", full: "漢字を覚えるために、毎日練習します", reading: "かんじをおぼえるために、まいにちれんしゅうします", pattern: "〜ために", vi: "Để nhớ chữ Hán, luyện tập mỗi ngày" },
  { start: "食べすぎた", ending: "せいで、お腹が痛いです", full: "食べすぎたせいで、お腹が痛いです", reading: "たべすぎたせいで、おなかがいたいです", pattern: "〜せいで", vi: "Vì ăn quá nhiều nên đau bụng" },
  { start: "日本に行った", ending: "ことがあります", full: "日本に行ったことがあります", reading: "にほんにいったことがあります", pattern: "〜ことがある", vi: "Đã từng đi Nhật" },
  { start: "映画を見", ending: "ながら、ご飯を食べました", full: "映画を見ながら、ご飯を食べました", reading: "えいがをみながら、ごはんをたべました", pattern: "〜ながら", vi: "Vừa xem phim vừa ăn cơm" },
  { start: "宿題を", ending: "してから、遊びに行きます", full: "宿題をしてから、遊びに行きます", reading: "しゅくだいをしてから、あそびにいきます", pattern: "〜てから", vi: "Làm bài tập xong rồi đi chơi" },
  { start: "天気が良ければ", ending: "、散歩に行きましょう", full: "天気が良ければ、散歩に行きましょう", reading: "てんきがよければ、さんぽにいきましょう", pattern: "〜ば", vi: "Nếu thời tiết đẹp thì đi dạo nhé" },
  { start: "電車に乗る", ending: "まえに、切符を買います", full: "電車に乗るまえに、切符を買います", reading: "でんしゃにのるまえに、きっぷをかいます", pattern: "〜まえに", vi: "Trước khi lên tàu, mua vé" },
  { start: "部屋を掃除した", ending: "あとで、出かけます", full: "部屋を掃除したあとで、出かけます", reading: "へやをそうじしたあとで、でかけます", pattern: "〜あとで", vi: "Sau khi dọn phòng, sẽ ra ngoài" },
  { start: "母に料理の作り方を", ending: "教えてもらいました", full: "母に料理の作り方を教えてもらいました", reading: "ははにりょうりのつくりかたをおしえてもらいました", pattern: "〜てもらう", vi: "Được mẹ dạy cách nấu ăn" },
  { start: "あの店のケーキは", ending: "食べたことがありますか", full: "あの店のケーキは食べたことがありますか", reading: "あのみせのけーきはたべたことがありますか", pattern: "〜ことがある", vi: "Bạn đã bao giờ ăn bánh ở quán đó chưa?" },
  { start: "忙しくても", ending: "、日本語の勉強を続けます", full: "忙しくても、日本語の勉強を続けます", reading: "いそがしくても、にほんごのべんきょうをつづけます", pattern: "〜ても", vi: "Dù bận cũng tiếp tục học tiếng Nhật" },
  { start: "彼は日本人の", ending: "ように日本語を話します", full: "彼は日本人のように日本語を話します", reading: "かれはにほんじんのようににほんごをはなします", pattern: "〜ように", vi: "Anh ấy nói tiếng Nhật như người Nhật" },
  { start: "この本は読み", ending: "やすいです", full: "この本は読みやすいです", reading: "このほんはよみやすいです", pattern: "〜やすい", vi: "Cuốn sách này dễ đọc" },
  { start: "あの漢字は覚え", ending: "にくいです", full: "あの漢字は覚えにくいです", reading: "あのかんじはおぼえにくいです", pattern: "〜にくい", vi: "Chữ Hán đó khó nhớ" },
  { start: "窓を開けて", ending: "もいいですか", full: "窓を開けてもいいですか", reading: "まどをあけてもいいですか", pattern: "〜てもいい", vi: "Mở cửa sổ được không?" },
  { start: "ここで写真を撮って", ending: "はいけません", full: "ここで写真を撮ってはいけません", reading: "ここでしゃしんをとってはいけません", pattern: "〜てはいけない", vi: "Không được chụp ảnh ở đây" },
  { start: "毎日運動する", ending: "ようにしています", full: "毎日運動するようにしています", reading: "まいにちうんどうするようにしています", pattern: "〜ようにする", vi: "Tôi cố gắng tập thể dục mỗi ngày" },
  { start: "子供が一人で行ける", ending: "ようになりました", full: "子供が一人で行けるようになりました", reading: "こどもがひとりでいけるようになりました", pattern: "〜ようになる", vi: "Trẻ đã có thể tự đi một mình" }
];
const TRANSFORMS = [
  // Plain → Polite (丁寧語)
  { source: "食べる", target: "食べます", answerReading: "たべます", answerTranslation: "Ăn", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Ăn" },
  { source: "飲む", target: "飲みます", answerReading: "のみます", answerTranslation: "Uống", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Uống" },
  { source: "行く", target: "行きます", answerReading: "いきます", answerTranslation: "Đi", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Đi" },
  { source: "読む", target: "読みます", answerReading: "よみます", answerTranslation: "Đọc", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Đọc" },
  { source: "書く", target: "書きます", answerReading: "かきます", answerTranslation: "Viết", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Viết" },
  { source: "話す", target: "話します", answerReading: "はなします", answerTranslation: "Nói", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Nói" },
  { source: "買う", target: "買います", answerReading: "かいます", answerTranslation: "Mua", type: "plain→polite", hint: "Đổi sang thể lịch sự (ます)", meaning: "Mua" },
  // Affirmative → Negative
  { source: "食べます", target: "食べません", answerReading: "たべません", answerTranslation: "Không ăn", type: "affirm→neg", hint: "Đổi sang thể phủ định", meaning: "Ăn" },
  { source: "行きます", target: "行きません", answerReading: "いきません", answerTranslation: "Không đi", type: "affirm→neg", hint: "Đổi sang thể phủ định", meaning: "Đi" },
  { source: "飲みます", target: "飲みません", answerReading: "のみません", answerTranslation: "Không uống", type: "affirm→neg", hint: "Đổi sang thể phủ định", meaning: "Uống" },
  { source: "高い", target: "高くない", answerReading: "たかくない", answerTranslation: "Không đắt, không cao", type: "affirm→neg", hint: "い形 phủ định: bỏ い → くない", meaning: "Đắt/Cao" },
  { source: "きれいです", target: "きれいじゃありません", answerReading: "きれいじゃありません", answerTranslation: "Không đẹp", type: "affirm→neg", hint: "な形 phủ định: じゃありません", meaning: "Đẹp" },
  { source: "静かです", target: "静かじゃありません", answerReading: "しずかじゃありません", answerTranslation: "Không yên tĩnh", type: "affirm→neg", hint: "な形 phủ định: じゃありません", meaning: "Yên tĩnh" },
  // Present → Past
  { source: "食べます", target: "食べました", answerReading: "たべました", answerTranslation: "Đã ăn", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Ăn" },
  { source: "行きます", target: "行きました", answerReading: "いきました", answerTranslation: "Đã đi", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Đi" },
  { source: "飲みます", target: "飲みました", answerReading: "のみました", answerTranslation: "Đã uống", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Uống" },
  { source: "高いです", target: "高かったです", answerReading: "たかかったです", answerTranslation: "Đã từng đắt hoặc cao", type: "present→past", hint: "い形 quá khứ: い → かった", meaning: "Đắt/Cao" },
  { source: "きれいです", target: "きれいでした", answerReading: "きれいでした", answerTranslation: "Đã từng đẹp", type: "present→past", hint: "な形 quá khứ: です → でした", meaning: "Đẹp" },
  { source: "書きます", target: "書きました", answerReading: "かきました", answerTranslation: "Đã viết", type: "present→past", hint: "Đổi sang thể quá khứ", meaning: "Viết" },
  // Dict → Te-form
  { source: "食べる", target: "食べて", answerReading: "たべて", answerTranslation: "Ăn (thể て)", type: "dict→te", hint: "Đổi sang thể て", meaning: "Ăn" },
  { source: "飲む", target: "飲んで", answerReading: "のんで", answerTranslation: "Uống (thể て)", type: "dict→te", hint: "む → んで", meaning: "Uống" },
  { source: "行く", target: "行って", answerReading: "いって", answerTranslation: "Đi (thể て)", type: "dict→te", hint: "く → って (ngoại lệ)", meaning: "Đi" },
  { source: "読む", target: "読んで", answerReading: "よんで", answerTranslation: "Đọc (thể て)", type: "dict→te", hint: "む → んで", meaning: "Đọc" },
  { source: "書く", target: "書いて", answerReading: "かいて", answerTranslation: "Viết (thể て)", type: "dict→te", hint: "く → いて", meaning: "Viết" },
  { source: "話す", target: "話して", answerReading: "はなして", answerTranslation: "Nói (thể て)", type: "dict→te", hint: "す → して", meaning: "Nói" },
  { source: "待つ", target: "待って", answerReading: "まって", answerTranslation: "Đợi (thể て)", type: "dict→te", hint: "つ → って", meaning: "Chờ" },
  { source: "死ぬ", target: "死んで", answerReading: "しんで", answerTranslation: "Chết (thể て)", type: "dict→te", hint: "ぬ → んで", meaning: "Chết" },
  { source: "遊ぶ", target: "遊んで", answerReading: "あそんで", answerTranslation: "Chơi (thể て)", type: "dict→te", hint: "ぶ → んで", meaning: "Chơi" },
  // Active → Passive
  { source: "食べる", target: "食べられる", answerReading: "たべられる", answerTranslation: "Bị ăn", type: "active→passive", hint: "Đổi sang thể bị động (受身形)", meaning: "Ăn" },
  { source: "読む", target: "読まれる", answerReading: "よまれる", answerTranslation: "Được đọc", type: "active→passive", hint: "む → まれる", meaning: "Đọc" },
  { source: "書く", target: "書かれる", answerReading: "かかれる", answerTranslation: "Được viết", type: "active→passive", hint: "く → かれる", meaning: "Viết" },
  { source: "話す", target: "話される", answerReading: "はなされる", answerTranslation: "Được nói đến", type: "active→passive", hint: "す → される", meaning: "Nói" },
  // Dict → Potential
  { source: "食べる", target: "食べられる", answerReading: "たべられる", answerTranslation: "Có thể ăn", type: "dict→potential", hint: "Đổi sang thể khả năng (可能形)", meaning: "Ăn" },
  { source: "読む", target: "読める", answerReading: "よめる", answerTranslation: "Có thể đọc", type: "dict→potential", hint: "む → める", meaning: "Đọc" },
  { source: "書く", target: "書ける", answerReading: "かける", answerTranslation: "Có thể viết", type: "dict→potential", hint: "く → ける", meaning: "Viết" },
  { source: "話す", target: "話せる", answerReading: "はなせる", answerTranslation: "Có thể nói", type: "dict→potential", hint: "す → せる", meaning: "Nói" },
  { source: "泳ぐ", target: "泳げる", answerReading: "およげる", answerTranslation: "Có thể bơi", type: "dict→potential", hint: "ぐ → げる", meaning: "Bơi" },
  // Dict → Tai-form
  { source: "食べる", target: "食べたい", answerReading: "たべたい", answerTranslation: "Muốn ăn", type: "dict→tai", hint: "ます形「食べます」→ bỏ ます → 食べ + たい", meaning: "Ăn" },
  { source: "行く", target: "行きたい", answerReading: "いきたい", answerTranslation: "Muốn đi", type: "dict→tai", hint: "ます形「行きます」→ bỏ ます → 行き + たい", meaning: "Đi" },
  { source: "書く", target: "書きたい", answerReading: "かきたい", answerTranslation: "Muốn viết", type: "dict→tai", hint: "ます形「書きます」→ bỏ ます → 書き + たい", meaning: "Viết" },
  { source: "飲む", target: "飲みたい", answerReading: "のみたい", answerTranslation: "Muốn uống", type: "dict→tai", hint: "ます形「飲みます」→ bỏ ます → 飲み + たい", meaning: "Uống" },
  { source: "勉強する", target: "勉強したい", answerReading: "べんきょうしたい", answerTranslation: "Muốn học", type: "dict→tai", hint: "ます形「勉強します」→ bỏ ます → 勉強し + たい", meaning: "Học" }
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
  { answerReading: "べんきょうをはじめます。べんきょうしています。べんきょうをつづけます。べんきょうがおわります", title: "Một buổi học: bắt đầu → học → tiếp tục → kết thúc", parts: ["勉強を始めます", "勉強しています", "勉強を続けます", "勉強が終わります"], meanings: ["Bắt đầu học", "Đang học", "Tiếp tục học", "Học xong"] },
  { answerReading: "りょうりのまえに、やさいをあらいます。やさいをきってから、りょうりします。りょうりができたら、たべます。たべたあとで、おさらをあらいます", title: "Nấu cơm: chuẩn bị → nấu → ăn → rửa bát", parts: ["料理の前に、野菜を洗います", "野菜を切ってから、料理します", "料理ができたら、食べます", "食べた後で、お皿を洗います"], meanings: ["Trước khi nấu, rửa rau", "Cắt rau rồi nấu", "Nấu xong thì ăn", "Ăn xong rồi rửa bát"] },
  { answerReading: "のるまえに、きっぷをかいます。きっぷをかってから、でんしゃにのります。でんしゃがえきにつきます。ついたら、でんしゃをおります", title: "Đi tàu: mua vé → lên tàu → đến nơi → xuống tàu", parts: ["乗る前に、切符を買います", "切符を買ってから、電車に乗ります", "電車が駅に着きます", "着いたら、電車を降ります"], meanings: ["Mua vé trước khi lên", "Mua vé xong thì lên", "Tàu đến ga", "Đến nơi thì xuống tàu"] },
  { answerReading: "あさ、おきます。おきてから、あさごはんをたべます。たべたあとで、いえをでます。がっこうにつきます", title: "Buổi sáng: thức dậy → ăn sáng → rời nhà → đến trường", parts: ["朝、起きます", "起きてから、朝ご飯を食べます", "食べた後で、家を出ます", "学校に着きます"], meanings: ["Thức dậy", "Dậy xong ăn sáng", "Ăn xong rời nhà", "Đến trường"] },
  { answerReading: "ほんをかりてもいいですか。はい、いいですよ。ほんをかります。よんだあとで、ほんをかえします", title: "Mượn sách: xin phép → được đồng ý → mượn → trả", parts: ["本を借りてもいいですか", "はい、いいですよ", "本を借ります", "読んだ後で、本を返します"], meanings: ["Xin phép mượn sách", "Được đồng ý", "Mượn sách", "Đọc xong trả sách"] }
];
const VS = [
  ["熱があります__、学校を休みます。", ["ので", "のに"], 0, "Vì bị sốt, tôi nghỉ học.", "ので chỉ lý do; のに chỉ kết quả trái kỳ vọng.", "ねつがありますので、がっこうをやすみます。"],
  ["毎日練習している__、なかなか上手になりません。", ["のに", "ので"], 0, "Dù luyện mỗi ngày nhưng vẫn chưa giỏi.", "のに diễn tả kết quả trái với kỳ vọng.", "まいにちれんしゅうしているのに、なかなかじょうずになりません。"],
  ["友達が来る__、部屋を掃除しました。", ["前に", "ながら"], 0, "Tôi dọn phòng trước khi bạn đến.", "Động từ thể từ điển + 前に diễn tả việc làm trước một sự kiện.", "ともだちがくるまえに、へやをそうじしました。"],
  ["試験に合格する__、毎日勉強しています。", ["ために", "のに"], 0, "Tôi học mỗi ngày để đỗ kỳ thi.", "ために nối mục đích với hành động để đạt mục đích ấy.", "しけんにごうかくするために、まいにちべんきょうしています。"],
  ["彼女は歌__、踊りも上手です。", ["だけでなく", "しか"], 0, "Cô ấy không chỉ hát hay mà còn múa giỏi.", "だけでなく…も = không chỉ…mà còn. しか cần vị ngữ phủ định.", "かのじょはうただけでなく、おどりもじょうずです。"],
  ["毎朝六時に起きる__にしています。", ["よう", "ことが"], 0, "Tôi cố gắng dậy lúc sáu giờ mỗi sáng.", "ようにしています diễn tả nỗ lực duy trì thói quen.", "まいあさろくじにおきるようにしています。"],
  ["財布を忘れた__、買い物ができませんでした。", ["ので", "のに"], 0, "Vì quên ví nên tôi không mua sắm được.", "Quên ví dẫn đến không mua được: quan hệ nguyên nhân và kết quả.", "さいふをわすれたので、かいものができませんでした。"],
  ["薬を飲んだ__、まだ熱があります。", ["のに", "ために"], 0, "Dù uống thuốc nhưng vẫn còn sốt.", "Uống thuốc mà vẫn sốt là kết quả trái kỳ vọng: のに.", "くすりをのんだのに、まだねつがあります。"],
  ["音楽を聞き__、料理をします。", ["ながら", "まえに"], 0, "Tôi vừa nghe nhạc vừa nấu ăn.", "Bỏ ます rồi thêm ながら để nối hai hành động đồng thời.", "おんがくをききながら、りょうりをします。"],
  ["この本は漢字が少なくて、読み__です。", ["やすい", "にくい"], 0, "Sách ít chữ Hán nên dễ đọc.", "Động từ bỏ ます + やすい = dễ làm; にくい = khó làm.", "このほんはかんじがすくなくて、よみやすいです。"]
];
const CORRECTIONS = [
  ["昨日は学校に行きないでした。", "行きないでした", ["行きませんでした", "行きないでした", "行かないでした", "行くませんでした"], "昨日は学校に行きませんでした。", "Hôm qua tôi không đến trường.", "Phủ định quá khứ lịch sự dùng 〜ませんでした.", "きのうはがっこうにいきませんでした。"],
  ["田中さんはまだ学校にあります。", "あります", ["います", "あります", "します", "なります"], "田中さんはまだ学校にいます。", "Tanaka vẫn còn ở trường.", "Người và động vật dùng います; đồ vật dùng あります.", "たなかさんはまだがっこうにいます。"],
  ["寒いので、コートを来ます。", "来ます", ["着ます", "来ます", "切ります", "聞きます"], "寒いので、コートを着ます。", "Vì lạnh nên tôi mặc áo khoác.", "着る（きる）là mặc; 来る（くる）là đến.", "さむいので、こーとをきます。"],
  ["このかばんは高いでした。", "高いでした", ["高かったです", "高いでした", "高くでした", "高いかったです"], "このかばんは高かったです。", "Chiếc cặp này đã từng đắt.", "Tính từ đuôi い: bỏ い rồi thêm かったです để nói quá khứ.", "このかばんはたかかったです。"],
  ["音楽を聞くながら勉強します。", "聞くながら", ["聞きながら", "聞くながら", "聞いてながら", "聞いたながら"], "音楽を聞きながら勉強します。", "Tôi vừa nghe nhạc vừa học.", "Bỏ ます: 聞きます → 聞き + ながら.", "おんがくをききながらべんきょうします。"],
  ["食べる前に、手を洗ってくださいでした。", "くださいでした", ["ください", "くださいでした", "くださいますでした", "くださいましたです"], "食べる前に、手を洗ってください。", "Hãy rửa tay trước khi ăn.", "Lời nhờ trực tiếp dùng thể て + ください, không thêm でした.", "たべるまえに、てをあらってください。"],
  ["この本は読みにやすいです。", "読みにやすい", ["読みやすい", "読みにやすい", "読むやすい", "読んでやすい"], "この本は読みやすいです。", "Cuốn sách này dễ đọc.", "Bỏ ます rồi thêm やすい: 読みます → 読みやすい.", "このほんはよみやすいです。"],
  ["日本へ行ったことがありますでした。", "ありますでした", ["あります", "ありますでした", "あるます", "ありましたです"], "日本へ行ったことがあります。", "Tôi đã từng đến Nhật.", "Kinh nghiệm: thể た + ことがあります.", "にほんへいったことがあります。"]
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
const REVIEWED_SLOTS = [
  ["grammar", "サントスさんは学生じゃありません。", "サントスさんは学生＿＿。", "じゃありません", ["です", "でした", "になりました"], 1],
  ["grammar", "この本はわたしのです。", "＿＿本はわたしのです。", "この", ["その", "あの", "どの"], 2],
  ["grammar", "お手洗いはあそこです。", "お手洗いは＿＿です。", "あそこ", ["ここ", "そこ", "どこ"], 3],
  ["both", "9時から5時まで勉強します。", "9時＿＿5時まで勉強します。", "から", ["の", "を", "が"], 4],
  ["both", "電車で行きます。", "電車＿＿行きます。", "で", ["と", "を", "が"], 5],
  ["both", "手紙を書きます。", "手紙＿＿書きます。", "を", ["に", "で", "が"], 6],
  ["grammar", "木村さんに花をあげました。", "木村さんに花を＿＿。", "あげました", ["もらいました", "借りました", "教えました"], 7],
  ["grammar", "富士山は高い山です。", "富士山は＿＿山です。", "高い", ["低い", "新しい", "古い"], 8],
  ["both", "時間がありませんから、タクシーで行きます。", "時間がありません＿＿、タクシーで行きます。", "から", ["まで", "を", "に"], 9],
  ["grammar", "庭に猫がいます。", "庭に猫が＿＿。", "います", ["あります", "します", "なります"], 10],
  ["both", "休みは日曜日だけです。", "休みは日曜日＿＿です。", "だけ", ["を", "では", "ほど"], 11],
  ["both", "この車はあの車より大きいです。", "この車はあの車＿＿大きいです。", "より", ["だけ", "まで", "から"], 12],
  ["grammar", "すき焼きを 食べたいです。", "すき焼きを 食べ＿＿です。", "たい", ["たくない", "られない", "たかった"], 13],
  ["grammar", "ちょっと待ってください。", "ちょっと待っ＿＿。", "てください", ["ています", "てもいいです", "てはいけません"], 14],
  ["grammar", "今テレビを見ています。", "今テレビを見＿＿。", "ています", ["ました", "ません", "たいです"], 14],
  ["grammar", "教室で食べてはいけません。", "教室で食べて＿＿。", "はいけません", ["もいいです", "みます", "おきます"], 15],
  ["grammar", "ここでたばこを吸ってはいけません。", "ここでたばこを吸って＿＿。", "はいけません", ["もいいです", "みます", "おきます"], 15],
  ["grammar", "コンサートが 終わってから、レストランで 食事を しました。", "コンサートが 終わっ＿＿、レストランで 食事を しました。", "てから", ["たので", "たのに", "たけれど"], 16],
  ["grammar", "ここで写真を撮らないでください。", "ここで写真を撮ら＿＿。", "ないでください", ["なくてもいいです", "なければなりません", "ないほうがいいです"], 17],
  ["grammar", "薬を飲まなければなりません。", "薬を飲ま＿＿。", "なければなりません", ["なくてもいいです", "ないでください", "ないほうがいいです"], 17],
  ["grammar", "明日来なくてもいいです。", "明日来＿＿。", "なくてもいいです", ["なければなりません", "ないでください", "ないほうがいいです"], 17],
  ["grammar", "寝る前に歯を磨きます。", "寝る＿＿歯を磨きます。", "前に", ["後で", "ために", "つもりで"], 18],
  ["grammar", "ピアノを弾くことができます。", "ピアノを弾くことが＿＿。", "できます", ["できません", "ありました", "ありません"], 18],
  ["grammar", "馬に 乗った ことが あります。", "馬に 乗った ことが ＿＿。", "あります", ["ありません", "できません", "ほしいです"], 19],
  ["grammar", "寒く なりました。", "寒く ＿＿。", "なりました", ["なりませんでした", "ありません", "します"], 19],
  ["grammar", "あした暇？", "あした＿＿？", "暇", ["忙しい", "元気", "大丈夫"], 20],
  ["both", "明日は晴れると思います。", "明日は晴れる＿＿思います。", "と", ["のに", "から", "まで"], 21],
  ["grammar", "これは友達がくれた本です。", "これは友達が＿＿本です。", "くれた", ["貸した", "読んだ", "買った"], 22],
  ["grammar", "きのう買った靴はかわいいです。", "きのう＿＿靴はかわいいです。", "買った", ["売った", "なくした", "捨てた"], 22],
  ["both", "このボタンを押すと、ドアが開きます。", "このボタンを押す＿＿、ドアが開きます。", "と", ["のに", "ために", "ながら"], 23],
  ["grammar", "友達に日本語を教えてもらいました。", "友達に日本語を教えて＿＿。", "もらいました", ["あげました", "しまいました", "おきました"], 24, "Tôi đã được bạn dạy tiếng Nhật."],
  ["grammar", "母に料理を作ってもらいました。", "母に料理を作って＿＿。", "もらいました", ["あげました", "しまいました", "おきました"], 24, "Tôi đã được mẹ nấu ăn cho."],
  ["grammar", "もう少しゆっくり話していただけませんか。", "もう少しゆっくり話して＿＿。", "いただけませんか", ["みませんか", "しまいますか", "おきませんか"], 26],
  ["grammar", "ここから富士山が見えます。", "ここから富士山が＿＿。", "見えます", ["見えません", "見えました", "見えませんでした"], 27],
  ["grammar", "宿題を忘れてしまいました。", "宿題を忘れて＿＿。", "しまいました", ["おきました", "みました", "あげました"], 29],
  ["grammar", "旅行の前に、切符を買っておきます。", "旅行の前に、切符を買って＿＿。", "おきます", ["ほしいです", "みます", "あります"], 30, "Tôi sẽ mua vé sẵn để chuẩn bị cho chuyến đi."],
  ["grammar", "今年は車を買わないつもりです。", "今年は車を買わ＿＿。", "ないつもりです", ["ないほうがいいです", "なければなりません", "なくてもいいです"], 31],
  ["grammar", "早く寝たほうがいいです。", "早く寝た＿＿です。", "ほうがいい", ["つもり", "ところ", "ばかり"], 32],
  ["grammar", "「禁煙」はたばこを吸うなという意味です。", "「禁煙」はたばこを＿＿という意味です。", "吸うな", ["吸う", "吸いたい", "買うな"], 33],
  ["grammar", "ごはんを食べたあとで、散歩しました。", "ごはんを食べた＿＿、散歩しました。", "あとで", ["ので", "のに", "けれど"], 34],
  ["grammar", "ボタンを押せば、窓が開きます。", "ボタンを＿＿、窓が開きます。", "押せば", ["押さなければ", "押しましたが", "押しませんから"], 35],
  ["grammar", "毎日、野菜を食べるようにしています。", "毎日、野菜を食べる＿＿。", "ようにしています", ["ことにしました", "ことがあります", "ようになりました"], 36],
  ["grammar", "わたしは先生に褒められました。", "わたしは先生に＿＿。", "褒められました", ["褒めました", "しかられました", "呼ばれました"], 37],
  ["grammar", "窓を閉めるのを忘れました。", "窓を閉めるのを＿＿。", "忘れました", ["覚えました", "やめました", "終えました"], 38],
  ["grammar", "用事があるので、先に帰ります。", "用事がある＿＿、先に帰ります。", "ので", ["のに", "けれど", "まで"], 39],
  ["grammar", "日本料理を食べてみました。", "日本料理を食べて＿＿。", "みました", ["しまいました", "おきました", "います"], 40],
  ["grammar", "この書類をチェックしてくださいませんか。", "この書類をチェックして＿＿。", "くださいませんか", ["いますか", "おきますか", "みますか"], 41],
  ["grammar", "日本で働くために、日本語を勉強しています。", "日本で働く＿＿、日本語を勉強しています。", "ために", ["前に", "のに", "ながら"], 42],
  ["grammar", "このケーキはおいしそうですね。", "このケーキはおいし＿＿ですね。", "そう", ["くない", "かった", "くなかった"], 43],
  ["grammar", "このパソコンは使いやすいです。", "このパソコンは使い＿＿です。", "やすい", ["にくい", "すぎる", "たい"], 44],
  ["grammar", "約束をしたのに、彼は来ませんでした。", "約束をした＿＿、彼は来ませんでした。", "のに", ["ので", "から", "あとで"], 45],
  ["grammar", "先月日本へ来たばかりです。", "先月日本へ来た＿＿です。", "ばかり", ["つもり", "よう", "はず"], 46],
  ["grammar", "天気予報によると、あしたは寒くなるそうです。", "天気予報によると、あしたは寒くなる＿＿です。", "そう", ["はず", "たい", "つもり"], 47],
  ["grammar", "先生は学生に作文を書かせました。", "先生は学生に作文を＿＿。", "書かせました", ["書きました", "書かれました", "読ませました"], 48],
  ["grammar", "先生は何を召し上がりますか。", "先生は何を＿＿か。", "召し上がります", ["読みます", "書きます", "話します"], 49],
  ["grammar", "わたしはミラーと申します。", "わたしはミラーと＿＿。", "申します", ["聞きます", "読みます", "帰ります"], 50],
  ["grammar", "お金があったら、旅行します。", "お金があっ＿＿、旅行します。", "たら", ["たので", "たのに", "たけれど"]],
  ["grammar", "雨が降ったら、行きません。", "雨が降っ＿＿、行きません。", "たら", ["たので", "たのに", "たけれど"]],
  ["grammar", "安かったら、買います。", "安かっ＿＿、買います。", "たら", ["たので", "たのに", "たけれど"]],
  ["grammar", "大学を出たら、すぐ働きます。", "大学を出＿＿、すぐ働きます。", "たら", ["たので", "たのに", "たけれど"]],
  ["grammar", "雨が降っても、洗濯します。", "雨が降っ＿＿、洗濯します。", "ても", ["たら", "たので", "たから"]],
  ["grammar", "音楽を聞きながら食事します。", "音楽を聞き＿＿食事します。", "ながら", ["ませんから", "ましたが", "たいので"]],
  ["grammar", "テレビを見ながら宿題をしています。", "テレビを見＿＿宿題をしています。", "ながら", ["ませんから", "ましたが", "たいので"]],
  ["grammar", "コーヒーを飲みながら新聞を読みます。", "コーヒーを飲み＿＿新聞を読みます。", "ながら", ["ませんから", "ましたが", "たいので"]],
  ["grammar", "友達と話しながら帰りました。", "友達と話し＿＿帰りました。", "ながら", ["ませんから", "ましたが", "たいので"]],
  ["grammar", "お菓子を食べながら映画を見ます。", "お菓子を食べ＿＿映画を見ます。", "ながら", ["ませんから", "ましたが", "たいので"]],
  ["grammar", "料理をしながら歌を歌います。", "料理をし＿＿歌を歌います。", "ながら", ["ませんから", "ましたが", "たいので"]],
  ["grammar", "辞書を引きながら本を読んでいます。", "辞書を引き＿＿本を読んでいます。", "ながら", ["ませんから", "ましたが", "たいので"]],
  ["particle", "毎朝6時に起きます。", "毎朝6時＿＿起きます。", "に", ["を", "が", "で"]],
  ["particle", "7時に起きます。", "7時＿＿起きます。", "に", ["を", "が", "で"]],
  ["particle", "ジュースを飲みます。", "ジュース＿＿飲みます。", "を", ["に", "で", "が"]],
  ["particle", "毎朝新聞を読みます。", "毎朝新聞＿＿読みます。", "を", ["に", "で", "が"]],
  ["particle", "図書館で勉強します。", "図書館＿＿勉強します。", "で", ["を", "と", "が"]],
  ["particle", "スーパーで買い物します。", "スーパー＿＿買い物します。", "で", ["を", "と", "が"]],
  // Each slot is matched against the canonical example and lesson below.
  // Distractors are reviewed for the sentence and its Vietnamese meaning.
  ["particle", "わたしはマイク・ミラーです。", "わたし＿＿マイク・ミラーです。", "は", ["を", "に", "で"], 1],
  ["particle", "この本はわたしのです。", "この本はわたし＿＿です。", "の", ["を", "に", "で"], 2],
  ["particle", "お手洗いはどこですか。", "お手洗いはどこです＿＿。", "か", ["を", "に", "で"], 3],
  ["particle", "はしで食べます。", "はし＿＿食べます。", "で", ["を", "に", "が"], 7],
  ["particle", "この本はおもしろいです。", "この本＿＿おもしろいです。", "は", ["を", "に", "で"], 8],
  ["particle", "わたしは日本語がわかります。", "わたしは日本語＿＿わかります。", "が", ["に", "で", "と"], 9],
  ["particle", "わたしの部屋に机があります。", "わたしの部屋＿＿机があります。", "に", ["を", "と", "が"], 10],
  ["particle", "わたしは パソコンが ほしいです。", "わたしは パソコン＿＿ ほしいです。", "が", ["に", "で", "と"], 13],
  ["particle", "今テレビを見ています。", "今テレビ＿＿見ています。", "を", ["に", "で", "が"], 14],
  ["particle", "ここでたばこを吸ってはいけません。", "ここでたばこ＿＿吸ってはいけません。", "を", ["に", "で", "が"], 15],
  ["particle", "駅まで歩いて、電車に乗ります。", "駅まで歩いて、電車＿＿乗ります。", "に", ["を", "で", "が"], 16],
  ["particle", "薬を飲まなければなりません。", "薬＿＿飲まなければなりません。", "を", ["に", "で", "が"], 17],
  ["particle", "ピアノを弾くことができます。", "ピアノ＿＿弾くことができます。", "を", ["に", "で", "が"], 18],
  ["particle", "馬に 乗った ことが あります。", "馬＿＿ 乗った ことが あります。", "に", ["を", "で", "が"], 19],
  ["particle", "コーヒーを 飲む？……うん、飲む。", "コーヒー＿＿ 飲む？……うん、飲む。", "を", ["に", "で", "が"], 20],
  ["particle", "これは友達がくれた本です。", "これは友達＿＿くれた本です。", "が", ["を", "に", "で"], 22],
  ["particle", "友達に日本語を教えてもらいました。", "友達に日本語＿＿教えてもらいました。", "を", ["に", "で", "が"], 24, "Tôi đã được bạn dạy tiếng Nhật."],
  ["particle", "私が作った料理を食べてください。", "私が作った料理＿＿食べてください。", "を", ["に", "で", "が"], 25],
  ["particle", "どこで日本語を勉強したんですか。", "どこで日本語＿＿勉強したんですか。", "を", ["に", "で", "が"], 26],
  ["particle", "この川で泳げます。", "この川＿＿泳げます。", "で", ["の", "と", "が"], 27],
  ["particle", "音楽を聞きながら食事します。", "音楽＿＿聞きながら食事します。", "を", ["に", "で", "が"], 28],
  ["particle", "ドアが開いています。", "ドア＿＿開いています。", "が", ["を", "に", "で"], 29],
  ["particle", "壁に地図が貼ってあります。", "壁＿＿地図が貼ってあります。", "に", ["を", "と", "が"], 30],
  ["particle", "明日は図書館で勉強しよう。", "明日は図書館＿＿勉強しよう。", "で", ["を", "と", "が"], 31],
  ["particle", "薬を飲んだほうがいいですよ。", "薬＿＿飲んだほうがいいですよ。", "を", ["に", "で", "が"], 32],
  ["particle", "ここで遊ぶな。", "ここ＿＿遊ぶな。", "で", ["を", "と", "が"], 33],
  ["particle", "レシピのとおりに作りました。", "レシピ＿＿とおりに作りました。", "の", ["を", "が", "で"], 34],
  ["particle", "春になれば、花が咲きます。", "春になれば、花＿＿咲きます。", "が", ["を", "に", "で"], 35],
  ["particle", "漢字が読めるように、毎日練習しています。", "漢字＿＿読めるように、毎日練習しています。", "が", ["に", "で", "と"], 36],
  ["particle", "この本は多くの人に読まれています。", "この本は多くの人＿＿読まれています。", "に", ["を", "が", "で"], 37],
  ["particle", "窓を閉めるのを忘れました。", "窓＿＿閉めるのを忘れました。", "を", ["に", "で", "が"], 38],
  ["particle", "仕事が忙しくて、旅行に行けません。", "仕事が忙しくて、旅行＿＿行けません。", "に", ["を", "で", "が"], 39],
  ["particle", "だれが来るか、教えてください。", "だれ＿＿来るか、教えてください。", "が", ["を", "に", "で"], 40],
  ["particle", "社長に推薦状を書いていただきました。", "社長に推薦状＿＿書いていただきました。", "を", ["に", "で", "が"], 41],
  ["particle", "日本で働くために、日本語を勉強しています。", "日本で働くために、日本語＿＿勉強しています。", "を", ["に", "で", "が"], 42],
  ["particle", "今にも雨が降りそうです。", "今にも雨＿＿降りそうです。", "が", ["を", "に", "で"], 43],
  ["particle", "ゆうべはお酒を飲みすぎました。", "ゆうべはお酒＿＿飲みすぎました。", "を", ["に", "で", "が"], 44],
  ["particle", "パスポートをなくした場合は、どうしたらいいですか。", "パスポート＿＿なくした場合は、どうしたらいいですか。", "を", ["に", "で", "が"], 45],
  ["particle", "たった今バスが出たところです。", "たった今バス＿＿出たところです。", "が", ["を", "に", "で"], 46],
  ["particle", "ニュースによると、この町の人口は去年より増えたそうです。", "ニュースによると、この町の人口は去年＿＿増えたそうです。", "より", ["を", "に", "で"], 47],
  ["particle", "先生は学生にこの文を読ませました。", "先生は学生にこの文＿＿読ませました。", "を", ["に", "で", "が"], 48],
  ["particle", "先生は今、図書館で本を読まれています。", "先生は今、図書館で本＿＿読まれています。", "を", ["に", "で", "が"], 49],
  ["particle", "わたしはミラーと申します。", "わたしはミラー＿＿申します。", "と", ["を", "に", "で"], 50]
];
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
function reviewedItems(source, options, kind) {
  const seen = /* @__PURE__ */ new Set();
  const reviewed = new Map(REVIEWED_SLOTS.filter((row) => row[0] === kind || row[0] === "both").map((row) => [row[1], row]));
  return sentenceItems(source, options).flatMap((item) => {
    var _a, _b, _c, _d;
    const lesson = (_a = item.lesson) != null ? _a : item.lessonId;
    const lessonId = (_b = options.lessonId) != null ? _b : source == null ? void 0 : source.lessonId;
    const sectionId = (_c = options.sectionId) != null ? _c : source == null ? void 0 : source.sectionId;
    if (lessonId != null && String(lesson) !== String(lessonId)) return [];
    if (sectionId != null && String((_d = item.sectionId) != null ? _d : item._section) !== String(sectionId)) return [];
    if ((options.lessonStart != null || options.lessonCap != null) && (lesson == null || Number(lesson) < (Number(options.lessonStart) || 1) || Number(lesson) > (Number(options.lessonCap) || 50))) return [];
    const full = text(item.sentence);
    const slot = reviewed.get(full);
    if (!slot || seen.has(full) || !text(item.vi)) return [];
    const [, , sentence, answer, wrongs, reviewedLesson, reviewedTranslation] = slot;
    if (reviewedLesson != null && lesson != null && String(lesson) !== String(reviewedLesson)) return [];
    if (sentence.split("＿＿").length !== 2 || sentence.replace("＿＿", answer) !== full) return [];
    seen.add(full);
    return [{ sentence, answer, full, wrongs, vi: text(reviewedTranslation || item.vi), item_key: text(item.key) }];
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
    ["time", /[てで]から|から.*まで/],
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
    answerReading: row.answerReading,
    answerTranslation: row.meanings.join(". "),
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
    answer_audio: row[0].replace("__", row[1][row[2]]),
    answerReading: row[5],
    answerTranslation: row[3]
  }));
  else if (mode === "pattern-completion") rounds = PATTERNS.map((row, index) => choice(`pattern:${index}`, `${row.start}＿＿`, `Chọn phần kết thúc đúng với nghĩa: ${row.vi}`, row.ending, PATTERNS.map((other) => other.ending), random, {
    hint: row.pattern,
    explanation: `${row.full}
${row.vi}
${row.pattern}`,
    audio_text: `${row.start}…`,
    answer_audio: row.full,
    answerReading: row.reading,
    answerTranslation: row.vi
  }));
  else if (mode === "form-transform") rounds = TRANSFORMS.map((row, index) => choice(`transform:${index}`, row.source, `${TYPE_NAMES[row.type]} · ${row.meaning}`, row.target, TRANSFORMS.filter((other) => other.type === row.type).map((other) => other.target), random, {
    hint: row.hint,
    explanation: `${row.source} → ${row.target}
${row.hint}`,
    audio_text: row.source,
    answer_audio: row.target,
    answerReading: row.answerReading,
    answerTranslation: row.answerTranslation,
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
    answer_audio: row[3],
    answerReading: row[6],
    answerTranslation: row[4]
  }));
  else if (mode === "sort") rounds = rowsFrom(source, options).filter((row) => text(row.title || row.pattern)).map((row, index) => {
    const target = CATEGORIES.find((item) => item.id === category(row));
    const sample = [row.allExamples, row.examples, row._examples].flatMap((value) => Array.isArray(value) ? value : []).find((value) => text((value == null ? void 0 : value.jp) || (value == null ? void 0 : value.ja)) && text(value == null ? void 0 : value.vi));
    const jp = text((sample == null ? void 0 : sample.jp) || (sample == null ? void 0 : sample.ja)).replaceAll("**", "");
    return choice(`sort:${index}`, text(row.title || row.pattern), text(row._purpose || row.purpose || row.meaning || row.explanation), target.label, CATEGORIES.map((item) => item.label), random, {
      hint: "Xác định mẫu nói về thời gian, lý do, điều kiện hay mục đích.",
      explanation: `${target.label}: ${target.desc}${jp ? "\n" + jp : ""}`,
      audio_text: text(row.title || row.pattern),
      ...jp ? { answer_audio: jp, answerRomaji: text(sample.romaji), answerReading: text(sample.hiragana || sample.reading), answerTranslation: text(sample.vi) } : {}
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
        answerTranslation: text(example.vi),
        answerRomaji: text(example.romaji),
        answerReading: text(example.hiragana || example.reading),
        auto_seconds: 1.4
      }];
    });
  });
  else if (mode === "fill-blank" || mode === "cloze") {
    let items = reviewedItems(source, options, "grammar");
    if (!items.length && !Object.keys((source == null ? void 0 : source.minna) || {}).length && options.lessonId == null && options.sectionId == null && options.lessonStart == null && options.lessonCap == null && (source == null ? void 0 : source.lessonId) == null && (source == null ? void 0 : source.sectionId) == null) items = TEAHOUSE_PRACTICE_MODELS.map((item) => ({
      sentence: item.sentence.replace("___", "＿＿"),
      answer: item.answer,
      full: item.sentence.replace("___", item.answer),
      vi: item.translation,
      title: item.hint,
      wrongs: item.wrongs
    }));
    let bank = items.map((item, index) => choice(`blank:${index}`, item.sentence, item.vi, item.answer, item.wrongs, random, {
      hint: item.title || "Đối chiếu cách nối và nghĩa của câu với tình huống tiếng Việt.",
      explanation: `${item.full}
${item.vi}`,
      audio_text: item.sentence.replace("＿＿", "…"),
      answer_audio: item.full,
      answerTranslation: item.vi,
      item_key: item.item_key || ""
    })).filter((round) => round.choices.length > 1);
    if (mode === "fill-blank") rounds = bank;
    else {
      const blankCount = Math.min(bank.length, options.difficulty === "hard" ? 3 : options.difficulty === "normal" ? 2 : 1);
      bank = shuffle(bank, random);
      if (blankCount <= 1) rounds = bank;
      else for (let index = 0; index < bank.length; index += blankCount) {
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
    rounds = reviewedItems(source, options, "particle").map((item, index) => choice(`particle:${index}`, item.sentence, item.vi, item.answer, item.wrongs, random, {
      hint: "Đối chiếu nghĩa câu và vai trò của trợ từ.",
      explanation: `${item.full}
${item.vi}`,
      audio_text: item.sentence.replace("＿＿", "…"),
      answer_audio: item.full,
      answerTranslation: item.vi,
      item_key: item.item_key || ""
    }));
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
