import{u as W,r as s,j as e}from"./vendor-react-CRWjnRfr.js";import{ae as _,s as X,aH as U,a as Z,aI as ee}from"./index-5z0JWqIF.js";import{G as te,T as ne}from"./TrainerTopBar-DCyUjlRG.js";import{u as z,T as se}from"./useScoreEngine-mxmhDs6z.js";import{a as O}from"./QuizMode-kRtQt1kX.js";import{u as ae,c as ie}from"./useDataHelper-DdbXQFk6.js";import{E as re}from"./reading-passages-tgmPL4a6.js";import{v as I}from"./adapter-DLNdWF8_.js";import{c as ce}from"./japanese-speech-D4w-ILnJ.js";import{u as V}from"./useGameEngine-A3pUnNEq.js";import"./n5-library-CErPxdqI.js";import{L as le,a as F}from"./LessonIllustration-CxsCp83M.js";import{G as oe}from"./GodotGameplayEntry-BvD3ix10.js";import{a as de}from"./skill-illustrations-WAeYsrZS.js";import{g as me}from"./n4-reference-illustrations-BtMTpqcX.js";import{g as ue,a as he}from"./japanese-learning-support-BXuIhgCY.js";import{d as pe,S as xe}from"./LessonJapaneseText-DGQidrtI.js";import{r as ge}from"./godot-learning-DQUDY3gS.js";import"./vendor-supabase-DmOYvptW.js";import"./vendor-runtime-Dp1pzeXC.js";import"./vendor-router-BHh23Yju.js";import"./vendor-icons-1ntaGVlU.js";import"./index-CMg4vck0.js";import"./HitPause-CQDgeIDL.js";import"./study-results-wQ6uAFRf.js";import"./quest-chains-B48yUci2.js";import"./empty-COn8m2Jd.js";import"./QualityContext-CU7z3HDK.js";import"./state-BBwUTtKj.js";import"./keys-C3ls25-E.js";import"./write-through-Dz6kOU1Z.js";import"./PhaseRibbon-vKVgLU74.js";import"./AIGameHelper-M006lDji.js";import"./useAIKey-DrgnfRrF.js";import"./client-DxjOmxHe.js";import"./api-BJxEqCq4.js";import"./ModeResultsScreen-BMk9MRIj.js";import"./presentation-D0-TRHKR.js";import"./StudyResultReview-gTnrhTAL.js";import"./useLearningSpine-BiHaEYDs.js";import"./RecallDeck-CGU0cMVx.js";import"./world-pins-Bl57fQn9.js";import"./world-audio-ChOs9Uz_.js";/* empty css                  */import"./study-audio-CdkUsq9F.js";import"./StudyGuideHop-Db9Um7D7.js";import"./Progress-B6MgT_MN.js";import"./QuizFeedback-DoQ8-IYS.js";import"./lesson-filter-DC3Op5MW.js";import"./keys-CZATjPVs.js";import"./ajl-rewards-B6vObeZa.js";import"./scripts-n4-CR4KRzkB.js";import"./godot-learning-web-CC9UX2CD.js";function Q({items:t=[]}){const{score:o,combo:h,hp:g,addScore:x,takeDamage:b,resetCombo:m}=V(W(n=>({score:n.score,combo:n.combo,hp:n.hp,addScore:n.addScore,takeDamage:n.takeDamage,resetCombo:n.resetCombo}))),y=z(),[l,p]=s.useState(0),[S,c]=s.useState("investigate"),[v,a]=s.useState(null),[j,u]=s.useState(null),[w,k]=s.useState(!1),[B,D]=s.useState(0),[P,A]=s.useState(null),L=s.useRef(null),q=s.useRef(0);s.useEffect(()=>{V.setState({hp:100,score:0,combo:0,gameState:"PLAYING"})},[]);const C=s.useMemo(()=>[...t.filter(N=>N.word&&N.meaning)].sort(()=>Math.random()-.5).slice(0,15),[t]),i=C[l],r=s.useMemo(()=>{if(!i)return[];const n=C.filter((f,E)=>E!==l).sort(()=>Math.random()-.5).slice(0,3).map(f=>({text:f.meaning,word:f.word}));return[{text:i.meaning,word:i.word},...n].sort(()=>Math.random()-.5)},[i,C,l]),d=s.useCallback(n=>{if(j||!i)return;a(n.text),n.text===i.meaning?(_("correct"),x(200+h*30),q.current++,D(f=>f+1),y.recordCorrect(i),u("correct")):(_("wrong"),b(15),m(),y.recordWrong(i),u("wrong")),L.current=setTimeout(()=>{u(null),a(null),A(null),l+1>=C.length||g<=0?k(!0):p(f=>f+1)},1500)},[j,i,h,l,C.length,g,x,b,m,y]);if(s.useEffect(()=>()=>clearTimeout(L.current),[]),C.length<4)return e.jsxs("div",{className:"n4-empty-state",children:[e.jsx("div",{className:"n4-empty-state-icon",children:"🕵️"}),e.jsx("p",{children:"Cần ít nhất 4 mục để điều tra."})]});if(w){const n=C.length>0?Math.round(q.current/C.length*100):0,N=n>=90?"S":n>=70?"A":n>=50?"B":"C";return e.jsxs("div",{className:"detective-result",children:[e.jsx("div",{className:"detective-result-badge",children:N}),e.jsx("div",{className:"detective-result-title",children:"KHÉP LẠI VỤ ÁN"}),e.jsx("div",{className:"detective-result-subtitle",children:"Báo cáo điều tra"}),e.jsxs("div",{className:"detective-result-stats",children:[e.jsxs("div",{className:"detective-stat",children:[e.jsx("span",{className:"detective-stat-value",children:q.current}),e.jsx("span",{className:"detective-stat-label",children:"Phá án"})]}),e.jsxs("div",{className:"detective-stat",children:[e.jsx("span",{className:"detective-stat-value",children:C.length}),e.jsx("span",{className:"detective-stat-label",children:"Vụ án"})]}),e.jsxs("div",{className:"detective-stat",children:[e.jsxs("span",{className:"detective-stat-value",children:[n,"%"]}),e.jsx("span",{className:"detective-stat-label",children:"Chính xác"})]}),e.jsxs("div",{className:"detective-stat",children:[e.jsx("span",{className:"detective-stat-value",children:o}),e.jsx("span",{className:"detective-stat-label",children:"Điểm"})]})]})]})}return e.jsxs("div",{className:"detective-board-container",children:[e.jsxs("div",{className:"detective-hud",children:[e.jsxs("div",{className:"detective-hud-score",children:[e.jsx("span",{className:"detective-badge-icon",children:"🔍"}),e.jsx("span",{children:o}),h>1&&e.jsxs("span",{className:"detective-combo",children:["x",h]})]}),e.jsxs("div",{className:"detective-case-num",children:["VỤ #",l+1," / ",C.length]}),e.jsxs("div",{className:"detective-hp",children:[e.jsx("div",{className:"detective-hp-bar",children:e.jsx("div",{className:"detective-hp-fill",style:{width:`${g}%`}})}),e.jsxs("span",{className:"detective-hp-label",children:[g,"%"]})]})]}),e.jsxs("div",{className:"detective-evidence-board",children:[e.jsxs("div",{className:"detective-evidence-main",children:[e.jsx("div",{className:"detective-pin"}),e.jsx("div",{className:"detective-evidence-label",children:"CHỨNG CỨ"}),e.jsx("div",{className:"detective-evidence-word",children:i==null?void 0:i.word}),e.jsx("div",{className:"detective-evidence-reading",children:(i==null?void 0:i.reading)||""}),(i==null?void 0:i.example)&&e.jsxs("div",{className:"detective-evidence-example",children:["💬 ",i.example.split("/")[0]]}),e.jsx("button",{className:"detective-speak-btn",onClick:()=>X(ce(i==null?void 0:i.word,i)),children:"🔊 Nghe"})]}),e.jsx("div",{className:"detective-strings"})]}),e.jsxs("div",{className:"detective-suspects",children:[e.jsx("div",{className:"detective-suspects-label",children:"🔎 GHÉP ĐÚNG NGHĨA"}),e.jsx("div",{className:"detective-suspects-grid",children:r.map((n,N)=>{let f="detective-suspect-card";return j&&n.text===(i==null?void 0:i.meaning)?f+=" correct":j&&n.text===v&&n.text!==(i==null?void 0:i.meaning)&&(f+=" wrong"),P===N&&(f+=" magnified"),e.jsxs("button",{className:f,onClick:()=>d(n),onMouseEnter:()=>!j&&A(N),onMouseLeave:()=>A(null),disabled:!!j,style:{"--card-rotate":`${(Math.random()*6-3).toFixed(1)}deg`},children:[e.jsx("div",{className:"detective-suspect-pin"}),e.jsx("div",{className:"detective-suspect-text",children:n.text})]},N)})})]}),j&&e.jsx("div",{className:`detective-feedback ${j}`,children:j==="correct"?"✅ CASE SOLVED! Evidence matched.":`❌ WRONG LEAD — Correct: ${i.meaning}`})]})}const G="n4_reading_speed_history";function H(){try{const t=JSON.parse(localStorage.getItem(G)||"[]");return Array.isArray(t)?t.filter(o=>typeof(o==null?void 0:o.title)=="string"&&Number.isFinite(o.cpm)).slice(0,10):[]}catch(t){return[]}}function ve(t){try{localStorage.setItem(G,JSON.stringify([t,...H()].slice(0,10)))}catch(o){}}const je=[{id:"email-1",theme:"email",icon:"📧",title:"メールの返事",text:`田中さん

お元気ですか。先週、新しいアパートに引っ越しました。駅から歩いて5分です。今度、遊びに来てください。

来週の土曜日はひまですか。一緒に昼ごはんを食べませんか。近くにおいしいラーメン屋があります。

返事を待っています。

山田`,questions:[{q:"山田さんは最近何をしましたか。",opts:["新しいアパートに引っ越した","新しい仕事を始めた","旅行に行った","車を買った"],ans:0,explain:"Yamada đã chuyển đến căn hộ mới (新しいアパートに引っ越しました)."},{q:"アパートは駅からどのくらいですか。",opts:["歩いて10分","歩いて5分","バスで5分","歩いて15分"],ans:1,explain:"Từ ga đi bộ 5 phút (駅から歩いて5分)."},{q:"山田さんは田中さんに何をしたいですか。",opts:["一緒に映画を見たい","一緒に昼ごはんを食べたい","一緒に買い物に行きたい","一緒に勉強したい"],ans:1,explain:"Yamada muốn cùng ăn trưa (一緒に昼ごはんを食べませんか)."}]},{id:"email-2",theme:"email",icon:"📧",title:"先生へのメール",text:`佐藤先生

いつもお世話になっております。来週の月曜日の授業ですが、病院に行かなければなりませんので、休ませていただけませんか。

火曜日に友達からノートを借りて、勉強します。宿題は水曜日に出してもいいですか。

よろしくお願いいたします。
リン`,questions:[{q:"リンさんはなぜ授業を休みたいですか。",opts:["旅行に行くから","病院に行かなければならないから","アルバイトがあるから","家族が来るから"],ans:1,explain:"Lin phải đi bệnh viện (病院に行かなければなりませんので)."},{q:"リンさんは宿題をいつ出しますか。",opts:["月曜日","火曜日","水曜日","木曜日"],ans:2,explain:"Lin xin nộp bài vào thứ Tư (水曜日に出してもいいですか)."}]},{id:"notice-1",theme:"notice",icon:"📋",title:"お知らせ",text:`【お知らせ】

4月から図書館の開館時間が変わります。

月曜日～金曜日：午前9時～午後8時
土曜日：午前10時～午後6時
日曜日：休館

本の貸し出しは一人5冊まで、2週間です。
延長したい方は、カウンターでお申し込みください。

市立図書館`,questions:[{q:"土曜日は何時まで開いていますか。",opts:["午後8時","午後6時","午後5時","午後9時"],ans:1,explain:"Thứ Bảy mở đến 6 giờ chiều (午後6時)."},{q:"本は何冊借りられますか。",opts:["3冊","5冊","7冊","10冊"],ans:1,explain:"Mượn được tối đa 5 quyển (一人5冊まで)."},{q:"日曜日はどうですか。",opts:["午前だけ開いている","午後だけ開いている","休館日","普通に開いている"],ans:2,explain:"Chủ nhật đóng cửa (日曜日：休館)."}]},{id:"notice-2",theme:"notice",icon:"📋",title:"クラスの連絡",text:`【連絡】日本語クラスの皆さんへ

来週の金曜日に期末テストがあります。テスト範囲は第10課から第15課までです。テストの時間は90分です。

辞書は使えません。教科書も持って来ないでください。
鉛筆と消しゴムだけ持って来てください。

わからないことがあったら、今週中に聞いてください。

山本先生`,questions:[{q:"テストの範囲はどこですか。",opts:["第1課から第10課","第10課から第15課","第5課から第15課","第10課から第20課"],ans:1,explain:"Phạm vi thi từ bài 10 đến bài 15 (第10課から第15課まで)."},{q:"テストに何を持って行けますか。",opts:["辞書と鉛筆","教科書と辞書","鉛筆と消しゴムだけ","何でも持って行ける"],ans:2,explain:"Chỉ được mang bút chì và tẩy (鉛筆と消しゴムだけ)."}]},{id:"menu-1",theme:"menu",icon:"🍜",title:"レストランのメニュー",text:`🍜 さくらレストラン — ランチメニュー

【セットA】 ¥850
ハンバーグ定食（ごはん・みそ汁・サラダ付き）

【セットB】 ¥780
焼き魚定食（ごはん・みそ汁・漬物付き）

【セットC】 ¥900
カレーライス（サラダ・ドリンク付き）

※ ドリンクバーは＋200円です。
※ 11:00～14:00のみ注文できます。`,questions:[{q:"一番安いセットはどれですか。",opts:["セットA","セットB","セットC","全部同じ"],ans:1,explain:"Set B rẻ nhất (¥780)."},{q:"セットCには何が付いていますか。",opts:["みそ汁とサラダ","サラダとドリンク","ごはんと漬物","みそ汁とドリンク"],ans:1,explain:"Set C kèm salad và nước (サラダ・ドリンク付き)."},{q:"ランチメニューは何時まで注文できますか。",opts:["13:00","14:00","15:00","12:00"],ans:1,explain:"Gọi được đến 14:00 (11:00～14:00のみ)."}]},{id:"schedule-1",theme:"schedule",icon:"📅",title:"旅行のスケジュール",text:`京都旅行 スケジュール（3月20日）

8:00 東京駅を出発（新幹線）
10:15 京都駅に到着
10:30 ホテルに荷物を預ける
11:00 金閣寺を見学
12:30 近くのお店で昼食
14:00 嵐山を散歩
16:00 お土産を買う
18:00 京都駅から東京へ出発
20:15 東京駅に到着`,questions:[{q:"京都まで新幹線でどのくらいかかりますか。",opts:["約1時間","約2時間15分","約3時間","約1時間30分"],ans:1,explain:"8:00 xuất phát → 10:15 đến = khoảng 2 tiếng 15 phút."},{q:"金閣寺の後、何をしますか。",opts:["お土産を買う","嵐山を散歩する","昼食を食べる","ホテルに戻る"],ans:2,explain:"Sau Kinkaku-ji (11:00) lúc 12:30 ăn trưa (近くのお店で昼食)."},{q:"何時に東京に帰りますか。",opts:["18:00","19:00","20:15","21:00"],ans:2,explain:"20:15 về đến ga Tokyo (東京駅に到着)."}]},{id:"chat-1",theme:"chat",icon:"💬",title:"LINEの会話",text:`ゆき：明日の花見、行ける？
たろう：行きたいけど、午前中はアルバイトがあるんだ。
ゆき：何時に終わる？
たろう：1時には終わると思う。
ゆき：じゃあ、2時に公園の入口で待ってるね！
たろう：ありがとう。お弁当持って行く？
ゆき：うん、私が作るから大丈夫！飲み物だけ買ってきて。
たろう：了解👍`,questions:[{q:"たろうさんはなぜ午前中に行けませんか。",opts:["勉強があるから","アルバイトがあるから","病院に行くから","買い物に行くから"],ans:1,explain:"Taro có việc làm thêm buổi sáng (午前中はアルバイトがあるんだ)."},{q:"2人は何時にどこで会いますか。",opts:["1時に駅で","2時に公園の入口で","3時に公園の中で","2時に駅で"],ans:1,explain:"2 giờ ở cổng công viên (2時に公園の入口で)."},{q:"たろうさんは何を持って行きますか。",opts:["お弁当","飲み物","おかし","何も持って行かない"],ans:1,explain:"Taro mang nước (飲み物だけ買ってきて)."}]},{id:"chat-2",theme:"chat",icon:"💬",title:"友達との相談",text:`あき：週末、映画見に行かない？
まり：いいね！何の映画？
あき：新しいアニメの映画があるよ。
まり：何時から？
あき：3時からと5時からがある。
まり：3時は授業があるから、5時のほうがいいな。
あき：わかった。じゃ、4時半に駅の改札で！
まり：OK！楽しみ😊`,questions:[{q:"まりさんはなぜ3時の映画に行けませんか。",opts:["アルバイトがあるから","授業があるから","約束があるから","遠いから"],ans:1,explain:"Mari có tiết học lúc 3 giờ (3時は授業があるから)."},{q:"2人は何時にどこで会いますか。",opts:["5時に映画館で","4時半に駅の改札で","4時に駅で","5時に駅の改札で"],ans:1,explain:"4h30 ở cửa soát vé ga (4時半に駅の改札で)."}]},{id:"letter-1",theme:"letter",icon:"✉️",title:"ホストファミリーへの手紙",text:`鈴木さんへ

お元気ですか。ベトナムに帰ってから、もう3か月になりました。

日本にいた時、毎日おいしいごはんを作ってくれて、本当にありがとうございました。特に鈴木さんの肉じゃがが大好きでした。

今、会社で日本語を使って仕事をしています。日本で習ったことがとても役に立っています。

来年の春、また日本に行きたいと思っています。その時、ぜひ会いましょう。

リン`,questions:[{q:"リンさんは今どこにいますか。",opts:["日本","ベトナム","アメリカ","中国"],ans:1,explain:"Lin đã về Việt Nam (ベトナムに帰ってから)."},{q:"リンさんは鈴木さんの何が好きでしたか。",opts:["カレー","すし","肉じゃが","ラーメン"],ans:2,explain:"Lin thích món nikujaga (鈴木さんの肉じゃがが大好きでした)."},{q:"リンさんは今、仕事で何を使っていますか。",opts:["英語","日本語","ベトナム語","中国語"],ans:1,explain:"Dùng tiếng Nhật trong công việc (日本語を使って仕事をしています)."}]},{id:"sign-1",theme:"sign",icon:"🪧",title:"駅の案内",text:`【ご案内】

明日4月1日、桜まつりのため、
中央公園駅は大変混雑します。

・午前10時～午後4時は
　快速電車が止まりません。
・各駅停車をご利用ください。
・公園の西口が一番近いです。

ご協力をお願いいたします。
※ 雨の場合は4月2日に延期します。`,questions:[{q:"桜まつりはいつですか。",opts:["3月31日","4月1日","4月2日","4月3日"],ans:1,explain:"Lễ hội hoa anh đào ngày 1 tháng 4 (明日4月1日)."},{q:"10時から4時まで、何が変わりますか。",opts:["電車が全部止まる","快速電車が止まらない","駅が閉まる","電車が無料になる"],ans:1,explain:"Tàu nhanh không dừng (快速電車が止まりません)."},{q:"雨が降ったらどうなりますか。",opts:["中止になる","4月2日になる","場所が変わる","時間が変わる"],ans:1,explain:"Hoãn sang 2/4 nếu mưa (雨の場合は4月2日に延期します)."}]},{id:"sign-2",theme:"sign",icon:"🪧",title:"スーパーのお知らせ",text:`【特売セール】
さくらスーパー

日時：3月25日（土）～3月26日（日）
時間：午前9時～午後9時

🍎 りんご 1個 ¥80 → ¥50
🥚 たまご 10個入り ¥200 → ¥150
🍞 食パン ¥180 → ¥120
🥛 牛乳 1本 ¥170 → ¥130

※ お一人様5個（5本）までです。
※ なくなり次第終了です。`,questions:[{q:"セールは何日間ですか。",opts:["1日","2日","3日","1週間"],ans:1,explain:"Sale 2 ngày: 25 và 26 (25日～26日)."},{q:"たまごはいくら安くなりますか。",opts:["30円","50円","60円","80円"],ans:1,explain:"¥200 → ¥150 = giảm 50 yên."},{q:"りんごは一人何個まで買えますか。",opts:["3個","5個","10個","制限なし"],ans:1,explain:"Mỗi người tối đa 5 cái (お一人様5個まで)."}]},{id:"daily-1",theme:"daily",icon:"🏠",title:"日記",text:`3月15日（水）

今日は朝6時に起きました。天気がよかったので、公園でジョギングをしました。30分ぐらい走りました。

それから朝ごはんを食べて、9時に学校に行きました。今日の授業は漢字のテストがありました。ちょっと難しかったですが、80点取れました。

午後は友達と図書館で勉強しました。夜は母と電話で話しました。母は元気でした。

明日もがんばります。`,questions:[{q:"この人は朝、何をしましたか。",opts:["掃除をした","ジョギングをした","料理を作った","勉強した"],ans:1,explain:"Buổi sáng chạy bộ ở công viên (公園でジョギングをしました)."},{q:"漢字のテストは何点でしたか。",opts:["70点","80点","90点","100点"],ans:1,explain:"Được 80 điểm (80点取れました)."},{q:"午後は誰と勉強しましたか。",opts:["一人で","先生と","友達と","母と"],ans:2,explain:"Buổi chiều học với bạn (友達と図書館で勉強しました)."}]},{id:"daily-2",theme:"daily",icon:"🏠",title:"引っ越しの日",text:`先週の日曜日に新しい部屋に引っ越しました。部屋は1Kで、6畳です。小さいですが、窓が大きくて明るいです。

駅から歩いて8分で、近くにコンビニもスーパーもあります。買い物にとても便利です。

でも、一つ問題があります。壁が薄いので、隣の部屋の音が聞こえます。夜は静かにしなければなりません。

家賃は月6万5千円で、前のアパートより1万円安いです。`,questions:[{q:"部屋のいいところは何ですか。",opts:["広い","窓が大きくて明るい","壁が厚い","家賃が高い"],ans:1,explain:"Điểm tốt: cửa sổ lớn, phòng sáng (窓が大きくて明るいです)."},{q:"問題は何ですか。",opts:["駅が遠い","店がない","壁が薄い","部屋が暗い"],ans:2,explain:"Vấn đề: tường mỏng, nghe tiếng phòng bên (壁が薄いので)."},{q:"前のアパートの家賃はいくらでしたか。",opts:["5万5千円","6万5千円","7万5千円","8万円"],ans:2,explain:"Hiện tại 65,000 yên, trước đó đắt hơn 10,000 = 75,000 yên."}]},{id:"work-1",theme:"work",icon:"💼",title:"会社のメール",text:`社員の皆様

来月から会社の近くに新しい駐車場ができます。

場所：会社の東側（徒歩2分）
料金：月5,000円（今の駐車場より2,000円安い）
台数：30台
申し込み：総務部（田中）まで
締め切り：3月20日

使いたい方は、早めに申し込んでください。
先着順です。

総務部`,questions:[{q:"新しい駐車場はどこですか。",opts:["会社の中","会社の北側","会社の東側","駅の近く"],ans:2,explain:"Phía đông công ty (会社の東側)."},{q:"今の駐車場はいくらですか。",opts:["3,000円","5,000円","7,000円","10,000円"],ans:2,explain:"Mới 5000 yên, rẻ hơn 2000 = cũ 7000 yên (今の駐車場より2,000円安い)."},{q:"申し込みはどうすればいいですか。",opts:["メールで送る","社長に言う","総務部の田中さんに連絡する","自分で手続きする"],ans:2,explain:"Liên hệ phòng tổng vụ Tanaka (総務部（田中）まで)."}]}],Ne={email:"📧 Email",notice:"📋 Thông báo",menu:"🍜 Thực đơn",schedule:"📅 Lịch trình",chat:"💬 Hội thoại",letter:"✉️ Thư",sign:"🪧 Bảng hiệu",daily:"🏠 Cuộc sống",work:"💼 Công việc",minna:"📚 Minna"},fe=new Set(["ext-easy-1","menu-1","sign-2","schedule-1"]),K=[...je,...re].map(t=>({...t,recommendedLevel:fe.has(t.id)?"N5":"N4"})),J=ge.passages.map(t=>({id:t.id,title:t.title,theme:t.topic,icon:"📖",recommendedLevel:t.level,text:t.bodyJa,bodyFuri:t.bodyFuri,bodyVi:t.bodyVi,isReference:!0,questions:t.questions.map(o=>({id:o.id,q:o.prompt,opts:o.options,ans:o.answer,explain:o.explanation,lang:"vi"}))})),be=[...K,...J];function $({passage:t}){const{percent:o,cycle:h}=pe(),[g,x]=s.useState(!1),[b,m]=s.useState(!1),[y,l]=s.useState(!1),[p,S]=s.useState("idle"),c=s.useRef(null),v=ue(t.text,t.bodyFuri),a=he(v,t.romaji,t.text);s.useEffect(()=>()=>{const u=c.current;c.current=null,u==null||u.cancel()},[]);function j(){if(c.current){const k=c.current;c.current=null,k.cancel(),S("idle");return}if(ee()){S("muted");return}const u=U(v||t.text,{lang:"ja-JP",rate:.85,rejectOnError:!0});c.current=u,S("playing");function w(k){c.current===u&&(c.current=null,S(k))}u.promise.then(()=>w("idle"),()=>w("unavailable"))}return e.jsxs("div",{style:{"--v5-reader-scale":o/100},children:[e.jsxs("div",{className:"n4-rr-reading-tools",lang:"vi",role:"group","aria-label":"Hỗ trợ đọc đoạn văn",children:[e.jsx(xe,{percent:o,onClick:h}),e.jsx("button",{type:"button",className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:j,children:p==="playing"?"Dừng đọc":"Nghe đoạn văn"}),v&&v!==t.text&&e.jsx("button",{type:"button",className:"n4-btn n4-btn-ghost n4-btn-sm","aria-pressed":g,onClick:()=>x(u=>!u),children:"Hiragana"}),a&&e.jsx("button",{type:"button",className:"n4-btn n4-btn-ghost n4-btn-sm","aria-pressed":b,onClick:()=>m(u=>!u),children:"Romaji"}),t.bodyVi&&e.jsx("button",{type:"button",className:"n4-btn n4-btn-ghost n4-btn-sm","aria-pressed":y,onClick:()=>l(u=>!u),children:"Tiếng Việt"})]}),(p==="unavailable"||p==="muted")&&e.jsx("p",{lang:"vi",role:"status",children:p==="muted"?"Âm thanh đang tắt.":"Chưa phát được giọng đọc tiếng Nhật."}),e.jsx("div",{className:"n4-rr-reading-text",style:{fontSize:"calc(1rem * var(--v5-reader-scale, 1))"},lang:"ja",children:t.text}),g&&e.jsx("div",{className:"n4-rr-reading-text n4-rr-reading-help",style:{fontSize:"calc(.9rem * var(--v5-reader-scale, 1))"},lang:"ja",children:v}),b&&e.jsx("div",{className:"n4-rr-reading-text n4-rr-reading-help",style:{fontSize:"calc(.9rem * var(--v5-reader-scale, 1))"},lang:"ja-Latn",children:a}),y&&e.jsx("div",{className:"n4-rr-reading-text n4-rr-reading-help",style:{fontSize:"calc(.9rem * var(--v5-reader-scale, 1))"},lang:"vi",children:t.bodyVi})]})}function Y(t){return t.isReference?me(t.id):de(t.id)}const Se=K.filter(t=>t.recommendedLevel==="N5");function ye({nativeOnly:t}){const o=Z(),h=o?Se:be,[g,x]=s.useState("ext-easy-1"),[b,m]=s.useState(!1),y=s.useRef(null),l=h.findIndex(c=>c.id===g),p=h[l],S=s.useCallback(()=>{m(!0),x(h[(l+1)%h.length].id)},[l,h]);return e.jsxs("section",{className:"n4-rr-texts",lang:"vi","aria-label":"Bài đọc theo chủ đề",children:[e.jsxs("div",{className:"n4-rr-picker",children:[e.jsx("label",{htmlFor:"reading-passage-select",children:"Chọn bài đọc"}),e.jsxs("select",{id:"reading-passage-select",ref:y,value:g,onChange:c=>{m(!1),x(c.target.value)},children:[(o?["N5"]:["N5","N4"]).map(c=>e.jsx("optgroup",{label:`${c} — gợi ý luyện tập`,children:K.filter(v=>v.recommendedLevel===c).map(v=>e.jsx("option",{value:v.id,lang:"ja",children:v.title},v.id))},c)),!o&&e.jsx("optgroup",{label:"N4 · Kho tham chiếu",children:J.map(c=>e.jsx("option",{value:c.id,lang:"ja",children:c.title},c.id))})]}),e.jsxs("p",{children:["Mức luyện tập gợi ý ",p.recommendedLevel,"."]}),e.jsx(oe,{trainerId:"reading-room",domain:"reading",mode:"texts",title:p.title,label:"Luyện đoạn này",getConfigOptions:()=>({passage:p,speedHistory:H()}),startOpen:b,onNext:S,onReadingSpeed:ve},p.id)]}),t?e.jsxs(e.Fragment,{children:[e.jsxs("details",{children:[e.jsx("summary",{children:"Đọc trước đoạn văn"}),e.jsx($,{passage:p},p.id)]}),e.jsx(le,{illustration:Y(p)},p.id)]}):e.jsx(Ce,{passage:p,onNext:()=>{var c;x(h[(l+1)%h.length].id),(c=y.current)==null||c.focus()}},g)]})}function Ce({passage:t,onNext:o}){const{score:h,total:g,recordCorrect:x,recordWrong:b}=z(),[m,y]=s.useState({}),[l,p]=s.useState({}),[S,c]=s.useState(!1),[v,a]=s.useState(null),j=s.useRef(null),u=s.useRef(null),[w,k]=s.useState(H);s.useEffect(()=>{u.current=Date.now()},[]),s.useEffect(()=>{var r;S&&((r=j.current)==null||r.focus())},[S]);const B=s.useCallback((r,d)=>{l[r]===void 0&&y(n=>({...n,[r]:d}))},[l]),D=s.useCallback(r=>{if(m[r]===void 0||l[r])return;p(N=>({...N,[r]:!0})),(m[r]===t.questions[r].ans?x:b)(t.questions[r])},[m,t,l,x,b]),P=s.useCallback(()=>{const r={...l};t.questions.forEach((d,n)=>{if(l[n]||m[n]===void 0)return;r[n]=!0,(m[n]===d.ans?x:b)(d)}),p(r)},[m,t,l,x,b]),A=s.useCallback(()=>{var f;if(!u.current||!t)return;const r=(Date.now()-u.current)/1e3,d=t.charCount||((f=t.text)==null?void 0:f.replace(/\s/g,"").length)||100,n=Math.round(d/r*60);if(n<10||n>3e3)return;a(n);const N={date:new Date().toLocaleDateString("vi-VN"),cpm:n,title:t.title};k(E=>{const R=[N,...E].slice(0,10);try{localStorage.setItem(G,JSON.stringify(R))}catch(T){}return R})},[t]),L=s.useCallback(()=>{A(),c(!0)},[A]),q=Y(t);if(S)return e.jsxs("div",{className:"n4-result",children:[e.jsx("div",{className:"n4-result-icon",children:"📖"}),e.jsx("h2",{className:"n4-result-title",ref:j,tabIndex:-1,children:"Kết quả Phòng đọc hiểu"}),e.jsxs("div",{className:"n4-result-stats",children:[e.jsxs("div",{className:"n4-result-stat",children:[e.jsx("span",{className:"n4-result-stat-value",children:h}),e.jsx("span",{className:"n4-result-stat-label",children:"Đúng"})]}),e.jsxs("div",{className:"n4-result-stat",children:[e.jsx("span",{className:"n4-result-stat-value",children:g}),e.jsx("span",{className:"n4-result-stat-label",children:"Tổng câu hỏi"})]}),e.jsxs("div",{className:"n4-result-stat",children:[e.jsxs("span",{className:"n4-result-stat-value",children:[g>0?Math.round(h/g*100):0,"%"]}),e.jsx("span",{className:"n4-result-stat-label",children:"Tỉ lệ"})]}),v>0&&e.jsxs("div",{className:"n4-result-stat",children:[e.jsx("span",{className:"n4-result-stat-value",children:v}),e.jsx("span",{className:"n4-result-stat-label",children:"Ký tự/phút"})]})]}),e.jsx("p",{lang:"ja",children:t.title}),q&&e.jsx(F,{illustration:q}),e.jsx("button",{className:"n4-btn n4-btn-primary",onClick:o,children:"Bài tiếp theo →"}),w.length>0&&e.jsxs("div",{style:{marginTop:16,fontSize:"0.8rem",color:"var(--n4-text-muted)"},children:[e.jsx("div",{style:{marginBottom:4},children:"📈 Lịch sử tốc độ đọc (ký tự/phút):"}),w.slice(0,5).map((r,d)=>e.jsxs("div",{children:[r.date," — ",r.cpm," CPM (",r.title,")"]},d))]})]});const C=t.questions.every((r,d)=>m[d]!==void 0),i=t.questions.every((r,d)=>l[d]);return e.jsxs("div",{className:"n4-rr-container",children:[e.jsxs("div",{className:"n4-rr-header",children:[e.jsx("span",{className:"n4-rr-header-text",children:Ne[t.theme]||t.theme}),e.jsxs("span",{className:"n4-rr-header-text",children:["✅ ",h,"/",g]})]}),e.jsxs("div",{className:"n4-rr-passage",lang:"ja",children:[e.jsxs("div",{className:"n4-rr-passage-title",lang:"ja",children:[t.icon," ",t.title]}),e.jsx($,{passage:t})]}),e.jsx("div",{className:"n4-rr-questions",children:t.questions.map((r,d)=>{const n=l[d],N=n&&m[d]===r.ans;return e.jsxs("div",{className:`n4-rr-question${n?N?" correct":" wrong":""}`,children:[e.jsxs("div",{className:"n4-rr-q-label",lang:r.lang||"ja",children:[r.lang==="vi"?`Câu ${d+1}`:`問${d+1}`,". ",r.q]}),e.jsx("div",{className:"n4-rr-q-options",children:r.opts.map((f,E)=>{const R=m[d]===E,T=r.ans===E;let M="n4-rr-q-option";return n?T?M+=" correct-answer":R&&!T&&(M+=" wrong-answer"):R&&(M+=" selected"),e.jsxs("button",{onClick:()=>B(d,E),disabled:!!n,className:M,lang:r.lang||"ja","aria-pressed":R,children:[String.fromCharCode(65+E),". ",f,n&&T&&" ✅",n&&R&&!T&&" ❌"]},E)})}),n&&e.jsxs("div",{className:"n4-rr-explanation",children:["💡 ",r.explain]}),!n&&m[d]!==void 0&&e.jsx("button",{className:"n4-btn n4-btn-sm n4-btn-primary",style:{marginTop:8},onClick:()=>D(d),children:"Kiểm tra"})]},d)})}),i&&q&&e.jsx(F,{illustration:q}),e.jsxs("div",{className:"n4-rr-actions",children:[!i&&C&&e.jsx("button",{className:"n4-btn n4-btn-primary",onClick:P,children:"Kiểm tra tất cả"}),i&&e.jsx("button",{className:"n4-btn n4-btn-primary",onClick:L,children:"Xem kết quả"})]})]})}const ke=[{id:"texts",label:"Bài đọc theo chủ đề",icon:"📚"},{id:"passages",label:"Trinh thám",icon:"🕵️"},{id:"sentences",label:"Đọc câu",icon:"📝"},{id:"context",label:"Ngữ cảnh",icon:"🔍"}];function kt({mode:t="passages",nativeOnly:o=!1}){const[h,g]=s.useState("all"),[x,b]=s.useState("normal"),[m,y]=s.useState(10),l=ae(h),p=ie("grammar"),S=x==="easy"?5:x==="hard"?20:m,c=s.useMemo(()=>l.filter(a=>a.example&&typeof a.example=="string"&&a.example.length>5).map(a=>{var k;const j=(a.example||"").split("/"),w=(j[1]||"").trim().replace(/\([^)]*\)\s*/g,"").trim()||a.meaning;return{...a,sentence:((k=j[0])==null?void 0:k.trim())||a.example,translation:w}}),[l]),v=()=>{switch(t){case"texts":return e.jsx(ye,{nativeOnly:o});case"passages":return e.jsx(Q,{items:c});case"sentences":return c.length<4?e.jsxs("div",{className:"n4-empty-state",children:[e.jsx("div",{className:"n4-empty-state-icon",children:"📭"}),e.jsx("p",{children:"Không đủ câu ví dụ. Hãy chọn phần khác."})]}):e.jsx(O,{items:c,getQuestion:a=>a.sentence,getAnswer:a=>a.meaning,getQuestionDisplay:a=>a.sentence,getCorrectInfo:a=>({reading:a.reading||"",meaning:a.meaning}),getSrsKey:I.getKey,getSection:I.getSection,optionCount:4,maxQuestions:S,speakOnShow:!0,difficulty:x,srsAware:!0});case"context":return c.length<4?e.jsxs("div",{className:"n4-empty-state",children:[e.jsx("div",{className:"n4-empty-state-icon",children:"📭"}),e.jsx("p",{children:"Không đủ câu ví dụ. Hãy chọn phần khác."})]}):e.jsx(O,{items:c,getQuestion:a=>a.meaning,getAnswer:a=>a.word,getQuestionDisplay:a=>`🔍 ${a.meaning}`,getCorrectInfo:a=>({reading:a.reading||"",meaning:a.meaning}),getSrsKey:I.getKey,getSection:I.getSection,optionCount:4,maxQuestions:S,speakOnShow:!1,difficulty:x,srsAware:!0});default:return e.jsx(Q,{items:c})}};return e.jsx(se.Provider,{value:"reading-room",children:e.jsxs(te,{trainerId:"reading-room",mode:t,icon:"📖",title:"Phòng đọc hiểu",color:"var(--n4-cat-reading)",hearts:3,hazardSeconds:null,bodyLayout:"hybrid",rhythm:{warmup:1,bossAt:"end",bossCount:0,cooldown:0,totalItems:m},children:[t!=="texts"&&e.jsx(ne,{trainerId:"reading-room",activeMode:t,modes:ke,sections:p,section:h,onSectionChange:g,difficulty:x,onDifficultyChange:b,itemCount:m,onItemCountChange:y}),v()]})})}export{ke as MODES,K as READING_PASSAGES,J as REFERENCE_READING_PASSAGES,$ as ReadingPassageText,kt as default};
