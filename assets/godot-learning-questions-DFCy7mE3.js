import { ad as isN5Only, a5 as kanjiLevel$1 } from "./index-0axhi-jY.js";
import { g as getN5PracticeSource, r as readingData, l as isN5PracticeGameAvailable } from "./godot-learning-DWf_Jgz3.js";
import listeningData from "./scripts-n4-BIClvD9t.js";
import { a as accessorsFor } from "./adapter-B50GgMa7.js";
import { a as getQuestionKey, b as getFirstExample, p as parseExample } from "./keys-ClJXdtfn.js";
import { m as minnaSentenceReferences } from "./japanese-learning-support-9puMpJ6g.js";
import { T as TEAHOUSE_PRACTICE_MODELS } from "./godot-teahouse-bank-DoJ9Kn9h.js";
import conjugationVerbs from "./verbs-CUJHn3ld.js";
import { M as MINIMAL_PAIRS } from "./vocab-extra-content-1GCIjnL-.js";
import { studiedMinnaLessons, puzzleMistakeKey, puzzleMistakePriority, minnaSentenceCandidates, buildMinnaSentenceQuestion, minnaTrainSize } from "./godot-minna-puzzles-CpQWdsId.js";
const RADIO_PRACTICE_MODELS = [
  {
    id: "daily-japanese-plan",
    chunks: ["私は", "毎日", "日本語を", "勉強する", "つもりです。"],
    hint: "Dự định: đặt động từ thể từ điển trước “つもりです”."
  },
  {
    id: "book-reading-experience",
    chunks: ["私は", "この本を", "読んだ", "ことが", "あります。"],
    hint: "Trải nghiệm: dùng thể た với “ことがあります”."
  },
  {
    id: "rain-stay-home",
    chunks: ["今日は", "雨が", "降っているので、", "家に", "います。"],
    hint: "Nêu lý do với “ので”, rồi nói việc ở nhà."
  },
  {
    id: "brush-before-bed",
    chunks: ["私は", "寝る前に、", "必ず", "歯を", "磨きます。"],
    hint: "“前に” chỉ việc làm trước khi ngủ; “必ず” nghĩa là luôn luôn."
  },
  // Adapted from g:minna-L42-0: add the explicit subject only.
  {
    id: "work-for-family",
    chunks: ["私は", "家族のために、", "毎日", "一生懸命", "働いています。"],
    hint: "“家族のために” nêu người mình làm việc vì họ."
  },
  // Longer examples retain their corpus wording; shorter ones add a natural
  // subject or context so that chunks stay phrases rather than verb endings.
  {
    id: "alarm-wake-early",
    chunks: ["私は", "朝早く", "起きられるように、", "アラームを", "セットしました。"],
    hint: "“ように” nêu mục tiêu có thể dậy sớm; sau đó là cách chuẩn bị."
  },
  {
    id: "practice-write-kanji",
    chunks: ["毎日", "練習したら、", "漢字が", "書ける", "ようになりました。"],
    hint: "“書けるようになりました” diễn tả khả năng mới có được."
  },
  {
    id: "arrive-japan-speaking",
    chunks: ["日本に", "来て3か月で、", "日本語が", "少し", "話せるようになりました。"],
    hint: "Nói mốc ba tháng sau khi đến Nhật, rồi nêu khả năng mới."
  },
  {
    id: "switch-off-unused-lights",
    chunks: ["私は", "家では", "使わない電気を", "すぐ", "消すようにしています。"],
    hint: "“ようにしています” diễn tả thói quen cố gắng duy trì."
  },
  {
    id: "advice-take-umbrella",
    chunks: ["雨が", "降りそうですから、", "傘を", "持って行った", "ほうがいいです。"],
    hint: "Trời có vẻ sắp mưa; “たほうがいいです” dùng để khuyên."
  },
  {
    id: "tell-friend-about-movie",
    chunks: ["昨日、", "友達は", "その映画は", "おもしろいと", "言っていました。"],
    hint: "Dùng “と” để dẫn lại điều người bạn đã nói về bộ phim."
  },
  {
    id: "ask-tanaka-come-early",
    chunks: ["田中さんに、", "明日", "早く", "来るように", "言ってください。"],
    hint: "Nhờ chuyển lời: bảo anh Tanaka ngày mai đến sớm."
  },
  {
    id: "new-watch-found",
    chunks: ["新しいのを", "買ったあとで、", "なくした", "時計が", "見つかりました。"],
    hint: "“あとで” nối việc mua cái mới với việc tìm thấy đồng hồ cũ."
  },
  {
    id: "sunday-rest-at-home",
    chunks: ["日曜日は", "どこも行かないで、", "うちで", "ゆっくり", "休みます。"],
    hint: "“ないで” nối việc không đi đâu với việc nghỉ ở nhà."
  },
  {
    id: "no-time-for-breakfast",
    chunks: ["今朝は", "時間がなくて、", "朝ごはんを", "ゆっくり", "食べられませんでした。"],
    hint: "Không có thời gian nên sáng nay không thể thong thả ăn sáng."
  },
  {
    id: "check-medicine-permission",
    chunks: ["今日は", "この薬を", "飲んでもいいかどうか、", "医者に", "聞いてください。"],
    hint: "“かどうか” đưa câu hỏi có được uống thuốc hay không vào trong câu."
  },
  {
    id: "friend-birthday-book",
    chunks: ["友達が", "誕生日の", "プレゼントに", "本を", "くれました。"],
    hint: "“くれました” diễn tả người bạn tặng sách cho mình."
  },
  {
    id: "difficult-problem-try",
    chunks: ["この問題は", "少し", "難しそうですが、", "自分で", "やってみます。"],
    hint: "“そうです” diễn tả vẻ ngoài; “てみます” nghĩa là làm thử."
  },
  {
    id: "call-teacher-and-return",
    chunks: ["先生を", "呼んで来ますから、", "ここで", "少し", "待ってください。"],
    hint: "“て来ます” chỉ đi làm việc gì rồi quay lại; cuối câu là lời nhờ đợi."
  },
  {
    id: "warm-room-for-laundry",
    chunks: ["洗濯物が", "乾かないので、", "部屋を", "暖かく", "します。"],
    hint: "“暖かくします” diễn tả chủ động làm căn phòng ấm lên."
  },
  {
    id: "expensive-computer-hard-use",
    chunks: ["このパソコンは", "高いのに、", "操作が", "難しくて", "使いにくいです。"],
    hint: "“のに” nêu điều trái mong đợi; “にくい” nghĩa là khó làm."
  },
  {
    id: "just-graduated-new-job",
    chunks: ["大学を", "卒業したばかりで、", "まだ", "仕事に", "慣れていません。"],
    hint: "“たばかり” nghĩa là vừa mới; “まだ” đi với trạng thái chưa quen."
  },
  {
    id: "weather-report-colder",
    chunks: ["天気予報によると、", "あしたは", "今日より", "もっと", "寒くなるそうです。"],
    hint: "“によると” nêu nguồn tin; “そうです” cuối câu là nghe nói."
  },
  {
    id: "read-instructions-before-use",
    chunks: ["ご利用の前に、", "この説明を", "最後まで", "よく", "お読みください。"],
    hint: "Lời nhờ lịch sự: hãy đọc kỹ hướng dẫn trước khi sử dụng."
  }
];
const FORGE_PRACTICE_MODELS = [
  { "glyph": "休", "components": ["亻", "木"], "slot": 1, "choices": ["木", "本", "未", "末", "禾"], "meaning": "Nghỉ ngơi", "hint": "“やすむ” nghĩa là nghỉ. Tìm mảnh bên phải bộ người.", "usage": "日曜日に休みます。 — Tôi nghỉ vào Chủ nhật." },
  { "glyph": "国", "components": ["囗", "玉"], "slot": 1, "choices": ["玉", "王", "主", "土", "生"], "meaning": "Quốc gia", "hint": "“くに” là đất nước. Chú ý nét chấm trong khung bao quanh.", "usage": "日本は美しい国です。 — Nhật Bản là đất nước đẹp." },
  { "glyph": "語", "components": ["言", "吾"], "slot": 1, "choices": ["吾", "古", "吉", "舌", "告"], "meaning": "Ngôn ngữ", "hint": "“にほんご” là tiếng Nhật. Tìm mảnh bên phải bộ lời nói.", "usage": "日本語を勉強します。 — Tôi học tiếng Nhật." },
  { "glyph": "校", "components": ["木", "交"], "slot": 1, "choices": ["交", "文", "父", "六", "大"], "meaning": "Trường học", "hint": "“がっこう” là trường học. Chú ý các nét giao nhau ở mảnh bên phải.", "usage": "学校へ行きます。 — Tôi đến trường." },
  { "glyph": "話", "components": ["言", "舌"], "slot": 1, "choices": ["舌", "古", "吉", "告", "台"], "meaning": "Nói, câu chuyện", "hint": "“はなす” nghĩa là nói. Tìm mảnh bên phải bộ lời nói.", "usage": "友達と話します。 — Tôi nói chuyện với bạn." },
  { "glyph": "聞", "components": ["門", "耳"], "slot": 1, "choices": ["耳", "目", "自", "日", "白"], "meaning": "Nghe", "hint": "“きく” nghĩa là nghe. Tìm thành phần nằm trong cổng.", "usage": "音楽を聞きます。 — Tôi nghe nhạc." },
  { "glyph": "男", "components": ["田", "力"], "slot": 1, "choices": ["力", "刀", "九", "乃", "万"], "meaning": "Nam giới", "hint": "“おとこ” nghĩa là nam giới. Tìm mảnh nằm dưới hình ruộng.", "usage": "あの男の人は先生です。 — Người đàn ông kia là giáo viên." },
  { "glyph": "時", "components": ["日", "寺"], "slot": 1, "choices": ["寺", "土", "寸", "才", "士"], "meaning": "Thời gian, giờ", "hint": "“じ” dùng để nói giờ. Tìm mảnh bên phải mặt trời.", "usage": "今、三時です。 — Bây giờ là ba giờ." },
  { "glyph": "何", "components": ["亻", "可"], "slot": 1, "choices": ["可", "司", "同", "向", "句"], "meaning": "Cái gì", "hint": "“なに” nghĩa là cái gì. Tìm mảnh bên phải bộ người.", "usage": "何を食べますか。 — Bạn ăn gì?" },
  { "glyph": "明", "components": ["日", "月"], "slot": 1, "choices": ["月", "目", "田", "白", "自"], "meaning": "Sáng", "hint": "“あかるい” nghĩa là sáng. Phần còn thiếu nằm bên phải mặt trời.", "usage": "明るい部屋です。 — Đây là căn phòng sáng." },
  { "glyph": "体", "components": ["亻", "本"], "slot": 1, "choices": ["本", "木", "末", "未", "禾"], "meaning": "Cơ thể", "hint": "“からだ” là cơ thể. Chú ý nét ngang ngắn ở phần dưới mảnh bên phải.", "usage": "体を大切にしてください。 — Hãy giữ gìn cơ thể." },
  { "glyph": "住", "components": ["亻", "主"], "slot": 1, "choices": ["主", "王", "玉", "土", "生"], "meaning": "Sống, cư trú", "hint": "“すむ” nghĩa là sống ở đâu đó. Tìm mảnh bên phải bộ người.", "usage": "東京に住んでいます。 — Tôi đang sống ở Tokyo." },
  { "glyph": "仕", "components": ["亻", "士"], "slot": 1, "choices": ["士", "土", "工", "干", "千"], "meaning": "Làm việc, phục vụ", "hint": "“しごと” là công việc. So sánh độ dài hai nét ngang của mảnh bên phải.", "usage": "毎日、仕事をします。 — Hằng ngày tôi làm việc." },
  { "glyph": "持", "components": ["扌", "寺"], "slot": 1, "choices": ["寺", "時", "土", "寸", "才"], "meaning": "Cầm, mang", "hint": "“もつ” nghĩa là cầm. Bên trái là bộ tay.", "usage": "かばんを持っています。 — Tôi đang cầm cặp." },
  { "glyph": "待", "components": ["彳", "寺"], "slot": 0, "choices": ["彳", "亻", "扌", "忄", "氵"], "meaning": "Đợi", "hint": "“まつ” nghĩa là đợi. Chú ý số nét ở thành phần bên trái.", "usage": "ここで待ってください。 — Hãy đợi ở đây." },
  { "glyph": "町", "components": ["田", "丁"], "slot": 1, "choices": ["丁", "于", "十", "才", "下"], "meaning": "Phố, thị trấn", "hint": "“まち” là phố hoặc thị trấn. Tìm mảnh bên phải hình ruộng.", "usage": "静かな町です。 — Đây là thị trấn yên tĩnh." },
  { "glyph": "字", "components": ["宀", "子"], "slot": 1, "choices": ["子", "了", "予", "于", "才"], "meaning": "Chữ", "hint": "“じ” là chữ. Tìm thành phần nằm dưới mái.", "usage": "字を大きく書きます。 — Tôi viết chữ to." },
  { "glyph": "安", "components": ["宀", "女"], "slot": 1, "choices": ["女", "子", "大", "文", "父"], "meaning": "Yên ổn, rẻ", "hint": "“やすい” nghĩa là rẻ. Tìm thành phần nằm dưới mái.", "usage": "この店は安いです。 — Cửa hàng này bán rẻ." },
  { "glyph": "計", "components": ["言", "十"], "slot": 1, "choices": ["十", "千", "干", "才", "丁"], "meaning": "Đo, tính toán", "hint": "“とけい” là đồng hồ. Bên trái là bộ lời nói.", "usage": "時計を見ます。 — Tôi xem đồng hồ." },
  { "glyph": "理", "components": ["王", "里"], "slot": 1, "choices": ["里", "重", "田", "車", "果"], "meaning": "Lý lẽ, sắp xếp", "hint": "“りゆう” là lý do. Tìm mảnh bên phải bộ ngọc viết ở dạng bên trái.", "usage": "理由を教えてください。 — Hãy cho tôi biết lý do." },
  { "glyph": "早", "components": ["日", "十"], "slot": 1, "choices": ["十", "千", "干", "丁", "土"], "meaning": "Sớm", "hint": "“はやい” nghĩa là sớm. Tìm mảnh nằm dưới mặt trời.", "usage": "朝早く起きます。 — Tôi dậy sớm buổi sáng." },
  {
    glyph: "林",
    components: ["木", "木"],
    slot: 1,
    choices: ["木", "本", "未", "末", "禾"],
    meaning: "Rừng nhỏ",
    hint: "“はやし” là rừng nhỏ. Hai thành phần giống nhau đứng cạnh nhau.",
    usage: "林の中を歩きます。 — Tôi đi bộ trong rừng."
  },
  {
    glyph: "草",
    components: ["艹", "早"],
    slot: 1,
    choices: ["古", "早", "白", "百", "舌"],
    meaning: "Cỏ",
    hint: "“くさ” là cỏ. Tìm phần nằm dưới bộ thực vật.",
    usage: "庭の草を取ります。 — Tôi nhổ cỏ trong vườn."
  },
  {
    glyph: "問",
    components: ["門", "口"],
    slot: 1,
    choices: ["日", "田", "口", "目", "中"],
    meaning: "Hỏi",
    hint: "“しつもん” là câu hỏi. Mảnh còn thiếu nằm trong khung cổng.",
    usage: "先生に質問します。 — Tôi đặt câu hỏi cho giáo viên."
  },
  {
    glyph: "村",
    components: ["木", "寸"],
    slot: 1,
    choices: ["寸", "才", "子", "于", "丁"],
    meaning: "Làng",
    hint: "“むら” là làng. Chú ý hình của thành phần bên phải.",
    usage: "静かな村に住んでいます。 — Tôi sống ở một ngôi làng yên tĩnh."
  },
  {
    glyph: "洋",
    components: ["氵", "羊"],
    slot: 0,
    choices: ["扌", "氵", "忄", "冫", "亻"],
    meaning: "Biển lớn, phương Tây",
    hint: "“ようふく” là quần áo kiểu Tây. Phần bên trái là dạng bộ nước.",
    usage: "洋服を買います。 — Tôi mua quần áo kiểu Tây."
  },
  {
    glyph: "借",
    components: ["亻", "昔"],
    slot: 1,
    choices: ["者", "音", "昔", "首", "青"],
    meaning: "Mượn",
    hint: "“かりる” là đi mượn. Mảnh còn thiếu nằm bên phải bộ người.",
    usage: "図書館で本を借ります。 — Tôi mượn sách ở thư viện."
  },
  {
    glyph: "森",
    components: ["木", "木", "木"],
    slot: 0,
    choices: ["禾", "本", "木", "未", "米"],
    meaning: "Rừng rậm",
    hint: "“もり” là rừng rậm. Một thành phần ở trên, hai thành phần ở dưới.",
    usage: "森には鳥がたくさんいます。 — Trong rừng có nhiều chim."
  },
  {
    glyph: "晴",
    components: ["日", "青"],
    slot: 1,
    choices: ["言", "昔", "青", "寺", "生"],
    meaning: "Trời quang, nắng",
    hint: "“はれる” là trời quang. Mảnh bên trái liên quan đến mặt trời.",
    usage: "明日は晴れるでしょう。 — Có lẽ ngày mai trời sẽ nắng."
  },
  {
    glyph: "星",
    components: ["日", "生"],
    slot: 1,
    choices: ["王", "玉", "土", "生", "正"],
    meaning: "Ngôi sao",
    hint: "“ほし” là ngôi sao. Tìm thành phần nằm dưới phần hình mặt trời.",
    usage: "今夜は星がよく見えます。 — Tối nay có thể nhìn thấy rõ các ngôi sao."
  },
  {
    glyph: "細",
    components: ["糸", "田"],
    slot: 1,
    choices: ["由", "甲", "申", "田", "目"],
    meaning: "Mảnh, nhỏ",
    hint: "“ほそい” nghĩa là mảnh. Bên trái có thành phần chỉ sợi tơ.",
    usage: "この道はとても細いです。 — Con đường này rất hẹp."
  },
  {
    glyph: "活",
    components: ["氵", "舌"],
    slot: 1,
    choices: ["古", "吉", "舌", "告", "台"],
    meaning: "Sống, hoạt động",
    hint: "“せいかつ” là cuộc sống. Bên trái là bộ nước, bên phải có một ô phía dưới.",
    usage: "日本の生活に慣れました。 — Tôi đã quen với cuộc sống ở Nhật."
  },
  {
    glyph: "池",
    components: ["氵", "也"],
    slot: 1,
    choices: ["巴", "也", "己", "巳", "已"],
    meaning: "Ao",
    hint: "“いけ” là ao. Giữ bộ nước bên trái rồi tìm mảnh bên phải.",
    usage: "池に魚がいます。 — Trong ao có cá."
  },
  {
    glyph: "泳",
    components: ["氵", "永"],
    slot: 1,
    choices: ["水", "氷", "永", "求", "泉"],
    meaning: "Bơi",
    hint: "“およぐ” nghĩa là bơi. Phân biệt nét chấm ở phần trên mảnh bên phải.",
    usage: "夏はプールで泳ぎます。 — Mùa hè tôi bơi ở bể bơi."
  },
  {
    glyph: "橋",
    components: ["木", "喬"],
    slot: 1,
    choices: ["高", "京", "喬", "享", "亭"],
    meaning: "Cây cầu",
    hint: "“はし” trong câu này là cây cầu. Chú ý khung và các ô trong phần bên phải.",
    usage: "橋を渡って、右に曲がります。 — Qua cầu rồi rẽ phải."
  },
  {
    glyph: "荷",
    components: ["艹", "何"],
    slot: 1,
    choices: ["可", "何", "向", "同", "句"],
    meaning: "Hành lý, hàng hóa",
    hint: "“にもつ” nghĩa là hành lý. Mảnh thiếu nằm dưới bộ thực vật.",
    usage: "重い荷物を持っています。 — Tôi đang mang hành lý nặng."
  },
  {
    glyph: "宿",
    components: ["宀", "亻", "百"],
    slot: 2,
    choices: ["白", "自", "百", "目", "日"],
    meaning: "Chỗ trọ, lưu trú",
    hint: "“しゅくだい” là bài tập về nhà. Dưới mái có bộ người và mảnh còn thiếu.",
    usage: "宿題をしてから、寝ます。 — Tôi làm bài tập về nhà rồi mới ngủ."
  },
  {
    glyph: "信",
    components: ["亻", "言"],
    slot: 1,
    choices: ["音", "舌", "言", "告", "青"],
    meaning: "Tin tưởng, tin tức",
    hint: "“しんじる” là tin tưởng. Bên trái là bộ người, bên phải gợi đến lời nói.",
    usage: "友達の話を信じています。 — Tôi tin lời bạn mình."
  },
  {
    glyph: "返",
    components: ["辶", "反"],
    slot: 1,
    choices: ["友", "反", "及", "皮", "支"],
    meaning: "Trả lại",
    hint: "“かえす” là trả lại. Tìm phần nằm trong nét chỉ sự chuyển động.",
    usage: "明日、図書館に本を返します。 — Ngày mai tôi trả sách cho thư viện."
  },
  {
    glyph: "貸",
    components: ["代", "貝"],
    slot: 0,
    choices: ["伐", "休", "代", "付", "化"],
    meaning: "Cho mượn",
    hint: "“かす” là cho mượn. Phía dưới có thành phần hình vỏ sò.",
    usage: "友達に傘を貸しました。 — Tôi đã cho bạn mượn ô."
  },
  {
    glyph: "冷",
    components: ["冫", "令"],
    slot: 0,
    choices: ["氵", "冫", "忄", "扌", "亻"],
    meaning: "Lạnh",
    hint: "“つめたい” là lạnh khi chạm vào. Đếm kỹ số nét của phần bên trái.",
    usage: "冷たい水を飲みたいです。 — Tôi muốn uống nước lạnh."
  },
  {
    glyph: "拾",
    components: ["扌", "合"],
    slot: 1,
    choices: ["古", "台", "合", "吉", "告"],
    meaning: "Nhặt",
    hint: "“ひろう” nghĩa là nhặt lên. Bên trái có bộ tay.",
    usage: "道で財布を拾いました。 — Tôi đã nhặt được ví trên đường."
  },
  {
    glyph: "指",
    components: ["扌", "旨"],
    slot: 1,
    choices: ["音", "早", "昔", "旨", "昌"],
    meaning: "Ngón tay, chỉ",
    hint: "“ゆび” là ngón tay. Mảnh bên phải có một ô ở phía dưới.",
    usage: "指で地図の駅を示します。 — Tôi dùng ngón tay chỉ nhà ga trên bản đồ."
  },
  {
    glyph: "助",
    components: ["且", "力"],
    slot: 0,
    choices: ["目", "且", "自", "田", "旦"],
    meaning: "Giúp đỡ",
    hint: "“たすける” nghĩa là giúp đỡ. Tìm mảnh bên trái phần biểu thị sức lực.",
    usage: "困っている人を助けます。 — Tôi giúp người đang gặp khó khăn."
  },
  {
    glyph: "相",
    components: ["木", "目"],
    slot: 1,
    choices: ["日", "田", "目", "自", "白"],
    meaning: "Lẫn nhau, đối phương",
    hint: "“そうだん” là bàn bạc, xin ý kiến. Mảnh bên phải gợi đến con mắt.",
    usage: "先生に相談しました。 — Tôi đã trao đổi, xin ý kiến giáo viên."
  }
];
const RADIO_SENTENCE_SUPPORT = {
  "daily-japanese-plan": ["わたしはまいにちにほんごをべんきょうするつもりです。", "Tôi định học tiếng Nhật mỗi ngày."],
  "book-reading-experience": ["わたしはこのほんをよんだことがあります。", "Tôi đã từng đọc cuốn sách này."],
  "rain-stay-home": ["きょうはあめがふっているので、いえにいます。", "Hôm nay trời đang mưa nên tôi ở nhà."],
  "brush-before-bed": ["わたしはねるまえに、かならずはをみがきます。", "Trước khi ngủ, tôi luôn đánh răng."],
  "work-for-family": ["わたしはかぞくのために、まいにちいっしょうけんめいはたらいています。", "Vì gia đình, ngày nào tôi cũng làm việc hết sức mình."],
  "alarm-wake-early": ["わたしはあさはやくおきられるように、あらーむをせっとしました。", "Tôi đã đặt báo thức để có thể dậy sớm vào buổi sáng."],
  "practice-write-kanji": ["まいにちれんしゅうしたら、かんじがかけるようになりました。", "Sau khi luyện tập mỗi ngày, tôi đã có thể viết chữ Kanji."],
  "arrive-japan-speaking": ["にほんにきてさんかげつで、にほんごがすこしはなせるようになりました。", "Sau ba tháng đến Nhật, tôi đã có thể nói được một chút tiếng Nhật."],
  "switch-off-unused-lights": ["わたしはいえではつかわないでんきをすぐけすようにしています。", "Ở nhà, tôi luôn cố gắng tắt ngay những đèn không dùng đến."],
  "advice-take-umbrella": ["あめがふりそうですから、かさをもっていったほうがいいです。", "Có vẻ trời sắp mưa, bạn nên mang theo ô."],
  "tell-friend-about-movie": ["きのう、ともだちはそのえいがはおもしろいといっていました。", "Hôm qua, bạn tôi nói rằng bộ phim đó rất thú vị."],
  "ask-tanaka-come-early": ["たなかさんに、あしたはやくくるようにいってください。", "Hãy nhắn anh Tanaka ngày mai đến sớm."],
  "new-watch-found": ["あたらしいのをかったあとで、なくしたとけいがみつかりました。", "Sau khi mua cái mới, tôi lại tìm thấy chiếc đồng hồ đã làm mất."],
  "sunday-rest-at-home": ["にちようびはどこもいかないで、うちでゆっくりやすみます。", "Chủ nhật tôi không đi đâu, chỉ nghỉ ngơi thoải mái ở nhà."],
  "no-time-for-breakfast": ["けさはじかんがなくて、あさごはんをゆっくりたべられませんでした。", "Sáng nay tôi không có thời gian nên không thể thong thả ăn sáng."],
  "check-medicine-permission": ["きょうはこのくすりをのんでもいいかどうか、いしゃにきいてください。", "Hôm nay hãy hỏi bác sĩ xem có được uống thuốc này hay không."],
  "friend-birthday-book": ["ともだちがたんじょうびのぷれぜんとにほんをくれました。", "Bạn tôi đã tặng tôi một cuốn sách làm quà sinh nhật."],
  "difficult-problem-try": ["このもんだいはすこしむずかしそうですが、じぶんでやってみます。", "Bài này có vẻ hơi khó nhưng tôi sẽ thử tự làm."],
  "call-teacher-and-return": ["せんせいをよんできますから、ここですこしまってください。", "Tôi sẽ đi gọi thầy cô rồi quay lại, bạn hãy đợi ở đây một chút."],
  "warm-room-for-laundry": ["せんたくものがかわかないので、へやをあたたかくします。", "Vì đồ giặt không khô nên tôi sẽ làm căn phòng ấm lên."],
  "expensive-computer-hard-use": ["このぱそこんはたかいのに、そうさがむずかしくてつかいにくいです。", "Máy tính này đắt nhưng thao tác lại phức tạp, khó sử dụng."],
  "just-graduated-new-job": ["だいがくをそつぎょうしたばかりで、まだしごとになれていません。", "Tôi vừa mới tốt nghiệp đại học nên vẫn chưa quen với công việc."],
  "weather-report-colder": ["てんきよほうによると、あしたはきょうよりもっとさむくなるそうです。", "Theo dự báo thời tiết, nghe nói ngày mai sẽ lạnh hơn hôm nay."],
  "read-instructions-before-use": ["ごりようのまえに、このせつめいをさいごまでよくおよみください。", "Trước khi sử dụng, xin hãy đọc kỹ phần hướng dẫn này đến hết."]
};
const items = [{ "id": "eh-001", "tokens": ["私", "は", "学校", "に", "行きます", "。"], "errorIndex": 3, "correct": "へ", "vi": "Tôi đi đến trường.", "explanation": { "core": "方向 (hướng tới) dùng trợ từ へ tự nhiên hơn に cho động từ di chuyển 行く, 来る, 帰る.", "pattern": "N + へ + 行く/来る/帰る" } }, { "id": "eh-002", "tokens": ["彼", "を", "先生", "です", "。"], "errorIndex": 1, "correct": "は", "vi": "Anh ấy là giáo viên.", "explanation": { "core": "Câu xác định (A là B) dùng trợ từ は đánh dấu chủ đề; を là tân ngữ, không hợp.", "pattern": "N + は + N + です" } }, { "id": "eh-003", "tokens": ["昨日", "映画", "に", "見ました", "。"], "errorIndex": 2, "correct": "を", "vi": "Hôm qua tôi đã xem phim.", "explanation": { "core": "見る là tha động từ; đối tượng 映画 phải dùng trợ từ を.", "pattern": "N + を + tha động từ" } }, { "id": "eh-004", "tokens": ["この", "本", "が", "難しいです", "。"], "errorIndex": 2, "correct": "は", "vi": "Sách này khó.", "explanation": { "core": "Khi nêu chủ đề để bình luận (câu chủ đề) dùng は, không が.", "pattern": "Topic + は + adj + です" } }, { "id": "eh-005", "tokens": ["私", "は", "毎日", "牛乳", "が", "飲みます", "。"], "errorIndex": 4, "correct": "を", "vi": "Mỗi ngày tôi uống sữa.", "explanation": { "core": "飲む là tha động từ; đối tượng trực tiếp 牛乳 phải dùng を.", "pattern": "N + を + 飲む" } }, { "id": "eh-006", "tokens": ["友達", "に", "手紙", "に", "書きました", "。"], "errorIndex": 3, "correct": "を", "vi": "Tôi đã viết thư cho bạn.", "explanation": { "core": "手紙 là tân ngữ (đối tượng) của 書く — dùng を; 友達に (người nhận) đã đúng.", "pattern": "[Người nhận] + に + [Tân ngữ] + を + 書く" } }, { "id": "eh-007", "tokens": ["雨", "で", "降っています", "。"], "errorIndex": 1, "correct": "が", "vi": "Trời đang mưa.", "explanation": { "core": "降る là tự động từ; chủ ngữ 雨 đi với が (hiện tượng tự nhiên).", "pattern": "自然現象 + が + tự động từ" } }, { "id": "eh-008", "tokens": ["私", "の", "父", "は", "医者", "が", "なりました", "。"], "errorIndex": 5, "correct": "に", "vi": "Bố tôi trở thành bác sĩ.", "explanation": { "core": "Cấu trúc 'trở thành X' dùng N + に + なる; không dùng が.", "pattern": "N + に + なる" } }, { "id": "eh-009", "tokens": ["東京", "に", "住んでいます", "。"], "errorIndex": null, "correct": null, "_noError": true, "vi": "Tôi sống ở Tokyo.", "explanation": { "core": "住む đi với に (nơi cư trú) — câu này đúng. Mồi đánh lừa." } }, { "id": "eh-010", "tokens": ["学校", "から", "家", "まで", "歩きます", "。"], "errorIndex": null, "correct": null, "_noError": true, "vi": "Tôi đi bộ từ trường đến nhà.", "explanation": { "core": "から…まで (từ…đến…) là cặp đúng — câu không có lỗi." } }];
const errorHunt = {
  items
};
const DUEL_GLYPH_GROUPS = [
  "待持特時",
  "近折断所",
  "末未本木",
  "大太犬天",
  "土士工王",
  "日目田白",
  "人入八又",
  "千干午牛",
  "言計語話",
  "校村林森",
  "右左石"
].map((group) => [...group]);
const REPAIR_DISTRACTORS = {
  "eh-002": ["を", "に", "で"],
  "eh-003": ["に", "で", "へ"],
  "eh-005": ["が", "に", "へ"],
  "eh-006": ["に", "で", "へ"],
  "eh-007": ["で", "を", "へ"],
  "eh-008": ["が", "を", "へ"]
};
const SOUND_CONTRAST_WORDS = /* @__PURE__ */ new Set([
  "買う/通う",
  "行く/行ける",
  "見る/見える",
  "飲む/飲み込む",
  "開ける/開く",
  "起きる/置く",
  "帰る/変わる",
  "聞く/聞こえる",
  "着く/付ける",
  "住む/済ます",
  "乗る/乗せる",
  "手伝う/手伝い",
  "取る/取れる"
]);
const LADDER_VERBS = /* @__PURE__ */ new Set([
  "会う",
  "買う",
  "飲む",
  "読む",
  "書く",
  "聞く",
  "話す",
  "待つ",
  "立つ",
  "泳ぐ",
  "帰る",
  "入る",
  "持つ",
  "遊ぶ",
  "死ぬ",
  "食べる",
  "見る",
  "寝る",
  "起きる",
  "教える",
  "借りる",
  "する",
  "来る"
]);
const clean = (value) => typeof value === "string" ? value.trim() : "";
const normalized = (value) => clean(value).normalize("NFKC").toLocaleLowerCase("vi");
const asArray = (value) => Array.isArray(value) ? value : [];
function flattenRows(rows, kind, sectionId) {
  return asArray(rows).flatMap((row) => {
    if (!row || typeof row !== "object") return [];
    const children = row.entries || row.patterns;
    if (Array.isArray(children)) {
      if (sectionId != null && String(row.id) !== String(sectionId)) return [];
      return children.map((item) => ({ ...row.level ? { level: row.level } : {}, ...item, kind }));
    }
    if (sectionId != null && String(row.sectionId) !== String(sectionId)) return [];
    return [{ ...row, kind }];
  });
}
function grammarExample(item) {
  const examples = [...asArray(item.examples), item.example].map(parseExample);
  return examples.find((ex) => (ex == null ? void 0 : ex.jp) && ex.vi && /[。？！?!]/.test(ex.jp) && !/[a-zA-Z\[\]{}=→]/.test(ex.jp) && ex.jp !== ex.vi);
}
function adaptItem(item, section, lessonId) {
  const accessors = accessorsFor(item);
  const example = item.kind === "grammar" ? grammarExample(item) : getFirstExample(item);
  const prompt = item.kind === "grammar" ? example == null ? void 0 : example.jp : accessors.getQuestion(item);
  const answerLabel = item.kind === "grammar" ? example == null ? void 0 : example.vi : accessors.getAnswer(item);
  const itemKey = getQuestionKey(item);
  if (!clean(prompt) || !clean(answerLabel) || !itemKey || normalized(prompt) === normalized(answerLabel)) return null;
  const reading = accessors.getReading(item);
  const exampleMeaning = clean((example == null ? void 0 : example.vi) || item.exMeaning);
  const repeatsQuestion = normalized(example == null ? void 0 : example.jp) === normalized(prompt) && normalized(exampleMeaning) === normalized(answerLabel);
  const evidence = (example == null ? void 0 : example.jp) && exampleMeaning && !repeatsQuestion ? `${example.jp} — ${exampleMeaning}` : "";
  return {
    id: `godot:${section}:${lessonId != null ? `${lessonId}:` : ""}${itemKey}`,
    itemKey,
    section,
    prompt: clean(prompt),
    answerLabel: clean(answerLabel),
    ...item.kind === "grammar" ? {} : { reading },
    feedbackItems: [{
      text: clean(prompt),
      translation: clean(answerLabel),
      ...item.kind === "grammar" ? { romaji: example == null ? void 0 : example.romaji } : { reading }
    }],
    explanation: [clean(answerLabel), reading, evidence].filter(Boolean).join(" — "),
    hint: item.kind === "grammar" ? clean(item.structure) || "Đọc lại câu ví dụ và chú ý cách dùng mẫu ngữ pháp." : reading || "Xem lại thẻ kiến thức rồi thử chọn lại.",
    alternatives: asArray(item.altMeanings).map(normalized)
  };
}
function withItemChoices(pool, limit) {
  const seen = /* @__PURE__ */ new Set();
  const answersByPrompt = /* @__PURE__ */ new Map();
  for (const question of pool) {
    const prompt = normalized(question.prompt);
    if (!answersByPrompt.has(prompt)) answersByPrompt.set(prompt, /* @__PURE__ */ new Set());
    answersByPrompt.get(prompt).add(normalized(question.answerLabel));
  }
  const questions = [];
  for (const [index, question] of pool.entries()) {
    if (questions.length >= limit) break;
    if (seen.has(question.id)) continue;
    seen.add(question.id);
    const valid = /* @__PURE__ */ new Set([
      normalized(question.answerLabel),
      ...question.alternatives,
      ...answersByPrompt.get(normalized(question.prompt))
    ]);
    const wrongs = [];
    for (let step = 1; step < pool.length && wrongs.length < 3; step++) {
      const other = pool[(index + step) % pool.length];
      const answer = normalized(other.answerLabel);
      if (valid.has(answer) || other.alternatives.includes(normalized(question.answerLabel))) continue;
      valid.add(answer);
      wrongs.push(other.answerLabel);
    }
    if (wrongs.length < 2) continue;
    const correctIndex = index % (wrongs.length + 1);
    const choices = [...wrongs];
    choices.splice(correctIndex, 0, question.answerLabel);
    const result = { ...question };
    delete result.alternatives;
    questions.push({ ...result, choices, correctIndex });
  }
  return questions;
}
function comprehensionQuestions(section, rows, options) {
  const seen = /* @__PURE__ */ new Set();
  return asArray(rows).flatMap((lesson, lessonIndex) => {
    var _a;
    const lessonId = (_a = lesson == null ? void 0 : lesson.id) != null ? _a : lessonIndex;
    if (options.lessonId != null && String(lessonId) !== String(options.lessonId)) return [];
    const text = clean(section === "reading" ? (lesson == null ? void 0 : lesson.bodyJa) || (lesson == null ? void 0 : lesson.text) : asArray(lesson == null ? void 0 : lesson.turns).map((turn) => clean(turn.text)).filter(Boolean).join("\n"));
    if (!text) return [];
    return asArray(lesson.questions).flatMap((question, index) => {
      var _a2, _b, _c;
      const prompt = clean((question == null ? void 0 : question.prompt) || (question == null ? void 0 : question.q));
      const choices = asArray((question == null ? void 0 : question.options) || (question == null ? void 0 : question.opts)).map(clean);
      const answer = (_a2 = question == null ? void 0 : question.answer) != null ? _a2 : question == null ? void 0 : question.ans;
      const explanation = clean((question == null ? void 0 : question.explanation) || (question == null ? void 0 : question.explain));
      const id = `godot:${section}:${lessonId}:${(_b = question == null ? void 0 : question.id) != null ? _b : index}`;
      if (!prompt || !explanation || !Number.isInteger(answer) || answer < 0 || answer >= choices.length || choices.length < 2 || choices.length > 4 || choices.some((choice) => !choice) || new Set(choices.map(normalized)).size !== choices.length || seen.has(id)) return [];
      seen.add(id);
      const correctIndex = (lessonIndex + index) % choices.length;
      const offset = (answer - correctIndex + choices.length) % choices.length;
      const rotated = [...choices.slice(offset), ...choices.slice(0, offset)];
      return [{
        id,
        itemKey: `${section}:${lessonId}:${(_c = question == null ? void 0 : question.id) != null ? _c : index}`,
        section,
        prompt,
        choices: rotated,
        correctIndex,
        answerLabel: choices[answer],
        explanation,
        feedbackItems: section === "reading" ? [{ text, reading: lesson.bodyFuri, translation: lesson.bodyVi }] : asArray(lesson.turns).map((turn) => ({ text: turn.text, reading: turn.reading, romaji: turn.romaji, translation: turn.vi })),
        hint: section === "listening" ? "Nghe lại bài hoặc mở bản chép lời để tìm thông tin." : "Tìm câu chứa thông tin được hỏi trong đoạn văn.",
        ...section === "reading" ? { context: text } : { audioText: text, transcript: text }
      }];
    });
  });
}
function buildGodotLearningQuestions(section, source = {}, options = {}) {
  var _a, _b;
  if (isN5Only()) source = getN5PracticeSource(source);
  const scope = { sectionId: source.sectionId, lessonId: source.lessonId, ...options };
  const limit = Number.isFinite(scope.limit) ? Math.max(0, Math.floor(scope.limit)) : 8;
  if (!limit) return [];
  if (section === "reading" || section === "listening") {
    const rows = section === "reading" ? (_a = source.reading) != null ? _a : readingData.passages : (_b = source.listening) != null ? _b : listeningData.scripts;
    return comprehensionQuestions(section, rows, scope).slice(0, limit);
  }
  return withItemChoices(itemPool(section, source, scope), limit);
}
function itemPool(section, source, scope) {
  if (section === "minna") {
    const lessons = source.minna && typeof source.minna === "object" ? Object.entries(source.minna) : [];
    return lessons.filter(([id]) => scope.lessonId == null || String(id) === String(scope.lessonId)).flatMap(([id, lesson]) => [
      ...flattenRows(lesson == null ? void 0 : lesson.vocab, "vocab"),
      ...flattenRows(lesson == null ? void 0 : lesson.grammar, "grammar")
    ].map((item) => adaptItem(item, section, id)).filter(Boolean));
  }
  if (!["vocab", "kanji", "grammar"].includes(section)) return [];
  return flattenRows(source[section], section, scope.sectionId).map((item) => adaptItem(item, section)).filter(Boolean);
}
const SENTENCE_MODELS = [
  { prompt: "Tôi định học tiếng Nhật mỗi ngày.", reading: "わたしはまいにちにほんごをべんきょうするつもりです。", chunks: ["私は", "毎日", "日本語を", "勉強するつもりです。"], variants: [[1, 0, 2, 3], [0, 2, 1, 3]], hint: "Cụm “つもりです” diễn tả dự định và nằm ở cuối câu." },
  { prompt: "Tôi đã từng đọc cuốn sách này.", reading: "このほんをよんだことがあります。", chunks: ["この本を", "読んだ", "ことが", "あります。"], hint: "Dùng động từ thể た trước “ことがあります” để nói về trải nghiệm." },
  { prompt: "Vì trời mưa nên tôi ở nhà.", reading: "あめがふっているので、いえにいます。", chunks: ["雨が", "降っているので、", "家に", "います。"], hint: "Mệnh đề với “ので” nêu lý do trước khi nói kết quả." },
  { prompt: "Trước khi đi ngủ, tôi luôn đánh răng.", reading: "ねるまえに、かならずはをみがきます。", chunks: ["寝る前に、", "必ず", "歯を", "磨きます。"], variants: [[0, 2, 1, 3]], hint: "“動詞 + 前に” cho biết việc nào xảy ra trước." }
];
function puzzleQuestion(id, kind, prompt, targets, tiles, hint, displayOrder) {
  return {
    id,
    kind,
    prompt,
    targets,
    hint,
    choices: displayOrder.map((index) => tiles[index]),
    correctOrder: tiles.map((_, index) => displayOrder.indexOf(index))
  };
}
const MATCH_ORDERS = [[2, 0, 1], [1, 0, 2], [0, 2, 1]];
const SENTENCE_ORDERS = [[2, 3, 0, 1], [3, 0, 2, 1], [1, 3, 0, 2], [2, 0, 1, 3]];
function matchingPairs(pool, limit = 9) {
  const prompts = /* @__PURE__ */ new Set();
  const answers = /* @__PURE__ */ new Set();
  const pairs = [];
  for (const item of pool) {
    if (pairs.length === limit) break;
    if (!/:[vk]:/.test(item.id) || item.prompt.length > 14 || item.answerLabel.length > 44) continue;
    const key = normalized(item.prompt);
    const answer = normalized(item.answerLabel);
    const alternatives = [answer, ...item.alternatives];
    if (prompts.has(key) || alternatives.some((value) => answers.has(value))) continue;
    prompts.add(key);
    alternatives.forEach((value) => answers.add(value));
    pairs.push(item);
  }
  return pairs;
}
function matchQuestion(id, group, index) {
  return {
    ...puzzleQuestion(
      id,
      "match",
      "Ghép từ với nghĩa",
      group.map((item) => item.prompt),
      group.map((item) => item.answerLabel),
      "Đọc từng từ tiếng Nhật trước rồi chọn nghĩa tương ứng.",
      MATCH_ORDERS[index]
    ),
    feedbackItems: group.flatMap((item) => item.feedbackItems || [])
  };
}
function minnaPuzzles(lessonId, source, mistakes) {
  var _a, _b;
  const lesson = (_a = source.minna) == null ? void 0 : _a[lessonId];
  if (!lesson) return [];
  const references = (_b = minnaSentenceReferences[lessonId]) != null ? _b : [];
  const candidates = minnaSentenceCandidates(lessonId, lesson, references, mistakes);
  const pool = itemPool("minna", source, { lessonId }).map((item) => {
    const key = puzzleMistakeKey(mistakes, item.itemKey);
    return { ...item, key, priority: puzzleMistakePriority(mistakes, key) };
  }).sort((left, right) => right.priority - left.priority);
  const pairs = matchingPairs(pool);
  const formatSentence = (candidate, index, warmup = false) => {
    const { id, priority } = candidate;
    const size = warmup ? 2 : candidate.chunks.length;
    return {
      ...buildMinnaSentenceQuestion(candidate, warmup ? `${id}:warmup` : id, size, (length) => rotatedOrder(length, index)),
      reviewWarmup: warmup,
      stage: `${size} thẻ${priority > 0 ? " · Ôn lỗi" : ""}`
    };
  };
  const round = [];
  const prioritySentence = [...candidates].reverse().sort((left, right) => right.priority - left.priority)[0];
  if ((prioritySentence == null ? void 0 : prioritySentence.priority) && prioritySentence.chunks.length > 2 && prioritySentence !== candidates[0]) {
    round.push(formatSentence(prioritySentence, 0, true));
  }
  for (let index = 0; index < Math.max(candidates.length, Math.floor(pairs.length / 3)); index++) {
    const group = pairs.slice(index * 3, index * 3 + 3);
    if (group.length === 3) {
      round.push({
        ...matchQuestion(`godot:minna:${lessonId}:match:${index}`, group, index),
        mistakeKeys: group.map((item) => item.key),
        stage: group.some((item) => item.priority > 0) ? "Ôn lỗi từ vựng" : "Ghép từ"
      });
    }
    if (candidates[index]) round.push(formatSentence(candidates[index], index));
  }
  return round;
}
function buildGodotPuzzles(section, source, scope = {}, mistakes = {}) {
  if (isN5Only()) source = getN5PracticeSource(source);
  if (section === "minna") return minnaPuzzles(scope.lessonId, source, mistakes);
  const pairs = matchingPairs(itemPool(section, source, scope));
  if (isN5Only()) return pairs.length >= 3 ? [matchQuestion("godot:n5:match", pairs.slice(0, 3), 0)] : [];
  return SENTENCE_MODELS.flatMap(({ prompt, chunks, hint, reading, variants = [] }, index) => {
    const group = pairs.slice(index * 3, index * 3 + 3);
    const sentence = puzzleQuestion(
      `godot:sentence:${index}`,
      "sentence",
      prompt,
      [],
      chunks,
      hint,
      SENTENCE_ORDERS[index]
    );
    sentence.alternateOrders = variants.map((variant) => variant.map((index2) => sentence.correctOrder[index2]));
    sentence.feedbackItems = [{ text: chunks.join(""), reading, translation: prompt }];
    if (group.length !== 3) return [sentence];
    const match = matchQuestion(`godot:match:${index}`, group, index);
    return [match, sentence];
  });
}
function buildMinnaArcade(source, lessonId, mistakes = {}) {
  if (isN5Only()) source = getN5PracticeSource(source);
  const puzzles = minnaPuzzles(lessonId, source, mistakes);
  const match = puzzles.find((question) => question.kind === "match");
  const sentences = puzzles.filter((question) => question.kind === "sentence" && !question.reviewWarmup);
  if (match && sentences.length > 1) return [match, sentences[0], sentences.at(-1)];
  return sentences.slice(0, 3);
}
function meaningAliases(value) {
  const aliases = [];
  let depth = 0;
  let start = 0;
  const text = clean(value);
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if ("(（[".includes(char)) depth++;
    else if (")）]".includes(char)) depth = Math.max(0, depth - 1);
    else if (depth === 0 && /[;,/、]/.test(char)) {
      aliases.push(normalized(text.slice(start, index)));
      start = index + 1;
    }
  }
  aliases.push(normalized(text.slice(start)));
  return [normalized(text), ...aliases].filter(Boolean);
}
function shuffled(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function practiceOrder(size, random) {
  const order = shuffled(Array.from({ length: size }, (_, index) => index), random);
  if (size > 1 && order.every((value, index) => value === index)) order.push(order.shift());
  return order;
}
function freshPracticePool(pool, keyFor, random, recentKeys, preference = () => 0) {
  const recent = new Map(recentKeys.map((key, index) => [key, index]));
  return shuffled(pool, random).sort((left, right) => {
    var _a, _b;
    return ((_a = recent.get(keyFor(left))) != null ? _a : -1) - ((_b = recent.get(keyFor(right))) != null ? _b : -1) || preference(left) - preference(right);
  });
}
function rankedPracticeReviews(pool, keyFor, reviewKeys) {
  const byKey = new Map(pool.map((item) => [keyFor(item), item]));
  return [...new Set(reviewKeys)].flatMap((key) => byKey.has(key) ? [byKey.get(key)] : []).slice(0, 2);
}
function practiceVariants(buildVariant, review = false) {
  const variants = Array.from({ length: 3 }, (_, level) => ({
    ...buildVariant(level),
    stage: `Mức ${level + 1}${review ? " · Ôn lỗi" : ""}`
  }));
  return { ...variants[0], variants };
}
function practiceMemory(source, random, recentKeys, reviewKeys) {
  var _a;
  const rows = [...flattenRows(source.vocab, "vocab"), ...flattenRows(source.kanji, "kanji")].sort((left, right) => Number(right.level === "N4") - Number(left.level === "N4"));
  const pool = rows.map((item) => {
    const adapted = adaptItem(item, item.kind);
    return adapted && { ...adapted, isN4: item.level === "N4" };
  }).filter((item) => item && /[\u3040-\u30ff\u3400-\u9fff]/.test(item.prompt) && /[a-zA-ZÀ-ỹ]/.test(item.answerLabel));
  const aliasesByPrompt = /* @__PURE__ */ new Map();
  for (const item of pool) {
    const key = normalized(item.prompt);
    const aliases = (_a = aliasesByPrompt.get(key)) != null ? _a : /* @__PURE__ */ new Set();
    [...meaningAliases(item.answerLabel), ...item.alternatives.flatMap(meaningAliases)].forEach((alias) => aliases.add(alias));
    aliasesByPrompt.set(key, aliases);
  }
  const reviewRank = new Map([...new Set(reviewKeys)].map((key, index) => [key, index]));
  const candidates = pool.map((item) => ({
    ...item,
    alternatives: [...aliasesByPrompt.get(normalized(item.prompt))]
  })).sort((left, right) => {
    var _a2, _b;
    return ((_a2 = reviewRank.get(left.itemKey)) != null ? _a2 : reviewRank.size) - ((_b = reviewRank.get(right.itemKey)) != null ? _b : reviewRank.size);
  });
  const pairs = matchingPairs(candidates, Infinity);
  if (pairs.length < 6) return [];
  const ordered = freshPracticePool(
    pairs,
    (item) => item.itemKey,
    random,
    recentKeys,
    (item) => Number(item.answerLabel.length > 24) * 2 + Number(!item.isN4)
  );
  const count = ordered.length < 9 ? 2 : ordered.length < 15 ? 3 : Math.min(5, Math.floor(ordered.length / 5));
  const total = Math.min(ordered.length, count * 5);
  const size = Math.floor(total / count);
  const reviews = rankedPracticeReviews(ordered, (item) => item.itemKey, reviewKeys);
  const reserved = new Set(reviews.map((item) => item.itemKey));
  let remaining = ordered.filter((item) => !reserved.has(item.itemKey));
  return Array.from({ length: count }, (_, index) => {
    const groupSize = size + Number(index < total % count);
    const focus = reviews[index];
    const fillers = focus ? [...remaining].sort((left, right) => Number(reviewRank.has(left.itemKey)) - Number(reviewRank.has(right.itemKey))) : remaining;
    const group = [...focus ? [focus] : [], ...fillers.slice(0, groupSize - Number(Boolean(focus)))];
    const used = new Set(group.map((item) => item.itemKey));
    remaining = remaining.filter((item) => !used.has(item.itemKey));
    const contentKeys = group.map((item) => item.itemKey);
    const id = `godot:practice:memory:${[...contentKeys].sort().map(encodeURIComponent).join("|")}`;
    return practiceVariants((level) => {
      const items2 = group.slice(0, Math.min(3 + level, group.length));
      return {
        ...puzzleQuestion(
          id,
          "memory",
          "Ghép từ với nghĩa",
          items2.map((item) => item.prompt),
          items2.map((item) => item.answerLabel),
          "",
          practiceOrder(items2.length, random)
        ),
        contentKeys,
        targetKeys: items2.map((item) => item.itemKey),
        feedbackItems: items2.flatMap((item) => item.feedbackItems || [])
      };
    }, Boolean(focus));
  });
}
function practiceReviewOrder(pool, keyFor, random, recentKeys, reviewKeys) {
  const ordered = freshPracticePool(pool, keyFor, random, recentKeys);
  const reviews = rankedPracticeReviews(ordered, keyFor, reviewKeys);
  const reserved = new Set(reviews.map(keyFor));
  return [...reviews, ...ordered.filter((item) => !reserved.has(keyFor(item)))].slice(0, 5).map((item, index) => ({ item, review: index < reviews.length }));
}
function practiceRadio(random, recentKeys, reviewKeys) {
  return practiceReviewOrder(RADIO_PRACTICE_MODELS, (model) => `godot:practice:radio:${model.id}`, random, recentKeys, reviewKeys).map(({ item: { id: modelId, chunks, hint }, review }) => {
    const id = `godot:practice:radio:${modelId}`;
    const audioText = chunks.join("");
    const [reading, translation] = RADIO_SENTENCE_SUPPORT[modelId] || [];
    return practiceVariants((level) => {
      const size = 3 + level;
      const tiles = Array.from({ length: size }, (_, index) => chunks.slice(
        Math.floor(index * chunks.length / size),
        Math.floor((index + 1) * chunks.length / size)
      ).join(""));
      return {
        ...puzzleQuestion(
          id,
          "sentence",
          "Nghe rồi xếp các toa.",
          [],
          tiles,
          hint,
          practiceOrder(size, random)
        ),
        audioText,
        transcript: audioText,
        contentKeys: [id],
        feedbackItems: [{ text: audioText, reading, translation }]
      };
    }, review);
  });
}
const kanjiLevel = (item) => item.level || kanjiLevel$1(item.character || item.kanji);
const kanjiLabel = (level) => level === "extended" ? "Kanji mở rộng" : `Kanji ${level}`;
function practiceKanjiRows(source, sectionId) {
  const rows = flattenRows(source.kanji, "kanji", sectionId);
  const levels = new Set(rows.map(kanjiLevel));
  return sectionId != null || levels.size <= 1 ? rows : rows.filter((item) => kanjiLevel(item) === "N4");
}
function practiceForgeModels(source, sectionId) {
  if (!Array.isArray(source.kanji)) return sectionId == null ? FORGE_PRACTICE_MODELS.filter((item) => kanjiLevel$1(item.glyph) === "N4") : [];
  const glyphs = new Set(practiceKanjiRows(source, sectionId).map((item) => item.character || item.kanji));
  return FORGE_PRACTICE_MODELS.filter((item) => glyphs.has(item.glyph));
}
function practiceForge(source, { sectionId, random, recentKeys, reviewKeys }) {
  return practiceReviewOrder(practiceForgeModels(source, sectionId), (model) => `godot:practice:forge:${model.glyph}`, random, recentKeys, reviewKeys).map(({ item: { glyph, components, slot, choices: sourceChoices, meaning, hint, usage }, review }) => {
    const id = `godot:practice:forge:${glyph}`;
    const answer = components[slot];
    const wrongs = shuffled(sourceChoices.filter((choice) => choice !== answer), random);
    return practiceVariants((level) => {
      const choices = shuffled([answer, ...wrongs.slice(0, 2 + level)], random);
      return {
        id,
        glyph,
        parts: components.map((part, position) => position === slot ? "" : part),
        prompt: `Mảnh nào tạo chữ “${meaning.toLocaleLowerCase("vi")}”?`,
        hint,
        choices,
        correctIndex: choices.indexOf(answer),
        contentKeys: [id],
        explanation: `${components.join(" + ")} → ${glyph}: ${meaning}. ${usage}`
      };
    }, review);
  });
}
function illustratedVocabSource(source, { lessonId, sectionId }) {
  var _a, _b;
  const canonical = flattenRows(source.vocab, "vocab", sectionId);
  if (lessonId == null) return { vocab: canonical };
  const expanded = asArray((_b = (_a = source.minna) == null ? void 0 : _a[lessonId]) == null ? void 0 : _b.vocab).filter((item) => item && typeof item === "object");
  if (expanded.length) {
    const sectionKeys = new Set(canonical.map(getQuestionKey));
    return { vocab: expanded.filter((item) => sectionId == null || sectionKeys.has(getQuestionKey({ ...item, kind: "vocab" }))).map((item) => ({ ...item, kind: "vocab", level: Number(lessonId) >= 26 ? "N4" : "N5" })) };
  }
  return { vocab: canonical.filter((item) => asArray(item.lessonIds).some((id) => String(id) === String(lessonId))) };
}
function illustratedChoice(id, prompt, answer, wrongs, level, random, details) {
  const choices = shuffled([answer, ...wrongs.slice(0, Math.min(2 + level, wrongs.length))], random);
  return { id, kind: "choice", prompt, ...details, choices, correctIndex: choices.indexOf(answer) };
}
function practiceMarket(source, options) {
  const { random, recentKeys, reviewKeys, lessonId } = options;
  const scoped = illustratedVocabSource(source, options);
  const pool = itemPool("vocab", scoped, {});
  const choices = withItemChoices(pool, Infinity);
  const byKey = new Map(choices.map((question) => [question.itemKey, question]));
  return practiceReviewOrder([...byKey.values()], (item) => item.itemKey, random, recentKeys, reviewKeys).map(({ item, review }) => {
    const id = `godot:practice:market:${encodeURIComponent(item.itemKey)}`;
    const wrongs = shuffled(item.choices.filter((_, index) => index !== item.correctIndex), random);
    return practiceVariants((level) => illustratedChoice(
      id,
      `Khách gọi “${item.prompt}”.`,
      item.answerLabel,
      wrongs,
      level,
      random,
      {
        itemKey: item.itemKey,
        section: "vocab",
        contentKeys: [item.itemKey],
        audioText: item.prompt,
        cardText: item.prompt,
        cardReading: item.reading,
        feedbackItems: item.feedbackItems,
        hint: item.hint,
        explanation: item.explanation,
        context: lessonId == null ? void 0 : `Minna · Bài ${lessonId}`
      }
    ), review);
  });
}
function practiceOrchard(source, options) {
  const { lessonId } = options;
  return practiceMemory(illustratedVocabSource(source, options), options.random, options.recentKeys, options.reviewKeys).map((board) => {
    const id = board.id.replace("godot:practice:memory:", "godot:practice:orchard:");
    const variants = board.variants.map((variant) => ({
      ...variant,
      id,
      section: "vocab",
      prompt: "Ghép từ với nghĩa",
      context: lessonId == null ? void 0 : `Minna · Bài ${lessonId}`
    }));
    return { ...variants[0], variants };
  });
}
const kanaReading = (value) => normalized(value).replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 96));
function practiceGate(source, { sectionId, random, recentKeys, reviewKeys }) {
  var _a;
  const rows = flattenRows(source.kanji, "kanji");
  const scopedKeys = new Set(practiceKanjiRows(source, sectionId).map(getQuestionKey));
  const candidates = rows.flatMap((item) => asArray(Array.isArray(item.compounds) ? item.compounds : item.compoundsList).flatMap((compound) => {
    const word = clean(compound == null ? void 0 : compound.compound);
    const reading = clean(compound == null ? void 0 : compound.reading);
    return word && word.includes(clean(item.character || item.kanji)) && /^[ぁ-ゖァ-ヺー]+$/.test(reading) ? [{ itemKey: getQuestionKey(item), level: kanjiLevel(item), word, reading, meaning: clean(compound.meaning) || clean(item.meaning) }] : [];
  }));
  const validByWord = /* @__PURE__ */ new Map();
  for (const candidate of candidates) {
    const valid = (_a = validByWord.get(candidate.word)) != null ? _a : /* @__PURE__ */ new Set();
    valid.add(kanaReading(candidate.reading));
    validByWord.set(candidate.word, valid);
  }
  const readings = [...new Map(candidates.map((item) => [kanaReading(item.reading), item.reading])).values()];
  const byKey = /* @__PURE__ */ new Map();
  for (const item of shuffled(candidates, random)) {
    if (!item.itemKey || !scopedKeys.has(item.itemKey) || byKey.has(item.itemKey)) continue;
    const wrongs = readings.filter((reading) => !validByWord.get(item.word).has(kanaReading(reading)));
    if (wrongs.length >= 2) byKey.set(item.itemKey, { ...item, wrongs });
  }
  return practiceReviewOrder([...byKey.values()], (item) => item.itemKey, random, recentKeys, reviewKeys).map(({ item, review }) => {
    const id = `godot:practice:gate:${encodeURIComponent(item.itemKey)}:${encodeURIComponent(item.word)}`;
    const wrongs = shuffled(item.wrongs, random);
    return practiceVariants((level) => illustratedChoice(
      id,
      `「${item.word}」 đọc như thế nào?`,
      item.reading,
      wrongs,
      level,
      random,
      {
        itemKey: item.itemKey,
        section: "kanji",
        contentKeys: [item.itemKey],
        context: `${kanjiLabel(item.level)}${sectionId == null ? "" : ` · Nhóm ${sectionId}`} · Đọc từ ghép`,
        hint: `Nghĩa của từ: ${item.meaning}. Chú ý cách đọc của chữ trong cả từ.`,
        explanation: `${item.word}（${item.reading}）— ${item.meaning}.`
      }
    ), review);
  });
}
function practiceInk(source, { sectionId, random, recentKeys, reviewKeys }) {
  const glyphs = FORGE_PRACTICE_MODELS.map((item) => item.glyph);
  return practiceReviewOrder(practiceForgeModels(source, sectionId), (item) => `godot:practice:ink:${item.glyph}`, random, recentKeys, reviewKeys).map(({ item: { glyph, components, slot, choices, meaning, hint, usage }, review }) => {
    const id = `godot:practice:ink:${glyph}`;
    const answer = components[slot];
    const wrongs = shuffled(choices.filter((choice) => choice !== answer), random);
    const otherGlyphs = shuffled(glyphs.filter((choice) => choice !== glyph), random);
    return practiceVariants((level) => level === 0 ? illustratedChoice(id, `Ghép ${components.join(" + ")} thành chữ nào?`, glyph, otherGlyphs, level, random, {
      glyph,
      section: "kanji",
      contentKeys: [id],
      context: `${kanjiLabel(kanjiLevel({ character: glyph }))} · Nhận chữ từ các thành phần đồ họa`,
      hint: `Chữ cần tìm có nghĩa là “${meaning.toLocaleLowerCase("vi")}”. Quan sát vị trí các thành phần.`,
      explanation: `${components.join(" + ")} → ${glyph}: ${meaning}. ${usage}`
    }) : illustratedChoice(
      id,
      `Khôi phục chữ chỉ “${meaning.toLocaleLowerCase("vi")}”. Chọn mảnh còn thiếu.`,
      answer,
      wrongs,
      level,
      random,
      {
        glyph,
        parts: components.map((part, index) => index === slot ? "" : part),
        section: "kanji",
        contentKeys: [id],
        context: `${kanjiLabel(kanjiLevel({ character: glyph }))} · Nhận dạng thành phần đồ họa`,
        hint,
        explanation: `${components.join(" + ")} → ${glyph}: ${meaning}. ${usage}`
      }
    ), review);
  });
}
function practiceRail(source, { lessonId, random, recentKeys, reviewKeys }) {
  var _a;
  const lessons = Object.entries((_a = source.minna) != null ? _a : {}).filter(([id]) => lessonId == null || String(id) === String(lessonId));
  const candidates = lessons.flatMap(([id, lesson]) => {
    var _a2;
    return minnaSentenceCandidates(id, lesson, (_a2 = minnaSentenceReferences[id]) != null ? _a2 : [], {});
  });
  const preferred = candidates.filter((candidate) => Number(candidate.lessonId) >= 26);
  const pool = lessonId == null && preferred.length ? preferred : candidates;
  return practiceReviewOrder(
    pool,
    (item) => item.practiceId,
    random,
    recentKeys,
    reviewKeys
  ).map(({ item, review }) => {
    const id = item.practiceId;
    return practiceVariants((level) => ({
      ...buildMinnaSentenceQuestion(item, id, minnaTrainSize(item.chunks.length, level), (size) => practiceOrder(size, random)),
      section: "grammar",
      context: lessonId == null ? `Minna · Bài ${item.lessonId}` : void 0,
      contentKeys: [id]
    }), review);
  });
}
function practiceTeahouse({ random, recentKeys, reviewKeys }) {
  return practiceReviewOrder(
    TEAHOUSE_PRACTICE_MODELS,
    (item) => `godot:practice:teahouse:${item.id}`,
    random,
    recentKeys,
    reviewKeys
  ).map(({ item, review }) => {
    const id = `godot:practice:teahouse:${item.id}`;
    const wrongs = shuffled(item.wrongs, random);
    return practiceVariants((level) => illustratedChoice(id, item.sentence, item.answer, wrongs, level, random, {
      section: "grammar",
      contentKeys: [id],
      context: `Ngữ pháp N4 · ${item.translation}`,
      hint: item.hint,
      explanation: `${item.sentence.replace("___", item.answer)} — ${item.translation}
${item.hint}`
    }), review);
  });
}
const adaptedPracticeId = (game, key) => `godot:practice:${game}:${encodeURIComponent(key)}`;
function practiceSortPost(source, options) {
  var _a;
  const { sectionId, lessonId, random, recentKeys, reviewKeys } = options;
  const rows = asArray(source.vocab).flatMap((group) => Array.isArray(group == null ? void 0 : group.entries) ? group.entries.map((item) => ({ ...item, kind: "vocab", sectionId: group.id, sectionName: group.name })) : group && typeof group === "object" ? [{ ...group, kind: "vocab" }] : []).filter((row) => !/^Minna\b/iu.test(clean(row.sectionName)));
  const categoriesByWord = /* @__PURE__ */ new Map();
  for (const row of rows) {
    if (!clean(row.word) || !clean(row.sectionName) || row.sectionId == null) continue;
    const categories2 = (_a = categoriesByWord.get(normalized(row.word))) != null ? _a : /* @__PURE__ */ new Set();
    categories2.add(normalized(row.sectionName));
    categoriesByWord.set(normalized(row.word), categories2);
  }
  const categories = [...new Set(rows.map((row) => clean(row.sectionName)).filter(Boolean))];
  const lessonKeys = lessonId == null ? null : new Set(flattenRows(illustratedVocabSource(source, options).vocab, "vocab").map(getQuestionKey));
  const candidates = [...new Map(rows.filter((row) => {
    var _a2;
    return clean(row.word) && clean(row.meaning) && ((_a2 = categoriesByWord.get(normalized(row.word))) == null ? void 0 : _a2.size) === 1 && (sectionId == null || String(row.sectionId) === String(sectionId)) && (!lessonKeys || lessonKeys.has(getQuestionKey(row)));
  }).map((row) => [getQuestionKey(row), row])).values()];
  if (categories.length < 2) return [];
  return practiceReviewOrder(
    candidates,
    (item) => adaptedPracticeId("sort-post", getQuestionKey(item)),
    random,
    recentKeys,
    reviewKeys
  ).map(({ item, review }) => {
    const id = adaptedPracticeId("sort-post", getQuestionKey(item));
    const otherCategories = categories.filter((category) => category !== item.sectionName);
    const nounTopics = otherCategories.filter((category) => category.startsWith("DANH TỪ - "));
    const comparable = item.sectionName.startsWith("DANH TỪ - ") && nounTopics.length >= 4 ? nounTopics : otherCategories;
    const wrongs = shuffled(comparable, random);
    return practiceVariants((level) => illustratedChoice(
      id,
      "Từ này thuộc nhóm nào?",
      item.sectionName,
      wrongs,
      level,
      random,
      {
        section: "vocab",
        itemKey: getQuestionKey(item),
        contentKeys: [id],
        cardText: item.word,
        cardReading: clean(item.reading),
        hint: `Nghĩa của từ: ${item.meaning}. Chọn nhóm trong danh mục từ vựng.`,
        explanation: `${item.word}（${clean(item.reading)}）— ${item.meaning}. Nhóm: ${item.sectionName}.`
      }
    ), review);
  });
}
function practiceSoundPair({ random, recentKeys, reviewKeys }) {
  const candidates = MINIMAL_PAIRS.flatMap((pair, index) => SOUND_CONTRAST_WORDS.has(`${pair.a}/${pair.b}`) && /^[ぁ-ゖァ-ヺー]+$/.test(pair.readingA) && /^[ぁ-ゖァ-ヺー]+$/.test(pair.readingB) && kanaReading(pair.readingA) !== kanaReading(pair.readingB) ? [true, false].map((isA) => ({
    pair,
    isA,
    key: adaptedPracticeId("sound-pair", `pair-${index}:${isA ? "a" : "b"}`)
  })) : []);
  return practiceReviewOrder(candidates, (item) => item.key, random, recentKeys, reviewKeys).map(({ item: { pair, isA, key: id }, review }) => practiceVariants((level) => {
    const answer = isA ? pair.a : pair.b;
    const choices = shuffled([pair.a, pair.b], random);
    return {
      id,
      kind: "choice",
      section: "vocab",
      prompt: "Nghe rồi chọn từ vừa nghe.",
      choices,
      correctIndex: choices.indexOf(answer),
      contentKeys: [id],
      audioText: isA ? pair.readingA : pair.readingB,
      hint: level === 0 ? "Nghe lại và chú ý từng âm, đặc biệt là âm ở cuối từ." : "Nghe hết từ trước khi chọn. Bạn có thể nghe lại nhiều lần.",
      explanation: `Bạn vừa nghe ${answer}（${isA ? pair.readingA : pair.readingB}）. Phân biệt ${pair.a}（${pair.readingA}）và ${pair.b}（${pair.readingB}）.`
    };
  }, review));
}
function practiceKanjiDuel(source, { sectionId, random, recentKeys, reviewKeys }) {
  const rows = [...new Map(flattenRows(source.kanji, "kanji").filter((item) => /^[一-龯]$/.test(clean(item.character || item.kanji)) && clean(item.meaning)).map((item) => [getQuestionKey(item), item])).values()];
  const scopedKeys = new Set(flattenRows(source.kanji, "kanji", sectionId).map(getQuestionKey));
  const candidates = rows.filter((item) => scopedKeys.has(getQuestionKey(item)));
  return practiceReviewOrder(
    candidates,
    (item) => adaptedPracticeId("kanji-duel", getQuestionKey(item)),
    random,
    recentKeys,
    reviewKeys
  ).flatMap(({ item, review }) => {
    var _a;
    const glyph = clean(item.character || item.kanji);
    const aliases = new Set(meaningAliases(item.meaning));
    const otherRows = rows.filter((other) => getQuestionKey(other) !== getQuestionKey(item) && !meaningAliases(other.meaning).some((alias) => aliases.has(alias)));
    const neighbors = new Set((_a = DUEL_GLYPH_GROUPS.find((group) => group.includes(glyph))) != null ? _a : []);
    const wrongs = shuffled(otherRows, random).sort((left, right) => Number(neighbors.has(clean(right.character || right.kanji))) - Number(neighbors.has(clean(left.character || left.kanji)))).map((other) => clean(other.character || other.kanji));
    if (wrongs.length < 2) return [];
    const id = adaptedPracticeId("kanji-duel", getQuestionKey(item));
    return [practiceVariants((level) => illustratedChoice(
      id,
      `Chọn chữ có nghĩa “${item.meaning}”.`,
      glyph,
      wrongs,
      level,
      random,
      {
        section: "kanji",
        itemKey: getQuestionKey(item),
        contentKeys: [id],
        hint: "Quan sát từng nét và bộ phận; các chữ gần giống vẫn có nghĩa khác nhau.",
        explanation: `${glyph} — ${item.meaning}. ${clean(item.hanviet || item.title)}`
      }
    ), review)];
  });
}
const LADDER_FORMS = [
  ["masu", "Thể ます"],
  ["te", "Thể て"],
  ["nai", "Thể ない"],
  ["ta", "Thể た"],
  ["potential", "Thể khả năng"]
];
function practiceVerbLadder(source, options) {
  var _a;
  const { random, recentKeys, reviewKeys, sectionId, lessonId } = options;
  const scopedKeys = sectionId == null && lessonId == null ? null : new Set(flattenRows(illustratedVocabSource(source, options).vocab, "vocab").map(getQuestionKey));
  const verbs = asArray((_a = source.conjugationVerbs) != null ? _a : conjugationVerbs).filter((verb2) => LADDER_VERBS.has(verb2.dictionary) && verb2.key === `v:${verb2.dictionary}` && LADDER_FORMS.every(([form]) => {
    var _a2;
    return clean((_a2 = verb2.forms) == null ? void 0 : _a2[form]);
  }) && (!scopedKeys || scopedKeys.has(verb2.key)));
  const keysFor = (verb2) => LADDER_FORMS.map(([form]) => adaptedPracticeId("verb-ladder", `${verb2.key}:${form}`));
  const recent = new Map(recentKeys.map((key, index) => [key, index]));
  const review = new Map(reviewKeys.map((key, index) => [key, index]));
  const reviewRank = (verb2) => Math.min(...keysFor(verb2).map((key) => {
    var _a2;
    return (_a2 = review.get(key)) != null ? _a2 : Infinity;
  }));
  const recentRank = (verb2) => Math.max(...keysFor(verb2).map((key) => {
    var _a2;
    return (_a2 = recent.get(key)) != null ? _a2 : -1;
  }));
  const verb = shuffled(verbs, random).sort((left, right) => reviewRank(left) - reviewRank(right) || recentRank(left) - recentRank(right))[0];
  if (!verb) return [];
  const forms = LADDER_FORMS.map(([form]) => verb.forms[form]);
  return LADDER_FORMS.map(([form, label], index) => {
    const id = keysFor(verb)[index];
    const answer = verb.forms[form];
    const wrongs = shuffled([...new Set(forms)].filter((value) => value !== answer), random);
    return practiceVariants((level) => illustratedChoice(
      id,
      `${verb.dictionary} → ${label}`,
      answer,
      wrongs,
      level,
      random,
      {
        section: "grammar",
        contentKeys: [id],
        itemKey: verb.key,
        context: `Bậc ${index + 1}/5 · Cùng một động từ: ${verb.dictionary}`,
        hint: `Chọn ${label.toLocaleLowerCase("vi")} của chính động từ này; không đổi sang động từ khác.`,
        explanation: `${verb.dictionary} → ${label}: ${answer}. Nhóm: ${verb.group}.`
      }
    ), review.has(id));
  });
}
function practiceSentenceRepair({ random, recentKeys, reviewKeys }) {
  const candidates = errorHunt.items.filter((item) => REPAIR_DISTRACTORS[item.id]);
  return practiceReviewOrder(
    candidates,
    (item) => adaptedPracticeId("sentence-repair", item.id),
    random,
    recentKeys,
    reviewKeys
  ).map(({ item, review }) => {
    const id = adaptedPracticeId("sentence-repair", item.id);
    const before = item.tokens.slice(0, item.errorIndex).join("");
    const wrong = item.tokens[item.errorIndex];
    const after = item.tokens.slice(item.errorIndex + 1).join("");
    return practiceVariants((level) => illustratedChoice(
      id,
      `Sửa phần sai trong câu: ${before}【${wrong}】${after}
${item.vi}`,
      item.correct,
      REPAIR_DISTRACTORS[item.id],
      level,
      random,
      {
        section: "grammar",
        contentKeys: [id],
        segments: [{ text: before, erroneous: false }, { text: wrong, erroneous: true }, { text: after, erroneous: false }],
        hint: "Chọn trợ từ thay cho phần được đánh dấu; đọc cả câu và nghĩa tiếng Việt.",
        explanation: `${before}${item.correct}${after} — ${item.vi}
${item.explanation.core}`
      }
    ), review);
  });
}
function kanaChunks(reading) {
  const chunks = [];
  for (const kana of [...reading]) {
    if (/[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮー]/.test(kana) && chunks.length) chunks[chunks.length - 1] += kana;
    else chunks.push(kana);
  }
  return chunks;
}
function practiceKanaBuild(source, options) {
  const { random, recentKeys, reviewKeys } = options;
  const rows = flattenRows(illustratedVocabSource(source, options).vocab, "vocab");
  const candidates = [...new Map(rows.flatMap((item) => {
    const reading = clean(item.reading);
    const chunks = kanaChunks(reading);
    return clean(item.word) && clean(item.meaning) && /^[ぁ-ゖァ-ヺー]+$/.test(reading) && chunks.length >= 2 && chunks.length <= 6 && new Set(chunks).size === chunks.length ? [[getQuestionKey(item), { ...item, reading, chunks }]] : [];
  })).values()];
  return practiceReviewOrder(
    candidates,
    (item) => adaptedPracticeId("kana-build", getQuestionKey(item)),
    random,
    recentKeys,
    reviewKeys
  ).map(({ item, review }) => {
    const id = adaptedPracticeId("kana-build", getQuestionKey(item));
    return practiceVariants((level) => {
      const size = Math.min(item.chunks.length, 2 + level * 2);
      const chunks = Array.from({ length: size }, (_, index) => item.chunks.slice(
        Math.floor(index * item.chunks.length / size),
        Math.floor((index + 1) * item.chunks.length / size)
      ).join(""));
      return {
        ...puzzleQuestion(
          id,
          "sentence",
          `Ghép cách đọc của từ: ${item.meaning}`,
          [],
          chunks,
          "Ghép các âm thành một từ tiếng Nhật đúng với nghĩa đã cho. Âm nhỏ đi cùng âm đứng trước.",
          practiceOrder(chunks.length, random)
        ),
        section: "vocab",
        contentKeys: [id],
        itemKey: getQuestionKey(item),
        explanation: `${item.word}（${item.reading}）— ${item.meaning}.`
      };
    }, review);
  });
}
function buildGodotPracticeGame(gameId, source = {}, { random = Math.random, recentKeys = [], reviewKeys = [], sectionId, lessonId } = {}) {
  if (isN5Only()) {
    if (!isN5PracticeGameAvailable(gameId) || lessonId != null && (!/^\d+$/.test(String(lessonId)) || Number(lessonId) < 1 || Number(lessonId) > 25)) return [];
    source = getN5PracticeSource(source);
  }
  const options = { random, recentKeys, reviewKeys, sectionId, lessonId };
  if (gameId === "sort-post") return practiceSortPost(source, options);
  if (gameId === "sound-pair") return practiceSoundPair(options);
  if (gameId === "kanji-duel") return practiceKanjiDuel(source, options);
  if (gameId === "verb-ladder") return practiceVerbLadder(source, options);
  if (gameId === "sentence-repair") return practiceSentenceRepair(options);
  if (gameId === "kana-build") return practiceKanaBuild(source, options);
  if (gameId === "market") return practiceMarket(source, options);
  if (gameId === "orchard") return practiceOrchard(source, options);
  if (gameId === "gate") return practiceGate(source, options);
  if (gameId === "ink") return practiceInk(source, options);
  if (gameId === "rail") return practiceRail(source, options);
  if (gameId === "teahouse") return practiceTeahouse(options);
  if (gameId === "memory") return practiceMemory(source, random, recentKeys, reviewKeys);
  if (gameId === "radio") return practiceRadio(random, recentKeys, reviewKeys);
  if (gameId === "forge") return practiceForge(source, options);
  return [];
}
function reshuffleGodotPracticeQuestion(board, random = Math.random) {
  var _a, _b;
  if (!Array.isArray(board == null ? void 0 : board.choices) || board.choices.length < 2) return board;
  const indexes = board.choices.map((_, index) => index);
  let order = shuffled(indexes, random);
  const unchanged = (candidate) => candidate.every((oldIndex, index) => board.choices[oldIndex] === board.choices[index]);
  const solved = (candidate) => {
    var _a2;
    return Array.isArray(board.correctOrder) && [board.correctOrder, ...(_a2 = board.alternateOrders) != null ? _a2 : []].some((answer) => answer.every((oldIndex, index) => board.choices[oldIndex] === board.choices[candidate[index]]));
  };
  if (unchanged(order) || solved(order)) {
    const rotations = Array.from({ length: board.choices.length - 1 }, (_, offset) => board.choices.map((_2, index) => (index + offset + 1) % board.choices.length));
    order = (_b = (_a = rotations.find((candidate) => !unchanged(candidate) && !solved(candidate))) != null ? _a : solved(indexes) ? rotations.find((candidate) => !solved(candidate)) : indexes) != null ? _b : order;
  }
  const remap = (oldIndex) => order.indexOf(oldIndex);
  const result = { ...board, choices: order.map((index) => board.choices[index]) };
  if (Array.isArray(board.correctOrder)) result.correctOrder = board.correctOrder.map(remap);
  if (Array.isArray(board.alternateOrders)) result.alternateOrders = board.alternateOrders.map((variant) => variant.map(remap));
  if (Number.isInteger(board.correctIndex)) result.correctIndex = remap(board.correctIndex);
  return result;
}
const REVIEW_LEVELS = 3;
const REVIEW_LIMIT = 8;
function rotatedOrder(length, seed) {
  const offset = 1 + seed % (length - 1);
  return Array.from({ length }, (_, index) => (index + offset) % length);
}
function reviewVariants(candidate, buildVariant) {
  const variants = Array.from({ length: REVIEW_LEVELS }, (_, level) => ({
    ...buildVariant(level),
    stage: `Mức ${level + 1} · Bài ${candidate.lessonId}`
  }));
  return { ...variants[0], variants };
}
function wordReview(candidate, pool) {
  const group = matchingPairs([candidate, ...pool], 4);
  if (group.length < 2 || group[0] !== candidate) return null;
  return reviewVariants(candidate, (level) => {
    const items2 = group.slice(0, level + 2);
    return {
      ...puzzleQuestion(
        `godot:review:word:${candidate.itemKey}`,
        "match",
        "Ghép từ với nghĩa",
        items2.map((item) => item.prompt),
        items2.map((item) => item.answerLabel),
        candidate.hint,
        rotatedOrder(items2.length, level)
      ),
      mistakeKeys: items2.map((item) => item === candidate ? candidate.key : null)
    };
  });
}
function sentenceReview(candidate) {
  return reviewVariants(candidate, (level) => buildMinnaSentenceQuestion(
    candidate,
    `godot:review:${candidate.id}`,
    minnaTrainSize(candidate.chunks.length, level),
    (size) => rotatedOrder(size, level)
  ));
}
function uniqueReviewTargets(items2, compare) {
  const seen = /* @__PURE__ */ new Set();
  return items2.sort(compare).filter(({ key }) => {
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function buildMinnaErrorReview(source, { lessonProgress = {}, mistakes = {} } = {}) {
  if (isN5Only()) source = getN5PracticeSource(source);
  const lessons = studiedMinnaLessons(source.minna, lessonProgress);
  const priority = (left, right) => {
    var _a, _b;
    return right.priority - left.priority || Number(((_a = mistakes[right.key]) == null ? void 0 : _a.lastWrongAt) || 0) - Number(((_b = mistakes[left.key]) == null ? void 0 : _b.lastWrongAt) || 0);
  };
  const pool = lessons.flatMap((lessonId) => itemPool("minna", source, { lessonId }).filter((item) => item.itemKey.startsWith("v:")).map((item) => {
    const key = puzzleMistakeKey(mistakes, item.itemKey);
    return { ...item, lessonId, key, priority: puzzleMistakePriority(mistakes, key) };
  }));
  const words = uniqueReviewTargets(pool.filter((item) => item.priority > 0), priority).map((item) => wordReview(item, pool)).filter(Boolean);
  const grammar = uniqueReviewTargets(
    lessons.flatMap((lessonId) => {
      var _a;
      return minnaSentenceCandidates(
        lessonId,
        source.minna[lessonId],
        (_a = minnaSentenceReferences[lessonId]) != null ? _a : [],
        mistakes
      ).filter((item) => item.priority > 0);
    }),
    (left, right) => priority(left, right) || right.chunks.length - left.chunks.length
  ).map(sentenceReview);
  const round = [];
  for (let index = 0; round.length < REVIEW_LIMIT && index < Math.max(words.length, grammar.length); index++) {
    if (words[index]) round.push(words[index]);
    if (grammar[index] && round.length < REVIEW_LIMIT) round.push(grammar[index]);
  }
  return round;
}
function markGodotPuzzle(question, order) {
  var _a;
  const expected = question.correctOrder;
  if (!expected || !Array.isArray(order) || order.length !== expected.length || new Set(order).size !== expected.length || order.some((index) => !Number.isInteger(index) || index < 0 || index >= expected.length)) return null;
  const placementFor = (index, slot) => question.kind === "sentence" ? question.choices[index] === question.choices[order[slot]] : index === order[slot];
  let placements = expected.map(placementFor);
  for (const variant of (_a = question.alternateOrders) != null ? _a : []) {
    const candidate = variant.map(placementFor);
    if (candidate.filter(Boolean).length > placements.filter(Boolean).length) placements = candidate;
  }
  const correct = placements.every(Boolean);
  const firstWrong = placements.indexOf(false);
  const explanation = correct ? question.kind === "sentence" ? [order.map((index) => question.choices[index]).join(""), question.learningNote].filter(Boolean).join("\n") : "Bạn đã ghép đúng tất cả các cặp." : question.kind === "match" || question.kind === "memory" ? `Xem lại “${question.targets[firstWrong]}”. Các cặp đúng sẽ được giữ khi thử lại.` : `Kiểm tra vị trí ${firstWrong + 1}. ${question.hint}`;
  return { correct, placements, explanation };
}
const godotLearningQuestions = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buildGodotLearningQuestions,
  buildGodotPracticeGame,
  buildGodotPuzzles,
  buildMinnaArcade,
  buildMinnaErrorReview,
  markGodotPuzzle,
  reshuffleGodotPracticeQuestion
}, Symbol.toStringTag, { value: "Module" }));
export {
  DUEL_GLYPH_GROUPS as D,
  LADDER_VERBS as L,
  buildGodotLearningQuestions as a,
  buildGodotPracticeGame as b,
  buildGodotPuzzles as c,
  godotLearningQuestions as g
};
