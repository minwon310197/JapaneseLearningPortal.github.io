import { g as getJapaneseHiragana, s as splitJapaneseReading, a as getJapaneseRomaji } from "./japanese-learning-support-CrB5yaJG.js";
import { aR as romajiToHiragana } from "./index-DEW45Ugt.js";
import { p as parseExample } from "./keys-CHpU8_Bd.js";
import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
const N5_TRAINER_MODES = Object.freeze({
  "daily-practice": ["today", "review", "weak-points", "bookmarks"],
  "vocab-dojo": ["flashcard", "quiz", "fill-blank", "listening", "match", "match-drag"],
  "kanji-academy": ["quiz", "flashcard", "writing", "on-kun", "reading", "match"],
  "grammar-arena": ["quiz", "flashcard"],
  "minna-lessons": ["lesson-picker", "vocab", "grammar", "quiz", "combined-quiz"],
  "reading-room": ["texts"],
  "listening-lab": ["dialogue"],
  "mind-tricks": ["memory"]
});
function isN5TrainerModeAvailable(id, mode) {
  const modes = N5_TRAINER_MODES[id];
  return Boolean(modes && (mode == null || modes.includes(mode)));
}
function isN5PracticeGameAvailable(id) {
  return ["memory", "market", "orchard", "rail"].includes(id);
}
function isN5StudyActivityAvailable(activity) {
  if (!activity || !["daily", "vocab", "kanji", "grammar", "minna"].includes(activity.section)) return false;
  if (activity.section === "minna" && activity.lessonId != null && (!/^\d+$/.test(String(activity.lessonId)) || Number(activity.lessonId) < 1 || Number(activity.lessonId) > 25)) return false;
  if (activity.trainerId && !isN5TrainerModeAvailable(activity.trainerId, activity.trainerMode)) return false;
  return !["particle", "speech", "exam"].includes(activity.mode);
}
function taggedRows(rows2, inherited, grammar = false) {
  return (Array.isArray(rows2) ? rows2 : []).flatMap((row) => {
    if (!row || typeof row !== "object" || grammar && String(row.id) === "1.0") return [];
    const level = row.level || inherited;
    const key2 = Array.isArray(row.entries) ? "entries" : Array.isArray(row.patterns) ? "patterns" : null;
    if (key2) {
      const children = taggedRows(row[key2], level, grammar);
      return children.length ? [{ ...row, [key2]: children }] : [];
    }
    if (grammar && Number(row.id) === 1) return [];
    return level === "N5" ? [{ ...row, level: "N5" }] : [];
  });
}
function getN5PracticeSource(source = {}) {
  return {
    ...source,
    vocab: taggedRows(source.vocab),
    kanji: taggedRows(source.kanji),
    grammar: taggedRows(source.grammar, void 0, true),
    minna: Object.fromEntries(Object.entries(source.minna || {}).filter(([id]) => /^\d+$/.test(id) && Number(id) >= 1 && Number(id) <= 25)),
    // Explicit empties prevent builders borrowing their default N4 banks.
    reading: taggedRows(source.reading),
    listening: taggedRows(source.listening),
    particles: [],
    mocks: [],
    vocabItems: source.vocabItems ? taggedRows(source.vocabItems) : void 0,
    kanjiItems: source.kanjiItems ? taggedRows(source.kanjiItems) : void 0,
    grammarItems: source.grammarItems ? taggedRows(source.grammarItems, void 0, true) : void 0,
    grammarGameItems: []
  };
}
function getN5PracticeOptions(options = {}) {
  return { ...options, lessonStart: Number(options.lessonStart) > 25 ? 1 : Math.max(1, Number(options.lessonStart) || 1), lessonCap: Math.min(25, Number(options.lessonCap) || 0) };
}
const count = 40;
const passages = /* @__PURE__ */ JSON.parse('[{"id":"rn4-01","title":"私の一日","topic":"Tự giới thiệu","level":"N4","lessonAnchor":1,"bodyJa":"わたしはベトナムから来ました。毎日、朝ごはんを食べて、学校へ行きます。日本語の先生はとても優しいです。","bodyFuri":"わたしはベトナムから来[き]ました。毎日[まいにち]、朝[あさ]ごはんを食[た]べて、学校[がっこう]へ行[い]きます。日本語[にほんご]の先生[せんせい]はとても優[やさ]しいです。","bodyVi":"Tôi đến từ Việt Nam. Hằng ngày, tôi ăn sáng rồi đi đến trường. Thầy cô dạy tiếng Nhật của tôi rất hiền.","moraCount":46,"seconds":16,"questions":[{"id":"rn4-01-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Tự giới thiệu","Thời tiết","Mua sắm","Công việc"],"answer":0,"explanation":"Chủ đề của đoạn văn là về tự giới thiệu."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-02","title":"わたしの家族","topic":"Gia đình","level":"N4","lessonAnchor":2,"bodyJa":"父は会社員で、母は先生です。兄と妹がいます。兄は大学生で、妹は高校生です。家族はみんな元気です。","bodyFuri":"父[ちち]は会社員[かいしゃいん]で、母[はは]は先生[せんせい]です。兄[あに]と妹[いもうと]がいます。兄[あに]は大学生[だいがくせい]で、妹[いもうと]は高校生[こうこうせい]です。家族[かぞく]はみんな元気[げんき]です。","bodyVi":"Bố tôi là nhân viên công ty, còn mẹ tôi là giáo viên. Tôi có một anh trai và một em gái. Anh tôi là sinh viên đại học, em gái tôi là học sinh trung học phổ thông. Cả gia đình ai cũng khỏe mạnh.","moraCount":42,"seconds":15,"questions":[{"id":"rn4-02-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Gia đình","Trường học","Công việc","Bạn bè"],"answer":0,"explanation":"Chủ đề của đoạn văn là về gia đình."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-03","title":"買い物","topic":"Mua sắm","level":"N4","lessonAnchor":3,"bodyJa":"昨日、デパートへ行きました。新しいシャツを買いました。値段は三千円でした。少し高かったですが、気に入りました。","bodyFuri":"昨日[きのう]、デパートへ行[い]きました。新[あたら]しいシャツを買[か]いました。値段[ねだん]は三千円[さんぜんえん]でした。少[すこ]し高[たか]かったですが、気[き]に入[い]りました。","bodyVi":"Hôm qua tôi đã đi đến trung tâm thương mại. Tôi đã mua một chiếc áo sơ mi mới. Giá là ba nghìn yên. Hơi đắt một chút nhưng tôi rất ưng ý.","moraCount":49,"seconds":17,"questions":[{"id":"rn4-03-q1","prompt":"Chiếc áo có giá bao nhiêu?","options":["3.000 yên","2.000 yên","1.000 yên","5.000 yên"],"answer":0,"explanation":"Chiếc áo có giá ba nghìn yên (三千円)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-04","title":"今日の天気","topic":"Thời tiết","level":"N4","lessonAnchor":4,"bodyJa":"今日はとても暑いです。午後から雨が降ると思います。傘を持って出かけましょう。","bodyFuri":"今日[きょう]はとても暑[あつ]いです。午後[ごご]から雨[あめ]が降[ふ]ると思[おも]います。傘[かさ]を持[も]って出[で]かけましょう。","bodyVi":"Hôm nay trời rất nóng. Tôi nghĩ từ chiều sẽ có mưa. Hãy mang theo ô khi ra ngoài nhé.","moraCount":35,"seconds":12,"questions":[{"id":"rn4-04-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Thời tiết","Kỳ nghỉ","Nấu ăn","Sức khỏe"],"answer":0,"explanation":"Chủ đề của đoạn văn là về thời tiết."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-05","title":"レストランで","topic":"Nhà hàng","level":"N4","lessonAnchor":5,"bodyJa":"友達とレストランへ行きました。わたしはラーメンを、友達はカレーを注文しました。どちらもとてもおいしかったです。","bodyFuri":"友達[ともだち]とレストランへ行[い]きました。わたしはラーメンを、友達[ともだち]はカレーを注文[ちゅうもん]しました。どちらもとてもおいしかったです。","bodyVi":"Tôi đã đi nhà hàng cùng với bạn. Tôi gọi mỳ ramen, còn bạn tôi gọi cà ri. Cả hai món đều rất ngon.","moraCount":51,"seconds":18,"questions":[{"id":"rn4-05-q1","prompt":"Người bạn gọi món gì?","options":["Cà ri","Ramen","Sushi","Tempura"],"answer":0,"explanation":"Người bạn gọi cà ri (友達はカレーを注文しました)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-06","title":"大学生活","topic":"Trường học","level":"N4","lessonAnchor":6,"bodyJa":"わたしは東京の大学で経済学を勉強しています。授業は毎朝九時から始まります。放課後は図書館で宿題をします。","bodyFuri":"わたしは東京[とうきょう]の大学[だいがく]で経済学[けいざいがく]を勉強[べんきょう]しています。授業[じゅぎょう]は毎朝九時[まいあさくじ]から始[はじ]まります。放課後[ほうかご]は図書館[としょかん]で宿題[しゅくだい]をします。","bodyVi":"Tôi đang học kinh tế ở một trường đại học tại Tokyo. Các tiết học bắt đầu từ chín giờ sáng mỗi ngày. Sau giờ học, tôi làm bài tập ở thư viện.","moraCount":49,"seconds":17,"questions":[{"id":"rn4-06-q1","prompt":"Sau giờ học, người kể làm gì ở thư viện?","options":["Làm bài tập","Làm thêm","Dạy học","Xem phim"],"answer":0,"explanation":"Người kể làm bài tập ở thư viện (図書館で宿題をします)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-07","title":"通勤","topic":"Giao thông","level":"N4","lessonAnchor":7,"bodyJa":"父は毎日電車で会社に行きます。朝の電車はとても込んでいます。片道は一時間ぐらいかかります。","bodyFuri":"父[ちち]は毎日電車[まいにちでんしゃ]で会社[かいしゃ]に行[い]きます。朝[あさ]の電車[でんしゃ]はとても込[こ]んでいます。片道[かたみち]は一時間[いちじかん]ぐらいかかります。","bodyVi":"Hằng ngày bố tôi đi làm bằng tàu điện. Tàu điện buổi sáng rất đông. Một chiều đi mất khoảng một tiếng đồng hồ.","moraCount":42,"seconds":15,"questions":[{"id":"rn4-07-q1","prompt":"Bố đi làm bằng phương tiện gì?","options":["Tàu điện","Xe buýt","Xe đạp","Ô tô"],"answer":0,"explanation":"Bố đi làm bằng tàu điện (電車で会社に行きます)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-08","title":"夏休み","topic":"Kỳ nghỉ","level":"N4","lessonAnchor":8,"bodyJa":"夏休みに家族と沖縄へ旅行しました。海で泳いで、魚を食べて、すばらしい景色を見ました。来年もまた行きたいです。","bodyFuri":"夏休[なつやす]みに家族[かぞく]と沖縄[おきなわ]へ旅行[りょこう]しました。海[うみ]で泳[およ]いで、魚[さかな]を食[た]べて、すばらしい景色[けしき]を見[み]ました。来年[らいねん]もまた行[い]きたいです。","bodyVi":"Kỳ nghỉ hè, tôi đi du lịch Okinawa cùng gia đình. Chúng tôi đã bơi ở biển, ăn cá và ngắm những khung cảnh tuyệt đẹp. Năm sau tôi rất muốn đi lại lần nữa.","moraCount":49,"seconds":17,"questions":[{"id":"rn4-08-q1","prompt":"Gia đình đã đi du lịch ở đâu?","options":["Okinawa","Kyoto","Tokyo","Osaka"],"answer":0,"explanation":"Đoạn văn nói gia đình đi du lịch Okinawa (沖縄へ旅行しました)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-09","title":"私の趣味","topic":"Sở thích","level":"N4","lessonAnchor":9,"bodyJa":"わたしの趣味は読書と映画鑑賞です。週末にカフェで本を読んだり、映画館で新しい映画を見たりします。","bodyFuri":"わたしの趣味[しゅみ]は読書[どくしょ]と映画鑑賞[えいがかんしょう]です。週末[しゅうまつ]にカフェで本[ほん]を読[よ]んだり、映画館[えいがかん]で新[あたら]しい映画[えいが]を見[み]たりします。","bodyVi":"Sở thích của tôi là đọc sách và xem phim. Cuối tuần tôi thường đọc sách ở quán cà phê hoặc đến rạp xem phim mới.","moraCount":45,"seconds":16,"questions":[{"id":"rn4-09-q1","prompt":"Người kể có những sở thích nào?","options":["Đọc sách và xem phim","Nấu ăn và bơi","Nghe nhạc và vẽ","Chạy bộ và chụp ảnh"],"answer":0,"explanation":"Người kể thích đọc sách và xem phim (読書と映画鑑賞)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-10","title":"日本での生活","topic":"Cuộc sống ở Nhật","level":"N4","lessonAnchor":10,"bodyJa":"わたしは日本に来て一年になりました。最初は言葉が分からなくて大変でしたが、友達の助けで少しずつ慣れてきました。","bodyFuri":"わたしは日本[にほん]に来[き]て一年[いちねん]になりました。最初[さいしょ]は言葉[ことば]が分[わ]からなくて大変[たいへん]でしたが、友達[ともだち]の助[たす]けで少[すこ]しずつ慣[な]れてきました。","bodyVi":"Tính đến nay tôi đã đến Nhật được một năm. Lúc đầu vì không hiểu tiếng nên rất vất vả, nhưng nhờ sự giúp đỡ của bạn bè, tôi dần dần quen thuộc.","moraCount":52,"seconds":18,"questions":[{"id":"rn4-10-q1","prompt":"Điều gì giúp người kể dần quen với cuộc sống ở Nhật?","options":["Sự giúp đỡ của bạn bè","Chuyển trường","Đổi công việc","Một chuyến du lịch"],"answer":0,"explanation":"Nhờ sự giúp đỡ của bạn bè (友達の助け)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-11","title":"仕事","topic":"Đi làm","level":"N4","lessonAnchor":11,"bodyJa":"わたしはソフトウェアの会社で働いています。毎日、コンピューターを使って、プログラムを書きます。仕事はとても面白いです。","bodyFuri":"わたしはソフトウェアの会社[かいしゃ]で働[はたら]いています。毎日[まいにち]、コンピューターを使[つか]って、プログラムを書[か]きます。仕事[しごと]はとても面白[おもしろ]いです。","bodyVi":"Tôi đang làm việc tại một công ty phần mềm. Mỗi ngày tôi dùng máy tính để viết chương trình. Công việc của tôi rất thú vị.","moraCount":54,"seconds":19,"questions":[{"id":"rn4-11-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Đi làm","Sở thích","Trường học","Thói quen"],"answer":0,"explanation":"Chủ đề của đoạn văn là về đi làm."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-12","title":"病院へ","topic":"Bệnh viện","level":"N4","lessonAnchor":12,"bodyJa":"昨日、頭が痛かったので病院へ行きました。医者は薬をくれました。今日はもう大丈夫です。","bodyFuri":"昨日[きのう]、頭[あたま]が痛[いた]かったので病院[びょういん]へ行[い]きました。医者[いしゃ]は薬[くすり]をくれました。今日[きょう]はもう大丈夫[だいじょうぶ]です。","bodyVi":"Hôm qua vì bị đau đầu nên tôi đã đi bệnh viện. Bác sĩ đã kê thuốc cho tôi. Hôm nay tôi đã khỏe lại rồi.","moraCount":38,"seconds":13,"questions":[{"id":"rn4-12-q1","prompt":"Tại sao hôm qua người kể đến bệnh viện?","options":["Vì đau đầu","Vì đau chân","Vì bị sốt","Vì bị ho"],"answer":0,"explanation":"Người kể bị đau đầu nên đến bệnh viện (頭が痛かったので病院へ行きました)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-13","title":"郵便局で","topic":"Bưu điện","level":"N4","lessonAnchor":13,"bodyJa":"手紙を出しに郵便局へ行きました。切手を五枚買って、封筒に貼りました。海外への手紙は一週間ぐらいかかるそうです。","bodyFuri":"手紙[てがみ]を出[だ]しに郵便局[ゆうびんきょく]へ行[い]きました。切手[きって]を五枚買[ごまいか]って、封筒[ふうとう]に貼[は]りました。海外[かいがい]への手紙[てがみ]は一週間[いっしゅうかん]ぐらいかかるそうです。","bodyVi":"Tôi đã đến bưu điện để gửi thư. Tôi mua năm con tem rồi dán lên phong bì. Nghe nói thư gửi ra nước ngoài mất khoảng một tuần.","moraCount":51,"seconds":18,"questions":[{"id":"rn4-13-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Bưu điện","Mua sắm","Ngân hàng","Đi du lịch"],"answer":0,"explanation":"Chủ đề của đoạn văn là về bưu điện."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-14","title":"銀行で","topic":"Ngân hàng","level":"N4","lessonAnchor":14,"bodyJa":"銀行でお金をおろしました。カードが使えなくて、窓口で並びました。少し時間がかかりましたが、無事にお金をもらいました。","bodyFuri":"銀行[ぎんこう]でお金[かね]をおろしました。カードが使[つか]えなくて、窓口[まどぐち]で並[なら]びました。少[すこ]し時間[じかん]がかかりましたが、無事[ぶじ]にお金[かね]をもらいました。","bodyVi":"Tôi đã đi rút tiền ở ngân hàng. Vì thẻ không sử dụng được nên tôi phải xếp hàng ở quầy. Tuy mất chút thời gian nhưng cuối cùng tôi cũng lấy được tiền một cách suôn sẻ.","moraCount":53,"seconds":19,"questions":[{"id":"rn4-14-q1","prompt":"Vì sao người kể xếp hàng ở quầy ngân hàng?","options":["Vì thẻ không dùng được","Vì muốn gửi thư","Vì muốn mua vé","Vì quên mang tiền mặt"],"answer":0,"explanation":"Thẻ không dùng được nên người kể xếp hàng ở quầy (カードが使えなくて、窓口で並びました)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-15","title":"桜","topic":"Cảnh đẹp","level":"N4","lessonAnchor":15,"bodyJa":"春になると、公園の桜が咲きます。花見をする人がたくさん来ます。わたしも友達と一緒に写真を撮りました。","bodyFuri":"春[はる]になると、公園[こうえん]の桜[さくら]が咲[さ]きます。花見[はなみ]をする人[ひと]がたくさん来[き]ます。わたしも友達[ともだち]と一緒[いっしょ]に写真[しゃしん]を撮[と]りました。","bodyVi":"Khi mùa xuân đến, hoa anh đào trong công viên nở rộ. Rất nhiều người đến đây để ngắm hoa. Tôi cũng đã cùng bạn bè chụp ảnh ở đó.","moraCount":46,"seconds":16,"questions":[{"id":"rn4-15-q1","prompt":"Hoa nào nở trong công viên vào mùa xuân?","options":["Hoa anh đào","Hoa hướng dương","Hoa cúc","Hoa sen"],"answer":0,"explanation":"Hoa anh đào nở vào mùa xuân (公園の桜が咲きます)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-16","title":"お祭り","topic":"Lễ hội","level":"N4","lessonAnchor":16,"bodyJa":"夏に町のお祭りがあります。みんな浴衣を着て、花火を見に行きます。屋台で焼きそばやかき氷を食べるのも楽しいです。","bodyFuri":"夏[なつ]に町[まち]のお祭[まつ]りがあります。みんな浴衣[ゆかた]を着[き]て、花火[はなび]を見[み]に行[い]きます。屋台[やたい]で焼[や]きそばやかき氷[ごおり]を食[た]べるのも楽[たの]しいです。","bodyVi":"Mùa hè có lễ hội của thị trấn. Mọi người cùng mặc yukata rồi đi xem pháo hoa. Ăn mỳ xào và đá bào ở các quầy hàng cũng rất vui.","moraCount":51,"seconds":18,"questions":[{"id":"rn4-16-q1","prompt":"Mọi người mặc gì đi xem pháo hoa?","options":["Yukata","Áo mưa","Đồng phục","Áo khoác mùa đông"],"answer":0,"explanation":"Mọi người mặc yukata (浴衣を着て)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-17","title":"料理","topic":"Nấu ăn","level":"N4","lessonAnchor":17,"bodyJa":"母から日本料理の作り方を教わりました。今日は初めてカレーを作ってみました。少し辛かったですが、みんなおいしいと言ってくれました。","bodyFuri":"母[はは]から日本料理[にほんりょうり]の作[つく]り方[かた]を教[おそ]わりました。今日[きょう]は初[はじ]めてカレーを作[つく]ってみました。少[すこ]し辛[から]かったですが、みんなおいしいと言[い]ってくれました。","bodyVi":"Tôi đã được mẹ dạy cách nấu món ăn Nhật. Hôm nay tôi lần đầu tiên thử nấu cà ri. Tuy hơi cay nhưng mọi người đều khen ngon.","moraCount":60,"seconds":21,"questions":[{"id":"rn4-17-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Nấu ăn","Gia đình","Nhà hàng","Sở thích"],"answer":0,"explanation":"Chủ đề của đoạn văn là về nấu ăn."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-18","title":"週末","topic":"Đi chơi","level":"N4","lessonAnchor":18,"bodyJa":"土曜日に友達と動物園へ行きました。パンダやゾウを見て、とても楽しかったです。夕方、公園でお弁当を食べました。","bodyFuri":"土曜日[どようび]に友達[ともだち]と動物園[どうぶつえん]へ行[い]きました。パンダやゾウを見[み]て、とても楽[たの]しかったです。夕方[ゆうがた]、公園[こうえん]でお弁当[べんとう]を食[た]べました。","bodyVi":"Thứ Bảy, tôi đã cùng bạn đi sở thú. Chúng tôi xem gấu trúc, voi và chơi rất vui. Đến chiều, chúng tôi ăn cơm hộp ở công viên.","moraCount":49,"seconds":17,"questions":[{"id":"rn4-18-q1","prompt":"Hai người đã nhìn thấy những con vật nào ở sở thú?","options":["Gấu trúc và voi","Hổ và sư tử","Khỉ và ngựa","Mèo và chó"],"answer":0,"explanation":"Họ đã xem gấu trúc và voi (パンダやゾウを見て)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-19","title":"旅行計画","topic":"Đi du lịch","level":"N4","lessonAnchor":19,"bodyJa":"来月、京都へ旅行に行く予定です。有名なお寺を見たり、伝統的な料理を食べたりしたいです。三泊四日の旅行です。","bodyFuri":"来月[らいげつ]、京都[きょうと]へ旅行[りょこう]に行[い]く予定[よてい]です。有名[ゆうめい]なお寺[てら]を見[み]たり、伝統的[でんとうてき]な料理[りょうり]を食[た]べたりしたいです。三泊四日[さんぱくよっか]の旅行[りょこう]です。","bodyVi":"Tháng sau tôi dự định đi du lịch Kyoto. Tôi muốn tham quan những ngôi chùa nổi tiếng và thưởng thức các món ăn truyền thống. Chuyến đi kéo dài bốn ngày ba đêm.","moraCount":48,"seconds":17,"questions":[{"id":"rn4-19-q1","prompt":"Chuyến đi Kyoto dự kiến kéo dài bao lâu?","options":["Ba đêm bốn ngày","Hai đêm ba ngày","Một tuần","Một ngày"],"answer":0,"explanation":"Chuyến đi dự kiến ba đêm bốn ngày (三泊四日)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-20","title":"健康","topic":"Sức khỏe","level":"N4","lessonAnchor":20,"bodyJa":"健康のために、毎朝三十分走っています。夜はあまり夜更かししません。野菜もたくさん食べます。","bodyFuri":"健康[けんこう]のために、毎朝三十分走[まいあささんじゅっぷんはし]っています。夜[よる]はあまり夜更[よふ]かししません。野菜[やさい]もたくさん食[た]べます。","bodyVi":"Vì sức khỏe, mỗi sáng tôi đều chạy bộ ba mươi phút. Buổi tối tôi không thường thức khuya. Tôi cũng ăn nhiều rau xanh.","moraCount":41,"seconds":14,"questions":[{"id":"rn4-20-q1","prompt":"Mỗi sáng người kể chạy bao lâu?","options":["Ba mươi phút","Mười phút","Một tiếng","Hai tiếng"],"answer":0,"explanation":"Người kể chạy ba mươi phút mỗi sáng (毎朝三十分走っています)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-21","title":"携帯電話","topic":"Điện thoại","level":"N4","lessonAnchor":21,"bodyJa":"新しい携帯電話を買いました。前のより画面が大きくて見やすいです。友達と写真を撮ったり、音楽を聴いたりします。","bodyFuri":"新[あたら]しい携帯電話[けいたいでんわ]を買[か]いました。前[まえ]のより画面[がめん]が大[おお]きくて見[み]やすいです。友達[ともだち]と写真[しゃしん]を撮[と]ったり、音楽[おんがく]を聴[き]いたりします。","bodyVi":"Tôi đã mua một chiếc điện thoại di động mới. So với máy cũ thì màn hình rộng hơn và dễ nhìn hơn. Tôi dùng nó để chụp ảnh cùng bạn bè và nghe nhạc.","moraCount":50,"seconds":18,"questions":[{"id":"rn4-21-q1","prompt":"Điện thoại mới có ưu điểm gì so với máy cũ?","options":["Màn hình lớn hơn và dễ nhìn hơn","Nhỏ hơn và nhẹ hơn","Pin lâu hơn","Giá rẻ hơn"],"answer":0,"explanation":"Màn hình lớn hơn và dễ nhìn hơn (画面が大きくて見やすい)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-22","title":"誕生日","topic":"Sinh nhật","level":"N4","lessonAnchor":22,"bodyJa":"先週、妹の誕生日でした。家族でケーキを食べて、プレゼントを渡しました。妹はとても喜んでくれました。","bodyFuri":"先週[せんしゅう]、妹[いもうと]の誕生日[たんじょうび]でした。家族[かぞく]でケーキを食[た]べて、プレゼントを渡[わた]しました。妹[いもうと]はとても喜[よろこ]んでくれました。","bodyVi":"Tuần trước là sinh nhật em gái tôi. Cả nhà cùng ăn bánh kem và trao quà. Em tôi đã rất vui.","moraCount":44,"seconds":15,"questions":[{"id":"rn4-22-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Sinh nhật","Gia đình","Lễ hội","Bạn bè"],"answer":0,"explanation":"Chủ đề của đoạn văn là về sinh nhật."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-23","title":"図書館","topic":"Thư viện","level":"N4","lessonAnchor":23,"bodyJa":"図書館で試験の勉強をしました。静かで集中できます。本もたくさんあって、とても便利です。","bodyFuri":"図書館[としょかん]で試験[しけん]の勉強[べんきょう]をしました。静[しず]かで集中[しゅうちゅう]できます。本[ほん]もたくさんあって、とても便利[べんり]です。","bodyVi":"Tôi đã ôn thi ở thư viện. Không gian yên tĩnh nên có thể tập trung. Sách cũng nhiều nên rất tiện lợi.","moraCount":39,"seconds":14,"questions":[{"id":"rn4-23-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Thư viện","Trường học","Sở thích","Thói quen"],"answer":0,"explanation":"Chủ đề của đoạn văn là về thư viện."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-24","title":"駅で","topic":"Tàu điện","level":"N4","lessonAnchor":24,"bodyJa":"駅で友達を待っていましたが、電車が遅れていて、三十分も待ちました。友達は「ごめんなさい」と謝りました。","bodyFuri":"駅[えき]で友達[ともだち]を待[ま]っていましたが、電車[でんしゃ]が遅[おく]れていて、三十分[さんじゅっぷん]も待[ま]ちました。友達[ともだち]は「ごめんなさい」と謝[あやま]りました。","bodyVi":"Tôi đã đợi bạn ở nhà ga, nhưng vì tàu bị chậm nên tôi phải đợi đến ba mươi phút. Bạn tôi đã xin lỗi \\"Mình xin lỗi nhé\\".","moraCount":45,"seconds":16,"questions":[{"id":"rn4-24-q1","prompt":"Người kể đã đợi bạn bao lâu?","options":["Ba mươi phút","Mười phút","Một tiếng","Hai tiếng"],"answer":0,"explanation":"Người kể đã đợi ba mươi phút (三十分も待ちました)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-25","title":"お正月","topic":"Năm mới","level":"N4","lessonAnchor":25,"bodyJa":"日本のお正月は家族で過ごします。一月一日におせち料理を食べて、神社へお参りに行きます。","bodyFuri":"日本[にほん]のお正月[しょうがつ]は家族[かぞく]で過[す]ごします。一月一日[いちがつついたち]におせち料理[りょうり]を食[た]べて、神社[じんじゃ]へお参[まい]りに行[い]きます。","bodyVi":"Người Nhật thường đón Tết cùng gia đình. Ngày mùng một tháng Giêng, họ ăn món osechi và đến đền thần đạo để lễ bái.","moraCount":40,"seconds":14,"questions":[{"id":"rn4-25-q1","prompt":"Mọi người làm gì vào ngày mùng một tháng Giêng?","options":["Ăn osechi và đi lễ đền","Đi làm và học bài","Đi bơi và xem pháo hoa","Ăn bánh sinh nhật"],"answer":0,"explanation":"Họ ăn osechi và đi lễ đền (おせち料理を食べて、神社へお参り)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-26","title":"初めての日本","topic":"Kinh nghiệm","level":"N4","lessonAnchor":26,"bodyJa":"わたしは初めて日本に来たとき、漢字が読めなくて困りました。しかし、周りの人が親切に助けてくれました。","bodyFuri":"わたしは初[はじ]めて日本[にほん]に来[き]たとき、漢字[かんじ]が読[よ]めなくて困[こま]りました。しかし、周[まわ]りの人[ひと]が親切[しんせつ]に助[たす]けてくれました。","bodyVi":"Khi lần đầu đến Nhật, tôi đã rất khó khăn vì không đọc được chữ Hán. Tuy nhiên, những người xung quanh đã tận tình giúp đỡ tôi.","moraCount":46,"seconds":16,"questions":[{"id":"rn4-26-q1","prompt":"Khi mới đến Nhật, người kể gặp khó khăn gì?","options":["Không đọc được chữ Hán","Không mua được vé tàu","Không tìm được nhà","Không biết nấu ăn"],"answer":0,"explanation":"Người kể gặp khó khăn vì không đọc được chữ Hán (漢字が読めなくて困りました)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-27","title":"転職","topic":"Thay đổi","level":"N4","lessonAnchor":27,"bodyJa":"先月、会社を変えました。新しい仕事はチャレンジングですが、とても楽しいです。同僚もやさしいです。","bodyFuri":"先月[せんげつ]、会社[かいしゃ]を変[か]えました。新[あたら]しい仕事[しごと]はチャレンジングですが、とても楽[たの]しいです。同僚[どうりょう]もやさしいです。","bodyVi":"Tháng trước tôi đã chuyển công ty. Công việc mới tuy có nhiều thử thách nhưng rất thú vị. Đồng nghiệp cũng rất thân thiện.","moraCount":43,"seconds":15,"questions":[{"id":"rn4-27-q1","prompt":"Người kể cảm thấy thế nào về công việc mới?","options":["Nhiều thử thách nhưng rất thú vị","Dễ dàng nhưng nhàm chán","Rất nhẹ nhàng","Không thích đồng nghiệp"],"answer":0,"explanation":"Công việc mới nhiều thử thách nhưng rất thú vị (チャレンジングですが、とても楽しい)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-28","title":"親友","topic":"Bạn bè","level":"N4","lessonAnchor":28,"bodyJa":"高校の時の親友と久しぶりに会いました。子供の頃の話をして、たくさん笑いました。いい友達はいつまでも大切です。","bodyFuri":"高校[こうこう]の時[とき]の親友[しんゆう]と久[ひさ]しぶりに会[あ]いました。子供[こども]の頃[ころ]の話[はなし]をして、たくさん笑[わら]いました。いい友達[ともだち]はいつまでも大切[たいせつ]です。","bodyVi":"Tôi đã gặp lại người bạn thân thời cấp ba sau một thời gian dài. Chúng tôi ôn lại những câu chuyện hồi nhỏ và cười rất nhiều. Một người bạn tốt luôn là điều đáng quý.","moraCount":50,"seconds":18,"questions":[{"id":"rn4-28-q1","prompt":"Người kể đã gặp lại ai?","options":["Bạn thân thời cấp ba","Giáo viên cũ","Đồng nghiệp","Hàng xóm"],"answer":0,"explanation":"Người kể gặp lại bạn thân thời cấp ba (高校の時の親友)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-29","title":"日本文化","topic":"Văn hóa","level":"N4","lessonAnchor":29,"bodyJa":"日本にはお茶の文化があります。お茶を飲むとき、ゆっくり心を落ち着けることができます。日本人にとって大切な時間です。","bodyFuri":"日本[にほん]にはお茶[ちゃ]の文化[ぶんか]があります。お茶[ちゃ]を飲[の]むとき、ゆっくり心[こころ]を落[お]ち着[つ]けることができます。日本人[にほんじん]にとって大切[たいせつ]な時間[じかん]です。","bodyVi":"Ở Nhật có văn hóa uống trà. Khi uống trà, người ta có thể chậm rãi tĩnh tâm lại. Đây là khoảng thời gian quan trọng đối với người Nhật.","moraCount":53,"seconds":19,"questions":[{"id":"rn4-29-q1","prompt":"Theo đoạn văn, uống trà có thể giúp làm gì?","options":["Tĩnh tâm","Chạy nhanh hơn","Ngủ ít hơn","Học thuộc kanji"],"answer":0,"explanation":"Uống trà có thể giúp tĩnh tâm (心を落ち着けることができます)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-30","title":"引越し","topic":"Chỗ ở mới","level":"N4","lessonAnchor":30,"bodyJa":"先月、新しいアパートに引越しました。駅から近くて便利です。近所の人もフレンドリーで、安心しました。","bodyFuri":"先月[せんげつ]、新[あたら]しいアパートに引越[ひっこ]しました。駅[えき]から近[ちか]くて便利[べんり]です。近所[きんじょ]の人[ひと]もフレンドリーで、安心[あんしん]しました。","bodyVi":"Tháng trước tôi đã chuyển đến một căn hộ mới. Căn hộ gần nhà ga nên rất tiện lợi. Những người hàng xóm cũng thân thiện nên tôi rất yên tâm.","moraCount":44,"seconds":15,"questions":[{"id":"rn4-30-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Chỗ ở mới","Giao thông","Bạn bè","Cuộc sống ở Nhật"],"answer":0,"explanation":"Chủ đề của đoạn văn là về chỗ ở mới."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-31","title":"日本語の勉強","topic":"Tiếng Nhật","level":"N4","lessonAnchor":31,"bodyJa":"日本語の勉強は大変ですが、楽しいです。特にカタカナを覚えるのは難しかったです。毎日少しずつ練習しています。","bodyFuri":"日本語[にほんご]の勉強[べんきょう]は大変[たいへん]ですが、楽[たの]しいです。特[とく]にカタカナを覚[おぼ]えるのは難[むずか]しかったです。毎日少[まいにちすこ]しずつ練習[れんしゅう]しています。","bodyVi":"Học tiếng Nhật tuy vất vả nhưng rất thú vị. Đặc biệt là việc ghi nhớ katakana khá khó. Tôi đang luyện tập dần dần mỗi ngày.","moraCount":49,"seconds":17,"questions":[{"id":"rn4-31-q1","prompt":"Người kể thấy khó ghi nhớ điều gì?","options":["Katakana","Ngày tháng","Tên bạn bè","Tên các món ăn"],"answer":0,"explanation":"Người kể thấy khó ghi nhớ katakana (カタカナを覚えるのは難しかった)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-32","title":"節約","topic":"Tiền bạc","level":"N4","lessonAnchor":32,"bodyJa":"わたしはお金を節約するため、できるだけ自炊しています。外食は週に一回だけにしています。そうすると、月末にお金が残ります。","bodyFuri":"わたしはお金[かね]を節約[せつやく]するため、できるだけ自炊[じすい]しています。外食[がいしょく]は週[しゅう]に一回[いっかい]だけにしています。そうすると、月末[げつまつ]にお金[かね]が残[のこ]ります。","bodyVi":"Để tiết kiệm tiền, tôi cố gắng tự nấu ăn ở nhà càng nhiều càng tốt. Tôi chỉ ăn ngoài một lần mỗi tuần. Nhờ vậy, cuối tháng tôi vẫn còn dư tiền.","moraCount":55,"seconds":19,"questions":[{"id":"rn4-32-q1","prompt":"Để tiết kiệm, người kể ăn ngoài bao nhiêu lần mỗi tuần?","options":["Một lần","Hai lần","Ba lần","Mỗi ngày"],"answer":0,"explanation":"Người kể chỉ ăn ngoài một lần mỗi tuần (外食は週に一回だけ)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-33","title":"朝の習慣","topic":"Thói quen","level":"N4","lessonAnchor":33,"bodyJa":"わたしは毎朝六時に起きます。まずコーヒーを飲んで、新聞を読みます。それから仕事の準備をします。","bodyFuri":"わたしは毎朝六時[まいあさろくじ]に起[お]きます。まずコーヒーを飲[の]んで、新聞[しんぶん]を読[よ]みます。それから仕事[しごと]の準備[じゅんび]をします。","bodyVi":"Hằng sáng tôi thức dậy lúc sáu giờ. Trước tiên tôi uống cà phê và đọc báo. Sau đó tôi chuẩn bị đi làm.","moraCount":43,"seconds":15,"questions":[{"id":"rn4-33-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Thói quen","Đi làm","Sức khỏe","Sở thích"],"answer":0,"explanation":"Chủ đề của đoạn văn là về thói quen."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-34","title":"日本語を学ぶ理由","topic":"Lý do","level":"N4","lessonAnchor":34,"bodyJa":"わたしが日本語を学ぶ理由はアニメが好きだからです。また、日本の技術にも興味があります。将来、日本で働きたいです。","bodyFuri":"わたしが日本語[にほんご]を学[まな]ぶ理由[りゆう]はアニメが好[す]きだからです。また、日本[にほん]の技術[ぎじゅつ]にも興味[きょうみ]があります。将来[しょうらい]、日本[にほん]で働[はたら]きたいです。","bodyVi":"Lý do tôi học tiếng Nhật là vì tôi thích anime. Ngoài ra, tôi cũng rất quan tâm đến công nghệ của Nhật Bản. Trong tương lai, tôi muốn làm việc tại Nhật.","moraCount":51,"seconds":18,"questions":[{"id":"rn4-34-q1","prompt":"Vì sao người kể học tiếng Nhật?","options":["Vì thích anime","Vì muốn làm đầu bếp","Vì thích bóng đá","Vì sống gần trường"],"answer":0,"explanation":"Người kể học tiếng Nhật vì thích anime (アニメが好きだから)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-35","title":"子供の頃","topic":"Thời niên thiếu","level":"N4","lessonAnchor":35,"bodyJa":"わたしが子供の頃、家の近くに大きな公園がありました。毎日そこで友達と遊びました。今でもその公園をよく覚えています。","bodyFuri":"わたしが子供[こども]の頃[ころ]、家[いえ]の近[ちか]くに大[おお]きな公園[こうえん]がありました。毎日[まいにち]そこで友達[ともだち]と遊[あそ]びました。今[いま]でもその公園[こうえん]をよく覚[おぼ]えています。","bodyVi":"Hồi còn nhỏ, gần nhà tôi có một công viên lớn. Ngày nào tôi cũng chơi ở đó cùng bạn bè. Cho đến bây giờ tôi vẫn nhớ rõ công viên ấy.","moraCount":53,"seconds":19,"questions":[{"id":"rn4-35-q1","prompt":"Đoạn văn nói về chủ đề gì?","options":["Thời niên thiếu","Gia đình","Bạn bè","Cảnh đẹp"],"answer":0,"explanation":"Chủ đề của đoạn văn là về thời niên thiếu."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-36","title":"将来の夢","topic":"Giấc mơ","level":"N4","lessonAnchor":36,"bodyJa":"わたしの将来の夢は日本で医者として働くことです。日本の病院は最新の技術があって、世界でも有名です。","bodyFuri":"わたしの将来[しょうらい]の夢[ゆめ]は日本[にほん]で医者[いしゃ]として働[はたら]くことです。日本[にほん]の病院[びょういん]は最新[さいしん]の技術[ぎじゅつ]があって、世界[せかい]でも有名[ゆうめい]です。","bodyVi":"Ước mơ tương lai của tôi là trở thành bác sĩ làm việc tại Nhật. Bệnh viện ở Nhật có công nghệ tiên tiến và nổi tiếng trên toàn thế giới.","moraCount":46,"seconds":16,"questions":[{"id":"rn4-36-q1","prompt":"Người kể mơ ước làm nghề gì ở Nhật?","options":["Bác sĩ","Giáo viên","Đầu bếp","Kỹ sư"],"answer":0,"explanation":"Người kể mơ ước làm bác sĩ ở Nhật (日本で医者として働くこと)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-37","title":"大きな決断","topic":"Quyết định","level":"N4","lessonAnchor":37,"bodyJa":"去年、留学を決めました。家族はとても心配しましたが、わたしの夢を応援してくれました。","bodyFuri":"去年[きょねん]、留学[りゅうがく]を決[き]めました。家族[かぞく]はとても心配[しんぱい]しましたが、わたしの夢[ゆめ]を応援[おうえん]してくれました。","bodyVi":"Năm ngoái tôi đã quyết định đi du học. Gia đình rất lo lắng, nhưng cuối cùng đã ủng hộ ước mơ của tôi.","moraCount":38,"seconds":13,"questions":[{"id":"rn4-37-q1","prompt":"Gia đình phản ứng thế nào với quyết định du học?","options":["Lo lắng nhưng ủng hộ","Phản đối hoàn toàn","Không quan tâm","Chưa biết quyết định"],"answer":0,"explanation":"Gia đình lo lắng nhưng ủng hộ ước mơ của người kể (心配しましたが、わたしの夢を応援)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-38","title":"頑張ること","topic":"Tinh thần","level":"N4","lessonAnchor":38,"bodyJa":"毎日が大変ですが、目標に向かって少しずつ頑張っています。「継続は力なり」という日本のことわざが大好きです。","bodyFuri":"毎日[まいにち]が大変[たいへん]ですが、目標[もくひょう]に向[む]かって少[すこ]しずつ頑張[がんば]っています。「継続[けいぞく]は力[ちから]なり」という日本[にほん]のことわざが大好[だいす]きです。","bodyVi":"Mỗi ngày đều rất vất vả, nhưng tôi vẫn đang nỗ lực từng chút một hướng đến mục tiêu. Tôi rất thích câu ngạn ngữ của Nhật Bản \\"Kiên trì tạo nên sức mạnh\\".","moraCount":48,"seconds":17,"questions":[{"id":"rn4-38-q1","prompt":"Người kể thích câu ngạn ngữ nào?","options":["Kiên trì tạo nên sức mạnh","Đói cho sạch, rách cho thơm","Thất bại là mẹ thành công","Đi một ngày đàng học một sàng khôn"],"answer":0,"explanation":"Câu 継続は力なり nói rằng sự kiên trì tạo nên sức mạnh."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-39","title":"先生へ","topic":"Lời cảm ơn","level":"N4","lessonAnchor":39,"bodyJa":"お世話になっている日本語の先生にいつも感謝しています。先生のおかげで、こんなに日本語ができるようになりました。","bodyFuri":"お世話[せわ]になっている日本語[にほんご]の先生[せんせい]にいつも感謝[かんしゃ]しています。先生[せんせい]のおかげで、こんなに日本語[にほんご]ができるようになりました。","bodyVi":"Tôi luôn biết ơn thầy cô dạy tiếng Nhật đã quan tâm, dìu dắt tôi. Nhờ có thầy cô mà tôi mới có thể giỏi tiếng Nhật được như bây giờ.","moraCount":52,"seconds":18,"questions":[{"id":"rn4-39-q1","prompt":"Người kể biết ơn ai?","options":["Thầy cô dạy tiếng Nhật","Người hàng xóm","Bác sĩ","Bạn cùng lớp"],"answer":0,"explanation":"Người kể biết ơn thầy cô dạy tiếng Nhật (日本語の先生にいつも感謝)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]},{"id":"rn4-40","title":"十年後","topic":"Tương lai","level":"N4","lessonAnchor":40,"bodyJa":"十年後、わたしは日本で家族と暮らしていると思います。子供たちは日本の学校に通って、二つの言葉を話せるでしょう。","bodyFuri":"十年後[じゅうねんご]、わたしは日本[にほん]で家族[かぞく]と暮[く]らしていると思[おも]います。子供[こども]たちは日本[にほん]の学校[がっこう]に通[かよ]って、二[ふた]つの言葉[ことば]を話[はな]せるでしょう。","bodyVi":"Mười năm sau, tôi nghĩ mình sẽ sống cùng gia đình tại Nhật. Các con tôi sẽ học ở trường học Nhật Bản và có thể nói được hai thứ tiếng.","moraCount":51,"seconds":18,"questions":[{"id":"rn4-40-q1","prompt":"Người kể nghĩ mười năm nữa mình sẽ sống ở đâu?","options":["Ở Nhật cùng gia đình","Ở Việt Nam một mình","Ở Mỹ cùng bạn","Ở Nhật một mình"],"answer":0,"explanation":"Người kể nghĩ sẽ sống ở Nhật cùng gia đình (日本で家族と暮らしている)."}],"targetGrammarKeys":[],"targetKanjiKeys":[]}]');
const readingData = {
  count,
  passages
};
const passagesN4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  count,
  default: readingData,
  passages
}, Symbol.toStringTag, { value: "Module" }));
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
      { role: "staff", jp: "いらっしゃいませ。何名様ですか？", reading: "いらっしゃいませ。なんめいさまですか？", romaji: "Irasshaimase. Nan-mei-sama desu ka?", vi: "Xin chào! Quý khách mấy người ạ?" },
      { role: "you", choices: ["2人です。", "1人です。", "4人です。"], correct: 0, jp: "2人です。", reading: "ふたりです。", romaji: "Futari desu.", vi: "2 người ạ." },
      { role: "staff", jp: "こちらへどうぞ。ご注文はお決まりですか？", reading: "こちらへどうぞ。ごちゅうもんはおきまりですか？", romaji: "Kochira e dōzo. Go-chūmon wa o-kimari desu ka?", vi: "Mời vào đây. Quý khách đã chọn món chưa?" },
      { role: "you", choices: ["ラーメンをください。", "ラーメンですか？", "ラーメンがあります。"], correct: 0, jp: "ラーメンをください。", reading: "らーめんをください。", romaji: "Rāmen o kudasai.", vi: "Cho tôi một tô ramen." },
      { role: "staff", jp: "お飲み物はいかがですか？", reading: "おのみものはいかがですか？", romaji: "O-nomimono wa ikaga desu ka?", vi: "Quý khách dùng gì uống không?" },
      { role: "you", choices: ["お水をお願いします。", "お水はどこですか？", "お水を買います。"], correct: 0, jp: "お水をお願いします。", reading: "おみずをおねがいします。", romaji: "O-mizu o onegai shimasu.", vi: "Cho tôi nước uống." }
    ]
  },
  {
    id: "station",
    title: "🚉 Tại ga tàu",
    situation: "Bạn hỏi đường đến ga tàu và mua vé.",
    lines: [
      { role: "you", choices: ["新宿駅はどこですか？", "新宿駅に行きます。", "新宿駅が好きです。"], correct: 0, jp: "新宿駅はどこですか？", reading: "しんじゅくえきはどこですか？", romaji: "Shinjuku-eki wa doko desu ka?", vi: "Ga Shinjuku ở đâu ạ?" },
      { role: "staff", jp: "あそこに見える建物の横です。", reading: "あそこにみえるたてもののよこです。", romaji: "Asoko ni mieru tatemono no yoko desu.", vi: "Bên cạnh tòa nhà trông thấy đằng kia." },
      { role: "you", choices: ["切符を1枚ください。", "切符を売ります。", "切符を食べます。"], correct: 0, jp: "切符を1枚ください。", reading: "きっぷをいちまいください。", romaji: "Kippu o ichimai kudasai.", vi: "Cho tôi một vé." },
      { role: "staff", jp: "170円です。", reading: "ひゃくななじゅうえんです。", romaji: "Hyaku nana-jū en desu.", vi: "170 yên." },
      { role: "you", choices: ["ありがとうございます。", "熱があります。", "行きません。"], correct: 0, jp: "ありがとうございます。", reading: "ありがとうございます。", romaji: "Arigatō gozaimasu.", vi: "Cảm ơn." }
    ]
  },
  {
    id: "hospital",
    title: "🏥 Tại bệnh viện",
    situation: "Bạn đến bệnh viện vì bị sốt. Sau khi được kê thuốc, bạn cảm ơn bác sĩ.",
    lines: [
      { role: "receptionist", jp: "どうされましたか？", reading: "どうされましたか？", romaji: "Dō saremashita ka?", vi: "Bạn có chuyện gì vậy?" },
      { role: "you", choices: ["熱があります。", "熱がほしいです。", "熱が好きです。"], correct: 0, jp: "熱があります。", reading: "ねつがあります。", romaji: "Netsu ga arimasu.", vi: "Tôi bị sốt." },
      { role: "doctor", jp: "いつから熱がありますか？", reading: "いつからねつがありますか？", romaji: "Itsu kara netsu ga arimasu ka?", vi: "Bạn bị sốt từ khi nào?" },
      { role: "you", choices: ["昨日からです。", "昨日がいいです。", "昨日に行きます。"], correct: 0, jp: "昨日からです。", reading: "きのうからです。", romaji: "Kinō kara desu.", vi: "Từ hôm qua ạ." },
      { role: "doctor", jp: "薬を3日分出します。", reading: "くすりをみっかぶんだします。", romaji: "Kusuri o mikkabun dashimasu.", vi: "Tôi sẽ kê thuốc cho 3 ngày." },
      { role: "you", choices: ["ありがとうございます。", "わかりません。", "どうぞ。"], correct: 0, jp: "ありがとうございます。", reading: "ありがとうございます。", romaji: "Arigatō gozaimasu.", vi: "Vâng, cảm ơn bác sĩ." }
    ]
  },
  {
    id: "shopping",
    title: "🛍️ Mua sắm",
    situation: "Bạn mua quần áo tại cửa hàng.",
    lines: [
      { role: "staff", jp: "いらっしゃいませ。何かお探しですか？", reading: "いらっしゃいませ。なにかおさがしですか？", romaji: "Irasshaimase. Nanika o-sagashi desu ka?", vi: "Xin chào! Bạn tìm gì vậy?" },
      { role: "you", choices: ["シャツを探しています。", "シャツが好きです。", "シャツを食べます。"], correct: 0, jp: "シャツを探しています。", reading: "しゃつをさがしています。", romaji: "Shatsu o sagashite imasu.", vi: "Tôi đang tìm áo sơ mi." },
      { role: "staff", jp: "サイズはいかがですか？", reading: "さいずはいかがですか？", romaji: "Saizu wa ikaga desu ka?", vi: "Cỡ nào ạ?" },
      { role: "you", choices: ["Mサイズをください。", "Mサイズが来ます。", "Mサイズを読みます。"], correct: 0, jp: "Mサイズをください。", reading: "えむさいずをください。", romaji: "Emu-saizu o kudasai.", vi: "Cho tôi cỡ M." },
      { role: "staff", jp: "こちらはいかがですか？2,800円です。", reading: "こちらはいかがですか？にせんはっぴゃくえんです。", romaji: "Kochira wa ikaga desu ka? Nisen happyaku en desu.", vi: "Cái này thế nào? 2.800 yên." },
      { role: "you", choices: ["じゃ、これをください。", "じゃ、どこですか？", "じゃ、行きます。"], correct: 0, jp: "じゃ、これをください。", reading: "じゃ、これをください。", romaji: "Ja, kore o kudasai.", vi: "Vậy tôi lấy cái này." }
    ]
  },
  {
    id: "phone-call",
    title: "📞 Gọi điện",
    situation: "Bạn gọi điện để đặt lịch hẹn và đồng ý gặp lúc 2 giờ chiều.",
    lines: [
      { role: "you", choices: ["もしもし、田中様はいらっしゃいますか？", "もしもし、田中さんが来ます。", "もしもし、田中さんが好きです。"], correct: 0, jp: "もしもし、田中様はいらっしゃいますか？", reading: "もしもし、たなかさまはいらっしゃいますか？", romaji: "Moshi moshi, Tanaka-sama wa irasshaimasu ka?", vi: "Xin chào, anh/chị Tanaka có ở đó không?" },
      { role: "staff", jp: "少々お待ちください。", reading: "しょうしょうおまちください。", romaji: "Shōshō o-machi kudasai.", vi: "Xin chờ một chút." },
      { role: "tanaka", jp: "はい、田中です。", reading: "はい、たなかです。", romaji: "Hai, Tanaka desu.", vi: "Vâng, tôi là Tanaka." },
      { role: "you", choices: ["来週の月曜日に会えますか？", "来週の月曜日が好きです。", "来週の月曜日を食べます。"], correct: 0, jp: "来週の月曜日に会えますか？", reading: "らいしゅうのげつようびにあえますか？", romaji: "Raishū no getsuyōbi ni aemasu ka?", vi: "Tuần tới vào thứ Hai, chúng ta có thể gặp nhau không?" },
      { role: "tanaka", jp: "午後2時はどうですか？", reading: "ごごにじはどうですか？", romaji: "Gogo niji wa dō desu ka?", vi: "2 giờ chiều thì sao?" },
      { role: "you", choices: ["はい、大丈夫です。", "いいえ、その時間は無理です。", "はい、食べます。"], correct: 0, jp: "はい、大丈夫です。", reading: "はい、だいじょうぶです。", romaji: "Hai, daijōbu desu.", vi: "Vâng, được ạ." }
    ]
  },
  {
    id: "train-station",
    title: "🚆 Tại nhà ga",
    situation: "Bạn hỏi đường đi và nơi mua vé tàu, rồi cảm ơn nhân viên.",
    lines: [
      { role: "you", choices: ["すみません、新宿に行きたいんですが。", "すみません、新宿が好きです。", "すみません、新宿を食べます。"], correct: 0, jp: "すみません、新宿に行きたいんですが。", reading: "すみません、しんじゅくにいきたいんですが。", romaji: "Sumimasen, Shinjuku ni ikitain desu ga.", vi: "Xin lỗi, tôi muốn đi Shinjuku ạ." },
      { role: "staff", jp: "新宿ですね。山手線の2番線に乗ってください。", reading: "しんじゅくですね。やまのてせんのにばんせんにのってください。", romaji: "Shinjuku desu ne. Yamanotesen no nibansen ni notte kudasai.", vi: "Shinjuku nhỉ. Xin hãy lên tàu tuyến Yamanote ở ke số 2." },
      { role: "you", choices: ["切符はどこで買えますか？", "切符はいくらですか？", "切符をなくしました。"], correct: 0, jp: "切符はどこで買えますか？", reading: "きっぷはどこでかえますか？", romaji: "Kippu wa doko de kaemasu ka?", vi: "Tôi có thể mua vé ở đâu ạ?" },
      { role: "staff", jp: "あそこの券売機で買えますよ。", reading: "あそこのけんばいきでかえますよ。", romaji: "Asoko no kenbaiki de kaemasu yo.", vi: "Bạn có thể mua ở máy bán vé đằng kia." },
      { role: "you", choices: ["ありがとうございます。", "電車を食べます。", "わかりません。"], correct: 0, jp: "ありがとうございます。", reading: "ありがとうございます。", romaji: "Arigatō gozaimasu.", vi: "Cảm ơn bạn rất nhiều." }
    ]
  },
  {
    id: "yokohama-shibuya",
    title: "🚂 Yokohama → Shibuya",
    situation: "Tình huống hư cấu: tại ga Yokohama, bạn hỏi cách đi tới Shibuya và số ke tàu.",
    lines: [
      { role: "you", choices: ["すみません、渋谷に行きたいんですが。", "すみません、渋谷が好きです。", "すみません、渋谷に来ました。"], correct: 0, jp: "すみません、渋谷に行きたいんですが。", reading: "すみません、しぶやにいきたいんですが。", romaji: "Sumimasen, Shibuya ni ikitain desu ga.", vi: "Xin lỗi, tôi muốn đi Shibuya ạ.", hint: "すみません、しぶやにいきたいんですが。" },
      { role: "staff", jp: "渋谷ですね。次の電車で行けますよ。", reading: "しぶやですね。つぎのでんしゃでいけますよ。", romaji: "Shibuya desu ne. Tsugi no densha de ikemasu yo.", vi: "Shibuya nhỉ. Bạn đi chuyến tàu tiếp theo là được ạ.", hint: "しぶやですね。つぎのでんしゃでいけますよ。" },
      { role: "you", choices: ["何番線ですか。", "何時ですか。", "いくらですか。"], correct: 0, jp: "何番線ですか。", reading: "なんばんせんですか。", romaji: "Nan-bansen desu ka?", vi: "Là ke số mấy ạ?", hint: "なんばんせんですか。" },
      { role: "staff", jp: "4番線ですよ。あそこです。", reading: "よんばんせんですよ。あそこです。", romaji: "Yon-bansen desu yo. Asoko desu.", vi: "Ke số 4 đấy. Ở đằng kia ạ.", hint: "よんばんせんですよ。あそこです。" },
      { role: "you", choices: ["わかりました。ありがとうございます。", "わかりません。すみません。", "どういたしまして。"], correct: 0, jp: "わかりました。ありがとうございます。", reading: "わかりました。ありがとうございます。", romaji: "Wakarimashita. Arigatō gozaimasu.", vi: "Vâng, tôi hiểu rồi. Cảm ơn ạ.", hint: "わかりました。ありがとうございます。" }
    ]
  },
  {
    id: "hotel",
    title: "🏨 Tại khách sạn",
    situation: "Bạn làm thủ tục nhận phòng (check-in) tại khách sạn.",
    lines: [
      { role: "you", choices: ["チェックインをお願いします。", "チェックアウトをお願いします。", "部屋を掃除してください。"], correct: 0, jp: "チェックインをお願いします。", reading: "ちぇっくいんをおねがいします。", romaji: "Chekkuin o onegaishimasu.", vi: "Cho tôi làm thủ tục nhận phòng ạ." },
      { role: "staff", jp: "はい。お名前をお願いします。", reading: "はい。おなまえをおねがいします。", romaji: "Hai. Onamae o onegaishimasu.", vi: "Vâng, xin cho biết tên của quý khách ạ." },
      { role: "you", choices: ["田中です。予約しています。", "田中です。帰ります。", "田中です。寝ます。"], correct: 0, jp: "田中です。予約しています。", reading: "たなかです。よやくしています。", romaji: "Tanaka desu. Yoyaku shite imasu.", vi: "Tôi là Tanaka. Tôi có đặt trước rồi." },
      { role: "staff", jp: "田中様ですね。お待ちしておりました。こちらの用紙にご記入をお願いします。", reading: "たなかさまですね。おまちしておりました。こちらのようしにごきにゅうをおねがいします。", romaji: "Tanaka-sama desu ne. Omachi shite orimashita. Kochira no yōshi ni gokinyū o onegaishimasu.", vi: "Quý khách Tanaka nhỉ. Chúng tôi đã đợi quý khách. Xin vui lòng điền vào mẫu này ạ." },
      { role: "you", choices: ["はい、書きました。", "はい、読みました。", "はい、食べました。"], correct: 0, jp: "はい、書きました。", reading: "はい、かきました。", romaji: "Hai, kakimashita.", vi: "Vâng, tôi đã viết xong rồi." }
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
    reading: line.reading || "",
    romaji: line.romaji || "",
    vi: line.vi,
    hint: line.hint || "",
    choices: line.choices || null,
    correct: typeof line.correct === "number" ? line.correct : null
  }));
}
const text = (value) => typeof value === "string" ? value.trim() : "";
const rows = (value) => Array.isArray(value) ? value : [];
const keyFor = (value) => text(value).normalize("NFKC").replace(/\s/gu, "");
const JAPANESE = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
const LATIN = /\p{Script=Latin}/u;
const indexedSources = /* @__PURE__ */ new WeakMap();
function makeIndex() {
  const index = /* @__PURE__ */ new Map();
  function add(jp, reading, romaji, vi) {
    const original = splitJapaneseReading(jp);
    const key2 = keyFor(original.text);
    if (!key2 || !JAPANESE.test(key2) || LATIN.test(key2) && !getJapaneseHiragana(original.text, reading, romaji)) return;
    const values = index.get(key2) || [];
    values.push({ reading: text(reading) || original.reading, romaji: text(romaji), vi: text(vi) });
    index.set(key2, values);
  }
  function visit(item) {
    if (!item || typeof item !== "object") return;
    if (Array.isArray(item.entries) || Array.isArray(item.patterns)) {
      rows(item.entries || item.patterns).forEach(visit);
      return;
    }
    add(
      item.word || item.character || item.kanji || item.title || item.pattern,
      item.reading || item.hiragana || rows(item.onReadings).join("・"),
      item.romaji,
      item.meaning || item.vi || item.purpose
    );
    for (const raw of [...rows(item._examples), ...rows(item.examples), item.example, item.example2]) {
      const example = parseExample(raw);
      if (example) add(example.jp, raw.reading || raw.hiragana, example.romaji, example.vi);
    }
    for (const compound of rows(item.compoundsList || item.compounds)) {
      add(compound.compound, compound.reading, compound.romaji, compound.meaning);
    }
    if (item.sentence) add(item.sentence, item.sentenceReading || item.hiragana, item.romaji, item.vi);
  }
  return { index, add, visit };
}
const references = makeIndex();
for (const passage of readingData.passages) references.add(passage.bodyJa, passage.bodyFuri, "", passage.bodyVi);
function indexSource(source) {
  var _a;
  if (!source || typeof source !== "object") return references.index;
  if (indexedSources.has(source)) return indexedSources.get(source);
  const { index, add, visit } = makeIndex();
  for (const bank of [source.vocab, source.kanji, source.grammar, source.grammarGameItems]) rows(bank).forEach(visit);
  for (const lesson of Object.values((_a = source.minna) != null ? _a : {})) {
    for (const bank of [lesson == null ? void 0 : lesson.vocab, lesson == null ? void 0 : lesson.grammar, lesson == null ? void 0 : lesson.grammarItems]) rows(bank).forEach(visit);
  }
  for (const passage of rows(source.reading)) add(passage.bodyJa || passage.text, passage.bodyFuri, "", passage.bodyVi);
  indexedSources.set(source, index);
  return index;
}
function unique(values) {
  const candidates = [...new Set(values.filter(Boolean))];
  return candidates.length === 1 ? candidates[0] : "";
}
function makeJapaneseSupport(jp, source, { reading, romaji, translation, speech = true } = {}) {
  var _a, _b;
  const original = splitJapaneseReading(jp);
  if (!JAPANESE.test(original.text)) return void 0;
  const key2 = keyFor(original.text);
  const indexed = (_b = (_a = references.index.get(key2)) != null ? _a : indexSource(source).get(key2)) != null ? _b : [];
  const hiragana = getJapaneseHiragana(jp, reading, romaji) || unique(indexed.map((entry) => getJapaneseHiragana(original.text, entry.reading, entry.romaji)));
  if (LATIN.test(original.text) && !hiragana) return void 0;
  const vi = translation === false ? "" : text(translation) || unique(indexed.map((entry) => entry.vi));
  const roman = getJapaneseRomaji(hiragana, text(romaji) || unique(indexed.map((entry) => entry.romaji)), original.text);
  const speechText = speech && !/[＿_□]/u.test(original.text) ? original.text : "";
  if (!(hiragana || vi || speechText)) return void 0;
  return { ...hiragana ? { hiragana } : {}, ...roman ? { romaji: roman } : {}, ...vi ? { translation: vi } : {}, ...speechText ? { speechText } : {} };
}
function withRomaji(support, written = support == null ? void 0 : support.speechText) {
  if (!support) return support;
  const romaji = getJapaneseRomaji(support.hiragana, support.romaji, text(written));
  return romaji ? { ...support, romaji } : support;
}
function enrichExistingSupports(value) {
  if (Array.isArray(value)) return value.map(enrichExistingSupports);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([key2, entry]) => [
    key2,
    key2 === "support" || key2.endsWith("Support") ? Array.isArray(entry) ? entry.map((note) => withRomaji(note)) : withRomaji(entry) : enrichExistingSupports(entry)
  ]));
}
function hideAssessedAnswer(question, support) {
  var _a, _b;
  if (!support) return support;
  const answer = (_b = (_a = question.choices) == null ? void 0 : _a[question.correctIndex]) != null ? _b : question.answerLabel;
  if (!text(answer)) return support;
  const safe = { ...support };
  if (keyFor(safe.translation) === keyFor(answer)) delete safe.translation;
  const reading = getJapaneseHiragana(answer);
  if (reading && keyFor(safe.hiragana) === keyFor(reading)) {
    delete safe.hiragana;
    delete safe.romaji;
    delete safe.speechText;
  }
  return Object.keys(safe).length ? safe : void 0;
}
function visibleJapanese(question) {
  var _a;
  if ((_a = question.segments) == null ? void 0 : _a.length) return question.segments.map((segment) => segment.text).join("");
  return [question.prompt, question.cardText, question.context].find((value) => typeof value === "string" && JAPANESE.test(value) && !LATIN.test(splitJapaneseReading(value).text)) || "";
}
function withGodotQuestionSupport(question, source, { presentation, theme } = {}) {
  var _a, _b, _c, _d;
  const variants = (_a = question.variants) == null ? void 0 : _a.map((variant) => withGodotQuestionSupport(variant, source, { presentation, theme }));
  const base = variants ? { ...question, variants } : question;
  if (["sound-pair", "radio"].some((mode) => presentation === mode || theme === mode) || question.dictationWord || question.wordPuzzle) return base;
  if (["memory", "match"].includes(question.kind)) {
    const targetSupport = rows(question.targets).map((target, index) => {
      var _a2, _b2, _c2, _d2, _e, _f;
      const authored2 = (_a2 = question.feedbackItems) == null ? void 0 : _a2.find((item) => keyFor(item.text) === keyFor(target));
      return (_f = (_e = withRomaji((_b2 = question.targetSupport) == null ? void 0 : _b2[index])) != null ? _e : makeJapaneseSupport(target, source, {
        reading: (authored2 == null ? void 0 : authored2.reading) || (authored2 == null ? void 0 : authored2.hiragana),
        romaji: authored2 == null ? void 0 : authored2.romaji,
        translation: (_d2 = question.choices) == null ? void 0 : _d2[(_c2 = question.correctOrder) == null ? void 0 : _c2[index]]
      })) != null ? _f : {};
    });
    return { ...base, targetSupport };
  }
  const visible = question.kind === "stroke" ? question.glyph : visibleJapanese(question);
  const context = visible === question.context;
  const card = visible === question.cardText;
  const authored = (_b = question.feedbackItems) == null ? void 0 : _b.find((item) => keyFor(item.text) === keyFor(visible));
  const answerInput = question.kind === "input";
  const support = hideAssessedAnswer(question, (_d = withRomaji(question.support, ((_c = question.support) == null ? void 0 : _c.speechText) || visible)) != null ? _d : visible && (!question.audioText || !context || question.section !== "listening") ? makeJapaneseSupport(visible, source, {
    reading: (authored == null ? void 0 : authored.reading) || (authored == null ? void 0 : authored.hiragana) || (card ? question.cardReading : !answerInput && !context && !question.segments ? question.reading : void 0),
    romaji: (authored == null ? void 0 : authored.romaji) || (!answerInput && !context && !card && !question.segments ? question.romaji : void 0),
    speech: !question.audioText && !question.segments
  }) : void 0);
  if (!support && !question.support) return base;
  return { ...base, support };
}
const WORD_ITEMS = /* @__PURE__ */ new Set([
  "listening",
  "legacy-bingo",
  "bingo",
  "word-chain",
  "speed-run",
  "true-false",
  "speed",
  "fill-blank",
  "picture",
  "context",
  "sentences",
  "vocab-quiz",
  "kanji-quiz",
  "grammar-quiz",
  "daily-mix",
  "vocab-match",
  "kanji-match",
  "build",
  "speed-type",
  "hangman",
  "speed-memory"
]);
const PARTICLE_MODES = /* @__PURE__ */ new Set(["fill-drop", "quick-pick", "cascade", "sentence-build"]);
const WORD_AUDIO_MODES = /* @__PURE__ */ new Set([
  "true-false",
  "daily-mix",
  "speed",
  "vocab-quiz",
  "kanji-quiz",
  "grammar-quiz",
  "context",
  "sentences",
  "fill-blank"
]);
const DIRECT_MEANING_MODES = /* @__PURE__ */ new Set(["bingo", "true-false", "daily-mix", "vocab-quiz", "kanji-quiz"]);
function maskedReading(sentence, blanked, answer, describe, reading) {
  var _a, _b, _c;
  const placeholder = (_a = blanked == null ? void 0 : blanked.match(/＿+/u)) == null ? void 0 : _a[0];
  if (!sentence || !placeholder || !answer || sentence.replace(answer, placeholder) !== blanked) return void 0;
  const full = (_b = describe(sentence, { speech: false })) == null ? void 0 : _b.hiragana;
  const target = (_c = describe(answer, { reading, speech: false })) == null ? void 0 : _c.hiragana;
  if (!full || !target || full.split(target).length !== 2) return void 0;
  return full.replace(target, placeholder);
}
function withGodotGameplaySupport(mode, config, source) {
  const describe = (value, options) => makeJapaneseSupport(value, source, options);
  const assign = (row, support, field = "support") => {
    if (!support) return row;
    if (!row[field]) return { ...row, [field]: support };
    if (field === "answerSupport" && (!row[field].speechText || keyFor(row[field].speechText) === keyFor(support.speechText))) {
      return { ...row, [field]: { ...support, ...row[field] } };
    }
    return row;
  };
  const word = (row, options = {}) => assign(row, describe(row.word || row.dict, {
    reading: row.reading,
    romaji: row.romaji,
    translation: row.meaning,
    speech: !WORD_AUDIO_MODES.has(mode) && !mode.startsWith("conjugation-"),
    ...options
  }));
  const answerWord = (row) => assign(row, describe(row.word || row.dict, {
    reading: row.reading,
    romaji: row.romaji,
    translation: row.meaning
  }), "answerSupport");
  const example = (row) => {
    const options = { reading: row.hiragana, romaji: row.romaji, translation: row.vi };
    const reviewed = assign(row, describe(row.jp || row.q, options), "answerSupport");
    return assign(reviewed, describe(row.jp || row.q, { ...options, speech: false }));
  };
  function hideDirectAnswers(row, support) {
    var _a, _b, _c;
    if (!support) return void 0;
    const label = (_c = (_b = row.choices || row.options) == null ? void 0 : _b[(_a = row.correctIndex) != null ? _a : row.correct_index]) != null ? _c : row.answer;
    const answer = keyFor(label);
    if (!answer) return support;
    const safe = { ...support };
    if (keyFor(safe.translation) === answer) delete safe.translation;
    if (keyFor(safe.hiragana) === keyFor(getJapaneseHiragana(label) || label)) {
      delete safe.hiragana;
      delete safe.romaji;
      delete safe.speechText;
    }
    return Object.keys(safe).length ? safe : void 0;
  }
  function round(row) {
    var _a, _b, _c, _d;
    if (mode === "anime-quotes") {
      const { audio_text: jp, answerReading: reading, answerRomaji: romaji, answerTranslation: translation } = row;
      const review = assign(row, describe(jp, { reading, romaji, translation }), "answerSupport");
      return assign(review, describe(jp, { reading, romaji, translation: false }));
    }
    if (row.blanks) return { ...row, blanks: row.blanks.map(round) };
    const answer = (_d = (_c = (_b = row.choices || row.options) == null ? void 0 : _b[(_a = row.correctIndex) != null ? _a : row.correct_index]) != null ? _c : row.answerLabel) != null ? _d : row.answer;
    const spoken = row.audio_text || row.speechText;
    const prompt = row.prompt || row.word || row.sentence;
    if (mode === "numbers") {
      const metadata = NUMBER_DRILL_CATEGORIES.flatMap((category) => category.items).find((item) => item.jp === spoken);
      if (metadata) {
        const roman = metadata.romaji.toLowerCase().replace(/[āīūēō]/gu, (vowel) => ({ ā: "aa", ī: "ii", ū: "uu", ē: "ee", ō: "ou" })[vowel]);
        const parts2 = roman.split(/\s+/u).map((part) => romajiToHiragana(part));
        return assign(row, withRomaji({ ...parts2.every(Boolean) ? { hiragana: parts2.join(" ") } : {}, translation: metadata.vi, speechText: metadata.jp }), "answerSupport");
      }
    }
    let completed = row.answer_audio || row.full || row.sentence || row.word || row.dict || spoken || prompt;
    if (typeof completed === "string" && /[＿_□]/u.test(completed) && typeof answer === "string") {
      completed = completed.replace(/[＿_□]+/u, JAPANESE.test(answer) && !LATIN.test(answer) ? answer : (match) => match);
    }
    if (!JAPANESE.test(text(completed)) && JAPANESE.test(text(answer))) completed = answer;
    const sameTarget = keyFor(completed) === keyFor(row.word || row.dict || row.sentence || prompt || spoken);
    const exactWord = [row.word, row.dict].some((value) => keyFor(value) === keyFor(completed));
    const readingMode = ["reading", "on-kun", "okurigana", "look-alike", "stroke-count", "synonym-quiz", "mind-missing-piece"].includes(mode);
    const explicitReading = row.hiragana || row.sentenceReading || (exactWord || readingMode ? row.reading : void 0);
    const explained = text(row.explanation).match(/^([^—]+?)[（(]([ぁ-ゖァ-ヺー\s]+)[）)]\s*[—−-]\s*(.+)$/u);
    const exactExplanation = explained && keyFor(explained[1]) === keyFor(completed);
    const reviewed = assign(row, describe(completed, {
      reading: (sameTarget ? explicitReading : row.answerReading) || (exactExplanation ? explained[2] : ""),
      romaji: sameTarget ? row.romaji : row.answerRomaji,
      translation: (sameTarget ? row.translation || row.meaning || row.vi : row.answerTranslation) || (exactExplanation ? explained[3] : "")
    }), "answerSupport");
    if (row.kind === "order" || [
      "comprehension",
      "drills",
      "numbers",
      "daily-listening",
      "mind-audio-memory",
      "reading",
      "okurigana"
    ].includes(mode)) return reviewed;
    return assign(reviewed, hideDirectAnswers(row, describe(prompt, {
      reading: exactWord || readingMode ? explicitReading : row.hiragana || row.sentenceReading,
      translation: mode === "grammar-true-false" ? false : row.translation || row.meaning,
      speech: !row.audio_text && !row.speechText
    })));
  }
  const result = { ...config };
  if (config.rounds) result.rounds = config.rounds.map(round);
  if (config.round_pool) result.round_pool = config.round_pool.map(round);
  if (config.cards) result.cards = config.cards.map((row) => {
    var _a, _b, _c, _d;
    if (row.kind === "grammar" && ((_b = (_a = row.back) == null ? void 0 : _a.example) == null ? void 0 : _b.jp)) {
      const sample = row.back.example;
      const notes = describe(sample.jp, { reading: sample.hiragana || sample.reading, romaji: sample.romaji, translation: sample.vi });
      return assign(row, notes, "answerSupport");
    }
    const jp = [row.word, row.front, row.speak].find((value) => {
      var _a2;
      return JAPANESE.test(text(value)) && (!LATIN.test(text(value)) || row.kind === "vocab" && ((_a2 = row.back) == null ? void 0 : _a2.reading));
    });
    const options = {
      reading: mode === "context-cards" ? void 0 : ((_c = row.back) == null ? void 0 : _c.reading) || row.backSubtitle || row.reading,
      translation: ((_d = row.back) == null ? void 0 : _d.meaning) || row.meaning || (typeof row.back === "string" && !JAPANESE.test(row.back) ? row.back : "")
    };
    const reviewed = assign(row, describe(jp, options), "answerSupport");
    if (["audio-first-cards", "reverse-cards"].includes(mode)) return reviewed;
    return assign(reviewed, describe(jp, { ...options, translation: false, speech: false }));
  });
  if (config.categories && ["numbers", "word-relay"].includes(mode)) result.categories = config.categories.map((category) => ({
    ...category,
    ...category.rounds ? { rounds: category.rounds.map(round) } : {},
    ...category.items ? { items: category.items.map(answerWord) } : {}
  }));
  if (config.words && mode === "vocab-ninja") result.words = config.words.map(answerWord);
  if (config.questions && PARTICLE_MODES.has(mode)) {
    result.questions = config.questions.map((row) => {
      var _a, _b;
      const completed = (_a = row.sentence) == null ? void 0 : _a.replace(/[＿_□]+/u, row.answer);
      const reading = (_b = row.blankReading) == null ? void 0 : _b.replace(/[＿_□]+/u, row.answer);
      const reviewed = assign(row, describe(completed, { reading, translation: row.vi }), "answerSupport");
      return assign(reviewed, describe(row.sentence, { reading: row.blankReading, translation: row.vi, speech: false }));
    });
  } else if (config.questions) {
    result.questions = config.questions.map((row) => {
      const prompt = row.prompt || row.word;
      const base = assign(row, hideDirectAnswers(row, describe(prompt, {
        reading: prompt === row.word ? row.reading : void 0,
        translation: prompt === row.word ? row.meaning : void 0,
        speech: !(row.speechText || row.word)
      })));
      const reviewed = round(base);
      return mode === "detective-board" ? assign(reviewed, describe(row.example), "sentenceSupport") : reviewed;
    });
  }
  if (config.question_pool) result.question_pool = config.question_pool.map(round);
  if (config.items && WORD_ITEMS.has(mode)) {
    const directMeaning = DIRECT_MEANING_MODES.has(mode) || mode === "fill-blank" && config.fillBlankFallback || mode === "grammar-quiz" && !config.grammarSentenceMode;
    result.items = config.items.map((row) => {
      var _a;
      if (mode === "listening") return answerWord(row);
      const item = word(answerWord(row), { translation: directMeaning || ["vocab-match", "kanji-match"].includes(mode) ? false : row.meaning });
      if (mode === "build") {
        const sentence2 = row.sentence;
        return assign(row, describe(sentence2, { translation: row.exMeaning }), "answerSupport");
      }
      const sentence = row.sentence || ((_a = parseExample(row.example)) == null ? void 0 : _a.jp);
      if (mode === "sentences" || mode === "context") {
        const repeatsWord = mode === "sentences" && keyFor(sentence) === keyFor(row.word);
        const reviewed = assign({ ...item, answerSupport: void 0 }, describe(sentence), "answerSupport");
        return assign(reviewed, describe(sentence, { translation: repeatsWord ? false : void 0, speech: false }), "sentenceSupport");
      }
      if (mode !== "fill-blank" || config.fillBlankFallback) return item;
      const reading = maskedReading(sentence, row.blanked, row.word, describe, row.reading);
      return assign(item, describe(row.blanked, { reading, translation: false, speech: false }), "blankSupport");
    });
    if (config.recognition) result.recognition = { ...config.recognition, items: result.items };
  }
  if (mode.startsWith("conjugation-") && config.entries) result.entries = config.entries.map((row) => {
    var _a;
    return {
      ...word(answerWord(row)),
      variants: (_a = row.variants) == null ? void 0 : _a.map((variant) => assign(variant, describe(variant.answer), "answerSupport"))
    };
  });
  if (mode === "cloze-passage" && config.passages) result.passages = config.passages.map((row) => {
    var _a;
    return assign(row, describe(
      (_a = row.text) == null ? void 0 : _a.replace(/\{\d+\}/gu, "＿＿"),
      { reading: row.blankReading, translation: row.vi, speech: false }
    ));
  });
  if (mode === "category-sort" && config.sortPools) result.sortPools = Object.fromEntries(
    Object.entries(config.sortPools).map(([kind, categories]) => [kind, categories.map((category) => ({
      ...category,
      words: category.words.map(answerWord)
    }))])
  );
  if (mode === "compound-word" && config.compounds) result.compounds = config.compounds.map((row) => assign(row, describe(row.compound, { reading: row.reading, translation: row.meaning }), "answerSupport"));
  if (mode === "word-family") {
    if (config.vocab) result.vocab = config.vocab.map(answerWord);
    if (config.families) result.families = config.families.map((family) => ({
      ...family,
      words: family.words.map(answerWord)
    }));
  }
  if (mode === "minimal-pair" && config.pairs) result.pairs = config.pairs.map((row) => ({
    ...row,
    aSupport: describe(row.a, { reading: row.readingA, translation: row.meaningA }),
    bSupport: describe(row.b, { reading: row.readingB, translation: row.meaningB })
  }));
  if (config.grammarCandidates) result.grammarCandidates = config.grammarCandidates.map((row) => ({ ...row, examples: row.examples.map(example) }));
  if (config.passage) result.passage = assign(config.passage, describe(config.passage.text, {
    reading: config.passage.bodyFuri,
    translation: config.passage.bodyVi
  }));
  if (config.scenes && mode === "scenarios") result.scenes = config.scenes.map((row) => ({
    ...row,
    questions: row.questions.map(round),
    branches: Object.fromEntries(Object.entries(row.branches).map(([branch, questions]) => [branch, questions.map(round)]))
  }));
  if (mode === "family" && config.families) result.families = config.families.map((row) => ({ ...row, rounds: row.rounds.map(round) }));
  return enrichExistingSupports(result);
}
const godotLearningSupport = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  makeJapaneseSupport,
  withGodotGameplaySupport,
  withGodotQuestionSupport
}, Symbol.toStringTag, { value: "Module" }));
const clean = (value) => typeof value === "string" ? value.trim() : "";
const key = (value) => clean(value).normalize("NFKC").replace(/\s/gu, "");
function resolveGodotSpeechText(value, source, metadata = {}) {
  var _a;
  const text2 = clean(value);
  return getJapaneseHiragana(text2, metadata.reading || metadata.hiragana, metadata.romaji) || ((_a = makeJapaneseSupport(text2, source)) == null ? void 0 : _a.hiragana) || text2;
}
function resolveGodotQuestionAudio(question, source) {
  const audio = clean(question.audioText);
  const notes = question.feedbackItems || [];
  const exact = notes.find((note) => key(note.text) === key(audio));
  if (exact) return resolveGodotSpeechText(audio, source, exact);
  if (notes.length && key(notes.map((note) => note.text).join("")) === key(audio)) {
    return notes.map((note) => resolveGodotSpeechText(note.text, source, note)).join("\n");
  }
  const metadata = key(audio) === key(question.cardText) ? { reading: question.cardReading } : key(audio) === key(question.prompt) ? question : { reading: question.audioReading };
  return resolveGodotSpeechText(audio, source, metadata);
}
const AUDIO_FIELDS = /* @__PURE__ */ new Set(["speechText", "audio_text", "answer_audio", "speak"]);
function rowMetadata(row, value) {
  var _a, _b;
  const target = key(value);
  const matchingSupport = [row.support, row.answerSupport, row.sentenceSupport].find((support) => (support == null ? void 0 : support.hiragana) && key(support.speechText) === target);
  if (matchingSupport) return matchingSupport;
  const word = [row.word, row.dict, row.front, row.prompt].some((text2) => text2 && key(text2) === target);
  if (word) return { reading: row.reading || ((_a = row.back) == null ? void 0 : _a.reading) || row.backSubtitle || row.subtitle, romaji: row.romaji || ((_b = row.back) == null ? void 0 : _b.romaji) };
  if ([row.jp, row.sentence, row.full].some((text2) => text2 && key(text2) === target)) {
    return { reading: row.hiragana || row.sentenceReading || (!row.word && row.jp === value ? row.reading : void 0), romaji: row.romaji };
  }
  if (row.hiragana && row.speechText === value) return row;
  return {};
}
function prepareGodotGameplaySpeech(config, source) {
  const readings = /* @__PURE__ */ new Map();
  const resolved = /* @__PURE__ */ new Map();
  const resolve = (text2, metadata = {}) => {
    const cacheKey = JSON.stringify([text2, metadata.reading || metadata.hiragana, metadata.romaji]);
    if (!resolved.has(cacheKey)) resolved.set(cacheKey, resolveGodotSpeechText(text2, source, metadata));
    return resolved.get(cacheKey);
  };
  const add = (text2, reading) => {
    if (!text2 || !reading || key(text2) === key(reading)) return;
    const candidates = readings.get(key(text2)) || /* @__PURE__ */ new Set();
    candidates.add(reading);
    readings.set(key(text2), candidates);
  };
  const visit = (value) => {
    if (!value || typeof value !== "object") return value;
    if (Array.isArray(value)) return value.map(visit);
    const spoken = {};
    for (const field of ["word", "dict", "front", "jp", "sentence", "full", ...AUDIO_FIELDS]) {
      if (typeof value[field] !== "string") continue;
      spoken[field] = resolve(value[field], rowMetadata(value, value[field]));
      add(value[field], spoken[field]);
    }
    return { ...Object.fromEntries(Object.entries(value).map(([field, child]) => [
      field,
      AUDIO_FIELDS.has(field) && typeof child === "string" ? spoken[field] : visit(child)
    ])), ...typeof value.word === "string" ? { wordSpeech: spoken.word } : {} };
  };
  const aligned = visit(config);
  return { config: aligned, resolve: (text2) => {
    const candidates = readings.get(key(text2));
    return (candidates == null ? void 0 : candidates.size) === 1 ? [...candidates][0] : resolve(text2);
  } };
}
async function downloadParts(url, sizes, options, advance) {
  const type = url.endsWith(".wasm") ? "application/wasm" : "application/octet-stream";
  const tasks = sizes.map(async (size, index2) => {
    var _a;
    const part = url.replace(/\.(wasm|pck)$/, `.part${index2}.$1`);
    let reported = 0;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response2 = await fetch(part, options);
        if (!response2.ok) throw Error(`HTTP ${response2.status}`);
        const bytes = new Uint8Array(size);
        const reader = (_a = response2.body) == null ? void 0 : _a.getReader();
        let offset = 0;
        while (reader) {
          const { value, done } = await reader.read();
          if (done) break;
          if (offset + value.length > size) {
            await reader.cancel();
            throw Error("Oversized game resource");
          }
          bytes.set(value, offset);
          offset += value.length;
          advance(Math.max(0, offset - reported));
          reported = Math.max(offset, reported);
        }
        if (offset !== size) throw Error("Incomplete game resource");
        return bytes;
      } catch (error) {
        if (options.signal.aborted || attempt || !navigator.onLine) throw error;
      }
    }
  });
  let index = 0;
  const complete = Promise.all(tasks);
  const stream = new ReadableStream({
    async pull(controller) {
      controller.enqueue(await tasks[index++]);
      if (index === tasks.length) controller.close();
    }
  });
  const response = new Response(stream, { headers: { "Content-Type": type } });
  const result = type === "application/wasm" && WebAssembly.compileStreaming ? WebAssembly.compileStreaming(response) : response.arrayBuffer().then((bytes) => type === "application/wasm" ? WebAssembly.compile(bytes) : bytes);
  return (await Promise.all([result, complete]))[0];
}
const parts = JSON.parse('{"index.wasm":[6362834,6362834,6362835,6362834,6362834,6362835],"index.pck":[2028976,2028976,2028976]}');
const directory = "game/learning/3aa1167b763e6c4d";
const resources = /* @__PURE__ */ new Map();
let expiry;
function acquire(name, notify, speculative = false) {
  const url = new URL(`${directory}/${name}`, document.baseURI).href;
  let entry = resources.get(url);
  if (!entry) {
    let advance = function(bytes) {
      clearTimeout(timer);
      timer = setTimeout(() => controller.abort(), 6e4);
      entry.loaded += bytes;
      for (const listener of entry.listeners) listener(entry.loaded);
    };
    entry = { loaded: 0, listeners: /* @__PURE__ */ new Set() };
    resources.set(url, entry);
    const controller = new AbortController();
    entry.abort = () => controller.abort();
    let timer;
    advance(0);
    const options = { credentials: "omit", redirect: "error", signal: controller.signal, priority: speculative ? "low" : "auto" };
    const full = (report = advance) => fetch(url, options).then(async (response) => {
      if (!response.ok) throw new Error(`Godot ${name}: HTTP ${response.status}`);
      const wasm = name === "index.wasm";
      if (response.body && typeof TransformStream !== "undefined") {
        const body = response.body.pipeThrough(new TransformStream({
          transform(chunk, output) {
            report(chunk.byteLength);
            output.enqueue(chunk);
          }
        }));
        const measured = new Response(body, { headers: { "Content-Type": wasm ? "application/wasm" : "application/octet-stream" } });
        if (wasm && WebAssembly.compileStreaming) return WebAssembly.compileStreaming(measured);
        response = measured;
      }
      const bytes = await response.arrayBuffer();
      if (bytes.byteLength > entry.loaded) advance(bytes.byteLength - entry.loaded);
      return wasm ? WebAssembly.compile(bytes) : bytes;
    });
    async function load() {
      if (!parts[name] || typeof ReadableStream === "undefined") return full();
      const batch = new AbortController();
      const cancel = () => batch.abort();
      controller.signal.addEventListener("abort", cancel, { once: true });
      try {
        return await downloadParts(url, parts[name], { ...options, signal: batch.signal }, advance);
      } catch (error) {
        cancel();
        if (controller.signal.aborted || !navigator.onLine) throw error;
        const highWater = entry.loaded;
        let received = 0;
        return full((bytes) => {
          received += bytes;
          advance(Math.max(0, received - Math.max(highWater, entry.loaded)));
        });
      } finally {
        controller.signal.removeEventListener("abort", cancel);
      }
    }
    entry.promise = load().catch((error) => {
      if (resources.get(url) === entry) resources.delete(url);
      throw error;
    }).finally(() => {
      clearTimeout(timer);
      entry.listeners.clear();
      entry.done = true;
    });
  }
  if (notify) {
    notify(entry.loaded);
    if (!entry.done) entry.listeners.add(notify);
  }
  clearTimeout(expiry);
  expiry = setTimeout(() => resources.clear(), 18e4);
  return entry.promise;
}
function loadGameAssets(group, onBytes) {
  const names = ["index.wasm", "index.pck"];
  if (group === "play" || group === "study") names.push(`index.${group}.pck`);
  const sizes = names.map(() => 0);
  return Promise.all(names.map((name, index) => acquire(name, (bytes) => {
    sizes[index] = bytes;
    onBytes(sizes.reduce((sum, size) => sum + size, 0));
  })));
}
function getLearningFrameUrl() {
  window.n4LoadGameAssets = loadGameAssets;
  return new URL(`${directory}/index.html`, document.baseURI);
}
function retryPendingGameAssets() {
  for (const [url, entry] of resources) {
    if (entry.done) continue;
    resources.delete(url);
    entry.abort();
  }
}
function warmLearningEngine() {
  const network = navigator.connection;
  if (!navigator.onLine || (network == null ? void 0 : network.saveData) || /2g|3g/.test(network == null ? void 0 : network.effectiveType) || (network == null ? void 0 : network.type) === "cellular" || navigator.deviceMemory <= 2) return;
  const timer = setTimeout(() => {
    if (document.visibilityState !== "visible") return;
    acquire("index.wasm", null, true).catch(() => {
    });
  }, 120);
  return () => clearTimeout(timer);
}
const GAME_BOOT_TIMEOUT = 9e4;
function PlayerFullscreen() {
  const [active, setActive] = reactExports.useState(false);
  const [failed, setFailed] = reactExports.useState(false);
  const owned = reactExports.useRef(false);
  reactExports.useEffect(() => {
    const sync = () => {
      if (!document.fullscreenElement) owned.current = false;
      setActive(owned.current);
    };
    document.addEventListener("fullscreenchange", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      if (owned.current && document.fullscreenElement === document.documentElement) {
        document.exitFullscreen().catch(() => {
        });
      }
    };
  }, []);
  if (!document.documentElement.requestFullscreen || document.fullscreenEnabled === false) return null;
  async function toggle(event) {
    const button = event.currentTarget;
    const dialog = button.closest("dialog");
    try {
      if (active) return await document.exitFullscreen();
      if (document.fullscreenElement) return;
      await document.documentElement.requestFullscreen();
      if (!button.isConnected || !(dialog == null ? void 0 : dialog.open)) {
        await document.exitFullscreen();
        return;
      }
      owned.current = true;
      setActive(true);
      dialog.close();
      dialog.showModal();
      button.focus({ preventScroll: true });
    } catch (e) {
      setFailed(true);
    }
  }
  const label = active ? "Thoát toàn màn hình" : "Toàn màn hình";
  return failed ? /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Không mở được toàn màn hình" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "portal-expand", title: label, "aria-label": label, "aria-pressed": active, onClick: toggle, children: active ? "↙" : "⛶" });
}
function usePlayerDialog(dialog, active, onRequestClose) {
  const closeRequest = reactExports.useRef(onRequestClose);
  closeRequest.current = onRequestClose;
  reactExports.useLayoutEffect(() => {
    if (!active) return;
    const element = dialog.current;
    let mounted = true;
    element.showModal();
    element.focus({ preventScroll: true });
    const nativeClose = () => {
      var _a;
      if (mounted && !element.open) (_a = closeRequest.current) == null ? void 0 : _a.call(closeRequest);
    };
    const navigateBack = () => {
      var _a;
      return (_a = closeRequest.current) == null ? void 0 : _a.call(closeRequest);
    };
    element.addEventListener("close", nativeClose);
    window.addEventListener("popstate", navigateBack);
    return () => {
      mounted = false;
      element.removeEventListener("close", nativeClose);
      window.removeEventListener("popstate", navigateBack);
      if (element.open) element.close();
    };
  }, [active, dialog]);
}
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
function readEngineProgress(data) {
  if ((data == null ? void 0 : data.type) !== "n4-engine:progress" || !Number.isFinite(data.loaded) || data.loaded < 0 || !Number.isFinite(data.total) || data.total < 0) return null;
  return { loaded: data.loaded, total: data.total > 0 ? Math.max(data.loaded, data.total) : 0 };
}
function GamePlayerLoading({ children, progress, onRetry }) {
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
    progress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-godot-learning__download", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("progress", { "aria-label": "Tiến trình tải trò chơi", max: progress.total || void 0, value: progress.total ? progress.loaded : void 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: progress.total && progress.loaded >= progress.total ? "Đã tải xong. Đang khởi động…" : `${(progress.loaded / 1048576).toFixed(1)} MB${progress.total ? ` / ${(progress.total / 1048576).toFixed(1)} MB · ${Math.floor(progress.loaded / progress.total * 100)}%` : " đã tải"}` })
    ] }),
    slow && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Lần mở đầu có thể lâu hơn. Bạn có thể đóng và quay lại bất cứ lúc nào." }),
    slow && onRetry && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "n4-btn n4-btn-ghost", type: "button", onClick: onRetry, children: "Tải lại trò chơi" })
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
  GamePlayerLoading as G,
  N5_TRAINER_MODES as N,
  PlayerFullscreen as P,
  isN5StudyActivityAvailable as a,
  getN5PracticeOptions as b,
  NUMBER_DRILL_CATEGORIES as c,
  getDialoguePracticeLevel as d,
  getScenarioItems as e,
  retryPendingGameAssets as f,
  getN5PracticeSource as g,
  usePlayerDialog as h,
  isN5TrainerModeAvailable as i,
  getLearningFrameUrl as j,
  GamePlayerNotice as k,
  GAME_BOOT_TIMEOUT as l,
  makeJapaneseSupport as m,
  readEngineProgress as n,
  isN5PracticeGameAvailable as o,
  prepareGodotGameplaySpeech as p,
  withGodotQuestionSupport as q,
  readingData as r,
  resolveGodotQuestionAudio as s,
  passagesN4 as t,
  useGamePlayerFocus as u,
  godotLearningSupport as v,
  warmLearningEngine as w
};
