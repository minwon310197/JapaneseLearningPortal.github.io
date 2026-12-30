const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ai-quiz-D5sZjfmH.js","./vendor-react-CABji7rU.js","./index-D_UekBH4.js","./vendor-supabase-DmOYvptW.js","./vendor-runtime-Dp1pzeXC.js","./vendor-router-CzG3w5BB.js","./vendor-icons-Dog2q4bX.js","./index-DeBpuMTh.css","./client-DBAZlc6X.js","./api-BJxEqCq4.js","./RichText-B5exptQ7.js","./learning-ink-CCv9RvS9.css","./ai-navigator-C9qnUNxP.js","./ai-cache-4c1XHjpi.js","./ai-mistakes-WUoms9UQ.js","./ai-jlpt-predictor-D5iv_N4B.js","./ai-wordmap-l1Vvr1zJ.js","./japanese-speech-C8bwRZdR.js","./presentation-B88kRQ8H.js","./japanese-learning-support-RE6DlxWl.js","./lesson-ruby-Bi5-dyHF.js","./minna-puzzle-sentences-Dk-hF2lq.js","./ai-story-Cn2KcApb.js","./ai-grammar-drill-hBpUO4q2.js","./ai-news-DwHuKGwS.js","./ai-lyrics-BmIZqXnu.js","./ai-diary-ppeSYwGu.js","./ai-scene-BBeyJ9fQ.js","./ai-kanji-detective-CR2oPDI2.js"])))=>i.map(i=>d[i]);
import{_ as k}from"./vendor-runtime-Dp1pzeXC.js";import{r as h,j as n}from"./vendor-react-CABji7rU.js";import{R as A}from"./RichText-B5exptQ7.js";import{t as $,v as w}from"./index-D_UekBH4.js";import{c as b,b as O,g as z,u as R,a as V}from"./client-DBAZlc6X.js";import{f as H,u as D,L as Y}from"./vendor-router-CzG3w5BB.js";async function U(e,t){const i=`Cho tôi 3 câu ví dụ tiếng Nhật (N4 level) sử dụng "${e}".
Mỗi câu gồm: 
1. Câu tiếng Nhật
2. Phiên âm (hiragana)
3. Nghĩa tiếng Việt
Format: mỗi ví dụ cách nhau 1 dòng trống.`;return b(i,t,{maxTokens:500,temperature:.8})}async function G(e,t){const i=`Kiểm tra ngữ pháp câu tiếng Nhật sau và chỉ ra lỗi (nếu có).
Giải thích bằng tiếng Việt:

"${e}"

Nếu đúng, nói "Câu đúng ngữ pháp!" và giải thích cấu trúc.
Nếu sai, sửa lại, giải thích lỗi, và cho ví dụ đúng.`;return b(i,t,{maxTokens:500,temperature:.3})}async function B(e,t){const i=`Tạo 1 đoạn hội thoại ngắn (4-6 câu) bằng tiếng Nhật ở trình độ N4 về chủ đề "${e}".
Format:
A: [câu tiếng Nhật]
B: [câu tiếng Nhật]
...

Sau đó dịch sang tiếng Việt.`;return b(i,t,{maxTokens:600,temperature:.8})}const F=(e,t,i,a,s)=>{const r={vocab:"từ vựng",grammar:"ngữ pháp",kanji:"kanji",mixed:"hỗn hợp (từ vựng + ngữ pháp + kanji)"},c={easy:"Dễ (N5-N4 cơ bản)",normal:"Trung bình (N4 chuẩn)",hard:"Khó (N4 trọng điểm, không vượt N4)"};let u=`Tạo CHÍNH XÁC ${t} câu hỏi trắc nghiệm JLPT ${r[e]||e}.
Độ khó: ${c[i]||i}.`;return a&&(u+=`
Thông tin học viên: ${a}`),s!=null&&s.length&&(u+=`
Tập trung mạnh vào điểm yếu sau: ${s.join(", ")}. Ít nhất 60% số câu phải trực tiếp kiểm tra các mục này hoặc mục rất gần với chúng.`),u+=`

QUAN TRỌNG: Trả lời CHÍNH XÁC dạng JSON array, KHÔNG có markdown, KHÔNG có text trước/sau.
Format:
[
  {
    "question": "câu hỏi (tiếng Nhật hoặc tiếng Việt tùy loại)",
    "choices": ["A", "B", "C", "D"],
    "answer": 0,
    "explanation": "giải thích tiếng Việt tại sao đáp án đúng"
  }
]

Quy tắc:
- Chỉ dùng kiến thức N5/N4 phục vụ JLPT N4; không tạo câu hỏi, đáp án hoặc giải thích dùng mẫu N3/N2/N1.
- "answer" là index 0-3 của đáp án đúng trong "choices"
- Các đáp án sai phải hợp lý (cùng loại, dễ nhầm)
- Mỗi câu PHẢI có giải thích chi tiết bằng tiếng Việt
- Câu hỏi từ vựng: cho nghĩa → chọn từ JP hoặc ngược lại
- Câu hỏi ngữ pháp: điền vào chỗ trống hoặc chọn mẫu đúng
- Câu hỏi kanji: cho kanji → chọn đọc/nghĩa đúng`,u};async function _n(e,t){const{type:i="mixed",count:a=5,difficulty:s="normal",personalized:r=!1}=e,c=r?O():null,u=r?z(i,8):null,l="You are a JLPT N4 quiz generator. Use only N5/N4 knowledge for JLPT N4 prep; do not introduce N3/N2/N1 grammar, vocabulary, or distractors. You MUST respond with ONLY a valid JSON array. No markdown, no explanation, no extra text — just the JSON array starting with [ and ending with ].",p=F(i,a,s,c,u),o=await b(p,t,{systemPrompt:l,maxTokens:2e3,temperature:.6,signal:e.signal,timeout:6e4,jsonMode:!0});let m;try{m=T(o)}catch(N){throw console.warn("[AI Quiz] Parse failed:",N.message),new Error("AI trả về format không hợp lệ. Thử chọn loại khác hoặc bấm Tạo Quiz lại.")}if(!Array.isArray(m)){const N=(m==null?void 0:m.questions)||(m==null?void 0:m.quiz)||(m==null?void 0:m.data);if(Array.isArray(N))m=N;else throw new Error("AI trả về format không hợp lệ. Vui lòng thử lại.")}const y=m.map(N=>({...N,answer:typeof N.answer=="string"?parseInt(N.answer,10):N.answer})).filter(N=>N.question&&Array.isArray(N.choices)&&N.choices.length>=2&&typeof N.answer=="number"&&!isNaN(N.answer)&&N.answer>=0&&N.answer<N.choices.length);if(y.length===0)throw console.warn("[AI Quiz] Parsed array but 0 valid questions. Raw count:",m.length),new Error(`AI tạo ${m.length} câu nhưng format không đúng. Thử lại.`);return y}async function K(e,t){const i=`Bạn là giáo viên chấm bài viết tiếng Nhật cho học viên Việt Nam trình độ N4.
Luôn trả lời bằng tiếng Việt.
Phân tích chi tiết, nhẹ nhàng, khích lệ.`,a=`Chấm và sửa bài viết tiếng Nhật sau:

"${e}"

Hãy trả lời theo format sau:
📊 ĐIỂM: [X/10]

✅ ĐIỂM TỐT:
- [liệt kê những gì viết tốt]

❌ LỖI CẦN SỬA:
- [lỗi 1]: [giải thích] → [cách sửa đúng]
- [lỗi 2]: ...

📝 BẢN SỬA:
[viết lại toàn bộ bài đã sửa]

💡 GỢI Ý CẢI THIỆN:
- [gợi ý cách diễn đạt tự nhiên hơn, từ vựng nâng cao hơn]

🌟 ĐÁNH GIÁ CHUNG:
[1-2 câu nhận xét tổng quan + khích lệ]`;return b(a,t,{systemPrompt:i,maxTokens:1500,temperature:.3})}const C=[{id:"restaurant",label:"🍽️ Nhà hàng",desc:"Gọi món, hỏi thực đơn",character:"nhân viên nhà hàng Nhật Bản"},{id:"hospital",label:"🏥 Bệnh viện",desc:"Khám bệnh, mô tả triệu chứng",character:"bác sĩ tại bệnh viện Nhật"},{id:"hotel",label:"🏨 Khách sạn",desc:"Check-in, hỏi dịch vụ",character:"lễ tân khách sạn"},{id:"station",label:"🚉 Ga tàu",desc:"Mua vé, hỏi đường",character:"nhân viên ga tàu"},{id:"shop",label:"🛍️ Mua sắm",desc:"Hỏi giá, size, màu",character:"nhân viên cửa hàng quần áo"},{id:"school",label:"🏫 Trường học",desc:"Hỏi bài, nói chuyện với bạn",character:"bạn cùng lớp người Nhật"},{id:"work",label:"💼 Công việc",desc:"Họp, xin phép, báo cáo",character:"đồng nghiệp Nhật (senpai)"},{id:"postoffice",label:"📮 Bưu điện",desc:"Gửi thư, bưu kiện",character:"nhân viên bưu điện"},{id:"bank",label:"🏦 Ngân hàng",desc:"Mở tài khoản, chuyển tiền",character:"nhân viên ngân hàng"},{id:"conbini",label:"🏪 Cửa hàng tiện lợi",desc:"Mua đồ, thanh toán",character:"nhân viên konbini"},{id:"phone",label:"📞 Gọi điện",desc:"Hẹn gặp, hỏi thông tin",character:"người nghe điện thoại"},{id:"jikoshoukai",label:"🙋 Tự giới thiệu",desc:"Giới thiệu bản thân",character:"người Nhật mới gặp tại bữa tiệc"}];async function I(e,t,i,a){const s=C.find(c=>c.id===e)||C[0],r=`Bạn đang đóng vai ${s.character} trong tình huống "${s.desc}" tại Nhật Bản.

QUY TẮC:
1. Trả lời bằng tiếng Nhật (N4 level, đơn giản)
2. Sau mỗi câu trả lời, LUÔN thêm phần đánh giá câu tiếng Nhật của học viên
3. Giữ vai nhất quán, tự nhiên

FORMAT trả lời (LUÔN theo format này):
🗣️ [Câu trả lời tiếng Nhật của bạn - nhập vai]

📖 Dịch: [dịch câu trả lời sang tiếng Việt]

📝 Đánh giá câu của bạn:
- Ngữ pháp: [đúng/có lỗi + sửa]
- Tự nhiên: [tự nhiên/hơi cứng + gợi ý]
- Từ vựng: [phù hợp/có thể dùng từ khác]
- Điểm: [X/10]`;return b(i,a,{systemPrompt:r,history:t,maxTokens:800,temperature:.7})}async function Q(e,t,i){const a=C.find(c=>c.id===e)||C[0],s="Bạn là giáo viên tiếng Nhật. Đánh giá tổng thể buổi luyện tập hội thoại.",r=`Hãy đánh giá tổng thể buổi luyện tập hội thoại tình huống "${a.label} - ${a.desc}".

Dựa trên các tin nhắn của học viên trong lịch sử hội thoại, hãy đưa ra:

📊 ĐIỂM TỔNG: [X/10]

🎯 Ngữ pháp: [★★★☆☆] - [nhận xét]
🗣️ Tự nhiên: [★★★☆☆] - [nhận xét]
📖 Từ vựng: [★★★☆☆] - [nhận xét]
🎌 Phù hợp tình huống: [★★★☆☆] - [nhận xét]

✅ Điểm mạnh: [liệt kê]
❌ Cần cải thiện: [liệt kê + gợi ý cụ thể]
📚 Từ vựng mới nên học: [5 từ liên quan tình huống]
💪 Lời khuyên: [1-2 câu khích lệ]`;return b(r,i,{systemPrompt:s,history:t,maxTokens:1e3,temperature:.4})}async function q(e,t){const i=`Bạn là chuyên gia phân tích ngữ pháp tiếng Nhật cho học viên Việt Nam trình độ N4.
Chỉ phân tích bằng kiến thức N5/N4 phục vụ JLPT N4; nếu câu có điểm vượt N4, ghi rõ "ngoài phạm vi N4" và không mở rộng sang N3/N2/N1.
Luôn trả lời chi tiết, dễ hiểu bằng tiếng Việt.`,a=`Phân tích chi tiết câu tiếng Nhật sau:

"${e}"

Trả lời theo format:

📝 CÂU GỐC: ${e}

🔍 PHÂN TÍCH TỪNG TỪ:
| Từ | Đọc | Nghĩa | Vai trò ngữ pháp |
|---|---|---|---|
| ... | ... | ... | ... |

📐 MẪU NGỮ PHÁP:
- [mẫu 1]: [giải thích ý nghĩa + cách dùng]
- [mẫu 2]: ...

🇻🇳 DỊCH: [bản dịch tiếng Việt tự nhiên]

🔄 CÁCH NÓI KHÁC:
- [câu thay thế 1 (JP)] → [dịch VN]
- [câu thay thế 2 (JP)] → [dịch VN]

📊 ĐỘ KHÓ: [N5/N4/ngoài phạm vi N4] — [giải thích ngắn]`;return b(a,t,{systemPrompt:i,maxTokens:1200,temperature:.3})}async function X(e){const t=O(),i=`Bạn là cố vấn học tập JLPT N4 cho học viên Việt Nam.
Dựa trên dữ liệu thực tế, đưa ra lời khuyên cụ thể, thực tế, đo lường được.
Luôn trả lời bằng tiếng Việt, trình bày rõ ràng.`,a=`Phân tích dữ liệu học tập và đưa ra lời khuyên:

📊 HỒ SƠ HỌC VIÊN:
${t}

Hãy trả lời theo format:

🎯 ĐÁNH GIÁ TỔNG QUAN:
- Trình độ hiện tại: [mô tả]
- Ước tính sẵn sàng JLPT N4: [X]%
- Xu hướng: [đang tiến bộ / cần cố gắng hơn]

📊 PHÂN TÍCH TỪNG KỸ NĂNG:
- 📖 Từ vựng: [★★★☆☆] — [nhận xét + gợi ý]
- 🈁 Kanji: [★★★☆☆] — [nhận xét + gợi ý]
- 📐 Ngữ pháp: [★★★☆☆] — [nhận xét + gợi ý]
- 🎧 Nghe: [★★★☆☆] — [nhận xét + gợi ý]
- 📖 Đọc: [★★★☆☆] — [nhận xét + gợi ý]

📋 KẾ HOẠCH HÔM NAY (15-30 phút):
1. [hoạt động 1] — [thời gian] phút
2. [hoạt động 2] — [thời gian] phút
3. [hoạt động 3] — [thời gian] phút

⚡ TOP 3 ĐIỂM YẾU CẦN TẬP TRUNG:
1. [điểm yếu + cách khắc phục cụ thể]
2. [...]
3. [...]

💪 ĐIỂM MẠNH:
- [liệt kê + khuyến khích duy trì]

🌟 LỜI KHUYÊN:
[2-3 câu khích lệ, động viên tiếp tục học]`;return b(a,e,{systemPrompt:i,maxTokens:1500,temperature:.5})}async function En(e,t,i,a){const s="You are a JLPT N4 learning analytics expert. You MUST respond with ONLY valid JSON. No markdown, no explanation — just a single JSON object starting with { and ending with }.",r=Object.entries(e).filter(([,p])=>p.total>0).map(([p,o])=>`${p}: ${o.correct}/${o.total} (${Math.round(o.correct/o.total*100)}%)`).join("; "),c=Object.entries(t).filter(([,p])=>$(p)<=2).slice(0,15).map(([p])=>{const o=p.split("-");return o.length>2?o.slice(2).join("-"):p}),u=`Phân tích dữ liệu học tập JLPT N4:
Thống kê: ${r||"Chưa có dữ liệu"}
Điểm yếu SRS: ${c.join(", ")||"Chưa có"}
Bookmarks: ${Object.values(i).flat().length} items

Trả JSON:
{
  "overallScore": 0-100,
  "categories": [{ "name": "tên", "accuracy": 0-100, "status": "strong/ok/weak", "tip": "gợi ý" }],
  "errorPatterns": [{ "pattern": "loại lỗi", "description": "mô tả", "fix": "cách sửa" }],
  "recommendations": [{ "action": "hành động", "target": "mục tiêu", "priority": "high/medium/low" }],
  "summary": "nhận xét tổng quan 2-3 câu tiếng Việt"
}`,l=await b(u,a,{systemPrompt:s,maxTokens:1500,temperature:.3,jsonMode:!0});return T(l)}async function $n(e,t,i){const a="You are a Japanese interactive story writer for Vietnamese N4 learners. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",r=`Tạo đoạn mở đầu truyện tương tác tiếng Nhật (${{easy:"N5-N4 cơ bản, câu ngắn",normal:"N4 chuẩn",hard:"N4 nâng cao"}[t]||"N4 chuẩn"}) về "${e}".

Trả JSON:
{
  "title": "tựa đề tiếng Nhật",
  "titleVn": "tựa đề tiếng Việt",
  "paragraph": "đoạn văn 3-4 câu tiếng Nhật (N4 level)",
  "paragraphVn": "dịch tiếng Việt",
  "vocab": [{ "word": "từ JP", "reading": "hiragana", "meaning": "nghĩa VN" }],
  "choices": [
    { "text": "lựa chọn 1 bằng tiếng Nhật", "textVn": "dịch VN" },
    { "text": "lựa chọn 2 bằng tiếng Nhật", "textVn": "dịch VN" },
    { "text": "lựa chọn 3 bằng tiếng Nhật", "textVn": "dịch VN" }
  ]
}`,c=await b(r,i,{systemPrompt:a,maxTokens:1500,temperature:.8,jsonMode:!0});return T(c)}async function zn(e,t,i){const a="You are a Japanese interactive story writer for Vietnamese N4 learners. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",r=`Tiếp tục truyện tương tác. Lịch sử:
${e.map((u,l)=>`Phần ${l+1}: ${u.paragraph}
Chọn: ${u.chosenChoice||""}`).join(`
`)}

Người chơi chọn: "${t}"

Viết đoạn tiếp theo (3-4 câu N4) và 3 lựa chọn mới.
${e.length>=4?'Đây là đoạn cuối — kết thúc truyện và thêm "isEnding": true, không cần choices.':""}

Trả JSON:
{
  "paragraph": "đoạn tiếp theo JP",
  "paragraphVn": "dịch VN",
  "vocab": [{ "word": "từ", "reading": "đọc", "meaning": "nghĩa" }],
  "choices": [{ "text": "JP", "textVn": "VN" }],
  "isEnding": false
}`,c=await b(r,i,{systemPrompt:a,maxTokens:1500,temperature:.8,jsonMode:!0});return T(c)}async function Rn(e,t){const i="You are a Japanese diary teacher for Vietnamese N4 learners. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",a=`Chấm nhật ký tiếng Nhật:
"${e}"

Trả JSON:
{
  "score": 75,
  "corrections": [{ "original": "câu gốc", "corrected": "câu đã sửa", "explanation": "giải thích VN" }],
  "goodPoints": ["điểm tốt 1", "điểm tốt 2"],
  "suggestions": ["gợi ý cải thiện 1", "gợi ý 2"],
  "rewritten": "toàn bộ nhật ký đã sửa và cải thiện",
  "newVocab": [{ "word": "từ mới nên học", "reading": "đọc", "meaning": "nghĩa" }],
  "encouragement": "lời khích lệ bằng tiếng Việt"
}`,s=await b(a,t,{systemPrompt:i,maxTokens:1500,temperature:.3,jsonMode:!0});return T(s)}async function Hn(e,t){const i="You are a Japanese N4 vocabulary expert. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",a=`Tạo mind map từ vựng cho từ "${e}" (N4 level).

Trả JSON:
{
  "center": { "word": "${e}", "reading": "hiragana", "meaning": "nghĩa VN" },
  "branches": [
    { "word": "từ liên quan", "reading": "hiragana", "meaning": "nghĩa", "relation": "loại quan hệ", "color": "màu CSS" }
  ]
}

Loại quan hệ: synonym, antonym, category, compound, similar-reading, related-topic, collocation, opposite
Màu: #4CAF50 (synonym), #F44336 (antonym), #2196F3 (category), #FF9800 (compound), #9C27B0 (similar), #00BCD4 (related), #795548 (collocation)
Tạo 6-8 branches đa dạng, ưu tiên từ N4-N5.`,s=await b(a,t,{systemPrompt:i,maxTokens:1e3,temperature:.7,jsonMode:!0});return T(s)}async function Dn(e,t,i,a){const s=`Bạn đang mô phỏng tình huống thực tế tại Nhật Bản: "${e}".

QUY TẮC:
1. Trả lời bằng tiếng Nhật (N4 level) — giữ vai nhất quán
2. SAU câu trả lời, LUÔN thêm đánh giá câu tiếng Nhật của học viên
3. Tự nhiên, thực tế

FORMAT:
🗣️ [Câu trả lời tiếng Nhật — nhập vai]

📖 Dịch: [tiếng Việt]

📝 Đánh giá:
- Ngữ pháp: [đúng/sai + sửa]
- Tự nhiên: [tự nhiên/cứng + gợi ý]
- Điểm: [X/10]`;return b(i,a,{systemPrompt:s,history:t,maxTokens:800,temperature:.7})}async function Yn(e,t,i,a){const s="You are a JLPT N4 grammar quiz generator. You MUST respond with ONLY a valid JSON array. No markdown, no explanation, no extra text — just the JSON array.",c=`Create ${i} MCQ grammar questions for JLPT N4 learners (Vietnamese speakers).
Difficulty: ${{easy:"Dễ (N5-N4 cơ bản)",normal:"Trung bình (N4)",hard:"Khó (N4 nâng cao)"}[t]||"N4"}.
${e!=null&&e.length?`Focus on these weak patterns: ${e.join(", ")}`:""}

Return ONLY this JSON array (no other text):
[{"question": "日本語の文＿＿正しい答え", "options": ["A", "B", "C", "D"], "answer": 0, "grammar": "grammar pattern name", "explanation": "Vietnamese explanation of why the answer is correct"}]

Rules:
- "question" must be a Japanese sentence with ＿＿ blank
- "options" array of exactly 4 choices (strings)
- "answer" is the 0-based index (0, 1, 2, or 3) of the correct option
- "grammar" is the related grammar pattern
- "explanation" is in Vietnamese
- Wrong options must be plausible (easy to confuse)
- Output ONLY the JSON array, starting with [ and ending with ]`,u=await b(c,a,{systemPrompt:s,maxTokens:2500,temperature:.4,jsonMode:!0}),l=T(u),p=Array.isArray(l)?l:(l==null?void 0:l.questions)||[];if(!Array.isArray(p)||p.length===0)throw new Error("AI không tạo được câu hỏi. Vui lòng thử lại.");return p.map(o=>{const m=o.options||o.choices;return{...o,options:m,choices:m}}).filter(o=>o.question&&Array.isArray(o.options)&&o.options.length>=2&&typeof o.answer=="number"&&o.answer>=0&&o.answer<o.options.length)}async function Un(e,t){const i="You are a Kanji expert for Vietnamese JLPT N4 learners. You MUST respond with ONLY valid JSON. No markdown, no explanation outside JSON — just a single JSON object starting with { and ending with }.",a=`Analyze this kanji in detail: ${e}

Return ONLY this JSON object:
{"kanji": "${e}", "meaning": "Vietnamese meaning", "onyomi": "ON reading", "kunyomi": "KUN reading", "hanviet": "Han-Viet reading", "strokes": 8, "radicals": [{"radical": "部首", "name": "radical name", "meaning": "meaning in Vietnamese"}], "etymology": "Origin story in Vietnamese (2-3 sentences)", "mnemonic": "Memory trick for Vietnamese learners (creative)", "lookalikes": [{"kanji": "similar kanji", "meaning": "meaning", "difference": "how to distinguish (Vietnamese)"}], "compounds": [{"word": "compound word", "reading": "hiragana", "meaning": "Vietnamese meaning"}], "funFact": "Fun fact about this kanji (1 sentence, Vietnamese)"}

All descriptions and explanations should be in Vietnamese.
Provide 2-3 radicals, 2-3 lookalikes, and 3-5 common compounds.
Output ONLY the JSON — no other text.`,s=await b(a,t,{systemPrompt:i,maxTokens:1200,temperature:.5,jsonMode:!0});return T(s)}async function Gn(e,t){const i="You are a Japanese text simplification expert for N4 learners. Rewrite toward N5/N4 only and label anything harder as outside N4 instead of teaching N3/N2/N1. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",a=`Đơn giản hóa văn bản sau sang N4 level:
"${e}"

Trả JSON:
{
  "original": "văn bản gốc",
  "simplified": "văn bản đã đơn giản hóa (N4, câu ngắn, từ đơn giản)",
  "simplifiedVn": "dịch VN",
  "annotations": [{ "word": "từ khó", "reading": "hiragana", "meaning": "nghĩa VN", "level": "ngoài phạm vi N4" }],
  "vocabList": [{ "word": "từ mới", "reading": "đọc", "meaning": "nghĩa", "example": "ví dụ ngắn" }],
  "comprehensionQs": [{ "question": "câu hỏi VN", "choices": ["A", "B", "C"], "answer": 0 }]
}`,s=await b(a,t,{systemPrompt:i,maxTokens:2e3,temperature:.3,jsonMode:!0});return T(s)}async function Bn(e,t,i){const a="You are a J-pop songwriter creating original N4-level Japanese lyrics. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",r=`Viết lời bài hát J-pop ngắn (N4 level):
Chủ đề: ${e}
Tâm trạng: ${{happy:"vui tươi",sad:"buồn nhẹ",energetic:"sôi động",calm:"nhẹ nhàng",romantic:"lãng mạn"}[t]||t}

Trả JSON:
{
  "title": "tựa đề JP",
  "titleVn": "tựa đề VN",
  "mood": "${t}",
  "sections": [
    {
      "type": "verse1/chorus/verse2",
      "lines": [
        { "jp": "dòng tiếng Nhật", "reading": "hiragana", "vn": "dịch VN" }
      ]
    }
  ],
  "vocabHighlights": [{ "word": "từ hay", "reading": "đọc", "meaning": "nghĩa", "note": "ghi chú" }],
  "grammarNotes": [{ "pattern": "mẫu ngữ pháp trong bài", "explanation": "giải thích VN" }]
}

Tạo 2 verse + 1 chorus, mỗi section 3-4 dòng. Dùng từ N4-N5.`,c=await b(r,i,{systemPrompt:a,maxTokens:1500,temperature:.8,jsonMode:!0});return T(c)}const W=`Features:
- /trainer/daily-practice: Luyện tập hằng ngày SRS (từ vựng + kanji + ngữ pháp)
- /trainer/vocab-dojo: Flashcard, Quiz, Match từ vựng
- /trainer/kanji-academy: Flashcard, Quiz, Nghe, Viết kanji
- /trainer/grammar-arena: Chia động từ, Trợ từ, Sắp xếp câu, Diễn đạt lại
- /trainer/listening-lab: Nghe chép, Radio N4, Nhận diện giọng nói
- /trainer/reading-room: Đọc hiểu (email, thực đơn, thông báo, lịch)
- /trainer/boss-battle: Boss fight nâng cao (hỗn hợp khó)
- /trainer/puzzle-world: Ô chữ, Tìm từ, Hangman
- /trainer/mind-tricks: Trí nhớ, Pattern, Tốc độ
- /trainer/story-mode: Phiêu lưu tình huống thực tế
- /trainer/minna-lessons: Bài 1-50 Minna no Nihongo (từ vựng + ngữ pháp)
- /trainer/jlpt-mock: 4 đề thi thử JLPT N4 đủ 85 câu (có đồng hồ), luyện từng phần, bài đọc thêm
- /dictionary: Tra từ trong thư viện và từ điển trực tuyến
- /tatoeba: Tra câu ví dụ Tatoeba
- /content/vocab: Tra cứu từ vựng N4 (bảng đầy đủ)
- /content/kanji: Tra cứu kanji N4 (bảng đầy đủ)
- /content/grammar: Tra cứu ngữ pháp N4 (bảng đầy đủ)
- /ai-tutor: Chat AI, kiểm tra ngữ pháp, tạo ví dụ, phân tích câu, cố vấn học tập, nhập vai, free talk
- /ai-tutor?feature=ai-quiz: Quiz AI cá nhân hóa theo điểm yếu
- /ai-tutor?feature=ai-grammar-drill: Bài tập ngữ pháp adaptive thích ứng
- /ai-tutor?feature=ai-mistakes: Phân tích lỗi sai & điểm yếu
- /ai-tutor?feature=ai-story: Truyện tương tác phân nhánh
- /ai-tutor?feature=ai-diary: Nhật ký tiếng Nhật, AI chấm & sửa
- /ai-tutor?feature=ai-wordmap: Mind map sơ đồ liên tưởng từ vựng
- /ai-tutor?feature=ai-jlpt-predictor: Dự đoán điểm JLPT dựa trên dữ liệu
- /ai-tutor?feature=ai-scene: Mô phỏng tình huống thực tế (quán ăn, bệnh viện...)
- /ai-tutor?feature=ai-kanji-detective: Giải mã kanji: bộ thủ, mẹo nhớ, ví dụ
- /ai-tutor?feature=ai-news: Đơn giản hóa tin tức tiếng Nhật
- /ai-tutor?feature=ai-lyrics: Học tiếng Nhật qua lời bài hát
- /settings: Cài đặt app, TTS, giao diện, backup`;async function Fn(e,t){const i=`You are a Japanese learning app assistant. Help user find the right feature. You MUST respond with ONLY valid JSON. No markdown, no extra text.

${W}`,a=`User muốn: "${e}"

Phân tích nhu cầu và gợi ý 2-4 tính năng CHÍNH XÁC nhất. Ưu tiên trainer routes (/trainer/...) cho luyện tập, AI features (/ai-tutor?feature=...) cho công cụ AI, content routes (/content/...) cho tra cứu.

Trả JSON (KHÔNG có markdown, KHÔNG có text khác):
{
  "recommendations": [
    { "path": "/route", "title": "tên tính năng", "icon": "emoji", "reason": "tại sao phù hợp với nhu cầu này (VN, 1 câu cụ thể)" }
  ],
  "tip": "mẹo học hiệu quả cho nhu cầu này (VN, 1-2 câu)"
}`,s=await b(a,t,{systemPrompt:i,maxTokens:600,temperature:.5,jsonMode:!0});return T(s)}function T(e){if(!e||typeof e!="string")throw new Error("AI không trả về dữ liệu. Vui lòng thử lại.");let t=e.replace(/```json?\s*/gi,"").replace(/```/g,"").trim();t=Z(t),t=t.replace(/,\s*([\]\}])/g,"$1").replace(/([{,]\s*)([a-zA-Z_]\w*)\s*:/g,'$1"$2":').replace(/:\s*'([^']*)'\s*([,\}\]])/g,': "$1"$2').replace(/\/\/[^\n]*/g,"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/[\x00-\x1F\x7F]/g,i=>i===`
`||i==="\r"||i==="	"?i:"").replace(/,\s*([\]\}])/g,"$1");try{return JSON.parse(t)}catch(i){const a=nn(t);if(a!==null)return a;const s=t.match(/\{[\s\S]*\}/),r=t.match(/\[[\s\S]*\]/),c=s?s[0]:r?r[0]:null;if(c&&c!==t)try{return JSON.parse(c)}catch(u){}throw console.warn("[AI parseJSON] Failed after all attempts:",i.message),new Error("AI trả về format không hợp lệ. Vui lòng thử lại.")}}function Z(e){for(let t=0;t<e.length;t++)if(e[t]==="{"||e[t]==="["){const i=e[t],a=i==="{"?"}":"]";let s=0,r=!1,c=!1;for(let u=t;u<e.length;u++){const l=e[u];if(c){c=!1;continue}if(l==="\\"){c=!0;continue}if(l==='"'){r=!r;continue}if(!r){if(l===i)s++;else if(l===a&&(s--,s===0))return e.substring(t,u+1)}}return e.substring(t)}return e}function nn(e){let t=!1,i=!1;const a=[];for(let r=0;r<e.length;r++){const c=e[r];if(i){i=!1;continue}if(c==="\\"){i=!0;continue}if(c==='"'){t=!t;continue}t||(c==="{"||c==="["?a.push(c):c==="}"?a.length&&a[a.length-1]==="{"&&a.pop():c==="]"&&a.length&&a[a.length-1]==="["&&a.pop())}if(a.length===0)return null;let s=e;for(t&&(s+='"'),s=s.replace(/,\s*"[^"]*$/,"").replace(/,\s*$/,"");a.length;){const r=a.pop();s+=r==="{"?"}":"]"}try{return JSON.parse(s)}catch(r){return null}}const tn=[{id:"chat",icon:"💬",name:"Chat AI",desc:"Hỏi đáp tự do bằng tiếng Việt hoặc Nhật",cat:"core"},{id:"grammar",icon:"✏️",name:"Kiểm tra ngữ pháp",desc:"Kiểm tra câu tiếng Nhật của bạn",cat:"core"},{id:"examples",icon:"📝",name:"Tạo ví dụ",desc:"Tạo câu ví dụ cho từ vựng/ngữ pháp",cat:"core"},{id:"conversation",icon:"🎭",name:"Hội thoại mẫu",desc:"Tạo hội thoại theo chủ đề",cat:"core"},{id:"writing",icon:"✍️",name:"Viết & chấm điểm",desc:"Viết bài JP, AI sửa và chấm",cat:"core"},{id:"roleplay",icon:"🎭",name:"Nhập vai",desc:"Nhập vai tình huống thực tế",cat:"core"},{id:"analyze",icon:"🔍",name:"Phân tích câu",desc:"Phân tích từng từ, ngữ pháp, nghĩa",cat:"core"},{id:"advisor",icon:"📊",name:"Cố vấn học tập",desc:"Lộ trình cá nhân hóa dựa trên dữ liệu",cat:"core"},{id:"freetalk",icon:"💬",name:"Trò chuyện tự do",desc:"Nói chuyện tự do bằng tiếng Nhật",cat:"core"},{id:"ai-quiz",icon:"🎯",name:"AI trắc nghiệm",desc:"Bài trắc nghiệm cá nhân hóa bằng AI",cat:"practice"},{id:"ai-grammar-drill",icon:"📝",name:"Luyện ngữ pháp AI",desc:"Luyện ngữ pháp thích ứng",cat:"practice"},{id:"ai-mistakes",icon:"🎯",name:"Phân tích lỗi sai",desc:"Phân tích lỗi sai và điểm yếu",cat:"practice"},{id:"ai-navigator",icon:"🤖",name:"Điều hướng AI",desc:"Chatbot đề xuất tính năng phù hợp",cat:"tools"},{id:"ai-jlpt-predictor",icon:"📊",name:"Dự đoán JLPT",desc:"Dự đoán điểm JLPT",cat:"tools"},{id:"ai-wordmap",icon:"🧩",name:"Bản đồ từ",desc:"Sơ đồ liên tưởng từ vựng",cat:"tools"},{id:"ai-story",icon:"📖",name:"Tạo truyện",desc:"Truyện tương tác phân nhánh",cat:"creative"},{id:"ai-news",icon:"📰",name:"Đơn giản hóa tin",desc:"Đơn giản hóa văn bản JP",cat:"creative"},{id:"ai-lyrics",icon:"🎵",name:"Lời bài hát",desc:"Học qua bài hát AI tạo",cat:"creative"},{id:"ai-diary",icon:"✍️",name:"Trợ lý nhật ký",desc:"Viết nhật ký JP, AI chấm và sửa",cat:"creative"},{id:"ai-scene",icon:"🎭",name:"Mô phỏng tình huống",desc:"Mô phỏng tình huống thực tế",cat:"creative"},{id:"ai-kanji-detective",icon:"🔍",name:"Thám tử kanji",desc:"Giải mã kanji: bộ thủ, mẹo nhớ",cat:"tools"}],en=h.lazy(()=>k(()=>import("./ai-quiz-D5sZjfmH.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url)),an=h.lazy(()=>k(()=>import("./ai-navigator-C9qnUNxP.js"),__vite__mapDeps([12,1,8,2,3,4,5,6,7,9,13,10,11]),import.meta.url)),sn=h.lazy(()=>k(()=>import("./ai-mistakes-WUoms9UQ.js"),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9,13,10,11]),import.meta.url)),rn=h.lazy(()=>k(()=>import("./ai-jlpt-predictor-D5iv_N4B.js"),__vite__mapDeps([15,1,2,3,4,5,6,7]),import.meta.url)),cn=h.lazy(()=>k(()=>import("./ai-wordmap-l1Vvr1zJ.js"),__vite__mapDeps([16,1,8,2,3,4,5,6,7,9,13,17,18,19,20,21,10,11]),import.meta.url)),on=h.lazy(()=>k(()=>import("./ai-story-Cn2KcApb.js"),__vite__mapDeps([22,1,8,2,3,4,5,6,7,9,17,18,19,20,21,10,11]),import.meta.url)),ln=h.lazy(()=>k(()=>import("./ai-grammar-drill-hBpUO4q2.js"),__vite__mapDeps([23,1,2,3,4,5,6,7,8,9,10,11]),import.meta.url)),hn=h.lazy(()=>k(()=>import("./ai-news-DwHuKGwS.js"),__vite__mapDeps([24,1,8,2,3,4,5,6,7,9,17,18,19,20,21,13,10,11]),import.meta.url)),un=h.lazy(()=>k(()=>import("./ai-lyrics-BmIZqXnu.js"),__vite__mapDeps([25,1,8,2,3,4,5,6,7,9,17,18,19,20,21,13,10,11]),import.meta.url)),dn=h.lazy(()=>k(()=>import("./ai-diary-ppeSYwGu.js"),__vite__mapDeps([26,1,8,2,3,4,5,6,7,9,17,18,19,20,21,10,11]),import.meta.url)),gn=h.lazy(()=>k(()=>import("./ai-scene-BBeyJ9fQ.js"),__vite__mapDeps([27,1,8,2,3,4,5,6,7,9,10,11]),import.meta.url)),mn=h.lazy(()=>k(()=>import("./ai-kanji-detective-CR2oPDI2.js"),__vite__mapDeps([28,1,8,2,3,4,5,6,7,9,17,18,19,20,21,13,10,11]),import.meta.url)),pn=[{label:"📝 Ngữ pháp hôm nay",prompt:"Dạy tôi 1 mẫu ngữ pháp JLPT quan trọng, kèm 3 ví dụ."},{label:"💬 Hội thoại",prompt:"Tạo 1 đoạn hội thoại ngắn JLPT về chủ đề mua sắm."},{label:"📖 Từ vựng",prompt:"Cho tôi 5 từ vựng JLPT về chủ đề nhà hàng, kèm ví dụ."},{label:"🎯 Luyện tập",prompt:"Cho tôi 3 câu hỏi trắc nghiệm ngữ pháp JLPT level."},{label:"✏️ Kiểm tra câu",prompt:"Kiểm tra câu này: 昨日、友達と映画を見ました。"},{label:"🔤 So sánh",prompt:"So sánh sự khác nhau giữa は và が trong tiếng Nhật."}],Nn=["Nhà hàng","Bệnh viện","Ga tàu","Mua sắm","Trường học","Công việc","Du lịch","Thời tiết"],vn=["今日何をしましたか？ (Hôm nay bạn làm gì?)","私の家族を紹介します (Giới thiệu gia đình)","週末の計画 (Kế hoạch cuối tuần)","好きな食べ物について (Về món ăn yêu thích)","日本に行きたい理由 (Lý do muốn đến Nhật)"],yn=["昨日、友達と一緒に映画を見に行きました。","この本は読みやすいですが、少し高いです。","明日、天気がよかったら、公園に行きましょう。","田中さんに日本語を教えてもらいました。","日本に行ったことがありますか。"],bn={"ai-quiz":en,"ai-grammar-drill":ln,"ai-mistakes":sn,"ai-navigator":an,"ai-jlpt-predictor":rn,"ai-wordmap":cn,"ai-story":on,"ai-news":hn,"ai-lyrics":un,"ai-diary":dn,"ai-scene":gn,"ai-kanji-detective":mn},S=tn.map(e=>({...e,comp:bn[e.id]})),xn=[{id:"explain",title:"Hỏi và giải thích",description:"Hiểu câu, ngữ pháp và cách dùng.",features:["chat","analyze","grammar","examples","advisor"]},{id:"practice",title:"Luyện tập",description:"Tạo bài tập và xem lại lỗi sai.",features:["ai-quiz","ai-grammar-drill","ai-mistakes","ai-kanji-detective"]},{id:"communicate",title:"Viết và hội thoại",description:"Viết, nhập vai và trò chuyện.",features:["writing","roleplay","freetalk","conversation","ai-diary","ai-scene"]},{id:"explore",title:"Khám phá",description:"Đọc và sáng tạo nội dung bổ trợ.",features:["ai-story","ai-news","ai-lyrics","ai-wordmap"]}],J="n4:ai:recent-tools:v1";function M(){try{return JSON.parse(localStorage.getItem(J)||"[]").filter(e=>S.some(t=>t.id===e)).slice(0,3)}catch(e){return[]}}function fn(e){try{localStorage.setItem(J,JSON.stringify([e,...M().filter(t=>t!==e)].slice(0,3)))}catch(t){}}function _(){const[e,t]=h.useState(V());h.useEffect(()=>{if(e<=0)return;const a=setInterval(()=>{const s=V();t(s),s<=0&&clearInterval(a)},1e3);return()=>clearInterval(a)},[e]);const i=h.useCallback(()=>t(V()),[]);return{cooldown:e,refreshCooldown:i}}function L({msg:e}){return n.jsx("div",{className:`n4-ai-msg ${e.role==="user"?"n4-ai-msg-user":"n4-ai-msg-bot"}`,children:n.jsx("div",{className:`n4-ai-bubble ${e.role==="user"?"n4-ai-bubble-user":"n4-ai-bubble-bot"}`,children:e.role==="user"?e.content:n.jsx(A,{text:e.content})})})}function jn({apiKey:e}){const[t,i]=h.useState(""),[a,s]=h.useState(null),[r,c]=h.useState(!1),u=h.useCallback(async()=>{if(!(!t.trim()||r)){c(!0),s(null);try{const l=await K(t.trim(),e);s(l)}catch(l){s(`❌ ${w(l)}`)}finally{c(!1)}}},[t,e,r]);return n.jsxs("div",{className:"n4-ai-tab-content",children:[n.jsxs("div",{className:"n4-ai-tab-intro",children:[n.jsx("h3",{children:"✍️ Luyện viết bằng AI"}),n.jsx("p",{children:"Viết tiếng Nhật → AI chấm điểm, sửa lỗi, gợi ý cải thiện"})]}),!a&&n.jsxs("div",{className:"n4-ai-prompts",children:[n.jsx("div",{className:"n4-ai-prompts-label",children:"💡 Gợi ý chủ đề:"}),n.jsx("div",{className:"n4-ai-prompts-grid",children:vn.map((l,p)=>n.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:()=>i(l.split(" (")[0]),children:l},p))})]}),n.jsx("textarea",{className:"n4-input n4-ai-textarea",value:t,onChange:l=>i(l.target.value),placeholder:"Viết tiếng Nhật tại đây... (ví dụ: 今日、私は友達と公園に行きました。)",rows:5,disabled:r}),n.jsxs("div",{className:"n4-ai-tab-actions",children:[n.jsx("button",{className:"n4-btn n4-btn-neon",onClick:u,disabled:r||!t.trim(),children:r?"⏳ Đang chấm...":"📝 Chấm bài"}),a&&n.jsx("button",{className:"n4-btn n4-btn-ghost",onClick:()=>{s(null),i("")},children:"🔄 Viết bài mới"})]}),a&&n.jsx("div",{className:"n4-card n4-ai-result",children:n.jsx("div",{className:"n4-ai-result-text",children:n.jsx(A,{text:a})})})]})}function kn({apiKey:e}){const[t,i]=h.useState(null),[a,s]=h.useState([]),[r,c]=h.useState(""),[u,l]=h.useState(!1),[p,o]=h.useState(null),m=h.useRef(null),y=h.useRef(null);h.useEffect(()=>{var g;(g=m.current)==null||g.scrollIntoView({behavior:"smooth"})},[a]);const N=h.useCallback(g=>{y.current=g.id,i(g),s([]),o(null),l(!0),I(g.id,[],`Xin chào, tôi muốn bắt đầu hội thoại tình huống "${g.desc}". Hãy bắt đầu trước.`,e).then(v=>{y.current===g.id&&s([{role:"assistant",content:v}])}).catch(v=>{y.current===g.id&&s([{role:"assistant",content:`❌ ${w(v)}`}])}).finally(()=>{y.current===g.id&&l(!1)})},[e]),d=h.useCallback(async()=>{if(!r.trim()||u)return;const g={role:"user",content:r.trim()};s(v=>[...v,g]),c(""),l(!0);try{const v=a.slice(-10).map(f=>({role:f.role,content:f.content})),x=await I(t.id,[...v,g],r.trim(),e);s(f=>[...f,{role:"assistant",content:x}])}catch(v){s(x=>[...x,{role:"assistant",content:`❌ ${w(v)}`}])}finally{l(!1)}},[r,a,t,e,u]),j=h.useCallback(async()=>{if(!(u||a.length<2)){l(!0);try{const g=a.map(x=>({role:x.role,content:x.content})),v=await Q(t.id,g,e);o(v)}catch(g){o(`❌ ${w(g)}`)}finally{l(!1)}}},[a,t,e,u]);return t?p?n.jsxs("div",{className:"n4-ai-tab-content",children:[n.jsx("div",{className:"n4-ai-tab-intro",children:n.jsxs("h3",{children:["📊 Đánh giá — ",t.label]})}),n.jsx("div",{className:"n4-card n4-ai-result",children:n.jsx("div",{className:"n4-ai-result-text",children:n.jsx(A,{text:p})})}),n.jsxs("div",{className:"n4-ai-tab-actions",children:[n.jsx("button",{className:"n4-btn n4-btn-neon",onClick:()=>N(t),children:"🔄 Thử lại"}),n.jsx("button",{className:"n4-btn n4-btn-ghost",onClick:()=>{i(null),o(null)},children:"📋 Chọn tình huống khác"})]})]}):n.jsxs("div",{className:"n4-ai-tab-content n4-ai-roleplay-active",children:[n.jsxs("div",{className:"n4-ai-roleplay-header",children:[n.jsxs("span",{children:[t.label," — ",t.character]}),n.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:j,disabled:u||a.length<2,children:"📊 Kết thúc & Đánh giá"})]}),n.jsxs("div",{className:"n4-ai-messages",children:[a.map((g,v)=>n.jsx(L,{msg:g},v)),u&&n.jsx("div",{className:"n4-ai-msg n4-ai-msg-bot",children:n.jsx("div",{className:"n4-ai-loading",children:"⏳ Đang trả lời..."})}),n.jsx("div",{ref:m})]}),n.jsxs("div",{className:"n4-ai-input-area",children:[n.jsx("input",{className:"n4-input n4-ai-input",value:r,onChange:g=>c(g.target.value),onKeyDown:g=>{g.key==="Enter"&&!g.shiftKey&&(g.preventDefault(),d())},placeholder:"Trả lời bằng tiếng Nhật...",disabled:u}),n.jsx("button",{className:"n4-btn n4-btn-primary",disabled:u||!r.trim(),onClick:d,children:u?"⏳":"📨"})]})]}):n.jsxs("div",{className:"n4-ai-tab-content",children:[n.jsxs("div",{className:"n4-ai-tab-intro",children:[n.jsx("h3",{children:"🎭 Nhập vai AI nâng cao"}),n.jsx("p",{children:"Nhập vai tình huống thực tế — AI vừa đối thoại vừa đánh giá câu của bạn"})]}),n.jsx("div",{className:"n4-ai-roleplay-grid",children:C.map(g=>n.jsxs("button",{className:"n4-card n4-ai-roleplay-card",onClick:()=>N(g),children:[n.jsx("div",{className:"n4-ai-roleplay-icon",children:g.label.split(" ")[0]}),n.jsxs("div",{className:"n4-ai-roleplay-info",children:[n.jsx("div",{className:"n4-ai-roleplay-name",children:g.label.substring(g.label.indexOf(" ")+1)}),n.jsx("div",{className:"n4-ai-roleplay-desc",children:g.desc})]})]},g.id))})]})}function Tn({apiKey:e}){const[t,i]=h.useState(""),[a,s]=h.useState(null),[r,c]=h.useState(!1),u=h.useCallback(async()=>{if(!(!t.trim()||r)){c(!0),s(null);try{const l=await q(t.trim(),e);s(l)}catch(l){s(`❌ ${w(l)}`)}finally{c(!1)}}},[t,e,r]);return n.jsxs("div",{className:"n4-ai-tab-content",children:[n.jsxs("div",{className:"n4-ai-tab-intro",children:[n.jsx("h3",{children:"🔍 Phân tích câu bằng AI"}),n.jsx("p",{children:"Dán câu tiếng Nhật → phân tích từng từ, ngữ pháp, dịch nghĩa"})]}),!a&&n.jsxs("div",{className:"n4-ai-prompts",children:[n.jsx("div",{className:"n4-ai-prompts-label",children:"📝 Câu mẫu:"}),n.jsx("div",{className:"n4-ai-prompts-grid",children:yn.map((l,p)=>n.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:()=>i(l),children:l},p))})]}),n.jsxs("div",{className:"n4-ai-input-area",children:[n.jsx("input",{className:"n4-input n4-ai-input",value:t,onChange:l=>i(l.target.value),onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),u())},placeholder:"Nhập câu tiếng Nhật cần phân tích...",disabled:r}),n.jsxs("button",{className:"n4-btn n4-btn-neon",disabled:r||!t.trim(),onClick:u,children:[r?"⏳":"🔍"," Phân tích"]})]}),a&&n.jsxs("div",{className:"n4-card n4-ai-result",children:[n.jsx("div",{className:"n4-ai-result-text",children:n.jsx(A,{text:a})}),n.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:()=>{s(null),i("")},children:"🔄 Phân tích câu khác"})]})]})}function wn({apiKey:e}){const[t,i]=h.useState(null),[a,s]=h.useState(!1),r=h.useCallback(async()=>{s(!0),i(null);try{const c=await X(e);i(c)}catch(c){i(`❌ ${w(c)}`)}finally{s(!1)}},[e]);return h.useEffect(()=>{!t&&!a&&r()},[]),n.jsxs("div",{className:"n4-ai-tab-content",children:[n.jsxs("div",{className:"n4-ai-tab-intro",children:[n.jsx("h3",{children:"📊 Cố vấn học tập AI"}),n.jsx("p",{children:"AI phân tích dữ liệu học tập → đề xuất lộ trình cá nhân hóa"})]}),a&&n.jsxs("div",{className:"n4-aiq-loading",children:[n.jsx("div",{className:"n4-loading-spinner"}),n.jsx("p",{children:"🔍 Đang phân tích dữ liệu học tập..."})]}),t&&n.jsxs(n.Fragment,{children:[n.jsx("div",{className:"n4-card n4-ai-result",children:n.jsx("div",{className:"n4-ai-result-text",children:n.jsx(A,{text:t})})}),n.jsx("div",{className:"n4-ai-tab-actions",children:n.jsx("button",{className:"n4-btn n4-btn-neon",onClick:r,disabled:a,children:"🔄 Phân tích lại"})})]})]})}function Sn({apiKey:e}){const[t,i]=h.useState([]),[a,s]=h.useState(""),[r,c]=h.useState(!1),{cooldown:u,refreshCooldown:l}=_(),p=h.useRef(null);h.useEffect(()=>{var d;(d=p.current)==null||d.scrollIntoView({behavior:"smooth"})},[t]);const o=["今日の天気 (Thời tiết hôm nay)","好きな音楽 (Nhạc yêu thích)","週末の予定 (Kế hoạch cuối tuần)","最近のニュース (Tin tức gần đây)","日本の文化 (Văn hóa Nhật)","趣味について (Về sở thích)","旅行の話 (Chuyện du lịch)"],m=o[new Date().getDay()%o.length],y=h.useCallback(async d=>{const j=d||a.trim();if(!j)return;s("");const g={role:"user",content:j},v=[...t,g];i(v),c(!0);try{const x=`You are a friendly Japanese conversation partner for a Vietnamese learner at JLPT N5-N4 level.
Rules:
- Reply primarily in Japanese (N5-N4 level), keep sentences short and simple
- After your Japanese reply, add a brief Vietnamese note if there's a correction
- If the user makes a grammar/vocab mistake, gently correct inline: ❌ wrong → ✅ correct
- Suggest natural alternatives when appropriate
- Keep the conversation flowing naturally
- Today's suggested topic: ${m}`,f=v.map(P=>({role:P.role,content:P.content})),E=await b(j,e,{systemPrompt:x,extraMessages:f.slice(-10)});i(P=>[...P,{role:"assistant",content:E}])}catch(x){i(f=>[...f,{role:"assistant",content:`⚠️ ${w(x)}`}]),l()}finally{c(!1)}},[e,a,t,m,l]),N=r||u>0;return n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--n4-sp-2)",padding:"var(--n4-sp-3) 0"},children:[n.jsxs("div",{className:"n4-ai-glass",style:{fontSize:"0.875rem",textAlign:"center"},children:["💡 Chủ đề hôm nay: ",n.jsx("strong",{children:m})," — hoặc nói bất kỳ điều gì!"]}),u>0&&n.jsxs("div",{className:"n4-ai-glass",style:{fontSize:"0.875rem",textAlign:"center",color:"var(--n4-warning, #f59e0b)"},children:["Bạn có thể gửi yêu cầu mới sau ",u," giây."]}),n.jsxs("div",{className:"n4-ai-chat",children:[t.length===0&&n.jsxs("div",{style:{textAlign:"center",color:"var(--n4-text-muted)",padding:"var(--n4-sp-4) 0"},children:[n.jsx("div",{style:{fontSize:"2rem"},children:"💬"}),n.jsx("p",{children:"Bắt đầu nói chuyện bằng tiếng Nhật!"}),n.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"center",marginTop:8},children:[n.jsx("button",{className:"n4-btn n4-btn-neon n4-btn-sm",onClick:()=>y("こんにちは！今日は何について話しましょうか？"),disabled:N,children:"こんにちは"}),n.jsx("button",{className:"n4-btn n4-btn-neon n4-btn-sm",onClick:()=>y(m.split("(")[0].trim()+"について話しましょう"),disabled:N,children:"📌 Chủ đề hôm nay"})]})]}),t.map((d,j)=>n.jsx(L,{msg:d},j)),r&&n.jsx("div",{className:"n4-ai-msg n4-ai-msg-bot",children:n.jsx("div",{className:"n4-ai-bubble n4-ai-bubble-bot",children:n.jsx("em",{children:"..."})})}),n.jsx("div",{ref:p})]}),n.jsxs("div",{style:{display:"flex",gap:"var(--n4-sp-1)"},children:[n.jsx("input",{className:"n4-input",style:{flex:1},value:a,onChange:d=>s(d.target.value),placeholder:"日本語で話してください...",onKeyDown:d=>{d.key==="Enter"&&y()},disabled:N}),n.jsx("button",{className:"n4-btn n4-btn-primary",onClick:()=>y(),disabled:N||!a.trim(),children:r?"⏳":u>0?`${u}s`:"📤"}),t.length>0&&n.jsx("button",{className:"n4-btn n4-btn-ghost",onClick:()=>i([]),children:"🗑️"})]})]})}function Cn({mode:e,apiKey:t}){const[i,a]=h.useState([]),[s,r]=h.useState(""),[c,u]=h.useState(!1),{cooldown:l,refreshCooldown:p}=_(),o=h.useRef(null);h.useEffect(()=>{var d;(d=o.current)==null||d.scrollIntoView({behavior:"smooth"})},[i]);const m=h.useCallback(async d=>{if(!(d!=null&&d.trim())||c)return;const j={role:"user",content:d.trim()};a(g=>[...g,j]),r(""),u(!0);try{const g=i.slice(-10).map(x=>({role:x.role,content:x.content}));let v;e==="grammar"?(v=await G(d.trim(),t),a(x=>{const f=[...x];return f[f.length-1]={role:"user",content:`[Kiểm tra] ${d.trim()}`},f})):e==="examples"?(v=await U(d.trim(),t),a(x=>{const f=[...x];return f[f.length-1]={role:"user",content:`[Ví dụ] ${d.trim()}`},f})):e==="conversation"?(v=await B(d.trim(),t),a(x=>{const f=[...x];return f[f.length-1]={role:"user",content:`🎭 Hội thoại: ${d.trim()}`},f})):v=await b(d.trim(),t,{history:g}),a(x=>[...x,{role:"assistant",content:v}])}catch(g){a(v=>[...v,{role:"assistant",content:`❌ ${w(g)}`}]),p()}finally{u(!1)}},[t,i,c,e,p]),y=c||l>0,N=e==="grammar"?"Nhập câu tiếng Nhật để kiểm tra...":e==="examples"?"Nhập từ/mẫu ngữ pháp cần ví dụ...":"Hỏi gì đó bằng tiếng Việt hoặc tiếng Nhật...";return n.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100%",gap:8},children:[l>0&&n.jsxs("div",{className:"n4-ai-glass",style:{fontSize:"0.875rem",textAlign:"center",color:"var(--n4-warning, #f59e0b)"},children:["Bạn có thể gửi yêu cầu mới sau ",l," giây."]}),i.length===0&&n.jsxs("div",{className:"n4-ai-prompts",children:[e==="chat"&&n.jsxs("div",{children:[n.jsx("div",{className:"n4-ai-prompts-label",children:"⚡ Gợi ý nhanh:"}),n.jsx("div",{className:"n4-ai-prompts-grid",children:pn.map((d,j)=>n.jsx("button",{className:"n4-btn n4-btn-neon n4-btn-sm",onClick:()=>m(d.prompt),children:d.label},j))})]}),e==="conversation"&&n.jsxs("div",{children:[n.jsx("div",{className:"n4-ai-prompts-label",children:"🎭 Chọn chủ đề:"}),n.jsx("div",{className:"n4-ai-prompts-grid",children:Nn.map(d=>n.jsx("button",{className:"n4-btn n4-btn-neon n4-btn-sm",onClick:()=>m(d),children:d},d))})]})]}),n.jsxs("div",{className:"n4-ai-messages",style:{flex:1},children:[i.map((d,j)=>n.jsx(L,{msg:d},j)),c&&n.jsx("div",{className:"n4-ai-msg n4-ai-msg-bot",children:n.jsx("div",{className:"n4-ai-loading",children:"⏳ Đang suy nghĩ..."})}),n.jsx("div",{ref:o})]}),n.jsxs("div",{className:"n4-ai-input-area",children:[n.jsx("input",{className:"n4-input n4-ai-input",value:s,onChange:d=>r(d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.shiftKey&&(d.preventDefault(),m(s))},placeholder:N,disabled:y}),n.jsx("button",{className:"n4-btn n4-btn-primary",disabled:y||!s.trim(),onClick:()=>m(s),children:c?"⏳":l>0?`${l}s`:"📨"}),i.length>0&&n.jsx("button",{className:"n4-btn n4-btn-ghost",onClick:()=>a([]),children:"🗑️"})]})]})}function An({featureId:e,apiKey:t}){const i=S.find(a=>a.id===e);if(!i)return null;switch(e){case"chat":case"grammar":case"examples":case"conversation":return n.jsx(Cn,{mode:e,apiKey:t});case"writing":return n.jsx(jn,{apiKey:t});case"roleplay":return n.jsx(kn,{apiKey:t});case"analyze":return n.jsx(Tn,{apiKey:t});case"advisor":return n.jsx(wn,{apiKey:t});case"freetalk":return n.jsx(Sn,{apiKey:t})}if(i.comp){const a=i.comp;return n.jsx(h.Suspense,{fallback:n.jsx("div",{style:{textAlign:"center",padding:40,color:"var(--n4-text-muted)"},children:"⏳ Đang tải..."}),children:n.jsx(a,{})})}return null}function Pn(){const{aiKey:e,hasKey:t,isLoggedIn:i}=R(),[a,s]=H(),r=D(),c=a.get("feature")||null,u=h.useCallback(o=>{o?(fn(o),s({feature:o},{replace:!0})):r("/ai-tutor",{replace:!0})},[s,r]);if(h.useEffect(()=>{if(!c)return;const o=m=>{m.key==="Escape"&&u(null)};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[c,u]),!i||!t)return n.jsxs("div",{className:"n4-dashboard n4-page-enter n4-ai-nokey",children:[n.jsx("div",{className:"n4-ai-nokey-icon",children:"✨"}),n.jsx("h2",{children:"AI hỗ trợ học tập"}),n.jsx("p",{className:"n4-ai-nokey-desc",children:i?"Đang chờ AI key từ hệ thống...":"Vui lòng đăng nhập để sử dụng tính năng này."}),!i&&n.jsx(Y,{to:"/profile",className:"n4-btn n4-btn-primary n4-ai-nokey-settings",children:"Đăng nhập"})]});if(c){const o=S.find(m=>m.id===c);return n.jsxs("div",{className:"n4-dashboard n4-page-enter n4-ai-scene",children:[n.jsxs("div",{className:"n4-ai-scene-header",children:[n.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:()=>u(null),children:"← Quay lại"}),n.jsxs("h2",{className:"n4-ai-scene-title",children:[o==null?void 0:o.icon," ",o==null?void 0:o.name]})]}),n.jsxs("div",{className:"n4-ai-scene-content",children:[n.jsx("p",{className:"n4-ai-generated-label",role:"note",children:"Nội dung do AI tạo · hãy kiểm tra lại thông tin quan trọng"}),n.jsx(An,{featureId:c,apiKey:e})]})]})}const l=M().map(o=>S.find(m=>m.id===o)).filter(Boolean),p=S.find(o=>o.id==="ai-mistakes")||S[0];return n.jsxs("div",{className:"n4-arranged-page n4-page-enter n4-ai-dashboard-page",children:[n.jsx("div",{className:"n4-ai-dashboard-header",children:n.jsxs("div",{children:[n.jsx("p",{className:"n4-kicker",children:"Tùy chọn trực tuyến"}),n.jsx("h1",{className:"n4-ai-dashboard-title",children:"AI hỗ trợ học tập"}),n.jsx("p",{className:"n4-ai-dashboard-subtitle",children:"Chọn theo việc bạn muốn làm. Nội dung cốt lõi vẫn dùng được khi ngoại tuyến."})]})}),n.jsxs("section",{className:"n4-feature-hero n4-ai-recommended",children:[n.jsxs("div",{children:[n.jsx("span",{className:"n4-domain-badge",children:"Được đề xuất"}),n.jsx("h2",{children:p.name}),n.jsx("p",{children:p.desc}),n.jsx("small",{children:"Nội dung do AI tạo · cần kiểm tra lại thông tin quan trọng"})]}),n.jsx("button",{className:"n4-btn n4-btn-primary",type:"button",onClick:()=>u(p.id),children:"Mở công cụ"})]}),l.length>0&&n.jsxs("section",{className:"n4-ai-recent","aria-labelledby":"ai-recent-title",children:[n.jsx("div",{className:"n4-section-heading",children:n.jsx("h2",{id:"ai-recent-title",children:"Gần đây"})}),n.jsx("div",{children:l.map(o=>n.jsx("button",{type:"button",onClick:()=>u(o.id),children:o.name},o.id))})]}),n.jsx("div",{className:"n4-ai-task-groups",children:xn.map((o,m)=>n.jsxs("details",{open:m===0,children:[n.jsxs("summary",{children:[n.jsxs("span",{children:[n.jsx("strong",{children:o.title}),n.jsx("small",{children:o.description})]}),n.jsx("b",{children:o.features.length})]}),n.jsx("div",{className:"n4-ai-tool-list",children:o.features.map(y=>S.find(N=>N.id===y)).filter(Boolean).map(y=>n.jsxs("button",{type:"button",onClick:()=>u(y.id),children:[n.jsxs("span",{children:[n.jsx("strong",{children:y.name}),n.jsx("small",{children:y.desc})]}),n.jsx("em",{children:y.comp?"Trực tuyến":"AI"})]},y.id))})]},o.id))}),n.jsx("p",{className:"n4-ai-local-note",children:"Không có mạng? Bạn vẫn có thể học nội dung, dùng SRS và luyện các trainer cục bộ trong mục Luyện tập."})]})}const Kn=Object.freeze(Object.defineProperty({__proto__:null,default:Pn},Symbol.toStringTag,{value:"Module"}));export{En as a,Hn as b,$n as c,zn as d,Yn as e,Bn as f,_n as g,Dn as h,Un as i,Kn as j,Fn as n,Rn as r,Gn as s};
