const EXTENDED_ADVENTURES = [
  /* ── 1. Bưu điện (郵便局) ── */
  {
    id: "post-office",
    theme: "📮 Bưu điện",
    intro: "Bạn cần gửi một gói hàng về Việt Nam từ Nhật Bản...",
    themeColor: "#e74c3c",
    keywords: ["送る", "郵便", "荷物", "封筒", "切手", "住所", "速達", "海外", "小包", "受け取る"],
    steps: [
      {
        situation: "Bạn bước vào bưu điện và đến quầy. Bạn chào nhân viên:",
        goal: "greet"
      },
      {
        situation: "Nhân viên hỏi bạn muốn gửi gì. Bạn chọn:",
        goal: "choose_service",
        isBranchPoint: true,
        branchChoice: {
          prompt: "Bạn muốn gửi loại nào?",
          optA: {
            label: "📦 Gói hàng thông thường (小包)",
            vocabKeywords: ["小包", "重い", "料金", "包む", "大きい"]
          },
          optB: {
            label: "✉️ Thư tốc hành (速達)",
            vocabKeywords: ["速達", "早い", "料金", "封筒", "切手"]
          }
        }
      },
      {
        situation: "Nhân viên hỏi về địa chỉ người nhận. Bạn điền và hỏi:",
        goal: "address",
        branchA: { situation: "Nhân viên cân gói hàng và báo giá. Bạn phản ứng:" },
        branchB: { situation: "Nhân viên xác nhận tốc độ giao hàng. Bạn hỏi thêm:" }
      },
      {
        situation: "Bạn thanh toán và nhận biên lai. Bạn nói:",
        goal: "finish",
        branchA: { situation: "Bạn xác nhận ngày đến và cảm ơn:" },
        branchB: { situation: "Bạn nhận mã theo dõi và cảm ơn:" }
      }
    ],
    vocab: [
      { word: "郵便局", reading: "ゆうびんきょく", meaning: "Bưu điện", romaji: "yuubinkyoku" },
      { word: "小包", reading: "こづつみ", meaning: "Bưu kiện, gói hàng", romaji: "kozutsumi" },
      { word: "速達", reading: "そくたつ", meaning: "Thư tốc hành", romaji: "sokutatsu" },
      { word: "切手", reading: "きって", meaning: "Tem thư", romaji: "kitte" },
      { word: "住所", reading: "じゅうしょ", meaning: "Địa chỉ", romaji: "juusho" },
      { word: "送る", reading: "おくる", meaning: "Gửi", romaji: "okuru" },
      { word: "受け取る", reading: "うけとる", meaning: "Nhận", romaji: "uketoru" },
      { word: "料金", reading: "りょうきん", meaning: "Phí, giá tiền", romaji: "ryoukin" }
    ]
  },
  /* ── 2. Ngân hàng (銀行) ── */
  {
    id: "bank",
    theme: "🏦 Ngân hàng",
    intro: "Bạn cần mở tài khoản ngân hàng lần đầu tiên ở Nhật...",
    themeColor: "#2980b9",
    keywords: ["銀行", "口座", "ATM", "振込", "引き出す", "預ける", "通帳", "カード", "パスワード", "手数料"],
    steps: [
      {
        situation: "Bạn đến quầy và nói mục đích của mình:",
        goal: "state_purpose"
      },
      {
        situation: "Nhân viên hỏi bạn muốn dịch vụ nào. Bạn chọn:",
        goal: "choose_service",
        isBranchPoint: true,
        branchChoice: {
          prompt: "Bạn muốn làm gì?",
          optA: {
            label: "🏧 Mở tài khoản mới (口座開設)",
            vocabKeywords: ["口座", "通帳", "印鑑", "書類", "申込書"]
          },
          optB: {
            label: "💸 Chuyển tiền về nước (海外送金)",
            vocabKeywords: ["送金", "振込", "為替", "手数料", "海外"]
          }
        }
      },
      {
        situation: "Nhân viên yêu cầu giấy tờ. Bạn nói những gì bạn có:",
        goal: "documents",
        branchA: { situation: "Nhân viên hướng dẫn điền form mở tài khoản. Bạn hỏi:" },
        branchB: { situation: "Nhân viên báo phí chuyển tiền. Bạn phản ứng:" }
      },
      {
        situation: "Giao dịch hoàn tất. Bạn nhận tài liệu và cảm ơn:",
        goal: "finish",
        branchA: { situation: "Bạn nhận thẻ ATM và hỏi cách dùng:" },
        branchB: { situation: "Bạn nhận biên lai chuyển tiền và hỏi thời gian:" }
      }
    ],
    vocab: [
      { word: "銀行", reading: "ぎんこう", meaning: "Ngân hàng", romaji: "ginkou" },
      { word: "口座", reading: "こうざ", meaning: "Tài khoản", romaji: "kouza" },
      { word: "通帳", reading: "つうちょう", meaning: "Sổ tiết kiệm", romaji: "tsuuchou" },
      { word: "引き出す", reading: "ひきだす", meaning: "Rút tiền", romaji: "hikidasu" },
      { word: "預ける", reading: "あずける", meaning: "Gửi tiền, ký gửi", romaji: "azukeru" },
      { word: "振込", reading: "ふりこみ", meaning: "Chuyển khoản", romaji: "furikomi" },
      { word: "手数料", reading: "てすうりょう", meaning: "Phí dịch vụ", romaji: "tesuunyou" },
      { word: "暗証番号", reading: "あんしょうばんごう", meaning: "Mã PIN", romaji: "anshōbangou" }
    ]
  },
  /* ── 3. Cửa hàng tiện lợi (コンビニ) ── */
  {
    id: "convenience-store",
    theme: "🏪 Cửa hàng tiện lợi",
    intro: "Bạn ghé vào cửa hàng tiện lợi để mua đồ và thực hiện một số việc...",
    themeColor: "#27ae60",
    keywords: ["コンビニ", "レジ", "弁当", "お菓子", "飲み物", "温める", "袋", "ATM", "支払い", "領収書"],
    steps: [
      {
        situation: "Bạn vào cửa hàng và lấy đồ. Nhân viên chào bạn:",
        goal: "greet"
      },
      {
        situation: "Bạn lên quầy thanh toán. Nhân viên hỏi thêm dịch vụ:",
        goal: "checkout",
        isBranchPoint: true,
        branchChoice: {
          prompt: "Bạn cần thêm gì không?",
          optA: {
            label: "🍱 Hâm nóng bento (温めますか？)",
            vocabKeywords: ["温める", "弁当", "電子レンジ", "袋", "箸"]
          },
          optB: {
            label: "📦 Nhận bưu kiện (荷物の受け取り)",
            vocabKeywords: ["荷物", "受け取る", "伝票番号", "印鑑", "サービス"]
          }
        }
      },
      {
        situation: "Nhân viên hỏi về thanh toán. Bạn trả lời:",
        goal: "payment",
        branchA: { situation: "Nhân viên hỏi bạn có muốn túi không. Bạn trả lời:" },
        branchB: { situation: "Nhân viên yêu cầu xác nhận thông tin bưu kiện. Bạn đọc:" }
      },
      {
        situation: "Giao dịch xong. Bạn cầm đồ và nói:",
        goal: "goodbye",
        branchA: { situation: "Bạn nhận biên lai và chào:" },
        branchB: { situation: "Bạn ký nhận và cảm ơn nhân viên:" }
      }
    ],
    vocab: [
      { word: "コンビニ", reading: "コンビニ", meaning: "Cửa hàng tiện lợi", romaji: "konbini" },
      { word: "弁当", reading: "べんとう", meaning: "Hộp cơm", romaji: "bentou" },
      { word: "温める", reading: "あたためる", meaning: "Hâm nóng", romaji: "atatameru" },
      { word: "レジ", reading: "レジ", meaning: "Quầy thu ngân", romaji: "reji" },
      { word: "袋", reading: "ふくろ", meaning: "Túi", romaji: "fukuro" },
      { word: "領収書", reading: "りょうしゅうしょ", meaning: "Biên lai", romaji: "ryōshuusho" },
      { word: "支払い", reading: "しはらい", meaning: "Thanh toán", romaji: "shiharai" },
      { word: "釣り銭", reading: "つりせん", meaning: "Tiền thối", romaji: "tsurisen" }
    ]
  },
  /* ── 4. Công viên (公園) ── */
  {
    id: "park",
    theme: "🌸 Công viên",
    intro: "Bạn đến công viên vào một buổi chiều đẹp trời và gặp nhiều người...",
    themeColor: "#8e44ad",
    keywords: ["公園", "花", "木", "散歩", "子ども", "自転車", "池", "天気", "遊ぶ", "休む"],
    steps: [
      {
        situation: "Bạn gặp một người lớn tuổi đang ngồi nghỉ. Bạn khởi đầu cuộc trò chuyện:",
        goal: "start_conversation"
      },
      {
        situation: "Người đó hỏi bạn đến từ đâu và đang làm gì ở Nhật. Bạn chọn chủ đề:",
        goal: "share_info",
        isBranchPoint: true,
        branchChoice: {
          prompt: "Bạn muốn kể về điều gì?",
          optA: {
            label: "🎓 Đang học tiếng Nhật (日本語を勉強しています)",
            vocabKeywords: ["勉強", "大学", "学校", "言語", "難しい"]
          },
          optB: {
            label: "💼 Đang làm việc ở đây (仕事をしています)",
            vocabKeywords: ["仕事", "会社", "働く", "同僚", "アルバイト"]
          }
        }
      },
      {
        situation: "Người đó giới thiệu về khu vực xung quanh công viên. Bạn hỏi thêm:",
        goal: "ask_about_area",
        branchA: { situation: "Người đó hỏi về học tiếng Nhật của bạn. Bạn trả lời:" },
        branchB: { situation: "Người đó hỏi về công việc của bạn. Bạn trả lời:" }
      },
      {
        situation: "Đến giờ chia tay. Bạn kết thúc cuộc trò chuyện:",
        goal: "farewell",
        branchA: { situation: "Người đó chúc bạn học tốt. Bạn đáp lại và tạm biệt:" },
        branchB: { situation: "Người đó chúc bạn thành công trong công việc. Bạn đáp lại:" }
      }
    ],
    vocab: [
      { word: "公園", reading: "こうえん", meaning: "Công viên", romaji: "kouen" },
      { word: "散歩", reading: "さんぽ", meaning: "Đi dạo", romaji: "sanpo" },
      { word: "天気", reading: "てんき", meaning: "Thời tiết", romaji: "tenki" },
      { word: "気持ちいい", reading: "きもちいい", meaning: "Dễ chịu, thoải mái", romaji: "kimochi ii" },
      { word: "池", reading: "いけ", meaning: "Ao", romaji: "ike" },
      { word: "遊ぶ", reading: "あそぶ", meaning: "Chơi", romaji: "asobu" },
      { word: "休む", reading: "やすむ", meaning: "Nghỉ ngơi", romaji: "yasumu" },
      { word: "花見", reading: "はなみ", meaning: "Ngắm hoa anh đào", romaji: "hanami" }
    ]
  },
  /* ── 5. Thư viện (図書館) ── */
  {
    id: "library",
    theme: "📚 Thư viện",
    intro: "Bạn đến thư viện để tìm sách học tập và mượn sách...",
    themeColor: "#d35400",
    keywords: ["図書館", "本", "借りる", "返す", "検索", "棚", "静か", "勉強", "資料", "期限"],
    steps: [
      {
        situation: "Bạn vào thư viện và hỏi về thẻ thư viện:",
        goal: "get_card"
      },
      {
        situation: "Bạn muốn tìm sách. Bạn hỏi nhân viên:",
        goal: "find_book",
        isBranchPoint: true,
        branchChoice: {
          prompt: "Bạn muốn tìm sách gì?",
          optA: {
            label: "📖 Sách học tiếng Nhật (日本語の本)",
            vocabKeywords: ["日本語", "テキスト", "辞書", "文法", "練習"]
          },
          optB: {
            label: "📰 Tạp chí và báo (雑誌・新聞)",
            vocabKeywords: ["雑誌", "新聞", "記事", "最新", "読む"]
          }
        }
      },
      {
        situation: "Bạn tìm thấy sách và muốn mượn. Bạn hỏi thủ tục:",
        goal: "borrow",
        branchA: { situation: "Nhân viên hướng dẫn cách mượn sách học. Bạn hỏi về hạn trả:" },
        branchB: { situation: "Nhân viên giới thiệu góc đọc báo. Bạn hỏi về điều kiện:" }
      },
      {
        situation: "Bạn hoàn tất thủ tục và chuẩn bị về. Bạn nói:",
        goal: "goodbye",
        branchA: { situation: "Bạn hỏi về gia hạn và cảm ơn nhân viên:" },
        branchB: { situation: "Bạn hỏi về giờ mở cửa cuối tuần và cảm ơn:" }
      }
    ],
    vocab: [
      { word: "図書館", reading: "としょかん", meaning: "Thư viện", romaji: "toshokan" },
      { word: "借りる", reading: "かりる", meaning: "Mượn", romaji: "kariru" },
      { word: "返す", reading: "かえす", meaning: "Trả lại", romaji: "kaesu" },
      { word: "期限", reading: "きげん", meaning: "Thời hạn", romaji: "kigen" },
      { word: "棚", reading: "たな", meaning: "Kệ sách", romaji: "tana" },
      { word: "静か", reading: "しずか", meaning: "Yên tĩnh", romaji: "shizuka" },
      { word: "検索", reading: "けんさく", meaning: "Tìm kiếm", romaji: "kensaku" },
      { word: "資料", reading: "しりょう", meaning: "Tài liệu", romaji: "shiryou" }
    ]
  }
];
export {
  EXTENDED_ADVENTURES as E
};
