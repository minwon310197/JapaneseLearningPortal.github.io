const PARTICLE_QUESTIONS = [
  // ─── BASIC ───────────────────────────────────────────────────────────────
  {
    id: "p001",
    sentence: "わたし＿＿がくせいです。",
    answer: "は",
    distractors: ["が", "を", "に"],
    vi: "Tôi là học sinh.",
    grammar: "は — chủ đề câu",
    level: "basic"
  },
  {
    id: "p002",
    sentence: "ねこ＿＿います。",
    answer: "が",
    distractors: ["は", "を", "で"],
    vi: "Có con mèo.",
    grammar: "が — tồn tại / chủ ngữ",
    level: "basic"
  },
  {
    id: "p003",
    sentence: "みず＿＿のみます。",
    answer: "を",
    distractors: ["が", "は", "に"],
    vi: "Uống nước.",
    grammar: "を — tân ngữ trực tiếp",
    level: "basic"
  },
  {
    id: "p004",
    sentence: "がっこう＿＿いきます。",
    answer: "に",
    distractors: ["で", "を", "へ"],
    vi: "Đi đến trường.",
    grammar: "に — đích đến / phương hướng",
    level: "basic"
  },
  {
    id: "p005",
    sentence: "としょかん＿＿べんきょうします。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Học ở thư viện.",
    grammar: "で — nơi thực hiện hành động",
    level: "basic"
  },
  {
    id: "p006",
    sentence: "ともだち＿＿えいがをみます。",
    answer: "と",
    distractors: ["に", "で", "が"],
    vi: "Xem phim cùng bạn.",
    grammar: "と — cùng với",
    level: "basic"
  },
  {
    id: "p007",
    sentence: "にほん＿＿くるまです。",
    answer: "の",
    distractors: ["は", "が", "に"],
    vi: "Xe của Nhật.",
    grammar: "の — sở hữu / thuộc về",
    level: "basic"
  },
  {
    id: "p008",
    sentence: "えき＿＿あるきます。",
    answer: "へ",
    distractors: ["に", "で", "を"],
    vi: "Đi bộ về phía ga.",
    grammar: "へ — hướng về phía",
    level: "basic"
  },
  {
    id: "p009",
    sentence: "コーヒー＿＿のみます。",
    answer: "も",
    distractors: ["を", "は", "が"],
    vi: "Cũng uống cà phê.",
    grammar: "も — cũng, thêm vào",
    level: "basic"
  },
  {
    id: "p010",
    sentence: "ここ＿＿すわってください。",
    answer: "に",
    distractors: ["で", "を", "へ"],
    vi: "Hãy ngồi ở đây.",
    grammar: "に — vị trí tồn tại / điểm tiếp xúc",
    level: "basic"
  },
  {
    id: "p011",
    sentence: "バス＿＿かいしゃにいきます。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Đi làm bằng xe buýt.",
    grammar: "で — phương tiện di chuyển",
    level: "basic"
  },
  {
    id: "p012",
    sentence: "ははは まいにち コーヒー＿＿のみます。",
    answer: "を",
    distractors: ["が", "で", "に"],
    vi: "Mẹ uống cà phê mỗi ngày.",
    grammar: "を — tân ngữ trực tiếp",
    level: "basic"
  },
  {
    id: "p013",
    sentence: "あなた＿＿なまえはなんですか。",
    answer: "の",
    distractors: ["は", "が", "を"],
    vi: "Tên của bạn là gì?",
    grammar: "の — sở hữu",
    level: "basic"
  },
  {
    id: "p014",
    sentence: "くじ＿＿かいしゃがはじまります。",
    answer: "に",
    distractors: ["で", "から", "まで"],
    vi: "Công ty bắt đầu lúc 9 giờ.",
    grammar: "に — thời điểm cụ thể",
    level: "basic"
  },
  {
    id: "p015",
    sentence: "やまだ＿＿せんせいはやさしいです。",
    answer: "さん",
    distractors: ["は", "が", "の"],
    vi: "Thầy Yamada rất tốt bụng.",
    grammar: "さん — danh hiệu lịch sự",
    level: "basic"
  },
  // ─── INTERMEDIATE ─────────────────────────────────────────────────────────
  {
    id: "p016",
    sentence: "ここ＿＿どうぞ。",
    answer: "から",
    distractors: ["まで", "に", "で"],
    vi: "Xin mời, bắt đầu từ đây.",
    grammar: "から — xuất phát điểm",
    level: "intermediate"
  },
  {
    id: "p017",
    sentence: "えき＿＿あるいて五分です。",
    answer: "から",
    distractors: ["まで", "に", "で"],
    vi: "Đi bộ từ ga 5 phút.",
    grammar: "から — điểm xuất phát (nơi chốn)",
    level: "intermediate"
  },
  {
    id: "p018",
    sentence: "ごご六じ＿＿しごとがおわります。",
    answer: "まで",
    distractors: ["から", "に", "で"],
    vi: "Công việc kết thúc đến 6 giờ chiều.",
    grammar: "まで — điểm kết thúc",
    level: "intermediate"
  },
  {
    id: "p019",
    sentence: "とうきょう＿＿おおさか＿＿しんかんせんでいきます。",
    answer: "から",
    distractors: ["に", "で", "へ"],
    vi: "Đi từ Tokyo đến Osaka bằng Shinkansen.",
    grammar: "から … まで — từ … đến …",
    level: "intermediate"
  },
  {
    id: "p020",
    sentence: "わたし＿＿おとうとはがくせいです。",
    answer: "の",
    distractors: ["が", "は", "と"],
    vi: "Em trai tôi là học sinh.",
    grammar: "の — sở hữu / quan hệ",
    level: "intermediate"
  },
  {
    id: "p021",
    sentence: "ねつ＿＿あるので、くすりをのみました。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Vì bị sốt nên tôi đã uống thuốc.",
    grammar: "が — chủ ngữ của mệnh đề subordinate",
    level: "intermediate"
  },
  {
    id: "p022",
    sentence: "かれ＿＿にほんご＿＿じょうずです。",
    answer: "は",
    distractors: ["が", "の", "を"],
    vi: "Anh ấy giỏi tiếng Nhật.",
    grammar: "は — chủ đề; が — đặc tính tốt/giỏi",
    level: "intermediate"
  },
  {
    id: "p023",
    sentence: "にほん＿＿きたのはことしです。",
    answer: "に",
    distractors: ["へ", "で", "を"],
    vi: "Năm nay tôi đến Nhật.",
    grammar: "に — đích đến (động từ đến)",
    level: "intermediate"
  },
  {
    id: "p024",
    sentence: "あの山＿＿たかいです。",
    answer: "は",
    distractors: ["が", "も", "を"],
    vi: "Ngọn núi đó cao.",
    grammar: "は — chủ đề câu miêu tả tính chất",
    level: "intermediate"
  },
  {
    id: "p025",
    sentence: "たなか＿＿ほん＿＿よみながら、コーヒーをのんでいます。",
    answer: "さん",
    distractors: ["は", "が", "の"],
    vi: "Anh Tanaka vừa đọc sách vừa uống cà phê.",
    grammar: "ながら — làm hai việc đồng thời",
    level: "intermediate"
  },
  {
    id: "p026",
    sentence: "おんがく＿＿きき＿＿、うんどうします。",
    answer: "を",
    distractors: ["に", "で", "が"],
    vi: "Vừa nghe nhạc vừa tập thể dục.",
    grammar: "を — tân ngữ; ながら — đồng thời",
    level: "intermediate"
  },
  {
    id: "p027",
    sentence: "あめ＿＿ふっているのに、でかけました。",
    answer: "が",
    distractors: ["は", "を", "で"],
    vi: "Dù trời đang mưa nhưng vẫn ra ngoài.",
    grammar: "が — chủ ngữ; のに — dù vậy mà",
    level: "intermediate"
  },
  {
    id: "p028",
    sentence: "この仕事＿＿できるのはあなた＿＿けです。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Chỉ có bạn mới có thể làm được công việc này.",
    grammar: "が — chủ ngữ; だけ — chỉ",
    level: "intermediate"
  },
  {
    id: "p029",
    sentence: "あの店＿＿あついラーメン＿＿たべました。",
    answer: "で",
    distractors: ["に", "が", "へ"],
    vi: "Tôi đã ăn ramen nóng ở tiệm đó.",
    grammar: "で — địa điểm thực hiện hành động",
    level: "intermediate"
  },
  {
    id: "p030",
    sentence: "りんご＿＿みかん＿＿すきです。",
    answer: "も",
    distractors: ["を", "が", "と"],
    vi: "Tôi thích cả táo lẫn quýt.",
    grammar: "も … も — cả … lẫn …",
    level: "intermediate"
  },
  {
    id: "p031",
    sentence: "どこ＿＿いってもいいです。",
    answer: "へ",
    distractors: ["に", "で", "が"],
    vi: "Đi đâu cũng được.",
    grammar: "へ — hướng (bất kỳ hướng nào)",
    level: "intermediate"
  },
  {
    id: "p032",
    sentence: "かれ＿＿えいご＿＿フランスご＿＿はなせます。",
    answer: "は",
    distractors: ["が", "も", "を"],
    vi: "Anh ấy nói được cả tiếng Anh lẫn tiếng Pháp.",
    grammar: "も … も — cả … lẫn …",
    level: "intermediate"
  },
  // ─── ADVANCED ─────────────────────────────────────────────────────────────
  {
    id: "p033",
    sentence: "かれ＿＿ほうが、わたし＿＿より上手です。",
    answer: "の",
    distractors: ["が", "は", "を"],
    vi: "Anh ấy giỏi hơn tôi.",
    grammar: "より — so sánh hơn",
    level: "advanced"
  },
  {
    id: "p034",
    sentence: "あめ＿＿ふる＿＿、かさをもってきた。",
    answer: "が",
    distractors: ["は", "で", "を"],
    vi: "Vì trời sẽ mưa nên tôi mang ô theo.",
    grammar: "ので — lý do / nguyên nhân",
    level: "advanced"
  },
  {
    id: "p035",
    sentence: "びょうき＿＿な＿＿、しゅっせきしました。",
    answer: "なの",
    distractors: ["ので", "のに", "なのに"],
    vi: "Dù bị ốm nhưng vẫn đi học.",
    grammar: "なのに — dù vậy (trái kỳ vọng)",
    level: "advanced"
  },
  {
    id: "p036",
    sentence: "よる おそい＿＿、でんわしてきた。",
    answer: "のに",
    distractors: ["ので", "から", "けど"],
    vi: "Dù đêm khuya mà vẫn gọi điện.",
    grammar: "のに — dù vậy (trái kỳ vọng)",
    level: "advanced"
  },
  {
    id: "p037",
    sentence: "この問題＿＿ついて、せつめいしてください。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Hãy giải thích về vấn đề này.",
    grammar: "について — về (chủ đề)",
    level: "advanced"
  },
  {
    id: "p039",
    sentence: "かいぎ＿＿おいて、あたらしいけいかくがはっぴょうされた。",
    answer: "に",
    distractors: ["で", "が", "を"],
    vi: "Trong cuộc họp, kế hoạch mới đã được công bố.",
    grammar: "において — trong (bối cảnh trang trọng)",
    level: "advanced"
  },
  {
    id: "p040",
    sentence: "てんき＿＿よって、けいかくがかわる。",
    answer: "に",
    distractors: ["で", "が", "を"],
    vi: "Kế hoạch thay đổi tùy theo thời tiết.",
    grammar: "によって — tùy theo, do (nguyên nhân/phương tiện)",
    level: "advanced"
  },
  {
    id: "p041",
    sentence: "この仕事＿＿かぎり、しんぱいしないでください。",
    answer: "に",
    distractors: ["が", "で", "を"],
    vi: "Chừng nào còn công việc này, đừng lo lắng.",
    grammar: "にかぎり — chừng nào còn",
    level: "advanced"
  },
  {
    id: "p042",
    sentence: "むずかしい問題＿＿かかわらず、あきらめなかった。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Dù vấn đề khó khăn, anh ấy không bỏ cuộc.",
    grammar: "にかかわらず — bất kể",
    level: "advanced"
  },
  {
    id: "p043",
    sentence: "しごと＿＿かえりに、スーパーによりました。",
    answer: "の",
    distractors: ["が", "を", "で"],
    vi: "Trên đường về sau khi làm việc, tôi ghé siêu thị.",
    grammar: "の帰りに — trên đường về từ",
    level: "advanced"
  },
  {
    id: "p044",
    sentence: "なん＿＿ためにべんきょうしているのですか。",
    answer: "の",
    distractors: ["が", "か", "を"],
    vi: "Bạn học để làm gì?",
    grammar: "のために — vì mục đích / vì lý do",
    level: "advanced"
  },
  {
    id: "p045",
    sentence: "この本＿＿よめば、日本語がうまくなります。",
    answer: "を",
    distractors: ["が", "に", "で"],
    vi: "Nếu đọc cuốn sách này, tiếng Nhật sẽ giỏi hơn.",
    grammar: "を読めば — nếu đọc",
    level: "advanced"
  },
  // ─── EXTRA / Mixed ─────────────────────────────────────────────────────────
  {
    id: "p046",
    sentence: "かれ＿＿えいご＿＿じょうずです。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Anh ấy giỏi tiếng Anh.",
    grammar: "が — chủ ngữ với tính từ năng lực (じょうず)",
    level: "intermediate"
  },
  {
    id: "p047",
    sentence: "あにはまいあさ ジョギング＿＿しています。",
    answer: "を",
    distractors: ["が", "に", "で"],
    vi: "Anh trai tôi mỗi sáng đi jogging.",
    grammar: "を — tân ngữ",
    level: "basic"
  },
  {
    id: "p048",
    sentence: "かのじょ＿＿いうことをよくきいてください。",
    answer: "の",
    distractors: ["が", "は", "を"],
    vi: "Hãy lắng nghe những gì cô ấy nói.",
    grammar: "の — danh hóa / thay thế that-clause",
    level: "intermediate"
  },
  {
    id: "p049",
    sentence: "わたし＿＿かれをあいしています。",
    answer: "は",
    distractors: ["が", "を", "も"],
    vi: "Tôi yêu anh ấy.",
    grammar: "は — chủ đề câu",
    level: "basic"
  },
  {
    id: "p050",
    sentence: "五時間＿＿ねましたが、まだねむいです。",
    answer: "も",
    distractors: ["は", "が", "で"],
    vi: "Tôi ngủ những 5 tiếng mà vẫn buồn ngủ.",
    grammar: "も — nhấn mạnh số lượng lớn",
    level: "intermediate"
  },
  {
    id: "p051",
    sentence: "むずかしい試験＿＿ごうかくしました。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi đã đậu kỳ thi khó.",
    grammar: "に合格する — đậu kỳ thi",
    level: "intermediate"
  },
  {
    id: "p052",
    sentence: "はは＿＿てがみ＿＿かきました。",
    answer: "に",
    distractors: ["へ", "を", "で"],
    vi: "Tôi đã viết thư cho mẹ.",
    grammar: "に — người nhận",
    level: "basic"
  },
  {
    id: "p053",
    sentence: "でんしゃ＿＿のって、えき＿＿いきます。",
    answer: "に",
    distractors: ["で", "を", "へ"],
    vi: "Lên tàu đi đến ga.",
    grammar: "に乗る — lên (phương tiện)",
    level: "intermediate"
  },
  {
    id: "p054",
    sentence: "あした＿＿テストがあります。",
    answer: "は",
    distractors: ["が", "に", "で"],
    vi: "Ngày mai có bài kiểm tra.",
    grammar: "は — chủ đề thời gian",
    level: "basic"
  },
  {
    id: "p055",
    sentence: "まいにち にほんご＿＿べんきょうしています。",
    answer: "を",
    distractors: ["が", "に", "で"],
    vi: "Mỗi ngày tôi học tiếng Nhật.",
    grammar: "を — tân ngữ của べんきょうする",
    level: "basic"
  },
  {
    id: "p056",
    sentence: "ふじ山＿＿のぼったことがありますか。",
    answer: "に",
    distractors: ["を", "で", "が"],
    vi: "Bạn đã từng leo núi Fuji chưa?",
    grammar: "に登る — leo lên (đỉnh)",
    level: "intermediate"
  },
  {
    id: "p057",
    sentence: "にほんご＿＿はなし＿＿、かれ＿＿はなしかけました。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Tôi bắt chuyện với anh ấy bằng tiếng Nhật.",
    grammar: "で — phương tiện ngôn ngữ",
    level: "intermediate"
  },
  {
    id: "p058",
    sentence: "このえいが＿＿みたことがありません。",
    answer: "は",
    distractors: ["が", "を", "に"],
    vi: "Tôi chưa từng xem bộ phim này.",
    grammar: "は — nhấn mạnh đối tượng phủ định",
    level: "intermediate"
  },
  {
    id: "p059",
    sentence: "あなた＿＿あえてよかったです。",
    answer: "に",
    distractors: ["と", "が", "を"],
    vi: "Thật vui khi được gặp bạn.",
    grammar: "に会う — gặp (ai đó)",
    level: "basic"
  },
  {
    id: "p060",
    sentence: "かれ＿＿しか、この仕事はできません。",
    answer: "に",
    distractors: ["が", "で", "を"],
    vi: "Chỉ anh ấy mới làm được công việc này.",
    grammar: "にしか — chỉ (người đó mới)",
    level: "advanced"
  },
  {
    id: "p061",
    sentence: "ともだち＿＿たのまれて、てつだいました。",
    answer: "に",
    distractors: ["から", "で", "が"],
    vi: "Được bạn nhờ nên tôi đã giúp.",
    grammar: "に頼まれる — được nhờ bởi",
    level: "advanced"
  },
  {
    id: "p062",
    sentence: "かのじょ＿＿こえ＿＿きいて、うれしくなった。",
    answer: "の",
    distractors: ["が", "は", "を"],
    vi: "Nghe giọng cô ấy tôi vui hơn.",
    grammar: "の — sở hữu",
    level: "basic"
  },
  {
    id: "p063",
    sentence: "くに＿＿でた＿＿、もうじゅうねんになります。",
    answer: "を",
    distractors: ["に", "が", "で"],
    vi: "Đã 10 năm kể từ khi rời quê hương.",
    grammar: "を出る — rời khỏi (nơi chốn)",
    level: "advanced"
  },
  {
    id: "p064",
    sentence: "もっとはやく＿＿きてください。",
    answer: "に",
    distractors: ["が", "を", "で"],
    vi: "Hãy đến sớm hơn một chút.",
    grammar: "に来る — đến (nơi nào đó)",
    level: "basic"
  },
  {
    id: "p065",
    sentence: "せんせい＿＿しつもんしました。",
    answer: "に",
    distractors: ["を", "で", "が"],
    vi: "Tôi đã hỏi thầy giáo.",
    grammar: "に質問する — hỏi (ai đó)",
    level: "basic"
  },
  {
    id: "p066",
    sentence: "かぜ＿＿ひいてしまいました。",
    answer: "を",
    distractors: ["が", "に", "で"],
    vi: "Tôi đã bị cảm lạnh.",
    grammar: "を引く — bị (bệnh)",
    level: "intermediate"
  },
  {
    id: "p067",
    sentence: "なつやすみ＿＿にほん＿＿いくつもりです。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Kỳ nghỉ hè tôi định đi Nhật.",
    grammar: "に — đích đến của ý định",
    level: "intermediate"
  },
  {
    id: "p068",
    sentence: "もし雨＿＿ふれば、いえにいます。",
    answer: "が",
    distractors: ["は", "を", "で"],
    vi: "Nếu trời mưa, tôi ở nhà.",
    grammar: "が降れば — nếu trời mưa",
    level: "intermediate"
  },
  {
    id: "p069",
    sentence: "かれ＿＿まって、いっしょにいきましょう。",
    answer: "を",
    distractors: ["に", "で", "が"],
    vi: "Hãy chờ anh ấy và cùng nhau đi.",
    grammar: "を待つ — chờ (ai đó)",
    level: "basic"
  },
  {
    id: "p070",
    sentence: "そのけっか＿＿もとづいて、はんだんしました。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi đã phán đoán dựa trên kết quả đó.",
    grammar: "に基づく — dựa trên",
    level: "advanced"
  },
  {
    id: "p071",
    sentence: "バス＿＿おくれてしまいました。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi đã bị trễ xe buýt.",
    grammar: "に遅れる — trễ (giờ/phương tiện)",
    level: "basic"
  },
  {
    id: "p072",
    sentence: "あしたは どこ＿＿いきません。",
    answer: "へも",
    distractors: ["にも", "でも", "をも"],
    vi: "Ngày mai tôi sẽ không đi đâu cả.",
    grammar: "へも — cũng không (hướng đến)",
    level: "basic"
  },
  {
    id: "p073",
    sentence: "このケーキは わたし＿＿つくりました。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Chiếc bánh này do tôi làm.",
    grammar: "が — nhấn mạnh người thực hiện hành động",
    level: "basic"
  },
  {
    id: "p074",
    sentence: "ナイフ＿＿パンをきります。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Cắt bánh mì bằng dao.",
    grammar: "で — phương tiện/công cụ",
    level: "basic"
  },
  {
    id: "p075",
    sentence: "かれは クラス＿＿いちばんせがたかいです。",
    answer: "で",
    distractors: ["に", "は", "が"],
    vi: "Cậu ấy cao nhất trong lớp.",
    grammar: "で — trong phạm vi (so sánh nhất)",
    level: "intermediate"
  },
  {
    id: "p076",
    sentence: "さくら＿＿きれいにさいています。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Hoa anh đào đang nở đẹp.",
    grammar: "が — chủ ngữ của hiện tượng tự nhiên/tình trạng",
    level: "basic"
  },
  {
    id: "p077",
    sentence: "このへやは あつい＿＿、まどをあけましょう。",
    answer: "から",
    distractors: ["ので", "のに", "けど"],
    vi: "Phòng này nóng nên hãy mở cửa sổ.",
    grammar: "から — lý do chủ quan (kèm lời mời/đề nghị)",
    level: "intermediate"
  },
  {
    id: "p078",
    sentence: "あめ＿＿ふっています。",
    answer: "が",
    distractors: ["は", "を", "で"],
    vi: "Trời đang mưa.",
    grammar: "が — diễn tả hiện tượng tự nhiên",
    level: "basic"
  },
  {
    id: "p079",
    sentence: "いっしゅうかん＿＿さんかい、テニスをします。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi chơi tennis 3 lần một tuần.",
    grammar: "に — tỷ lệ/tần suất",
    level: "basic"
  },
  {
    id: "p080",
    sentence: "ともだち＿＿プレゼントをあげます。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi tặng quà cho bạn.",
    grammar: "に — đối tượng tiếp nhận (người nhận)",
    level: "basic"
  },
  {
    id: "p081",
    sentence: "せんせい＿＿ほめられました。",
    answer: "に",
    distractors: ["から", "を", "で"],
    vi: "Tôi được giáo viên khen.",
    grammar: "に — người thực hiện hành động (trong câu bị động)",
    level: "intermediate"
  },
  {
    id: "p082",
    sentence: "きょうは いそがしい＿＿、あしたにしてください。",
    answer: "ので",
    distractors: ["から", "のに", "けど"],
    vi: "Hôm nay tôi bận nên xin hãy để ngày mai.",
    grammar: "ので — lý do khách quan/lịch sự",
    level: "intermediate"
  },
  {
    id: "p083",
    sentence: "にほんのせいかつ＿＿なれましたか。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Bạn đã quen với cuộc sống ở Nhật chưa?",
    grammar: "に慣れる — quen với",
    level: "intermediate"
  },
  {
    id: "p084",
    sentence: "わたしは いぬ＿＿こわいです。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Tôi sợ chó.",
    grammar: "が — đối tượng của cảm xúc (sợ, ghét, thích)",
    level: "basic"
  },
  {
    id: "p085",
    sentence: "としょかんのまえ＿＿こうえんがあります。",
    answer: "に",
    distractors: ["で", "を", "へ"],
    vi: "Trước thư viện có một công viên.",
    grammar: "に — vị trí tồn tại",
    level: "basic"
  },
  {
    id: "p086",
    sentence: "こうえん＿＿さんぽします。",
    answer: "を",
    distractors: ["に", "で", "が"],
    vi: "Đi dạo trong công viên.",
    grammar: "を — không gian di chuyển qua",
    level: "intermediate"
  },
  {
    id: "p087",
    sentence: "そらをとり＿＿とんでいます。",
    answer: "が",
    distractors: ["を", "に", "で"],
    vi: "Chim đang bay trên trời.",
    grammar: "が — chủ ngữ của động từ",
    level: "basic"
  },
  {
    id: "p088",
    sentence: "そら＿＿とりがとんでいます。",
    answer: "を",
    distractors: ["に", "で", "が"],
    vi: "Chim đang bay trên trời.",
    grammar: "を — không gian di chuyển qua",
    level: "intermediate"
  },
  {
    id: "p089",
    sentence: "あに＿＿カメラをかりました。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi mượn máy ảnh từ anh trai (hoặc: から).",
    grammar: "に (hoặc から) — nguồn cung cấp / mượn từ ai",
    level: "basic"
  },
  {
    id: "p090",
    sentence: "１２じ＿＿ねました。",
    answer: "に",
    distractors: ["で", "から", "まで"],
    vi: "Tôi đã ngủ lúc 12 giờ.",
    grammar: "に — thời điểm cụ thể",
    level: "basic"
  },
  {
    id: "p091",
    sentence: "スーパー＿＿かいものをします。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Tôi mua sắm ở siêu thị.",
    grammar: "で — Nơi chốn xảy ra hành động",
    level: "basic"
  },
  {
    id: "p092",
    sentence: "あした、だれ＿＿きますか。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Ngày mai, ai sẽ đến?",
    grammar: "が — Chủ ngữ mang từ để hỏi (nghi vấn từ)",
    level: "basic"
  },
  {
    id: "p093",
    sentence: "えんぴつ＿＿かいてください。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Hãy viết bằng bút chì.",
    grammar: "で — Phương tiện, công cụ",
    level: "basic"
  },
  {
    id: "p094",
    sentence: "わたしは コーヒー＿＿いいです。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Tôi thì chọn cà phê (là được).",
    grammar: "が — Sự lựa chọn",
    level: "intermediate"
  },
  {
    id: "p095",
    sentence: "やまださん＿＿あいました。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi đã gặp anh Yamada.",
    grammar: "に会う — Gặp ai đó",
    level: "basic"
  },
  {
    id: "p096",
    sentence: "でんしゃ＿＿のります。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Lên tàu điện.",
    grammar: "に乗る — Lên phương tiện",
    level: "basic"
  },
  {
    id: "p097",
    sentence: "でんしゃ＿＿おります。",
    answer: "を",
    distractors: ["に", "で", "が"],
    vi: "Xuống tàu điện.",
    grammar: "を降りる — Xuống phương tiện",
    level: "basic"
  },
  {
    id: "p098",
    sentence: "みち＿＿わたります。",
    answer: "を",
    distractors: ["に", "で", "が"],
    vi: "Băng qua đường.",
    grammar: "を渡る — Đi ngang qua không gian",
    level: "basic"
  },
  {
    id: "p099",
    sentence: "あさ、７じ＿＿おきます。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi thức dậy lúc 7 giờ sáng.",
    grammar: "に — Thời điểm",
    level: "basic"
  },
  {
    id: "p100",
    sentence: "かぜ＿＿がっこうをやすみました。",
    answer: "で",
    distractors: ["に", "から", "が"],
    vi: "Vì cảm cúm nên tôi nghỉ học.",
    grammar: "で — Nguyên nhân, lý do",
    level: "intermediate"
  },
  {
    id: "p101",
    sentence: "このカメラは とうきょう＿＿かいました。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Tôi mua máy ảnh này ở Tokyo.",
    grammar: "で — Nơi chốn hành động",
    level: "basic"
  },
  {
    id: "p102",
    sentence: "にほんご＿＿はなします。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Nói chuyện bằng tiếng Nhật.",
    grammar: "で — Phương tiện, ngôn ngữ",
    level: "basic"
  },
  {
    id: "p103",
    sentence: "かみ＿＿なまえをかきます。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Viết tên lên giấy.",
    grammar: "に書く — Bề mặt tiếp xúc",
    level: "basic"
  },
  {
    id: "p104",
    sentence: "はこのなか＿＿りんごがあります。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Trong hộp có quả táo.",
    grammar: "に — Nơi tồn tại (với あります/います)",
    level: "basic"
  },
  {
    id: "p105",
    sentence: "りんご＿＿３つあります。",
    answer: "が",
    distractors: ["は", "を", "に"],
    vi: "Có 3 quả táo.",
    grammar: "が — Chủ ngữ của sự tồn tại",
    level: "basic"
  },
  {
    id: "p106",
    sentence: "すずきさん＿＿ききました。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi đã hỏi anh Suzuki.",
    grammar: "に聞く — Hỏi ai đó",
    level: "basic"
  },
  {
    id: "p107",
    sentence: "１じかん＿＿やすみましょう。",
    answer: "ぐらい",
    distractors: ["ごろ", "しか", "まで"],
    vi: "Hãy nghỉ khoảng 1 tiếng.",
    grammar: "ぐらい — Khoảng thời gian",
    level: "basic"
  },
  {
    id: "p108",
    sentence: "あしたは １０じ＿＿にきます。",
    answer: "ごろ",
    distractors: ["ぐらい", "しか", "まで"],
    vi: "Ngày mai tôi sẽ đến lúc khoảng 10 giờ.",
    grammar: "ごろ — Khoảng thời điểm",
    level: "basic"
  },
  {
    id: "p109",
    sentence: "５ふん＿＿まちなさい。",
    answer: "だけ",
    distractors: ["しか", "でも", "ごろ"],
    vi: "Hãy chờ đúng 5 phút thôi.",
    grammar: "だけ — Chỉ, đúng giới hạn (đi với câu khẳng định)",
    level: "intermediate"
  },
  {
    id: "p110",
    sentence: "５ふん＿＿まちません。",
    answer: "しか",
    distractors: ["だけ", "でも", "ごろ"],
    vi: "Tôi chỉ chờ 5 phút thôi (không hơn).",
    grammar: "しか〜ない — Chỉ (đi với phủ định)",
    level: "intermediate"
  },
  {
    id: "p111",
    sentence: "あめ＿＿ふっても、いきます。",
    answer: "が",
    distractors: ["は", "を", "で"],
    vi: "Dù trời có mưa, tôi vẫn đi.",
    grammar: "が — Chủ ngữ trong vế phụ",
    level: "intermediate"
  },
  {
    id: "p112",
    sentence: "テストは あした＿＿あさってです。",
    answer: "か",
    distractors: ["と", "や", "も"],
    vi: "Kỳ thi là ngày mai hoặc ngày kia.",
    grammar: "か — Hoặc là",
    level: "basic"
  },
  {
    id: "p113",
    sentence: "このへや＿＿はいってはいけません。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Không được vào phòng này.",
    grammar: "に入る — Đi vào một không gian",
    level: "basic"
  },
  {
    id: "p114",
    sentence: "ともだち＿＿てがみをもらいました。",
    answer: "から",
    distractors: ["で", "を", "が"],
    vi: "Tôi nhận được thư từ bạn (hoặc に).",
    grammar: "から — Điểm xuất phát, nguồn gốc",
    level: "basic"
  },
  {
    id: "p115",
    sentence: "かばん＿＿つくえのうえです。",
    answer: "は",
    distractors: ["が", "を", "に"],
    vi: "Cặp sách ở trên bàn.",
    grammar: "は — Chủ đề câu",
    level: "basic"
  },
  {
    id: "p116",
    sentence: "わたし＿＿りんごをたべました。",
    answer: "が",
    distractors: ["に", "を", "で"],
    vi: 'CHÍNH TÔI là người đã ăn quả táo (trả lời cho "Ai đã ăn?").',
    grammar: "が — Nhấn mạnh chủ ngữ",
    level: "basic"
  },
  {
    id: "p117",
    sentence: "はこのなか＿＿なにもありません。",
    answer: "には",
    distractors: ["では", "をも", "がも"],
    vi: "Trong hộp không có gì cả.",
    grammar: "には — Nhấn mạnh vị trí phủ định",
    level: "intermediate"
  },
  {
    id: "p118",
    sentence: "きのう、ぎんこう＿＿いきました。",
    answer: "へ",
    distractors: ["を", "で", "が"],
    vi: "Hôm qua tôi đã đi đến ngân hàng.",
    grammar: "へ — Hướng di chuyển (giống に)",
    level: "basic"
  },
  {
    id: "p119",
    sentence: "わたしは さかな＿＿きらいです。",
    answer: "が",
    distractors: ["を", "に", "で"],
    vi: "Tôi ghét cá.",
    grammar: "が — Đối tượng của tính từ cảm xúc",
    level: "basic"
  },
  {
    id: "p120",
    sentence: "にほんに １ねん＿＿います。",
    answer: "ぐらい",
    distractors: ["ごろ", "しか", "から"],
    vi: "Tôi ở Nhật khoảng 1 năm.",
    grammar: "ぐらい — Khoảng (thời lượng)",
    level: "basic"
  },
  {
    id: "p121",
    sentence: "１０じ＿＿１２じまで べんきょうします。",
    answer: "から",
    distractors: ["に", "で", "が"],
    vi: "Tôi học từ 10 giờ đến 12 giờ.",
    grammar: "から〜まで — Từ... đến...",
    level: "basic"
  },
  {
    id: "p122",
    sentence: "とうきょう＿＿おおさかまで しんかんせんでいきます。",
    answer: "から",
    distractors: ["に", "で", "が"],
    vi: "Từ Tokyo đến Osaka đi bằng Shinkansen.",
    grammar: "から〜まで — Khoảng cách địa lý",
    level: "basic"
  },
  {
    id: "p123",
    sentence: "コーヒー＿＿のみますか。",
    answer: "でも",
    distractors: ["にも", "がも", "しかも"],
    vi: "Bạn có uống (cỡ như) cà phê không?",
    grammar: "でも — Gợi ý ví dụ tiêu biểu",
    level: "intermediate"
  },
  {
    id: "p124",
    sentence: "かれは にほんご＿＿はなせます。",
    answer: "が",
    distractors: ["を", "に", "で"],
    vi: "Anh ấy có thể nói tiếng Nhật.",
    grammar: "が — Đối tượng của động từ khả năng",
    level: "intermediate"
  },
  {
    id: "p125",
    sentence: "じしょ＿＿わすれました。",
    answer: "を",
    distractors: ["が", "に", "で"],
    vi: "Tôi để quên từ điển rồi.",
    grammar: "を忘れる — Quên vật gì đó",
    level: "basic"
  },
  {
    id: "p126",
    sentence: "でんしゃ＿＿かばんでわすれました。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi quên cặp trên tàu điện.",
    grammar: "に忘れる — Quên (để lại) ở đâu",
    level: "intermediate"
  },
  {
    id: "p127",
    sentence: "ちち＿＿とけいをくれました。",
    answer: "が",
    distractors: ["に", "を", "で"],
    vi: "Bố đã cho tôi đồng hồ.",
    grammar: "がくれる — Ai đó cho mình (chủ ngữ là người cho)",
    level: "basic"
  },
  {
    id: "p128",
    sentence: "わたしは ちち＿＿とけいをもらいました。",
    answer: "に",
    distractors: ["が", "を", "で"],
    vi: "Tôi nhận được đồng hồ từ bố.",
    grammar: "にもらう — Nhận từ ai",
    level: "basic"
  },
  {
    id: "p129",
    sentence: "せんせい＿＿しつもんします。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Đặt câu hỏi cho giáo viên.",
    grammar: "に質問する — Hỏi ai",
    level: "basic"
  },
  {
    id: "p130",
    sentence: "いっしょ＿＿いきませんか。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Cùng đi không?",
    grammar: "一緒に — Cùng nhau (phó từ)",
    level: "basic"
  },
  {
    id: "p131",
    sentence: "はこのなか＿＿ いぬがいます。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Trong hộp có con chó.",
    grammar: "に — Nơi tồn tại",
    level: "basic"
  },
  {
    id: "p132",
    sentence: "つくえのうえ＿＿ しゃしんをかざります。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Trang trí ảnh trên bàn.",
    grammar: "に飾る — Trang trí lên đâu",
    level: "intermediate"
  },
  {
    id: "p133",
    sentence: "かべ＿＿ ポスターがはってあります。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Trên tường có dán poster.",
    grammar: "に〜てある — Trạng thái tồn tại do con người tạo ra",
    level: "intermediate"
  },
  {
    id: "p134",
    sentence: "あに＿＿かかれたえです。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Bức tranh do anh trai vẽ.",
    grammar: "に〜れる (bị động) — Người thực hiện hành động",
    level: "intermediate"
  },
  {
    id: "p135",
    sentence: "かぞく＿＿でんわをかけます。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Tôi gọi điện thoại cho gia đình.",
    grammar: "に電話をかける — Gọi điện cho ai",
    level: "basic"
  },
  {
    id: "p136",
    sentence: "パソコン＿＿こわれました。",
    answer: "が",
    distractors: ["を", "に", "で"],
    vi: "Máy tính bị hỏng.",
    grammar: "が〜 tự động từ — Mô tả hiện tượng, sự việc",
    level: "basic"
  },
  {
    id: "p137",
    sentence: "わたしは ケーキ＿＿つくります。",
    answer: "を",
    distractors: ["が", "に", "で"],
    vi: "Tôi làm bánh kem.",
    grammar: "を〜 tha động từ — Đối tượng của hành động",
    level: "basic"
  },
  {
    id: "p138",
    sentence: "へやを きれい＿＿そうじします。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Dọn dẹp phòng sạch sẽ.",
    grammar: "Tính từ na + に — Chức năng như phó từ",
    level: "basic"
  },
  {
    id: "p139",
    sentence: "かみを みじかく＿＿きります。",
    answer: "✕ (không cần)",
    distractors: ["に", "で", "を"],
    vi: "Cắt tóc ngắn.",
    grammar: "Tính từ i (bỏ i + く) đứng trước động từ",
    level: "basic"
  },
  {
    id: "p140",
    sentence: "あのひと＿＿だれですか。",
    answer: "は",
    distractors: ["が", "を", "に"],
    vi: "Người kia là ai?",
    grammar: "は — Nhấn mạnh chủ đề",
    level: "basic"
  },
  {
    id: "p141",
    sentence: "やまださんは とうきょう＿＿すんでいます。",
    answer: "に",
    distractors: ["で", "を", "が"],
    vi: "Anh Yamada đang sống ở Tokyo.",
    grammar: "に住む — Sống ở đâu",
    level: "basic"
  },
  {
    id: "p142",
    sentence: "かぜ＿＿あたまがいたいです。",
    answer: "で",
    distractors: ["に", "から", "が"],
    vi: "Vì cảm cúm nên tôi đau đầu.",
    grammar: "で — Lý do (danh từ hiện tượng)",
    level: "basic"
  },
  {
    id: "p143",
    sentence: "きょうは にちようび＿＿、がっこうはやすみです。",
    answer: "だから",
    distractors: ["から", "ので", "なのに"],
    vi: "Hôm nay là chủ nhật nên trường học nghỉ.",
    grammar: "だから — Vì là (danh từ)",
    level: "basic"
  },
  {
    id: "p144",
    sentence: "びょうき＿＿、かいしゃにいきます。",
    answer: "でも",
    distractors: ["から", "ので", "けど"],
    vi: "Dù bệnh nhưng tôi vẫn đến công ty.",
    grammar: "Danh từ + でも — Cho dù...",
    level: "intermediate"
  },
  {
    id: "p145",
    sentence: "このほんは わたし＿＿です。",
    answer: "の",
    distractors: ["が", "を", "に"],
    vi: "Quyển sách này là của tôi.",
    grammar: "の — Sở hữu",
    level: "basic"
  },
  {
    id: "p146",
    sentence: "いぬ＿＿ねこがすきです。",
    answer: "より",
    distractors: ["ほど", "から", "まで"],
    vi: "Tôi thích chó hơn mèo (Mèo là mốc so sánh).",
    grammar: "A は B より — A hơn B (hoặc ngược lại tùy câu)",
    level: "basic"
  },
  {
    id: "p147",
    sentence: "にほんご＿＿えいごほどむずかしくないです。",
    answer: "は",
    distractors: ["が", "を", "に"],
    vi: "Tiếng Nhật không khó bằng tiếng Anh.",
    grammar: "ほど〜ない — Không bằng...",
    level: "basic"
  },
  {
    id: "p148",
    sentence: "あのレストランは おいしい＿＿、やすいです。",
    answer: "し",
    distractors: ["から", "て", "で"],
    vi: "Nhà hàng kia vừa ngon vừa rẻ.",
    grammar: "〜し、〜し — Vừa... vừa... (liệt kê lý do/tính chất)",
    level: "basic"
  },
  {
    id: "p149",
    sentence: "かばん＿＿なかに ほんがあります。",
    answer: "の",
    distractors: ["が", "を", "に"],
    vi: "Trong cặp có sách.",
    grammar: "N1 の N2 (vị trí)",
    level: "basic"
  },
  {
    id: "p150",
    sentence: "このりんごは ３つ＿＿５００えんです。",
    answer: "で",
    distractors: ["に", "を", "が"],
    vi: "Táo này 3 quả 500 yên.",
    grammar: "Số lượng + で — Số lượng gộp lại",
    level: "basic"
  }
];
function getQuestionsByLevel(level = "all") {
  if (level === "all") return PARTICLE_QUESTIONS;
  return PARTICLE_QUESTIONS.filter((q) => q.level === level);
}
export {
  PARTICLE_QUESTIONS as P,
  getQuestionsByLevel as g
};
