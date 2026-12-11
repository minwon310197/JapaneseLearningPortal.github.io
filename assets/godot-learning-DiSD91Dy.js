import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
function getLearningFrameUrl() {
  const directory = "game/learning/85c5ab804f487538";
  return new URL(`${directory}/index.html`, document.baseURI);
}
const NUMBER_DRILL_CATEGORIES = [
  {
    id: "time",
    label: "🕐 Giờ",
    icon: "🕐",
    items: [
      { jp: "7時", romaji: "shichiji", vi: "7 giờ" },
      { jp: "12時", romaji: "jūniji", vi: "12 giờ" },
      { jp: "3時半", romaji: "sanji han", vi: "3 giờ 30" },
      { jp: "9時15分", romaji: "kuji jūgofun", vi: "9 giờ 15 phút" },
      { jp: "6時45分", romaji: "rokuji yonjūgofun", vi: "6 giờ 45 phút" },
      { jp: "午前10時", romaji: "gozen jūji", vi: "10 giờ sáng" },
      { jp: "午後3時", romaji: "gogo sanji", vi: "3 giờ chiều" },
      { jp: "夜11時", romaji: "yoru jūichiji", vi: "11 giờ đêm" },
      { jp: "朝8時30分", romaji: "asa hachiji sanjuppun", vi: "8 giờ 30 sáng" },
      { jp: "昼12時", romaji: "hiru jūniji", vi: "12 giờ trưa" }
    ]
  },
  {
    id: "price",
    label: "💴 Giá tiền",
    icon: "💴",
    items: [
      { jp: "100円", romaji: "hyaku en", vi: "100 yên" },
      { jp: "500円", romaji: "gohyaku en", vi: "500 yên" },
      { jp: "1,000円", romaji: "sen en", vi: "1.000 yên" },
      { jp: "2,500円", romaji: "nisen gohyaku en", vi: "2.500 yên" },
      { jp: "10,000円", romaji: "ichiman en", vi: "10.000 yên" },
      { jp: "3,800円", romaji: "sanzenhappyaku en", vi: "3.800 yên" },
      { jp: "980円", romaji: "kyūhyaku hachijū en", vi: "980 yên" },
      { jp: "15,000円", romaji: "ichiman gosen en", vi: "15.000 yên" },
      { jp: "450円", romaji: "yonhyaku gojū en", vi: "450 yên" },
      { jp: "6,300円", romaji: "rokusen sanbyaku en", vi: "6.300 yên" }
    ]
  },
  {
    id: "date",
    label: "📅 Ngày tháng",
    icon: "📅",
    items: [
      { jp: "1月1日", romaji: "ichigatsu tsuitachi", vi: "Ngày 1 tháng 1" },
      { jp: "3月3日", romaji: "sangatsu mikka", vi: "Ngày 3 tháng 3" },
      { jp: "5月5日", romaji: "gogatsu itsuka", vi: "Ngày 5 tháng 5" },
      { jp: "7月7日", romaji: "shichigatsu nanoka", vi: "Ngày 7 tháng 7" },
      { jp: "12月25日", romaji: "jūnigatsu nijūgonichi", vi: "Ngày 25 tháng 12" },
      { jp: "4月1日", romaji: "shigatsu tsuitachi", vi: "Ngày 1 tháng 4" },
      { jp: "8月15日", romaji: "hachigatsu jūgonichi", vi: "Ngày 15 tháng 8" },
      { jp: "11月3日", romaji: "jūichigatsu mikka", vi: "Ngày 3 tháng 11" },
      { jp: "2月14日", romaji: "nigatsu jūyokka", vi: "Ngày 14 tháng 2" },
      { jp: "9月20日", romaji: "kugatsu hatsuka", vi: "Ngày 20 tháng 9" }
    ]
  },
  {
    id: "phone",
    label: "📱 Điện thoại",
    icon: "📱",
    items: [
      { jp: "090-1234-5678", romaji: "zero kyū zero no ichi ni san shi no go roku nana hachi", vi: "090-1234-5678" },
      { jp: "03-5678-9012", romaji: "zero san no go roku nana hachi no kyū zero ichi ni", vi: "03-5678-9012" },
      { jp: "080-0000-1111", romaji: "zero hachi zero no zero zero zero zero no ichi ichi ichi ichi", vi: "080-0000-1111" },
      { jp: "075-345-6789", romaji: "zero nana go no san yon go no roku nana hachi kyū", vi: "075-345-6789" },
      { jp: "06-4321-8765", romaji: "zero roku no yon san ni ichi no hachi nana roku go", vi: "06-4321-8765" }
    ]
  },
  {
    id: "counter",
    label: "🔢 Đếm",
    icon: "🔢",
    items: [
      { jp: "1つ", romaji: "hitotsu", vi: "1 cái" },
      { jp: "3本", romaji: "sanbon", vi: "3 cây/chai" },
      { jp: "5枚", romaji: "gomai", vi: "5 tờ/cái phẳng" },
      { jp: "2冊", romaji: "nisatsu", vi: "2 quyển sách" },
      { jp: "4人", romaji: "yonin", vi: "4 người" },
      { jp: "6台", romaji: "rokudai", vi: "6 máy móc" },
      { jp: "10個", romaji: "jukko", vi: "10 hạt/viên" },
      { jp: "8匹", romaji: "happiki", vi: "8 con (nhỏ)" },
      { jp: "7頭", romaji: "nanatō", vi: "7 con (lớn)" },
      { jp: "2杯", romaji: "nihai", vi: "2 ly/bát" }
    ]
  }
];
const DIALOGUE_SCENARIOS = [
  {
    id: "restaurant",
    title: "🍜 Tại nhà hàng",
    situation: "Bạn cùng một người bạn gọi món tại nhà hàng Nhật Bản. Có hai người trong nhóm.",
    lines: [
      { role: "staff", jp: "いらっしゃいませ。何名様ですか？", romaji: "Irasshaimase. Nan-mei-sama desu ka?", vi: "Xin chào! Quý khách mấy người ạ?" },
      { role: "you", choices: ["2人です。", "1人です。", "4人です。"], correct: 0, jp: "2人です。", romaji: "Futari desu.", vi: "2 người ạ." },
      { role: "staff", jp: "こちらへどうぞ。ご注文はお決まりですか？", romaji: "Kochira e dōzo. Go-chūmon wa o-kimari desu ka?", vi: "Mời vào đây. Quý khách đã chọn món chưa?" },
      { role: "you", choices: ["ラーメンをください。", "ラーメンですか？", "ラーメンがあります。"], correct: 0, jp: "ラーメンをください。", romaji: "Rāmen o kudasai.", vi: "Cho tôi một tô ramen." },
      { role: "staff", jp: "お飲み物はいかがですか？", romaji: "O-nomimono wa ikaga desu ka?", vi: "Quý khách dùng gì uống không?" },
      { role: "you", choices: ["お水をお願いします。", "お水はどこですか？", "お水を買います。"], correct: 0, jp: "お水をお願いします。", romaji: "O-mizu o onegai shimasu.", vi: "Cho tôi nước uống." }
    ]
  },
  {
    id: "station",
    title: "🚉 Tại ga tàu",
    situation: "Bạn hỏi đường đến ga tàu và mua vé.",
    lines: [
      { role: "you", choices: ["新宿駅はどこですか？", "新宿駅に行きます。", "新宿駅が好きです。"], correct: 0, jp: "新宿駅はどこですか？", romaji: "Shinjuku-eki wa doko desu ka?", vi: "Ga Shinjuku ở đâu ạ?" },
      { role: "staff", jp: "あそこに見える建物の横です。", romaji: "Asoko ni mieru tatemono no yoko desu.", vi: "Bên cạnh tòa nhà trông thấy đằng kia." },
      { role: "you", choices: ["切符を1枚ください。", "切符を売ります。", "切符を食べます。"], correct: 0, jp: "切符を1枚ください。", romaji: "Kippu o ichimai kudasai.", vi: "Cho tôi một vé." },
      { role: "staff", jp: "170円です。", romaji: "Hyaku nana-jū en desu.", vi: "170 yên." },
      { role: "you", choices: ["ありがとうございます。", "熱があります。", "行きません。"], correct: 0, jp: "ありがとうございます。", romaji: "Arigatō gozaimasu.", vi: "Cảm ơn." }
    ]
  },
  {
    id: "hospital",
    title: "🏥 Tại bệnh viện",
    situation: "Bạn đến bệnh viện vì bị sốt. Sau khi được kê thuốc, bạn cảm ơn bác sĩ.",
    lines: [
      { role: "receptionist", jp: "どうされましたか？", romaji: "Dō saremashita ka?", vi: "Bạn có chuyện gì vậy?" },
      { role: "you", choices: ["熱があります。", "熱がほしいです。", "熱が好きです。"], correct: 0, jp: "熱があります。", romaji: "Netsu ga arimasu.", vi: "Tôi bị sốt." },
      { role: "doctor", jp: "いつから熱がありますか？", romaji: "Itsu kara netsu ga arimasu ka?", vi: "Bạn bị sốt từ khi nào?" },
      { role: "you", choices: ["昨日からです。", "昨日がいいです。", "昨日に行きます。"], correct: 0, jp: "昨日からです。", romaji: "Kinō kara desu.", vi: "Từ hôm qua ạ." },
      { role: "doctor", jp: "薬を3日分出します。", romaji: "Kusuri o mikkabun dashimasu.", vi: "Tôi sẽ kê thuốc cho 3 ngày." },
      { role: "you", choices: ["ありがとうございます。", "わかりません。", "どうぞ。"], correct: 0, jp: "ありがとうございます。", romaji: "Arigatō gozaimasu.", vi: "Vâng, cảm ơn bác sĩ." }
    ]
  },
  {
    id: "shopping",
    title: "🛍️ Mua sắm",
    situation: "Bạn mua quần áo tại cửa hàng.",
    lines: [
      { role: "staff", jp: "いらっしゃいませ。何かお探しですか？", romaji: "Irasshaimase. Nanika o-sagashi desu ka?", vi: "Xin chào! Bạn tìm gì vậy?" },
      { role: "you", choices: ["シャツを探しています。", "シャツが好きです。", "シャツを食べます。"], correct: 0, jp: "シャツを探しています。", romaji: "Shatsu o sagashite imasu.", vi: "Tôi đang tìm áo sơ mi." },
      { role: "staff", jp: "サイズはいかがですか？", romaji: "Saizu wa ikaga desu ka?", vi: "Cỡ nào ạ?" },
      { role: "you", choices: ["Mサイズをください。", "Mサイズが来ます。", "Mサイズを読みます。"], correct: 0, jp: "Mサイズをください。", romaji: "Emu-saizu o kudasai.", vi: "Cho tôi cỡ M." },
      { role: "staff", jp: "こちらはいかがですか？2,800円です。", romaji: "Kochira wa ikaga desu ka? Nisen happyaku en desu.", vi: "Cái này thế nào? 2.800 yên." },
      { role: "you", choices: ["じゃ、これをください。", "じゃ、どこですか？", "じゃ、行きます。"], correct: 0, jp: "じゃ、これをください。", romaji: "Ja, kore o kudasai.", vi: "Vậy tôi lấy cái này." }
    ]
  },
  {
    id: "phone-call",
    title: "📞 Gọi điện",
    situation: "Bạn gọi điện để đặt lịch hẹn và đồng ý gặp lúc 2 giờ chiều.",
    lines: [
      { role: "you", choices: ["もしもし、田中様はいらっしゃいますか？", "もしもし、田中さんが来ます。", "もしもし、田中さんが好きです。"], correct: 0, jp: "もしもし、田中様はいらっしゃいますか？", romaji: "Moshi moshi, Tanaka-sama wa irasshaimasu ka?", vi: "Xin chào, anh/chị Tanaka có ở đó không?" },
      { role: "staff", jp: "少々お待ちください。", romaji: "Shōshō o-machi kudasai.", vi: "Xin chờ một chút." },
      { role: "tanaka", jp: "はい、田中です。", romaji: "Hai, Tanaka desu.", vi: "Vâng, tôi là Tanaka." },
      { role: "you", choices: ["来週の月曜日に会えますか？", "来週の月曜日が好きです。", "来週の月曜日を食べます。"], correct: 0, jp: "来週の月曜日に会えますか？", romaji: "Raishū no getsuyōbi ni aemasu ka?", vi: "Tuần tới vào thứ Hai, chúng ta có thể gặp nhau không?" },
      { role: "tanaka", jp: "午後2時はどうですか？", romaji: "Gogo niji wa dō desu ka?", vi: "2 giờ chiều thì sao?" },
      { role: "you", choices: ["はい、大丈夫です。", "いいえ、その時間は無理です。", "はい、食べます。"], correct: 0, jp: "はい、大丈夫です。", romaji: "Hai, daijōbu desu.", vi: "Vâng, được ạ." }
    ]
  },
  {
    id: "train-station",
    title: "🚆 Tại nhà ga",
    situation: "Bạn hỏi đường đi và nơi mua vé tàu, rồi cảm ơn nhân viên.",
    lines: [
      { role: "you", choices: ["すみません、新宿に行きたいんですが。", "すみません、新宿が好きです。", "すみません、新宿を食べます。"], correct: 0, jp: "すみません、新宿に行きたいんですが。", romaji: "Sumimasen, Shinjuku ni ikitain desu ga.", vi: "Xin lỗi, tôi muốn đi Shinjuku ạ." },
      { role: "staff", jp: "新宿ですね。山手線の2番線に乗ってください。", romaji: "Shinjuku desu ne. Yamanotesen no nibansen ni notte kudasai.", vi: "Shinjuku nhỉ. Xin hãy lên tàu tuyến Yamanote ở ke số 2." },
      { role: "you", choices: ["切符はどこで買えますか？", "切符はいくらですか？", "切符をなくしました。"], correct: 0, jp: "切符はどこで買えますか？", romaji: "Kippu wa doko de kaemasu ka?", vi: "Tôi có thể mua vé ở đâu ạ?" },
      { role: "staff", jp: "あそこの券売機で買えますよ。", romaji: "Asoko no kenbaiki de kaemasu yo.", vi: "Bạn có thể mua ở máy bán vé đằng kia." },
      { role: "you", choices: ["ありがとうございます。", "電車を食べます。", "わかりません。"], correct: 0, jp: "ありがとうございます。", romaji: "Arigatō gozaimasu.", vi: "Cảm ơn bạn rất nhiều." }
    ]
  },
  {
    id: "yokohama-shibuya",
    title: "🚂 Yokohama → Shibuya",
    situation: "Tình huống hư cấu: tại ga Yokohama, bạn hỏi cách đi tới Shibuya và số ke tàu.",
    lines: [
      { role: "you", choices: ["すみません、渋谷に行きたいんですが。", "すみません、渋谷が好きです。", "すみません、渋谷に来ました。"], correct: 0, jp: "すみません、渋谷に行きたいんですが。", romaji: "Sumimasen, Shibuya ni ikitain desu ga.", vi: "Xin lỗi, tôi muốn đi Shibuya ạ.", hint: "すみません、しぶやにいきたいんですが。" },
      { role: "staff", jp: "渋谷ですね。次の電車で行けますよ。", romaji: "Shibuya desu ne. Tsugi no densha de ikemasu yo.", vi: "Shibuya nhỉ. Bạn đi chuyến tàu tiếp theo là được ạ.", hint: "しぶやですね。つぎのでんしゃでいけますよ。" },
      { role: "you", choices: ["何番線ですか。", "何時ですか。", "いくらですか。"], correct: 0, jp: "何番線ですか。", romaji: "Nan-bansen desu ka?", vi: "Là ke số mấy ạ?", hint: "なんばんせんですか。" },
      { role: "staff", jp: "4番線ですよ。あそこです。", romaji: "Yon-bansen desu yo. Asoko desu.", vi: "Ke số 4 đấy. Ở đằng kia ạ.", hint: "よんばんせんですよ。あそこです。" },
      { role: "you", choices: ["わかりました。ありがとうございます。", "わかりません。すみません。", "どういたしまして。"], correct: 0, jp: "わかりました。ありがとうございます。", romaji: "Wakarimashita. Arigatō gozaimasu.", vi: "Vâng, tôi hiểu rồi. Cảm ơn ạ.", hint: "わかりました。ありがとうございます。" }
    ]
  },
  {
    id: "hotel",
    title: "🏨 Tại khách sạn",
    situation: "Bạn làm thủ tục nhận phòng (check-in) tại khách sạn.",
    lines: [
      { role: "you", choices: ["チェックインをお願いします。", "チェックアウトをお願いします。", "部屋を掃除してください。"], correct: 0, jp: "チェックインをお願いします。", romaji: "Chekkuin o onegaishimasu.", vi: "Cho tôi làm thủ tục nhận phòng ạ." },
      { role: "staff", jp: "はい。お名前をお願いします。", romaji: "Hai. Onamae o onegaishimasu.", vi: "Vâng, xin cho biết tên của quý khách ạ." },
      { role: "you", choices: ["田中です。予約しています。", "田中です。帰ります。", "田中です。寝ます。"], correct: 0, jp: "田中です。予約しています。", romaji: "Tanaka desu. Yoyaku shite imasu.", vi: "Tôi là Tanaka. Tôi có đặt trước rồi." },
      { role: "staff", jp: "田中様ですね。お待ちしておりました。こちらの用紙にご記入をお願いします。", romaji: "Tanaka-sama desu ne. Omachi shite orimashita. Kochira no yōshi ni gokinyū o onegaishimasu.", vi: "Quý khách Tanaka nhỉ. Chúng tôi đã đợi quý khách. Xin vui lòng điền vào mẫu này ạ." },
      { role: "you", choices: ["はい、書きました。", "はい、読みました。", "はい、食べました。"], correct: 0, jp: "はい、書きました。", romaji: "Hai, kakimashita.", vi: "Vâng, tôi đã viết xong rồi." }
    ]
  }
];
const N5_DIALOGUE_IDS = /* @__PURE__ */ new Set(["restaurant", "station", "shopping"]);
function getDialoguePracticeLevel(scenarioId) {
  return N5_DIALOGUE_IDS.has(scenarioId) ? "N5" : "N4";
}
function getScenarioItems(scenario) {
  if (!scenario) return [];
  return scenario.lines.map((line, idx) => ({
    id: `${scenario.id}_${idx}`,
    role: line.role,
    isYou: line.role === "you",
    jp: line.jp,
    romaji: line.romaji || "",
    vi: line.vi,
    hint: line.hint || "",
    choices: line.choices || null,
    correct: typeof line.correct === "number" ? line.correct : null
  }));
}
const GAME_BOOT_TIMEOUT = 9e4;
function useGamePlayerFocus(dialog, frame, active, ready) {
  reactExports.useEffect(() => {
    if (!active) return void 0;
    const element = dialog.current;
    if (!element) return void 0;
    const keepKeysInDialog = (event) => event.stopPropagation();
    element.addEventListener("keydown", keepKeysInDialog);
    return () => element.removeEventListener("keydown", keepKeysInDialog);
  }, [active, dialog]);
  reactExports.useEffect(() => {
    var _a, _b, _c;
    if (!active || !ready || document.activeElement !== dialog.current) return;
    (_c = (_b = (_a = frame.current) == null ? void 0 : _a.contentDocument) == null ? void 0 : _b.querySelector("canvas")) == null ? void 0 : _c.focus({ preventScroll: true });
  }, [active, dialog, frame, ready]);
}
function GamePlayerLoading({ children }) {
  const [slow, setSlow] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 1e4);
    return () => clearTimeout(timer);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__loading", role: "status", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "n4-godot-learning__loading-mark", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("i", {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children }),
    slow && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Lần mở đầu có thể lâu hơn. Bạn có thể đóng và quay lại bất cứ lúc nào." })
  ] });
}
function GamePlayerNotice({ message, onRetry }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__result n4-godot-learning__recovery", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: onRetry ? "alert" : "status", children: message }),
    onRetry && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-primary", type: "button", onClick: onRetry, children: "Thử lại" })
  ] });
}
export {
  DIALOGUE_SCENARIOS as D,
  GAME_BOOT_TIMEOUT as G,
  NUMBER_DRILL_CATEGORIES as N,
  getScenarioItems as a,
  getLearningFrameUrl as b,
  GamePlayerLoading as c,
  GamePlayerNotice as d,
  getDialoguePracticeLevel as g,
  useGamePlayerFocus as u
};
