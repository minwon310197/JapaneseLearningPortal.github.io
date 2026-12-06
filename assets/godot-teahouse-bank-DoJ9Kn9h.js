const TEAHOUSE_PRACTICE_MODELS = [
  ["before-bed", "寝る___、歯を磨きます。", "Trước khi ngủ, tôi đánh răng.", "前に", ["あとで", "ながら", "たびに", "までに"], "Động từ thể từ điển + 前に: trước khi làm gì."],
  ["after-meal", "ご飯を食べた___、薬を飲みます。", "Sau khi ăn cơm, tôi uống thuốc.", "あとで", ["前に", "ながら", "ために", "つもりで"], "Thể た + あとで: sau khi hoàn thành một việc."],
  ["experience", "日本へ行った___があります。", "Tôi đã từng đến Nhật.", "こと", ["つもり", "ため", "よう", "はず"], "Thể た + ことがあります diễn tả trải nghiệm."],
  ["intention", "来年、日本へ留学する___です。", "Tôi dự định sang Nhật du học vào năm sau.", "つもり", ["こと", "まま", "あと", "ところで"], "Thể từ điển + つもりです diễn tả dự định của người nói."],
  ["permission", "ここで写真を撮って___です。", "Bạn được phép chụp ảnh ở đây.", "もいい", ["はいけない", "ほうがいい", "ことがある", "つもり"], "Thể て + もいいです dùng để cho phép."],
  ["prohibition", "ここでたばこを吸って___。", "Bạn không được hút thuốc ở đây.", "はいけません", ["もいいです", "みます", "あります", "おきます"], "Thể て + はいけません diễn tả điều bị cấm."],
  ["obligation", "明日までに宿題を出さ___なりません。", "Tôi phải nộp bài tập trước ngày mai.", "なければ", ["なくても", "ないで", "ないとき", "ないのに"], "Bỏ い của thể ない, thêm ければなりません để nói nghĩa vụ."],
  ["no-need", "今日は学校へ来___いいです。", "Hôm nay bạn không cần đến trường.", "なくても", ["なければ", "ないで", "ないのに", "ないから"], "Thể なくてもいいです diễn tả không cần làm gì."],
  ["try", "この靴を履いて___です。", "Tôi muốn thử đi đôi giày này.", "みたい", ["おきたい", "しまいたい", "いきたい", "ありたい"], "Thể て + みます diễn tả làm thử để biết kết quả."],
  ["preparation", "旅行の前に、ホテルを予約して___。", "Trước chuyến đi, tôi sẽ đặt trước khách sạn để chuẩn bị.", "おきます", ["あります", "きます", "います", "もいいです"], "Thể て + おきます diễn tả làm trước để chuẩn bị."],
  ["regret", "大切な財布をなくして___。", "Tôi lỡ làm mất chiếc ví quan trọng rồi.", "しまいました", ["おきました", "ありました", "みました", "あげました"], "Thể て + しまいました có thể diễn tả sự tiếc nuối."],
  ["simultaneous", "音楽を聞き___、料理をします。", "Tôi vừa nghe nhạc vừa nấu ăn.", "ながら", ["たら", "までに", "ために", "ことに"], "Bỏ ます của động từ, thêm ながら để nói hai việc cùng lúc."],
  ["appearance", "空が暗いです。雨が降り___です。", "Trời tối sầm. Có vẻ trời sắp mưa.", "そう", ["たい", "ながら", "すぎ", "やすい"], "Bỏ ます + そうです diễn tả dấu hiệu sắp xảy ra."],
  ["hearsay", "天気予報によると、明日は雨が降る___です。", "Theo dự báo thời tiết, nghe nói ngày mai trời sẽ mưa.", "そう", ["ため", "ながら", "すぎ", "やすい"], "Thể thông thường + そうです dùng để truyền đạt thông tin nghe được."],
  ["purpose", "留学する___、お金を貯めています。", "Tôi đang tiết kiệm tiền để đi du học.", "ために", ["ばかりに", "つもりに", "ところに", "ままに"], "Động từ thể từ điển + ために diễn tả mục đích có chủ ý."],
  ["change", "毎日練習して、日本語が話せる___なりました。", "Sau khi luyện tập mỗi ngày, tôi đã có thể nói tiếng Nhật.", "ように", ["ために", "ことを", "つもりに", "ところに"], "Thể khả năng + ようになりました diễn tả khả năng mới đạt được."],
  ["habit", "健康のために、毎日歩く___しています。", "Vì sức khỏe, tôi cố gắng duy trì việc đi bộ hằng ngày.", "ように", ["ために", "つもりに", "ところに", "ままに"], "Thể từ điển + ようにしています diễn tả điều cố gắng duy trì."],
  ["too-much", "昨日は食べ___ので、おなかが痛いです。", "Hôm qua tôi ăn quá nhiều nên bị đau bụng.", "すぎた", ["ながら", "たがる", "やすい", "にくい"], "Bỏ ます + すぎます diễn tả làm quá mức."],
  ["easy", "このペンは軽くて、書き___です。", "Chiếc bút này nhẹ và dễ viết.", "やすい", ["にくい", "すぎる", "たがる", "ながら"], "Bỏ ます + やすいです: dễ thực hiện hành động."],
  ["difficult", "この漢字は複雑で、覚え___です。", "Chữ Kanji này phức tạp và khó nhớ.", "にくい", ["やすい", "すぎる", "たがる", "ながら"], "Bỏ ます + にくいです: khó thực hiện hành động."],
  ["advice", "熱がありますから、早く寝た___です。", "Vì bạn bị sốt, bạn nên đi ngủ sớm.", "ほうがいい", ["つもり", "ため", "まま", "よう"], "Thể た + ほうがいいです dùng để đưa ra lời khuyên."],
  ["just-done", "昼ご飯を食べた___なので、まだおなかがすいていません。", "Tôi vừa mới ăn trưa nên vẫn chưa đói.", "ばかり", ["つもり", "ながら", "ために", "ように"], "Thể た + ばかりです diễn tả việc vừa mới xảy ra theo cảm nhận."],
  ["decision", "来月から日本語を勉強する___しました。", "Tôi đã quyết định học tiếng Nhật từ tháng sau.", "ことに", ["ようを", "つもりを", "ところを", "ままを"], "Thể từ điển + ことにしました diễn tả quyết định của bản thân."],
  ["whether", "田中さんが来る___、まだわかりません。", "Tôi vẫn chưa biết anh Tanaka có đến hay không.", "かどうか", ["ために", "つもりで", "ように", "ながら"], "Mệnh đề thông thường + かどうか: có hay không."]
].map(([id, sentence, translation, answer, wrongs, hint]) => ({ id, sentence, translation, answer, wrongs, hint }));
export {
  TEAHOUSE_PRACTICE_MODELS as T
};
