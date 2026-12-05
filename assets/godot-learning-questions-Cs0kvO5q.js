import { r as readingData } from "./passages-n4-C4gYh1pi.js";
import { l as listeningData } from "./scripts-n4-CT-HHwBu.js";
import { b as accessorsFor, g as getFirstExample, c as getQuestionKey, p as parseExample } from "./adapter-DaDKt9F-.js";
import { s as studiedMinnaLessons, p as puzzleMistakeKey, b as puzzleMistakePriority, m as minnaSentenceCandidates } from "./GodotLearningActivity-BN2E0i7b.js";
import "./index-DT5CkBI2.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-D8ruK48X.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-CyFpqmfk.js";
import "./vendor-supabase-DTEAj5J1.js";
import "./keys-G9tknHef.js";
const minnaSentenceReferences = {
  "1": [[0, 0, ["わたしは", "マイク・ミラー", "です。"]], [4, 2, ["これは", "日本語の", "本", "です。"]], [4, 1, ["ミラーさんは", "IMCの", "社員", "です。"]]],
  "2": [[0, 1, ["これは", "辞書です。"]], [5, 1, ["このかばんは", "佐藤さんの", "です。"]], [4, 0, ["これは", "コンピューターの", "本", "です。"]]],
  "3": [[0, 1, ["ここは", "食堂です。"]], [1, 0, ["山田さんは", "事務所", "です。"]], [3, 1, ["これは", "日本語の", "本", "です。"]]],
  "4": [[1, 0, ["毎朝", "6時に", "起きます。"]], [3, 2, ["東京から", "大阪まで", "3時間", "かかります。"]], [4, 0, ["銀行の", "休みは", "土曜日と", "日曜日", "です。"]]],
  "5": [[1, 0, ["どこへも", "行きません。"]], [3, 0, ["家族と", "日本へ", "来ました。"]], [3, 2, ["きのう", "友達と", "映画を", "見ました。"]]],
  "6": [[0, 0, ["ジュースを", "飲みます。"]], [4, 0, ["駅で", "新聞を", "買います。"]], [7, 2, ["テストは", "月曜日ですか、", "火曜日", "ですか。"]]],
  "7": [[0, 0, ["はしで", "食べます。"]], [2, 0, ["木村さんに", "花を", "あげました。"]], [3, 2, ["友達に", "誕生日", "プレゼントを", "もらいました。"]]],
  "8": [[4, 0, ["ペキンは", "とても", "寒いです。"]], [3, 1, ["あの映画は", "おもしろい", "ですが、", "長いです。"]], [3, 0, ["日本の", "食べ物は", "おいしい", "ですが、", "高いです。"]]],
  "9": [[0, 0, ["わたしは", "イタリア料理が", "好きです。"]], [3, 0, ["時間が", "ありませんから、", "新聞を", "読みません。"]], [3, 1, ["時間が", "ありませんから、", "タクシーで", "行きます。"]]],
  "10": [[0, 2, ["庭に", "猫が", "います。"]], [1, 0, ["わたしの", "部屋に", "机が", "あります。"]], [3, 1, ["本屋は", "花屋と", "スーパーの", "間に", "あります。"]]],
  "11": [[0, 0, ["りんごを", "4つ", "買いました。"]], [2, 0, ["1か月に", "2回", "映画を", "見ます。"]], [1, 2, ["外国人の", "学生が", "3人", "います。"]]],
  "12": [[1, 0, ["きのうは", "暑かった", "です。"]], [2, 0, ["この車は", "あの車より", "大きい", "です。"]], [0, 1, ["きのうの", "試験は", "簡単", "じゃありませんでした。"]]],
  "13": [[3, 2, ["どこか", "行きたいですか。"]], [0, 0, ["わたしは", "パソコンが", "ほしいです。"]], [2, 0, ["神戸へ", "インド料理を", "食べに", "行きます。"]]],
  "14": [[3, 2, ["今", "テレビを", "見ています。"]], [6, 2, ["すみませんが、", "もう一度", "言って", "ください。"]], [3, 0, ["ミラーさんは", "今", "電話を", "かけて", "います。"]]],
  "15": [[4, 1, ["私は", "大阪に", "住んでいます。"]], [1, 1, ["ここで", "たばこを", "吸っては", "いけません。"]], [5, 0, ["ここに", "車を", "止めて", "ください。"]]],
  "16": [[3, 0, ["この部屋は", "広くて、", "明るいです。"]], [4, 0, ["カリナさんは", "学生で、", "マリアさんは", "主婦です。"]], [0, 0, ["朝", "ジョギングをして、", "シャワーを", "浴びて、", "会社へ", "行きます。"]]],
  "17": [[3, 0, ["明日", "来なくても", "いいです。"]], [4, 0, ["荷物は", "ここに", "置かないで", "ください。"]], [5, 0, ["土曜日までに", "本を", "返さなければ", "なりません。"]]],
  "18": [[1, 2, ["ピアノを", "弾く", "ことができます。"]], [2, 0, ["わたしの", "趣味は", "映画を見る", "ことです。"]], [4, 0, ["日本では", "なかなか", "馬を", "見る", "ことができません。"]]],
  "19": [[1, 0, ["馬に", "乗った", "ことがあります。"]], [2, 2, ["週末は", "買い物したり、", "料理したり", "します。"]], [2, 0, ["休みの日は", "テニスを", "したり、", "散歩に", "行ったりします。"]]],
  "20": [[2, 2, ["あした", "暇？"]], [4, 2, ["ちょっと", "聞きたいことが", "あるんですけど。"]], [4, 1, ["あした", "パーティーが", "あるんですけど、", "いっしょに行きませんか。"]]],
  "21": [[3, 1, ["大阪で", "コンサートが", "あります。"]], [0, 0, ["あした", "雨が", "降る", "と思います。"]], [1, 1, ["ミラーさんは", "あした", "東京へ", "行く", "と言いました。"]]],
  "22": [[1, 2, ["きのう買った", "靴は", "かわいいです。"]], [0, 2, ["これは", "友達が", "くれた", "本です。"]], [2, 0, ["わたしは", "朝ごはんを", "食べる", "時間が", "ありません。"]]],
  "23": [[3, 1, ["交差点を", "右へ", "曲がります。"]], [2, 0, ["このボタンを", "押すと、", "お釣りが", "出ます。"]], [0, 0, ["図書館で", "本を", "借りるとき、", "カードが", "要ります。"]]],
  "24": [[2, 2, ["先生が", "説明して", "くれました。"]], [2, 1, ["友達が", "空港まで", "迎えに", "来てくれました。"]], [3, 0, ["わたしは", "山田さんに", "病院の", "電話番号を", "教えてあげました。"]]],
  "25": [[0, 0, ["お金が", "あったら、", "旅行します。"]], [1, 1, ["大学を", "出たら、", "すぐ", "働きます。"]], [3, 0, ["もし", "１億円あったら、", "いろいろな", "国を", "旅行したいです。"]]],
  "26": [[0, 4, ["どこで", "日本語を", "勉強したんですか。"]], [0, 2, ["実は、", "来月", "国へ", "帰るんです。"]], [3, 7, ["彼女は", "ピアノは", "上手ですが、", "歌は", "下手です。"]]],
  "27": [[0, 0, ["私は", "日本語が", "話せます。"]], [2, 0, ["駅の前に", "大きい", "スーパーが", "できました。"]], [1, 8, ["今日は", "天気がいいから、", "山が", "よく", "見えます。"]]],
  "28": [[0, 0, ["音楽を", "聞きながら", "食事します。"]], [1, 3, ["姉は", "毎日", "ピアノを", "弾いています。"]], [2, 2, ["今日は", "天気もいいし、", "暇だし、", "どこかへ", "行きましょう。"]]],
  "29": [[1, 5, ["ポケットに", "穴が", "開いています。"]], [2, 2, ["この本は", "もう", "全部", "読んでしまいました。"]], [2, 9, ["友達に", "借りた", "本を", "なくしてしまいました。"]]],
  "30": [[2, 0, ["まだ", "雨が", "降っています。"]], [0, 0, ["カレンダーに", "今月の", "予定が", "書いてあります。"]], [1, 1, ["はさみを", "使ったら、", "元の", "所に", "戻しておいてください。"]]],
  "31": [[1, 0, ["週末は", "海へ", "行こうと思っています。"]], [2, 5, ["週末は", "友達と", "キャンプに", "行くつもりです。"]], [4, 9, ["まだ", "新しい", "住所を", "友達に", "知らせていません。"]]],
  "32": [[1, 0, ["あしたは", "雨が", "降るでしょう。"]], [5, 6, ["何か", "大切な", "ことを", "忘れていませんか。"]], [0, 8, ["夜遅くまで", "テレビを", "見ない", "ほうがいいです。"]]],
  "33": [[1, 0, ["あそこに", "「止まれ」と", "書いてあります。"]], [3, 0, ["田中さんは", "あした", "休むと", "言っていました。"]], [4, 1, ["子どもに", "遅くまで", "テレビを", "見ないように", "注意しました。"]]],
  "34": [[0, 3, ["レシピの", "とおりに", "作りました。"]], [1, 2, ["授業のあとで、", "友達と", "カフェに", "行きました。"]], [2, 1, ["日曜日は", "どこも", "行かないで、", "うちで", "ゆっくり休みます。"]]],
  "35": [[2, 1, ["温泉なら、", "白馬が", "いいですよ。"]], [0, 0, ["ボタンを", "押せば、", "窓が", "開きます。"]], [1, 7, ["電車に", "乗りたいんですが、", "切符は", "どこで", "買えばいいですか。"]]],
  "36": [[2, 0, ["毎日、", "野菜を", "食べるようにしています。"]], [0, 0, ["日本語が", "話せるように、", "毎日", "勉強しています。"]], [0, 5, ["子どもが", "一人で", "行けるように、", "地図を", "書いてあげました。"]]],
  "37": [[1, 0, ["わたしは", "先生に", "褒められました。"]], [2, 0, ["わたしは", "弟に", "パソコンを", "壊されました。"]], [4, 6, ["この寺は", "400年前に", "有名な", "僧侶によって", "建てられました。"]]],
  "38": [[2, 0, ["窓を", "閉めるのを", "忘れました。"]], [0, 3, ["日本語で", "手紙を", "書くのは", "難しいです。"]], [3, 1, ["来月から", "電車の", "運賃が", "上がるのを", "知っていますか。"]]],
  "39": [[1, 1, ["台風で", "電車が", "止まりました。"]], [0, 7, ["電車が", "遅れて、", "授業に", "遅刻しました。"]], [2, 3, ["明日", "試験が", "あるので、", "今日は", "早く", "寝ます。"]]],
  "40": [[2, 2, ["一度", "富士山に", "登ってみたいです。"]], [0, 8, ["この料理に", "何が", "入っているか、", "知っていますか。"]], [1, 9, ["この電車が", "東京へ", "行くかどうか、", "確かめたいです。"]]],
  "41": [[1, 9, ["もう一度", "ゆっくり", "言ってくださいませんか。"]], [0, 2, ["わたしは", "息子に", "紙飛行機を", "作ってやりました。"]], [2, 9, ["クリスマスの", "プレゼントに", "子どもに", "おもちゃを", "買ってやりました。"]]],
  "42": [[0, 7, ["留学のために、", "ビザを", "申請しました。"]], [1, 0, ["このはさみは", "花を", "切るのに", "使います。"]], [2, 8, ["彩子さんは", "一日に", "コーヒーを", "5杯も", "飲みます。"]]],
  "43": [[0, 0, ["今にも", "雨が", "降りそうです。"]], [1, 1, ["郵便局へ", "行って、", "切手を", "買って来ます。"]], [1, 6, ["お金を", "下ろして来るので、", "ここで", "待っていてください。"]]],
  "44": [[0, 0, ["ゆうべは", "お酒を", "飲みすぎました。"]], [1, 4, ["この本は", "字が", "小さくて、", "読みにくいです。"]], [2, 6, ["スープが", "濃いので、", "水を", "入れて", "薄くします。"]]],
  "45": [[1, 0, ["約束をしたのに、", "彼は", "来ませんでした。"]], [0, 9, ["点が悪かった場合は、", "もう一度", "試験を", "受けられます。"]], [0, 6, ["途中で", "気分が", "悪くなった場合は、", "すぐ", "救急車を", "呼びます。"]]],
  "46": [[1, 0, ["先月", "日本へ", "来たばかりです。"]], [0, 8, ["社長は", "今から", "こちらへ", "向かうところです。"]], [2, 0, ["ミラーさんは", "きのう", "電話を", "もらいましたから、", "今日", "来るはずです。"]]],
  "47": [[0, 0, ["天気予報によると、", "あしたは", "寒くなるそうです。"]], [0, 3, ["先生によると、", "来週の試験は", "少し", "難しいそうです。"]], [0, 6, ["新聞によると、", "日本では", "男性より", "女性のほうが", "長生きだそうです。"]]],
  "48": [[3, 8, ["ちょっと", "お電話を", "使わせていただけませんか。"]], [1, 0, ["部長は", "ミラーさんを", "大阪へ", "出張させました。"]], [2, 6, ["母は", "子どもに", "毎朝", "牛乳を", "飲ませます。"]]],
  "49": [[1, 0, ["社長は", "もう", "お帰りになりました。"]], [2, 5, ["先生は", "土曜日も", "学校に", "いらっしゃいますか。"]], [0, 1, ["先生は", "今、", "図書館で", "本を", "読まれています。"]]],
  "50": [[0, 0, ["わたしは", "ミラーと", "申します。"]], [1, 2, ["では、", "私が", "お荷物を", "お預かりいたします。"]], [0, 4, ["山田様の", "お名前は", "前から", "存じております。"]]]
};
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
const clean = (value) => typeof value === "string" ? value.trim() : "";
const normalized = (value) => clean(value).normalize("NFKC").toLocaleLowerCase("vi");
const asArray = (value) => Array.isArray(value) ? value : [];
function flattenRows(rows, kind, sectionId) {
  return asArray(rows).flatMap((row) => {
    if (!row || typeof row !== "object") return [];
    const children = row.entries || row.patterns;
    if (Array.isArray(children)) {
      if (sectionId != null && String(row.id) !== String(sectionId)) return [];
      return children.map((item) => ({ ...item, kind }));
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
  const evidence = (example == null ? void 0 : example.jp) && (example.vi || item.exMeaning) ? `${example.jp} — ${example.vi || item.exMeaning}` : "";
  return {
    id: `godot:${section}:${lessonId != null ? `${lessonId}:` : ""}${itemKey}`,
    itemKey,
    section,
    prompt: clean(prompt),
    answerLabel: clean(answerLabel),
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
        hint: section === "listening" ? "Nghe lại bài hoặc mở bản chép lời để tìm thông tin." : "Tìm câu chứa thông tin được hỏi trong đoạn văn.",
        ...section === "reading" ? { context: text } : { audioText: text, transcript: text }
      }];
    });
  });
}
function buildGodotLearningQuestions(section, source = {}, options = {}) {
  var _a, _b;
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
  { prompt: "Tôi định học tiếng Nhật mỗi ngày.", chunks: ["私は", "毎日", "日本語を", "勉強するつもりです。"], variants: [[1, 0, 2, 3], [0, 2, 1, 3]], hint: "Cụm “つもりです” diễn tả dự định và nằm ở cuối câu." },
  { prompt: "Tôi đã từng đọc cuốn sách này.", chunks: ["この本を", "読んだ", "ことが", "あります。"], hint: "Dùng động từ thể た trước “ことがあります” để nói về trải nghiệm." },
  { prompt: "Vì trời mưa nên tôi ở nhà.", chunks: ["雨が", "降っているので、", "家に", "います。"], hint: "Mệnh đề với “ので” nêu lý do trước khi nói kết quả." },
  { prompt: "Trước khi đi ngủ, tôi luôn đánh răng.", chunks: ["寝る前に、", "必ず", "歯を", "磨きます。"], variants: [[0, 2, 1, 3]], hint: "“動詞 + 前に” cho biết việc nào xảy ra trước." }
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
  return puzzleQuestion(
    id,
    "match",
    "Ghép từ với nghĩa",
    group.map((item) => item.prompt),
    group.map((item) => item.answerLabel),
    "Đọc từng từ tiếng Nhật trước rồi chọn nghĩa tương ứng.",
    MATCH_ORDERS[index]
  );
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
    const { id, prompt, model, hint, key, priority } = candidate;
    const chunks = warmup ? [candidate.chunks[0], candidate.chunks.slice(1).join("")] : candidate.chunks;
    const offset = 1 + index % (chunks.length - 1);
    const displayOrder = chunks.map((_, slot) => (slot + offset) % chunks.length);
    return {
      ...puzzleQuestion(warmup ? `${id}:warmup` : id, "sentence", prompt, [], chunks, hint, displayOrder),
      model,
      mistakeKeys: [key],
      reviewWarmup: warmup,
      stage: `${chunks.length} thẻ${priority > 0 ? " · Ôn lỗi" : ""}`
    };
  };
  const round = [];
  const prioritySentence = [...candidates].sort((left, right) => right.priority - left.priority)[0];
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
  if (section === "minna") return minnaPuzzles(scope.lessonId, source, mistakes);
  const pairs = matchingPairs(itemPool(section, source, scope));
  return SENTENCE_MODELS.flatMap(({ prompt, chunks, hint, variants = [] }, index) => {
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
    if (group.length !== 3) return [sentence];
    const match = matchQuestion(`godot:match:${index}`, group, index);
    return [match, sentence];
  });
}
function buildMinnaArcade(source, lessonId, mistakes = {}) {
  const puzzles = minnaPuzzles(lessonId, source, mistakes);
  const match = puzzles.find((question) => question.kind === "match");
  const sentences = puzzles.filter((question) => question.kind === "sentence" && !question.reviewWarmup);
  if (match && sentences.length > 1) return [match, sentences[0], sentences.at(-1)];
  return sentences.slice(0, 3);
}
function meaningAliases(value) {
  return [normalized(value), ...clean(value).split(/[;,/、]/).map(normalized)].filter(Boolean);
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
    answerLabel: clean(item.answerLabel.split(/[;,/、]/)[0]) || item.answerLabel,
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
      const items = group.slice(0, Math.min(3 + level, group.length));
      return {
        ...puzzleQuestion(
          id,
          "memory",
          "Ghép từ với nghĩa",
          items.map((item) => item.prompt),
          items.map((item) => item.answerLabel),
          "",
          practiceOrder(items.length, random)
        ),
        contentKeys,
        targetKeys: items.map((item) => item.itemKey)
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
        contentKeys: [id]
      };
    }, review);
  });
}
function practiceForge(random, recentKeys, reviewKeys) {
  return practiceReviewOrder(FORGE_PRACTICE_MODELS, (model) => `godot:practice:forge:${model.glyph}`, random, recentKeys, reviewKeys).map(({ item: { glyph, components, slot, choices: sourceChoices, meaning, hint, usage }, review }) => {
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
function buildGodotPracticeGame(gameId, source = {}, { random = Math.random, recentKeys = [], reviewKeys = [] } = {}) {
  if (gameId === "memory") return practiceMemory(source, random, recentKeys, reviewKeys);
  if (gameId === "radio") return practiceRadio(random, recentKeys, reviewKeys);
  if (gameId === "forge") return practiceForge(random, recentKeys, reviewKeys);
  return [];
}
function reshuffleGodotPracticeQuestion(board, random = Math.random) {
  var _a, _b;
  if (!Array.isArray(board == null ? void 0 : board.choices) || board.choices.length < 2) return board;
  let order = shuffled(board.choices.map((_, index) => index), random);
  const unchanged = (candidate) => candidate.every((oldIndex, index) => board.choices[oldIndex] === board.choices[index]);
  const solved = (candidate) => Array.isArray(board.correctOrder) && board.correctOrder.every((oldIndex, index) => board.choices[oldIndex] === board.choices[candidate[index]]);
  if (unchanged(order) || solved(order)) {
    const rotations = Array.from({ length: board.choices.length - 1 }, (_, offset) => board.choices.map((_2, index) => (index + offset + 1) % board.choices.length));
    order = (_b = (_a = rotations.find((candidate) => !unchanged(candidate) && !solved(candidate))) != null ? _a : rotations.find((candidate) => !unchanged(candidate))) != null ? _b : order;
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
    const items = group.slice(0, level + 2);
    return {
      ...puzzleQuestion(
        `godot:review:word:${candidate.itemKey}`,
        "match",
        "Ghép từ với nghĩa",
        items.map((item) => item.prompt),
        items.map((item) => item.answerLabel),
        candidate.hint,
        rotatedOrder(items.length, level)
      ),
      mistakeKeys: items.map((item) => item === candidate ? candidate.key : null)
    };
  });
}
function sentenceReview(candidate) {
  return reviewVariants(candidate, (level) => {
    const size = level === 0 ? 2 : level === 1 ? Math.min(3, candidate.chunks.length) : candidate.chunks.length;
    const chunks = Array.from({ length: size }, (_, index) => candidate.chunks.slice(
      Math.floor(index * candidate.chunks.length / size),
      Math.floor((index + 1) * candidate.chunks.length / size)
    ).join(""));
    return {
      ...puzzleQuestion(
        `godot:review:${candidate.id}`,
        "sentence",
        candidate.prompt,
        [],
        chunks,
        candidate.hint,
        rotatedOrder(chunks.length, level)
      ),
      model: candidate.model,
      mistakeKeys: [candidate.key]
    };
  });
}
function uniqueReviewTargets(items, compare) {
  const seen = /* @__PURE__ */ new Set();
  return items.sort(compare).filter(({ key }) => {
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function buildMinnaErrorReview(source, { lessonProgress = {}, mistakes = {} } = {}) {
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
      ).filter((item) => item.priority > 0).map((item) => ({ ...item, lessonId }));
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
  const explanation = correct ? question.kind === "sentence" ? order.map((index) => question.choices[index]).join("") : "Bạn đã ghép đúng tất cả các cặp." : question.kind === "match" || question.kind === "memory" ? `Xem lại “${question.targets[firstWrong]}”. Các cặp đúng sẽ được giữ khi thử lại.` : `Kiểm tra vị trí ${firstWrong + 1}. ${question.hint}`;
  return { correct, placements, explanation };
}
export {
  buildGodotLearningQuestions,
  buildGodotPracticeGame,
  buildGodotPuzzles,
  buildMinnaArcade,
  buildMinnaErrorReview,
  markGodotPuzzle,
  reshuffleGodotPracticeQuestion
};
