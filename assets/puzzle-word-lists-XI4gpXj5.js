const CROSSWORD_POOL = [
  { word: "ねこ", clue: "Con mèo" },
  { word: "いぬ", clue: "Con chó" },
  { word: "さかな", clue: "Cá (thức ăn / sinh vật)" },
  { word: "にく", clue: "Thịt" },
  { word: "みず", clue: "Nước (uống)" },
  { word: "やま", clue: "Núi" },
  { word: "かわ", clue: "Sông / suối" },
  { word: "そら", clue: "Bầu trời" },
  { word: "うみ", clue: "Biển" },
  { word: "はな", clue: "Hoa / mũi" },
  { word: "くも", clue: "Đám mây" },
  { word: "つき", clue: "Mặt trăng / tháng" },
  { word: "ほし", clue: "Ngôi sao" },
  { word: "かぜ", clue: "Gió / cảm lạnh" },
  { word: "あめ", clue: "Mưa / kẹo" },
  { word: "ゆき", clue: "Tuyết" },
  { word: "ひかり", clue: "Ánh sáng" },
  { word: "くるま", clue: "Xe hơi" },
  { word: "でんしゃ", clue: "Xe lửa / tàu điện" },
  { word: "ひこうき", clue: "Máy bay" },
  { word: "がっこう", clue: "Trường học" },
  { word: "びょういん", clue: "Bệnh viện" },
  { word: "ぎんこう", clue: "Ngân hàng" },
  { word: "ゆうびんきょく", clue: "Bưu điện" },
  { word: "としょかん", clue: "Thư viện" },
  { word: "レストラン", clue: "Nhà hàng" },
  { word: "スーパー", clue: "Siêu thị" },
  { word: "ほん", clue: "Sách" },
  { word: "えんぴつ", clue: "Bút chì" },
  { word: "めがね", clue: "Kính mắt" },
  { word: "かばん", clue: "Túi xách / cặp" },
  { word: "くつ", clue: "Giày" },
  { word: "ぼうし", clue: "Mũ" },
  { word: "ふく", clue: "Quần áo" },
  { word: "てがみ", clue: "Thư (bức thư)" },
  { word: "でんわ", clue: "Điện thoại" },
  { word: "テレビ", clue: "Tivi" },
  { word: "パソコン", clue: "Máy tính (PC)" },
  { word: "カメラ", clue: "Máy ảnh" },
  { word: "にほんご", clue: "Tiếng Nhật" },
  { word: "えいご", clue: "Tiếng Anh" },
  { word: "フランスご", clue: "Tiếng Pháp" },
  { word: "たべもの", clue: "Thức ăn" },
  { word: "のみもの", clue: "Đồ uống" },
  { word: "りょうり", clue: "Nấu ăn / món ăn" },
  { word: "れいぞうこ", clue: "Tủ lạnh" },
  { word: "せんたくき", clue: "Máy giặt" },
  { word: "エアコン", clue: "Máy điều hòa" },
  { word: "にわ", clue: "Vườn" },
  { word: "まど", clue: "Cửa sổ" }
];
const WORDSEARCH_THEMES = {
  nature: {
    label: "🌿 Thiên nhiên",
    words: [
      { reading: "やま", meaning: "Núi" },
      { reading: "うみ", meaning: "Biển" },
      { reading: "かわ", meaning: "Sông" },
      { reading: "はな", meaning: "Hoa" },
      { reading: "き", meaning: "Cây" },
      { reading: "くも", meaning: "Mây" },
      { reading: "あめ", meaning: "Mưa" },
      { reading: "ゆき", meaning: "Tuyết" }
    ]
  },
  animals: {
    label: "🐾 Động vật",
    words: [
      { reading: "ねこ", meaning: "Mèo" },
      { reading: "いぬ", meaning: "Chó" },
      { reading: "うし", meaning: "Bò" },
      { reading: "うま", meaning: "Ngựa" },
      { reading: "とり", meaning: "Chim" },
      { reading: "さかな", meaning: "Cá" },
      { reading: "うさぎ", meaning: "Thỏ" },
      { reading: "ぶた", meaning: "Lợn" }
    ]
  },
  food: {
    label: "🍜 Thức ăn",
    words: [
      { reading: "にく", meaning: "Thịt" },
      { reading: "さかな", meaning: "Cá" },
      { reading: "やさい", meaning: "Rau" },
      { reading: "くだもの", meaning: "Trái cây" },
      { reading: "こめ", meaning: "Gạo" },
      { reading: "たまご", meaning: "Trứng" },
      { reading: "パン", meaning: "Bánh mì" },
      { reading: "みず", meaning: "Nước" }
    ]
  },
  places: {
    label: "🏙️ Địa điểm",
    words: [
      { reading: "がっこう", meaning: "Trường học" },
      { reading: "びょういん", meaning: "Bệnh viện" },
      { reading: "ぎんこう", meaning: "Ngân hàng" },
      { reading: "こうえん", meaning: "Công viên" },
      { reading: "えき", meaning: "Ga tàu" },
      { reading: "みせ", meaning: "Cửa hàng" },
      { reading: "うち", meaning: "Nhà" },
      { reading: "にわ", meaning: "Vườn" }
    ]
  },
  body: {
    label: "🧍 Cơ thể",
    words: [
      { reading: "あたま", meaning: "Đầu" },
      { reading: "め", meaning: "Mắt" },
      { reading: "はな", meaning: "Mũi" },
      { reading: "くち", meaning: "Miệng" },
      { reading: "みみ", meaning: "Tai" },
      { reading: "て", meaning: "Tay" },
      { reading: "あし", meaning: "Chân" },
      { reading: "かた", meaning: "Vai" }
    ]
  },
  transport: {
    label: "🚆 Phương tiện",
    words: [
      { reading: "くるま", meaning: "Xe hơi" },
      { reading: "バス", meaning: "Xe buýt" },
      { reading: "タクシー", meaning: "Taxi" },
      { reading: "じてんしゃ", meaning: "Xe đạp" },
      { reading: "ふね", meaning: "Thuyền" },
      { reading: "ひこうき", meaning: "Máy bay" },
      { reading: "えき", meaning: "Ga tàu" },
      { reading: "みち", meaning: "Đường" }
    ]
  }
};
const HANGMAN_DIFFICULTY = {
  easy: {
    label: "Dễ",
    maxWrong: 8,
    showReading: true,
    description: "Cho xem cách đọc, 8 lần sai"
  },
  normal: {
    label: "Thường",
    maxWrong: 6,
    showReading: false,
    description: "Không hiện cách đọc, 6 lần sai"
  },
  hard: {
    label: "Khó",
    maxWrong: 4,
    showReading: false,
    description: "Không hiện cách đọc, 4 lần sai"
  }
};
export {
  CROSSWORD_POOL as C,
  HANGMAN_DIFFICULTY as H,
  WORDSEARCH_THEMES as W
};
