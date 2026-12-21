const TOPIC_CATEGORIES = [
  {
    id: "food",
    labelVi: "🍱 Ẩm thực",
    keywords: [
      "ご飯",
      "ごはん",
      "食べ",
      "たべ",
      "飲",
      "のむ",
      "料理",
      "りょうり",
      "パン",
      "肉",
      "にく",
      "野菜",
      "やさい",
      "果物",
      "くだもの",
      "魚",
      "さかな",
      "すし",
      "寿司",
      "ラーメン",
      "らーめん",
      "お茶",
      "おちゃ",
      "コーヒー",
      "牛乳",
      "ぎゅうにゅう",
      "水",
      "みず",
      "ビール",
      "たまご",
      "卵",
      "みかん",
      "りんご",
      "バナナ",
      "味",
      "あじ",
      "辛",
      "甘",
      "塩",
      "醤油",
      "ケーキ",
      "お菓子"
    ]
  },
  {
    id: "transport",
    labelVi: "🚃 Giao thông",
    keywords: [
      "電車",
      "でんしゃ",
      "車",
      "くるま",
      "自動車",
      "じどうしゃ",
      "自転車",
      "じてんしゃ",
      "バス",
      "タクシー",
      "飛行機",
      "ひこうき",
      "船",
      "ふね",
      "地下鉄",
      "ちかてつ",
      "駅",
      "えき",
      "空港",
      "くうこう",
      "乗",
      "のる",
      "降",
      "おりる",
      "切符",
      "きっぷ",
      "出発",
      "しゅっぱつ",
      "到着",
      "とうちゃつ",
      "道",
      "みち",
      "地図",
      "ちず"
    ]
  },
  {
    id: "school",
    labelVi: "🏫 Trường học",
    keywords: [
      "学校",
      "がっこう",
      "先生",
      "せんせい",
      "学生",
      "がくせい",
      "勉強",
      "べんきょう",
      "授業",
      "じゅぎょう",
      "教室",
      "きょうしつ",
      "試験",
      "しけん",
      "本",
      "ほん",
      "鉛筆",
      "えんぴつ",
      "ペン",
      "ノート",
      "辞書",
      "じしょ",
      "宿題",
      "しゅくだい",
      "大学",
      "だいがく",
      "卒業",
      "そつぎょう",
      "入学",
      "にゅうがく",
      "成績",
      "せいせき"
    ]
  },
  {
    id: "work",
    labelVi: "💼 Công việc",
    keywords: [
      "仕事",
      "しごと",
      "会社",
      "かいしゃ",
      "会議",
      "かいぎ",
      "電話",
      "でんわ",
      "書類",
      "しょるい",
      "上司",
      "じょうし",
      "同僚",
      "どうりょう",
      "給料",
      "きゅうりょう",
      "働",
      "はたらく",
      "残業",
      "ざんぎょう",
      "メール",
      "パソコン",
      "コンピューター",
      "報告"
    ]
  },
  {
    id: "body-health",
    labelVi: "🏥 Sức khỏe",
    keywords: [
      "病気",
      "びょうき",
      "病院",
      "びょういん",
      "医者",
      "いしゃ",
      "薬",
      "くすり",
      "頭",
      "あたま",
      "体",
      "からだ",
      "目",
      "め",
      "耳",
      "みみ",
      "鼻",
      "はな",
      "口",
      "くち",
      "手",
      "て",
      "足",
      "あし",
      "熱",
      "ねつ",
      "痛",
      "いたい",
      "元気",
      "げんき",
      "疲",
      "つかれる",
      "休",
      "やすむ"
    ]
  },
  {
    id: "home",
    labelVi: "🏠 Nhà cửa",
    keywords: [
      "家",
      "いえ",
      "うち",
      "部屋",
      "へや",
      "ドア",
      "窓",
      "まど",
      "台所",
      "だいどころ",
      "お風呂",
      "おふろ",
      "トイレ",
      "掃除",
      "そうじ",
      "洗濯",
      "せんたく",
      "料理",
      "りょうり",
      "冷蔵庫",
      "れいぞうこ",
      "テレビ",
      "テーブル",
      "いす",
      "椅子",
      "机",
      "つくえ",
      "庭",
      "にわ",
      "アパート",
      "マンション"
    ]
  },
  {
    id: "shopping",
    labelVi: "🛍️ Mua sắm",
    keywords: [
      "買",
      "かう",
      "売",
      "うる",
      "店",
      "みせ",
      "スーパー",
      "デパート",
      "値段",
      "ねだん",
      "円",
      "えん",
      "高",
      "たかい",
      "安",
      "やすい",
      "安い",
      "服",
      "ふく",
      "靴",
      "くつ",
      "財布",
      "さいふ",
      "お金",
      "おかね",
      "払",
      "はらう",
      "レジ",
      "セール",
      "割引",
      "わりびき",
      "領収書",
      "りょうしゅうしょ"
    ]
  },
  {
    id: "nature",
    labelVi: "🌿 Thiên nhiên",
    keywords: [
      "花",
      "はな",
      "木",
      "き",
      "山",
      "やま",
      "川",
      "かわ",
      "海",
      "うみ",
      "空",
      "そら",
      "雨",
      "あめ",
      "雪",
      "ゆき",
      "風",
      "かぜ",
      "月",
      "つき",
      "星",
      "ほし",
      "太陽",
      "たいよう",
      "森",
      "もり",
      "池",
      "いけ",
      "島",
      "しま",
      "動物",
      "どうぶつ",
      "犬",
      "いぬ",
      "猫",
      "ねこ"
    ]
  }
];
function detectVerbGroup(word, reading) {
  if (!word && !reading) return null;
  const w = word || reading || "";
  if (w === "する" || w === "くる" || w === "来る" || w.endsWith("する")) return "G3";
  if (/[いきしちにひみりえけせてねへめれ]る$/.test(reading || "")) {
    const g1Exceptions = ["走", "知", "要", "帰", "切", "入", "握", "蹴", "練", "参", "限", "滑", "喋"];
    if (g1Exceptions.some((k) => w.startsWith(k))) return "G1";
    return "G2";
  }
  if (/[うくぐすつぬぶむ]$/.test(reading || "")) return "G1";
  if (/る$/.test(reading || "")) return "G2";
  return null;
}
const VERB_GROUP_CATEGORIES = [
  { id: "G1", labelVi: "🔵 Nhóm 1 (う-động từ)" },
  { id: "G2", labelVi: "🟢 Nhóm 2 (る-động từ)" },
  { id: "G3", labelVi: "🔴 Nhóm 3 (đặc biệt)" }
];
const FORMALITY_GROUPS = [
  { id: "formal", labelVi: "🎩 Lịch sự (です/ます)" },
  { id: "casual", labelVi: "😊 Thân mật (plain)" },
  { id: "honorific", labelVi: "🙇 Kính ngữ (お〜/ご〜)" }
];
const FORMALITY_MARKERS = {
  formal: ["です", "ます", "ました", "ません", "でした", "ていただく", "おります"],
  casual: ["だ", "だろ", "じゃない", "てる", "てた", "なかった", "ない"],
  honorific: ["おっしゃ", "いらっしゃ", "ご", "お〜", "くださ", "いただ", "さしあげ", "まいる"]
};
const MINIMAL_PAIRS = [
  // おばさん vs おばあさん
  {
    a: "おばさん",
    b: "おばあさん",
    readingA: "おばさん",
    readingB: "おばあさん",
    meaningA: "cô, dì, bác gái",
    meaningB: "bà",
    hint: "Nghe độ dài của âm a: 「ば」và「ばあ」."
  },
  // かう vs かよう
  {
    a: "買う",
    b: "通う",
    readingA: "かう",
    readingB: "かよう",
    meaningA: "mua",
    meaningB: "thường xuyên đi đến (trường, nơi làm việc…)",
    hint: "「かう」kết thúc ở う vs「かよう」dài hơn"
  },
  // びょういん vs びよういん
  {
    a: "病院",
    b: "美容院",
    readingA: "びょういん",
    readingB: "びよういん",
    meaningA: "bệnh viện",
    meaningB: "tiệm làm tóc",
    hint: "Nghe 「びょ」gộp thành một nhịp và 「びよ」tách thành hai nhịp."
  },
  // いく vs いける
  {
    a: "行く",
    b: "行ける",
    readingA: "いく",
    readingB: "いける",
    meaningA: "đi",
    meaningB: "có thể đi",
    hint: "「いく」plain vs「いける」khả năng"
  },
  // みる vs みえる
  {
    a: "見る",
    b: "見える",
    readingA: "みる",
    readingB: "みえる",
    meaningA: "nhìn (chủ động)",
    meaningB: "nhìn thấy được",
    hint: "みる=chủ động nhìn, みえる=thấy được"
  },
  // のむ vs のみる
  {
    a: "飲む",
    b: "飲み込む",
    readingA: "のむ",
    readingB: "のみこむ",
    meaningA: "uống",
    meaningB: "nuốt",
    hint: "「のむ」vs「のみこむ」thêm「こむ」"
  },
  // あける vs あく
  {
    a: "開ける",
    b: "開く",
    readingA: "あける",
    readingB: "あく",
    meaningA: "mở (tha động từ)",
    meaningB: "mở ra (tự động từ)",
    hint: "あける=mở (ai đó mở), あく=tự mở"
  },
  // おきる vs おく
  {
    a: "起きる",
    b: "置く",
    readingA: "おきる",
    readingB: "おく",
    meaningA: "thức dậy",
    meaningB: "đặt xuống",
    hint: "「おきる」vs「おく」âm rất giống"
  },
  // かえる vs かわる
  {
    a: "帰る",
    b: "変わる",
    readingA: "かえる",
    readingB: "かわる",
    meaningA: "về nhà",
    meaningB: "thay đổi",
    hint: "「かえ」vs「かわ」khác ở âm đệm"
  },
  // きく vs きこえる
  {
    a: "聞く",
    b: "聞こえる",
    readingA: "きく",
    readingB: "きこえる",
    meaningA: "nghe (chủ động)",
    meaningB: "nghe nhìn thấy được",
    hint: "きく=chủ động nghe, きこえる=nghe thấy được"
  },
  // つく vs つける
  {
    a: "着く",
    b: "付ける",
    readingA: "つく",
    readingB: "つける",
    meaningA: "đến nơi",
    meaningB: "gắn vào",
    hint: "「つく」là đến nơi, 「つける」là gắn vào"
  },
  // すむ vs すます
  {
    a: "住む",
    b: "済ます",
    readingA: "すむ",
    readingB: "すます",
    meaningA: "sinh sống",
    meaningB: "xong xuôi",
    hint: "「すむ」ngắn, 「すます」dài hơn"
  },
  // のる vs のせる
  {
    a: "乗る",
    b: "乗せる",
    readingA: "のる",
    readingB: "のせる",
    meaningA: "lên (phương tiện)",
    meaningB: "cho lên, chở",
    hint: "のる=tự lên, のせる=đặt/chở lên"
  },
  // てつだう vs てつだい
  {
    a: "手伝う",
    b: "手伝い",
    readingA: "てつだう",
    readingB: "てつだい",
    meaningA: "giúp đỡ (động từ)",
    meaningB: "sự giúp đỡ (danh từ)",
    hint: "「てつだう」là động từ, 「てつだい」là danh từ"
  },
  // とる vs とれる
  {
    a: "取る",
    b: "取れる",
    readingA: "とる",
    readingB: "とれる",
    meaningA: "lấy",
    meaningB: "có thể lấy",
    hint: "「とる」plain vs「とれる」khả năng"
  }
];
const SCENE_DESCRIPTIONS = [
  {
    id: "restaurant",
    emoji: "🍽️🍜👨‍🍳💴",
    titleVi: "Nhà hàng Nhật",
    items: [
      { word: "レストラン", reading: "レストラン", meaning: "nhà hàng" },
      { word: "料理", reading: "りょうり", meaning: "món ăn / nấu ăn" },
      { word: "注文", reading: "ちゅうもん", meaning: "đặt món" },
      { word: "お金", reading: "おかね", meaning: "tiền" },
      { word: "メニュー", reading: "メニュー", meaning: "thực đơn" }
    ]
  },
  {
    id: "station",
    emoji: "🚉🎫🚂⏰",
    titleVi: "Ga tàu",
    items: [
      { word: "駅", reading: "えき", meaning: "ga tàu" },
      { word: "電車", reading: "でんしゃ", meaning: "tàu điện" },
      { word: "切符", reading: "きっぷ", meaning: "vé tàu" },
      { word: "時間", reading: "じかん", meaning: "thời gian" },
      { word: "乗る", reading: "のる", meaning: "lên (tàu)" }
    ]
  },
  {
    id: "hospital",
    emoji: "🏥👨‍⚕️💊🤒",
    titleVi: "Bệnh viện",
    items: [
      { word: "病院", reading: "びょういん", meaning: "bệnh viện" },
      { word: "医者", reading: "いしゃ", meaning: "bác sĩ" },
      { word: "薬", reading: "くすり", meaning: "thuốc" },
      { word: "病気", reading: "びょうき", meaning: "bệnh tật" },
      { word: "熱", reading: "ねつ", meaning: "sốt / nhiệt" }
    ]
  },
  {
    id: "school",
    emoji: "🏫📚✏️👩‍🏫",
    titleVi: "Lớp học",
    items: [
      { word: "学校", reading: "がっこう", meaning: "trường học" },
      { word: "先生", reading: "せんせい", meaning: "giáo viên" },
      { word: "勉強", reading: "べんきょう", meaning: "học tập" },
      { word: "ノート", reading: "ノート", meaning: "vở ghi chép" },
      { word: "鉛筆", reading: "えんぴつ", meaning: "bút chì" }
    ]
  },
  {
    id: "shopping",
    emoji: "🛍️🏪💴👕",
    titleVi: "Mua sắm",
    items: [
      { word: "買い物", reading: "かいもの", meaning: "mua sắm" },
      { word: "値段", reading: "ねだん", meaning: "giá cả" },
      { word: "高い", reading: "たかい", meaning: "đắt / cao" },
      { word: "安い", reading: "やすい", meaning: "rẻ" },
      { word: "服", reading: "ふく", meaning: "quần áo" }
    ]
  },
  {
    id: "park",
    emoji: "🌳🌸🐕☀️",
    titleVi: "Công viên",
    items: [
      { word: "公園", reading: "こうえん", meaning: "công viên" },
      { word: "花", reading: "はな", meaning: "hoa" },
      { word: "犬", reading: "いぬ", meaning: "chó" },
      { word: "天気", reading: "てんき", meaning: "thời tiết" },
      { word: "散歩", reading: "さんぽ", meaning: "đi dạo" }
    ]
  },
  {
    id: "home",
    emoji: "🏠🍳🛋️🧹",
    titleVi: "Ở nhà",
    items: [
      { word: "家", reading: "いえ", meaning: "ngôi nhà" },
      { word: "料理", reading: "りょうり", meaning: "nấu ăn" },
      { word: "掃除", reading: "そうじ", meaning: "dọn dẹp" },
      { word: "洗濯", reading: "せんたく", meaning: "giặt đồ" },
      { word: "部屋", reading: "へや", meaning: "phòng" }
    ]
  },
  {
    id: "travel",
    emoji: "✈️🧳🏨🗺️",
    titleVi: "Du lịch",
    items: [
      { word: "旅行", reading: "りょこう", meaning: "du lịch" },
      { word: "飛行機", reading: "ひこうき", meaning: "máy bay" },
      { word: "ホテル", reading: "ホテル", meaning: "khách sạn" },
      { word: "地図", reading: "ちず", meaning: "bản đồ" },
      { word: "空港", reading: "くうこう", meaning: "sân bay" }
    ]
  }
];
export {
  FORMALITY_GROUPS as F,
  MINIMAL_PAIRS as M,
  SCENE_DESCRIPTIONS as S,
  TOPIC_CATEGORIES as T,
  VERB_GROUP_CATEGORIES as V,
  FORMALITY_MARKERS as a,
  detectVerbGroup as d
};
