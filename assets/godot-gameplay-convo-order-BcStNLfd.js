const dialogues = [
  ["train", "N5", "Hỏi đường đi bằng tàu", [
    ["すみません、この電車は東京駅に行きますか。", "すみません、このでんしゃはとうきょうえきにいきますか。", "Xin lỗi, tàu này có đến ga Tokyo không ạ?"],
    ["はい、行きますよ。次の駅です。", "はい、いきますよ。つぎのえきです。", "Có đấy. Ga tiếp theo là ga Tokyo."],
    ["では、次の駅で降ります。ありがとうございます。", "では、つぎのえきでおります。ありがとうございます。", "Vậy tôi sẽ xuống ở ga tiếp theo. Cảm ơn anh/chị."],
    ["どういたしまして。気をつけて。", "どういたしまして。きをつけて。", "Không có gì. Anh/chị đi cẩn thận nhé."]
  ]],
  ["restaurant", "N5", "Vào nhà hàng", [
    ["いらっしゃいませ。何名様ですか。", "いらっしゃいませ。なんめいさまですか。", "Xin chào quý khách. Quý khách đi mấy người ạ?"],
    ["二人です。窓の近くの席はありますか。", "ふたりです。まどのちかくのせきはありますか。", "Hai người ạ. Có bàn gần cửa sổ không?"],
    ["はい、窓の近くの席へどうぞ。", "はい、まどのちかくのせきへどうぞ。", "Có ạ, mời quý khách đến bàn gần cửa sổ."],
    ["ありがとうございます。ここは明るくていいですね。", "ありがとうございます。ここはあかるくていいですね。", "Cảm ơn bạn. Chỗ này sáng sủa, thích thật đấy."]
  ]],
  ["reading", "N5", "Hỏi cách đọc chữ Hán", [
    ["先生、この漢字は何と読みますか。", "せんせい、このかんじはなんとよみますか。", "Thưa thầy/cô, chữ Hán này đọc là gì ạ?"],
    ["「山」は「やま」と読みます。", "「やま」は「やま」とよみます。", "Chữ 山 đọc là “yama”."],
    ["「やま」ですね。もう一度言ってください。", "「やま」ですね。もういちどいってください。", "Là “yama” ạ. Thầy/cô nói lại một lần nữa giúp em với."],
    ["はい、「やま」です。「山に登ります」と言います。", "はい、「やま」です。「やまにのぼります」といいます。", "Ừ, là “yama”. Ví dụ, ta nói “leo núi”."]
  ]],
  ["cafe", "N5", "Gọi đồ uống", [
    ["ご注文は何になさいますか。", "ごちゅうもんはなにになさいますか。", "Quý khách muốn gọi gì ạ?"],
    ["コーヒーを一つお願いします。", "こーひーをひとつおねがいします。", "Cho tôi một cà phê ạ."],
    ["コーヒーですね。温かいのと冷たいの、どちらですか。", "こーひーですね。あたたかいのとつめたいの、どちらですか。", "Một cà phê ạ. Quý khách dùng nóng hay lạnh?"],
    ["温かいのをお願いします。", "あたたかいのをおねがいします。", "Cho tôi loại nóng ạ."]
  ]],
  ["shirt", "N5", "Mua áo", [
    ["このシャツはいくらですか。", "このしゃつはいくらですか。", "Chiếc áo sơ mi này giá bao nhiêu ạ?"],
    ["三千円です。サイズは何がよろしいですか。", "さんぜんえんです。さいずはなにがよろしいですか。", "Ba nghìn yên ạ. Quý khách muốn cỡ nào?"],
    ["大きいサイズを見せてください。", "おおきいさいずをみせてください。", "Cho tôi xem cỡ lớn ạ."],
    ["はい、大きいサイズはこちらです。", "はい、おおきいさいずはこちらです。", "Vâng, cỡ lớn ở đây ạ."]
  ]],
  ["library", "N5", "Hẹn học ở thư viện", [
    ["明日、一緒に勉強しませんか。", "あした、いっしょにべんきょうしませんか。", "Ngày mai mình học cùng nhau nhé?"],
    ["いいですね。どこで勉強しますか。", "いいですね。どこでべんきょうしますか。", "Hay đấy. Mình học ở đâu?"],
    ["図書館はどうですか。静かですよ。", "としょかんはどうですか。しずかですよ。", "Ở thư viện nhé? Ở đó yên tĩnh đấy."],
    ["では、明日図書館で会いましょう。", "では、あしたとしょかんであいましょう。", "Vậy mai mình gặp ở thư viện nhé."]
  ]],
  ["photo", "N4", "Nhờ chụp ảnh", [
    ["すみません、写真を撮ってもらえますか。", "すみません、しゃしんをとってもらえますか。", "Xin lỗi, anh/chị chụp giúp tôi một tấm ảnh được không ạ?"],
    ["はい、いいですよ。どこを押せばいいですか。", "はい、いいですよ。どこをおせばいいですか。", "Được chứ. Tôi cần bấm chỗ nào?"],
    ["この丸いボタンを押してください。", "このまるいぼたんをおしてください。", "Anh/chị bấm nút tròn này giúp tôi nhé."],
    ["このボタンですね。では、撮りますよ。", "このぼたんですね。では、とりますよ。", "Nút này đúng không? Tôi chụp đây nhé."]
  ]],
  ["parcel", "N4", "Gửi bưu kiện", [
    ["この荷物を送りたいんですが。", "このにもつをおくりたいんですが。", "Tôi muốn gửi bưu kiện này ạ."],
    ["どちらに送りますか。", "どちらにおくりますか。", "Anh/chị muốn gửi đến đâu ạ?"],
    ["大阪です。明日までに届きますか。", "おおさかです。あしたまでにとどきますか。", "Đến Osaka ạ. Chậm nhất ngày mai có đến nơi không?"],
    ["大阪なら、明日の午後に届きます。", "おおさかなら、あしたのごごにとどきます。", "Nếu gửi đến Osaka thì chiều mai sẽ đến nơi ạ."]
  ]],
  ["reservation", "N4", "Đặt bàn ăn tối", [
    ["もしもし、今晩の席を予約したいんですが。", "もしもし、こんばんのせきをよやくしたいんですが。", "A lô, tôi muốn đặt bàn cho tối nay ạ."],
    ["何時に、何名様でいらっしゃいますか。", "なんじに、なんめいさまでいらっしゃいますか。", "Quý khách đến lúc mấy giờ và đi mấy người ạ?"],
    ["午後七時に四人でお願いします。", "ごごしちじによにんでおねがいします。", "Cho tôi đặt bàn bốn người lúc bảy giờ tối ạ."],
    ["七時に四名様ですね。お名前をお願いします。", "しちじによんめいさまですね。おなまえをおねがいします。", "Bốn khách lúc bảy giờ ạ. Cho tôi xin tên của quý khách."]
  ]],
  ["umbrella", "N4", "Đi chung ô khi trời mưa", [
    ["雨が降ってきたね。傘を持っている？", "あめがふってきたね。かさをもっている？", "Trời bắt đầu mưa rồi. Bạn có mang ô không?"],
    ["ううん、家に忘れてきちゃった。", "ううん、いえにわすれてきちゃった。", "Không, mình để quên ở nhà mất rồi."],
    ["じゃあ、私の傘に一緒に入って。", "じゃあ、わたしのかさにいっしょにはいって。", "Vậy bạn đi chung ô với mình nhé."],
    ["ありがとう。じゃあ、駅まで一緒に行こう。", "ありがとう。じゃあ、えきまでいっしょにいこう。", "Cảm ơn bạn. Vậy mình cùng đi đến ga nhé."]
  ]],
  ["bus", "N4", "Tìm xe buýt đi đến ga", [
    ["すみません、このバスは駅に行きますか。", "すみません、このばすはえきにいきますか。", "Xin lỗi, xe buýt này có đến ga không ạ?"],
    ["いいえ、空港に行きます。駅行きは向こうのバス停です。", "いいえ、くうこうにいきます。えきいきはむこうのばすていです。", "Không, xe này đi sân bay. Xe đi ga đón khách ở trạm bên kia."],
    ["向こうのバス停ですね。道を渡ればいいですか。", "むこうのばすていですね。みちをわたればいいですか。", "Trạm bên kia ạ. Tôi qua đường là được phải không?"],
    ["はい、あの信号を渡ってください。", "はい、あのしんごうをわたってください。", "Đúng rồi, anh/chị hãy qua đường ở chỗ đèn giao thông kia."]
  ]],
  ["homework", "N4", "Nhờ bạn giải thích bài tập", [
    ["この問題の答えが分からないんだけど、教えてくれる？", "このもんだいのこたえがわからないんだけど、おしえてくれる？", "Mình chưa biết đáp án câu này. Bạn chỉ giúp mình được không?"],
    ["いいよ。まず、この文を読んでみて。", "いいよ。まず、このぶんをよんでみて。", "Được chứ. Trước tiên bạn thử đọc câu này đi."],
    ["読んだけど、まだよく分からない。", "よんだけど、まだよくわからない。", "Mình đọc rồi nhưng vẫn chưa hiểu rõ."],
    ["じゃあ、文の意味を一緒に考えよう。", "じゃあ、ぶんのいみをいっしょにかんがえよう。", "Vậy mình cùng suy nghĩ về nghĩa của câu nhé."]
  ]]
];
function buildConvoOrderConfig(source = {}, options = {}) {
  var _a, _b;
  const level = String((_b = (_a = options.level) != null ? _a : source.level) != null ? _b : "").toUpperCase();
  const items = dialogues.filter(([, dialogueLevel]) => !["N5", "N4"].includes(level) || level === dialogueLevel).map(([id, dialogueLevel, title, dialogueLines]) => {
    const lines = dialogueLines.map(([text, hiragana, translation]) => ({ text, hiragana, translation }));
    const support = {
      speechText: lines.map((line) => line.text).join("\n"),
      hiragana: lines.map((line) => line.hiragana).join("\n"),
      translation: lines.map((line) => line.translation).join("\n")
    };
    return { itemKey: `v:convo-order-${id}`, level: dialogueLevel, title, lines, support, answerSupport: { ...support } };
  });
  return { mode: "listening-convo-order", items };
}
export {
  buildConvoOrderConfig
};
