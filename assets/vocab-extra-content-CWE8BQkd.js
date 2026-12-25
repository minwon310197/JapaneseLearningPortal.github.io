const t=a=>a.trim().split(/\s+/u),b=[{id:"food",labelVi:"🍱 Ẩm thực",words:t(`
    食事 料理 材料 味 ご飯 ごはん パン 麺 卵 たまご 肉 牛肉 豚肉 鶏肉 魚 野菜 果物 りんご みかん バナナ お菓子 砂糖 塩
    醤油 味噌 お茶 牛乳 ジュース お酒 ビール 弁当 お弁当 ケーキ チョコレート カレー ラーメン 漬物 水 お湯 コーヒー
    バター ジャム サラダ スープ 味噌汁 おにぎり 定食 丼 刺身 焼き鳥 飲み物 食べ物 天ぷら すし 寿司 うどん そば
    アイスクリーム サンドイッチ 朝ご飯 昼ご飯 晩ご飯 紅茶 お米 米`)},{id:"transport",labelVi:"🚃 Giao thông",words:t(`
    電車 地下鉄 新幹線 バス タクシー 飛行機 船 自転車 オートバイ バイク 車 自動車 駅 空港 道 信号 信号機 切符 運転
    事故 交通事故 渋滞 乗客 交通 駐車場 運賃 急行 各駅停車 特急 ホーム 改札口 線路 踏切 乗り場 到着 出発 乗り換え
    片道 往復 定期券 停留所 横断歩道 歩道 車道 通勤 通学`)},{id:"school",labelVi:"🏫 Trường học",words:t(`
    学校 小学校 中学校 高校 大学 大学院 専門学校 教室 図書館 授業 試験 問題 答え 宿題 文法 文字 研究 発表 レポート
    テスト 成績 教科書 黒板 消しゴム 科目 受験票 合格発表 点数 満点 発音 聞き取り 読解 文型 練習問題 復習 予習
    留学 卒業 入学 勉強 先生 学生 生徒 辞書 ノート 鉛筆 漢字 作文`)},{id:"work",labelVi:"💼 Công việc",words:t(`
    仕事 会社 会議 会議室 アルバイト 社長 部長 社員 給料 給料日 残業 出張 転勤 製品 予算 広告 資料 売上 利益 名刺
    ボーナス 事務所 工場 報告 計画 技術 担当者 レポート 発表 研究 部下 就職 面接 事務`)},{id:"body-health",labelVi:"🏥 Cơ thể & sức khỏe",words:t(`
    体 頭 顔 目 耳 口 鼻 歯 首 肩 腕 手 指 背中 お腹 腰 足 膝 髪 背 のど 肌 骨 声 息 涙 汗 血 病気 風邪 熱 怪我 咳
    頭痛 薬 病院 医者 歯医者 看護師 健康 注射 診察 手術 保険証 体温 入院 退院`)},{id:"home",labelVi:"🏠 Nhà cửa",words:t(`
    家 アパート マンション 部屋 台所 お風呂 トイレ 玄関 階段 屋上 庭 窓 ドア 押入れ エアコン 冷蔵庫 洗濯機
    電子レンジ 家賃 引っ越し ベランダ 屋根 床 天井 廊下 居間 寝室 門 壁 畳 棚 引き出し 布団 枕 毛布 テーブル ベッド
    ソファー カーテン ストーブ テレビ 机 椅子 いす 本棚`)},{id:"shopping",labelVi:"🛍️ Mua sắm",words:t(`
    店 お店 スーパー デパート コンビニ 本屋 パン屋 八百屋 売り場 店員 お客さん 値段 お金 お釣り 財布 レジ レシート
    領収書 割引 セール 品物 お土産 買い物 注文 サイズ カード 料金 送料 税金 消費税`)},{id:"nature",labelVi:"🌿 Thiên nhiên",words:t(`
    天気 天気予報 雨 雪 風 台風 雲 空 太陽 月 星 地震 海 山 川 湖 森 林 花 木 葉 草 石 砂 土 波 池 泥 景色 地面 光 影
    温度 湿度 気温 天候 霧 雷 洪水 砂漠 温泉 火山 夕日 朝日 星空 植物 畑 田んぼ 自然 環境 動物 虫 鳥 犬 猫 馬 象 牛
    豚 羊 空気`)},{id:"clothes",labelVi:"👕 Quần áo & phụ kiện",words:t(`
    服 シャツ Tシャツ ズボン スカート コート セーター ジャケット 下着 靴 靴下 ブーツ サンダル スリッパ 帽子 手袋
    ネクタイ マフラー めがね 時計 ポケット ボタン 着物 浴衣 ワンピース ハンカチ アクセサリー 指輪 バッグ ハンドバッグ`)},{id:"hobby",labelVi:"⚽ Thể thao & sở thích",words:t(`
    スポーツ サッカー 野球 テニス 水泳 プール 柔道 釣り ピアノ バイオリン カメラ 写真 漫画 アニメ カラオケ
    バスケットボール ゴルフ マラソン ジョギング スキー 登山 ダンス 陸上 映画 音楽 歌 絵 小説 試合 旅行 趣味 ゲーム
    ハイキング ドライブ`)},{id:"family",labelVi:"👨‍👩‍👧 Gia đình & con người",words:t(`
    家族 両親 父親 母親 父 母 お父さん お母さん 息子 娘 兄弟 祖父 祖母 親戚 夫 妻 兄 姉 お兄さん お姉さん 弟 妹 孫
    夫婦 子供 赤ちゃん 大人 男性 女性 男の人 女の人 男の子 女の子 友達 友人 知り合い 仲間 先輩 後輩 奥さん ご主人`)},{id:"time",labelVi:"🕒 Thời gian",words:t(`
    朝 昼 夕方 夜 今朝 今晩 昨日 今日 明日 明後日 一昨日 先週 今週 来週 先月 今月 来月 去年 今年 来年 最近 将来
    季節 春 夏 秋 冬 毎朝 毎晩 毎日 毎週 毎月 毎年 正月 連休 休み 夏休み 冬休み 春休み 祝日 平日 土日 年末 年始
    過去 現在 未来 午前 午後 月曜日 火曜日 水曜日 木曜日 金曜日 土曜日 日曜日`)}],w=[{id:"teinei",labelVi:"🎩 Lịch sự (です・ます)"},{id:"casual",labelVi:"😊 Thân mật (thể thường)"},{id:"sonkei",labelVi:"🙇 Tôn kính (尊敬語)"},{id:"kenjou",labelVi:"🙏 Khiêm nhường (謙譲語)"}],h=a=>a.trim().split(`
`).map(r=>{const[g,d,e]=r.trim().split("|");return{word:g,reading:d,meaning:e}}),A={teinei:h(`
    行きます|いきます|đi
    来ます|きます|đến
    食べます|たべます|ăn
    飲みます|のみます|uống
    見ます|みます|xem, nhìn
    言います|いいます|nói
    します|します|làm
    います|います|ở, có (người)
    寝ます|ねます|ngủ
    読みます|よみます|đọc
    そうです|そうです|đúng vậy
    わかりました|わかりました|hiểu rồi
    ありがとうございます|ありがとうございます|cảm ơn
    おはようございます|おはようございます|chào buổi sáng
    申し訳ありません|もうしわけありません|xin lỗi
    本ではありません|ほんではありません|không phải là sách`),casual:h(`
    行く|いく|đi
    来る|くる|đến
    食べる|たべる|ăn
    飲む|のむ|uống
    見る|みる|xem, nhìn
    言う|いう|nói
    する|する|làm
    いる|いる|ở, có (người)
    うん|うん|ừ
    ううん|ううん|không
    そうだ|そうだ|đúng thế
    わかった|わかった|hiểu rồi
    ありがとう|ありがとう|cảm ơn
    おはよう|おはよう|chào buổi sáng
    ごめん|ごめん|xin lỗi
    本じゃない|ほんじゃない|không phải sách`),sonkei:h(`
    いらっしゃる|いらっしゃる|đi, đến, ở
    おっしゃる|おっしゃる|nói
    召し上がる|めしあがる|ăn, uống
    ご覧になる|ごらんになる|xem
    なさる|なさる|làm
    くださる|くださる|cho (mình)
    ご存じだ|ごぞんじだ|biết
    お休みになる|おやすみになる|ngủ, nghỉ
    お帰りになる|おかえりになる|về
    お読みになる|およみになる|đọc
    お会いになる|おあいになる|gặp
    お求めになる|おもとめになる|mua`),kenjou:h(`
    参る|まいる|đi, đến
    申す|もうす|nói, tên là
    いただく|いただく|nhận, ăn
    拝見する|はいけんする|xem
    いたす|いたす|làm
    おる|おる|ở, có (người)
    伺う|うかがう|hỏi, đến thăm
    差し上げる|さしあげる|biếu, tặng
    存じる|ぞんじる|biết
    お目にかかる|おめにかかる|gặp
    お持ちする|おもちする|mang giúp
    ご案内する|ごあんないする|hướng dẫn`)},B=[{id:"G1",labelVi:"🔵 Nhóm 1 (う-động từ)"},{id:"G2",labelVi:"🟢 Nhóm 2 (る-động từ)"},{id:"G3",labelVi:"🔴 Nhóm 3 (đặc biệt)"}],u=/tổng hợp|ngoại lai|tự động từ|cuộc sống|đồ vật|bưu điện|nhà ở|địa điểm|^minna/iu,p=new Map([["verb-godan","G1"],["verb-ichidan","G2"],["verb-irregular","G3"]]),c=a=>typeof a=="string"?a.trim():"",o=a=>c(a.word||a.kanji);function l(a,r,g){return a.length<=r?a:a.map((e,n)=>[g(),n]).sort((e,n)=>e[0]-n[0]).slice(0,r).map(([,e])=>e).sort((e,n)=>e-n).map(e=>a[e])}function v(a,r){const g=new Map;for(const n of a){const i=String(n._section||n.section||n.sectionId||"?");g.has(i)||g.set(i,{sec:i,label:c(n._sectionTitle)||i,words:[]}),g.get(i).words.push(n)}const d=[...g.values()].filter(n=>n.words.length>=3).sort((n,i)=>i.words.length-n.words.length),e=d.filter(n=>!u.test(n.label));return l(e.length>=2?e:d,3,r)}function V(a,r,{random:g=Math.random,verbGroupOf:d}={}){const e=(a||[]).filter(n=>n&&typeof n=="object"&&o(n));if(r==="formality")return w.map(n=>({sec:n.id,label:n.labelVi,words:A[n.id]}));if(r==="verb-group"){const n=e.map(i=>[i,p.get(i.partOfSpeech)||(!i.partOfSpeech&&d?d(o(i),c(i.reading)):null)]);return B.map(i=>({sec:i.id,label:i.labelVi,words:n.filter(([,m])=>m===i.id).map(([m])=>m)})).filter(i=>i.words.length>=2)}if(r==="topic"){const n=b.map(i=>{const m=new Set(i.words);return{sec:i.id,label:i.labelVi,words:e.filter(s=>m.has(o(s)))}}).filter(i=>i.words.length>=3);return l(n,3,g)}return v(e,g)}function f(a,r){if(!a&&!r)return null;const g=a||r||"";return g==="する"||g==="くる"||g==="来る"||g.endsWith("する")?"G3":/[いきしちにひみりえけせてねへめれ]る$/.test(r||"")?["走","知","要","帰","切","入","握","蹴","練","参","限","滑","喋"].some(e=>g.startsWith(e))?"G1":"G2":/[うくぐすつぬぶむ]$/.test(r||"")?"G1":/る$/.test(r||"")?"G2":null}const k=[{a:"おばさん",b:"おばあさん",readingA:"おばさん",readingB:"おばあさん",meaningA:"cô, dì, bác gái",meaningB:"bà",hint:"Nghe độ dài của âm a: 「ば」và「ばあ」."},{a:"買う",b:"通う",readingA:"かう",readingB:"かよう",meaningA:"mua",meaningB:"thường xuyên đi đến (trường, nơi làm việc…)",hint:"「かう」kết thúc ở う vs「かよう」dài hơn"},{a:"病院",b:"美容院",readingA:"びょういん",readingB:"びよういん",meaningA:"bệnh viện",meaningB:"tiệm làm tóc",hint:"Nghe 「びょ」gộp thành một nhịp và 「びよ」tách thành hai nhịp."},{a:"行く",b:"行ける",readingA:"いく",readingB:"いける",meaningA:"đi",meaningB:"có thể đi",hint:"「いく」plain vs「いける」khả năng"},{a:"見る",b:"見える",readingA:"みる",readingB:"みえる",meaningA:"nhìn (chủ động)",meaningB:"nhìn thấy được",hint:"みる=chủ động nhìn, みえる=thấy được"},{a:"飲む",b:"飲み込む",readingA:"のむ",readingB:"のみこむ",meaningA:"uống",meaningB:"nuốt",hint:"「のむ」vs「のみこむ」thêm「こむ」"},{a:"開ける",b:"開く",readingA:"あける",readingB:"あく",meaningA:"mở (tha động từ)",meaningB:"mở ra (tự động từ)",hint:"あける=mở (ai đó mở), あく=tự mở"},{a:"起きる",b:"置く",readingA:"おきる",readingB:"おく",meaningA:"thức dậy",meaningB:"đặt xuống",hint:"「おきる」vs「おく」âm rất giống"},{a:"帰る",b:"変わる",readingA:"かえる",readingB:"かわる",meaningA:"về nhà",meaningB:"thay đổi",hint:"「かえ」vs「かわ」khác ở âm đệm"},{a:"聞く",b:"聞こえる",readingA:"きく",readingB:"きこえる",meaningA:"nghe (chủ động)",meaningB:"nghe thấy được",hint:"きく=chủ động nghe, きこえる=nghe thấy được"},{a:"着く",b:"付ける",readingA:"つく",readingB:"つける",meaningA:"đến nơi",meaningB:"gắn vào",hint:"「つく」là đến nơi, 「つける」là gắn vào"},{a:"住む",b:"済ます",readingA:"すむ",readingB:"すます",meaningA:"sinh sống",meaningB:"xong xuôi",hint:"「すむ」ngắn, 「すます」dài hơn"},{a:"乗る",b:"乗せる",readingA:"のる",readingB:"のせる",meaningA:"lên (phương tiện)",meaningB:"cho lên, chở",hint:"のる=tự lên, のせる=đặt/chở lên"},{a:"手伝う",b:"手伝い",readingA:"てつだう",readingB:"てつだい",meaningA:"giúp đỡ (động từ)",meaningB:"sự giúp đỡ (danh từ)",hint:"「てつだう」là động từ, 「てつだい」là danh từ"},{a:"取る",b:"取れる",readingA:"とる",readingB:"とれる",meaningA:"lấy",meaningB:"lấy được, rời ra",hint:"「とる」plain vs「とれる」khả năng"},{a:"おじさん",b:"おじいさん",readingA:"おじさん",readingB:"おじいさん",meaningA:"chú, bác trai",meaningB:"ông",hint:"Nghe độ dài của âm じ: 「じ」 và 「じい」."},{a:"雪",b:"勇気",readingA:"ゆき",readingB:"ゆうき",meaningA:"tuyết",meaningB:"dũng khí",hint:"「ゆき」 ngắn, 「ゆうき」 kéo dài ở ゆう."},{a:"ビル",b:"ビール",readingA:"ビル",readingB:"ビール",meaningA:"tòa nhà",meaningB:"bia",hint:"Chú ý trường âm trong 「ビール」."},{a:"鳥",b:"通り",readingA:"とり",readingB:"とおり",meaningA:"con chim",meaningB:"con đường",hint:"「とり」 và 「とおり」 khác nhau ở trường âm."},{a:"ここ",b:"高校",readingA:"ここ",readingB:"こうこう",meaningA:"ở đây",meaningB:"trường cấp ba",hint:"Hai âm ngắn khác với hai âm kéo dài."},{a:"主人",b:"囚人",readingA:"しゅじん",readingB:"しゅうじん",meaningA:"chồng (mình)",meaningB:"tù nhân",hint:"Chú ý trường âm ở しゅう."},{a:"来て",b:"切手",readingA:"きて",readingB:"きって",meaningA:"hãy đến",meaningB:"con tem",hint:"Nghe khoảng ngắt của âm っ trong 「きって」."},{a:"いた",b:"行った",readingA:"いた",readingB:"いった",meaningA:"đã ở",meaningB:"đã đi",hint:"Âm っ tạo một nhịp ngắt."},{a:"元",b:"もっと",readingA:"もと",readingB:"もっと",meaningA:"gốc, nguồn",meaningB:"hơn nữa",hint:"Âm っ tạo một nhịp ngắt."},{a:"肩",b:"買った",readingA:"かた",readingB:"かった",meaningA:"vai",meaningB:"đã mua",hint:"Âm っ tạo một nhịp ngắt."},{a:"また",b:"まだ",readingA:"また",readingB:"まだ",meaningA:"lại nữa",meaningB:"vẫn chưa",hint:"Phân biệt âm trong た và âm đục だ."},{a:"天気",b:"電気",readingA:"てんき",readingB:"でんき",meaningA:"thời tiết",meaningB:"điện",hint:"Phân biệt て (âm trong) và で (âm đục)."},{a:"鍵",b:"柿",readingA:"かぎ",readingB:"かき",meaningA:"chìa khóa",meaningB:"quả hồng",hint:"Phân biệt ぎ (âm đục) và き."},{a:"椅子",b:"いつ",readingA:"いす",readingB:"いつ",meaningA:"cái ghế",meaningB:"khi nào",hint:"Phân biệt âm cuối す và つ."},{a:"好き",b:"月",readingA:"すき",readingB:"つき",meaningA:"thích",meaningB:"mặt trăng",hint:"Phân biệt âm đầu す và つ."},{a:"今日",b:"器用",readingA:"きょう",readingB:"きよう",meaningA:"hôm nay",meaningB:"khéo tay",hint:"「きょ」 là một nhịp, 「きよ」 là hai nhịp."},{a:"自由",b:"十",readingA:"じゆう",readingB:"じゅう",meaningA:"tự do",meaningB:"mười",hint:"「じゆ」 là hai nhịp, 「じゅ」 là một nhịp."},{a:"生活",b:"性格",readingA:"せいかつ",readingB:"せいかく",meaningA:"sinh hoạt",meaningB:"tính cách",hint:"Chú ý âm cuối つ và く."},{a:"かわいい",b:"怖い",readingA:"かわいい",readingB:"こわい",meaningA:"dễ thương",meaningB:"đáng sợ",hint:"Phân biệt âm đầu か và こ."},{a:"時間",b:"事件",readingA:"じかん",readingB:"じけん",meaningA:"thời gian",meaningB:"vụ án",hint:"Phân biệt かん và けん."},{a:"習う",b:"並ぶ",readingA:"ならう",readingB:"ならぶ",meaningA:"học (theo người dạy)",meaningB:"xếp hàng",hint:"Chú ý âm cuối う và ぶ."},{a:"払う",b:"笑う",readingA:"はらう",readingB:"わらう",meaningA:"trả tiền",meaningB:"cười",hint:"Phân biệt âm đầu は và わ."},{a:"拾う",b:"広い",readingA:"ひろう",readingB:"ひろい",meaningA:"nhặt",meaningB:"rộng",hint:"Chú ý âm cuối う và い."},{a:"返る",b:"返す",readingA:"かえる",readingB:"かえす",meaningA:"được trả lại",meaningB:"trả lại",hint:"Chú ý âm cuối る và す."},{a:"止まる",b:"止める",readingA:"とまる",readingB:"とめる",meaningA:"dừng lại",meaningB:"làm cho dừng",hint:"まる là tự dừng, める là làm cho dừng."},{a:"上がる",b:"上げる",readingA:"あがる",readingB:"あげる",meaningA:"tăng, đi lên",meaningB:"nâng lên",hint:"がる là tự động từ, げる là tha động từ."},{a:"下がる",b:"探す",readingA:"さがる",readingB:"さがす",meaningA:"hạ xuống",meaningB:"tìm kiếm",hint:"Chú ý âm cuối る và す."},{a:"直る",b:"直す",readingA:"なおる",readingB:"なおす",meaningA:"được sửa",meaningB:"sửa",hint:"る là tự động từ, す là tha động từ."},{a:"消える",b:"消す",readingA:"きえる",readingB:"けす",meaningA:"tắt, biến mất",meaningB:"tắt, xóa",hint:"Phân biệt き và け ở đầu từ."},{a:"閉まる",b:"閉める",readingA:"しまる",readingB:"しめる",meaningA:"đóng lại",meaningB:"đóng (cái gì)",hint:"まる là tự đóng, める là đóng cái gì đó."},{a:"増える",b:"減る",readingA:"ふえる",readingB:"へる",meaningA:"tăng lên",meaningB:"giảm đi",hint:"Hai từ trái nghĩa, nghe âm đầu ふ và へ."},{a:"売る",b:"売れる",readingA:"うる",readingB:"うれる",meaningA:"bán",meaningB:"bán chạy, bán được",hint:"れる cho biết hàng tự bán được."},{a:"出る",b:"出す",readingA:"でる",readingB:"だす",meaningA:"đi ra",meaningB:"lấy ra, nộp",hint:"Phân biệt で và だ."},{a:"寒い",b:"狭い",readingA:"さむい",readingB:"せまい",meaningA:"lạnh",meaningB:"chật hẹp",hint:"Phân biệt さむ và せま."},{a:"病気",b:"勇気",readingA:"びょうき",readingB:"ゆうき",meaningA:"bệnh",meaningB:"dũng khí",hint:"Phân biệt びょう và ゆう."},{a:"旅行",b:"両方",readingA:"りょこう",readingB:"りょうほう",meaningA:"du lịch",meaningB:"cả hai",hint:"りょ ngắn, りょう kéo dài."}],y=[{id:"restaurant",emoji:"🍽️🍜👨‍🍳💴",titleVi:"Nhà hàng Nhật",items:[{word:"レストラン",reading:"レストラン",meaning:"nhà hàng"},{word:"料理",reading:"りょうり",meaning:"món ăn / nấu ăn"},{word:"注文",reading:"ちゅうもん",meaning:"đặt món"},{word:"お金",reading:"おかね",meaning:"tiền"},{word:"メニュー",reading:"メニュー",meaning:"thực đơn"}]},{id:"station",emoji:"🚉🎫🚂⏰",titleVi:"Ga tàu",items:[{word:"駅",reading:"えき",meaning:"ga tàu"},{word:"電車",reading:"でんしゃ",meaning:"tàu điện"},{word:"切符",reading:"きっぷ",meaning:"vé tàu"},{word:"時間",reading:"じかん",meaning:"thời gian"},{word:"乗る",reading:"のる",meaning:"lên (tàu)"}]},{id:"hospital",emoji:"🏥👨‍⚕️💊🤒",titleVi:"Bệnh viện",items:[{word:"病院",reading:"びょういん",meaning:"bệnh viện"},{word:"医者",reading:"いしゃ",meaning:"bác sĩ"},{word:"薬",reading:"くすり",meaning:"thuốc"},{word:"病気",reading:"びょうき",meaning:"bệnh tật"},{word:"熱",reading:"ねつ",meaning:"sốt / nhiệt"}]},{id:"school",emoji:"🏫📚✏️👩‍🏫",titleVi:"Lớp học",items:[{word:"学校",reading:"がっこう",meaning:"trường học"},{word:"先生",reading:"せんせい",meaning:"giáo viên"},{word:"勉強",reading:"べんきょう",meaning:"học tập"},{word:"ノート",reading:"ノート",meaning:"vở ghi chép"},{word:"鉛筆",reading:"えんぴつ",meaning:"bút chì"}]},{id:"shopping",emoji:"🛍️🏪💴👕",titleVi:"Mua sắm",items:[{word:"買い物",reading:"かいもの",meaning:"mua sắm"},{word:"値段",reading:"ねだん",meaning:"giá cả"},{word:"高い",reading:"たかい",meaning:"đắt / cao"},{word:"安い",reading:"やすい",meaning:"rẻ"},{word:"服",reading:"ふく",meaning:"quần áo"}]},{id:"park",emoji:"🌳🌸🐕☀️",titleVi:"Công viên",items:[{word:"公園",reading:"こうえん",meaning:"công viên"},{word:"花",reading:"はな",meaning:"hoa"},{word:"犬",reading:"いぬ",meaning:"chó"},{word:"天気",reading:"てんき",meaning:"thời tiết"},{word:"散歩",reading:"さんぽ",meaning:"đi dạo"}]},{id:"home",emoji:"🏠🍳🛋️🧹",titleVi:"Ở nhà",items:[{word:"家",reading:"いえ",meaning:"ngôi nhà"},{word:"料理",reading:"りょうり",meaning:"nấu ăn"},{word:"掃除",reading:"そうじ",meaning:"dọn dẹp"},{word:"洗濯",reading:"せんたく",meaning:"giặt đồ"},{word:"部屋",reading:"へや",meaning:"phòng"}]},{id:"travel",emoji:"✈️🧳🏨🗺️",titleVi:"Du lịch",items:[{word:"旅行",reading:"りょこう",meaning:"du lịch"},{word:"飛行機",reading:"ひこうき",meaning:"máy bay"},{word:"ホテル",reading:"ホテル",meaning:"khách sạn"},{word:"地図",reading:"ちず",meaning:"bản đồ"},{word:"空港",reading:"くうこう",meaning:"sân bay"}]},{id:"bank",emoji:"🏦💴💳📝",titleVi:"Ngân hàng",items:[{word:"銀行",reading:"ぎんこう",meaning:"ngân hàng"},{word:"お金",reading:"おかね",meaning:"tiền"},{word:"口座",reading:"こうざ",meaning:"tài khoản"},{word:"通帳",reading:"つうちょう",meaning:"sổ ngân hàng"},{word:"暗証番号",reading:"あんしょうばんごう",meaning:"mã PIN"}]},{id:"post-office",emoji:"🏣✉️📦📮",titleVi:"Bưu điện",items:[{word:"郵便局",reading:"ゆうびんきょく",meaning:"bưu điện"},{word:"手紙",reading:"てがみ",meaning:"lá thư"},{word:"切手",reading:"きって",meaning:"con tem"},{word:"荷物",reading:"にもつ",meaning:"hành lý, bưu kiện"},{word:"住所",reading:"じゅうしょ",meaning:"địa chỉ"}]},{id:"kitchen",emoji:"🍳🔪🥕🧂",titleVi:"Nhà bếp",items:[{word:"台所",reading:"だいどころ",meaning:"nhà bếp"},{word:"冷蔵庫",reading:"れいぞうこ",meaning:"tủ lạnh"},{word:"野菜",reading:"やさい",meaning:"rau"},{word:"塩",reading:"しお",meaning:"muối"},{word:"お皿",reading:"おさら",meaning:"cái đĩa"}]},{id:"office",emoji:"🏢💻📞📄",titleVi:"Văn phòng",items:[{word:"会社",reading:"かいしゃ",meaning:"công ty"},{word:"会議",reading:"かいぎ",meaning:"cuộc họp"},{word:"電話",reading:"でんわ",meaning:"điện thoại"},{word:"資料",reading:"しりょう",meaning:"tài liệu"},{word:"残業",reading:"ざんぎょう",meaning:"làm thêm giờ"}]},{id:"weather",emoji:"🌧️☔🌈❄️",titleVi:"Thời tiết",items:[{word:"雨",reading:"あめ",meaning:"mưa"},{word:"傘",reading:"かさ",meaning:"ô, dù"},{word:"雪",reading:"ゆき",meaning:"tuyết"},{word:"台風",reading:"たいふう",meaning:"bão"},{word:"天気予報",reading:"てんきよほう",meaning:"dự báo thời tiết"}]},{id:"birthday",emoji:"🎂🎁🎈🎉",titleVi:"Tiệc sinh nhật",items:[{word:"誕生日",reading:"たんじょうび",meaning:"sinh nhật"},{word:"贈り物",reading:"おくりもの",meaning:"quà tặng"},{word:"招待",reading:"しょうたい",meaning:"lời mời"},{word:"友達",reading:"ともだち",meaning:"bạn bè"},{word:"お祝い",reading:"おいわい",meaning:"chúc mừng"}]},{id:"morning",emoji:"⏰🪥🚿👔",titleVi:"Buổi sáng",items:[{word:"目覚まし時計",reading:"めざましどけい",meaning:"đồng hồ báo thức"},{word:"歯ブラシ",reading:"はブラシ",meaning:"bàn chải đánh răng"},{word:"顔",reading:"かお",meaning:"khuôn mặt"},{word:"朝ご飯",reading:"あさごはん",meaning:"bữa sáng"},{word:"服",reading:"ふく",meaning:"quần áo"}]},{id:"library",emoji:"📚🔍🤫🪪",titleVi:"Thư viện",items:[{word:"図書館",reading:"としょかん",meaning:"thư viện"},{word:"本",reading:"ほん",meaning:"sách"},{word:"辞書",reading:"じしょ",meaning:"từ điển"},{word:"静か",reading:"しずか",meaning:"yên tĩnh"},{word:"借りる",reading:"かりる",meaning:"mượn"}]},{id:"beach",emoji:"🏖️🌊☀️🐚",titleVi:"Bãi biển",items:[{word:"海",reading:"うみ",meaning:"biển"},{word:"夏休み",reading:"なつやすみ",meaning:"nghỉ hè"},{word:"泳ぐ",reading:"およぐ",meaning:"bơi"},{word:"砂",reading:"すな",meaning:"cát"},{word:"暑い",reading:"あつい",meaning:"nóng"}]},{id:"mountain",emoji:"⛰️🥾🏕️🌲",titleVi:"Leo núi",items:[{word:"山",reading:"やま",meaning:"núi"},{word:"登る",reading:"のぼる",meaning:"leo, trèo"},{word:"森",reading:"もり",meaning:"rừng"},{word:"景色",reading:"けしき",meaning:"phong cảnh"},{word:"お弁当",reading:"おべんとう",meaning:"cơm hộp"}]}];export{k as M,y as S,V as b,f as d};
