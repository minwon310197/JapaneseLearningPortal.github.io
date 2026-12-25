import{c as l,b as k,g as S}from"./client-DxjOmxHe.js";import{D as ln,E as mn,G as pn,O as dn,S as Nn,_ as yn,d as fn,e as vn,f as kn,h as bn,i as Tn,a as wn,j as Sn,k as xn,n as On,s as Cn}from"./client-DxjOmxHe.js";import{aF as x}from"./index-5z0JWqIF.js";import"./api-BJxEqCq4.js";import"./vendor-react-CRWjnRfr.js";import"./vendor-supabase-DmOYvptW.js";import"./vendor-runtime-Dp1pzeXC.js";import"./vendor-router-BHh23Yju.js";import"./vendor-icons-1ntaGVlU.js";async function U(n,t){const e=`Cho tôi 3 câu ví dụ tiếng Nhật (N4 level) sử dụng "${n}".
Mỗi câu gồm: 
1. Câu tiếng Nhật
2. Phiên âm (hiragana)
3. Nghĩa tiếng Việt
Format: mỗi ví dụ cách nhau 1 dòng trống.`;return l(e,t,{maxTokens:500,temperature:.8})}async function G(n,t){const e=`Kiểm tra ngữ pháp câu tiếng Nhật sau và chỉ ra lỗi (nếu có).
Giải thích bằng tiếng Việt:

"${n}"

Nếu đúng, nói "Câu đúng ngữ pháp!" và giải thích cấu trúc.
Nếu sai, sửa lại, giải thích lỗi, và cho ví dụ đúng.`;return l(e,t,{maxTokens:500,temperature:.3})}async function R(n,t){const e=`Tạo 1 đoạn hội thoại ngắn (4-6 câu) bằng tiếng Nhật ở trình độ N4 về chủ đề "${n}".
Format:
A: [câu tiếng Nhật]
B: [câu tiếng Nhật]
...

Sau đó dịch sang tiếng Việt.`;return l(e,t,{maxTokens:600,temperature:.8})}const O=(n,t,e,a,i)=>{const r={vocab:"từ vựng",grammar:"ngữ pháp",kanji:"kanji",mixed:"hỗn hợp (từ vựng + ngữ pháp + kanji)"},o={easy:"Dễ (N5-N4 cơ bản)",normal:"Trung bình (N4 chuẩn)",hard:"Khó (N4 trọng điểm, không vượt N4)"};let h=`Tạo CHÍNH XÁC ${t} câu hỏi trắc nghiệm JLPT ${r[n]||n}.
Độ khó: ${o[e]||e}.`;return a&&(h+=`
Thông tin học viên: ${a}`),i!=null&&i.length&&(h+=`
Tập trung mạnh vào điểm yếu sau: ${i.join(", ")}. Ít nhất 60% số câu phải trực tiếp kiểm tra các mục này hoặc mục rất gần với chúng.`),h+=`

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
- Câu hỏi kanji: cho kanji → chọn đọc/nghĩa đúng`,h};async function B(n,t){const{type:e="mixed",count:a=5,difficulty:i="normal",personalized:r=!1}=n,o=r?k():null,h=r?S(e,8):null,g="You are a JLPT N4 quiz generator. Use only N5/N4 knowledge for JLPT N4 prep; do not introduce N3/N2/N1 grammar, vocabulary, or distractors. You MUST respond with ONLY a valid JSON array. No markdown, no explanation, no extra text — just the JSON array starting with [ and ending with ].",m=O(e,a,i,o,h),s=await l(m,t,{systemPrompt:g,maxTokens:2e3,temperature:.6,signal:n.signal,timeout:6e4,jsonMode:!0});let u;try{u=p(s)}catch(c){throw console.warn("[AI Quiz] Parse failed:",c.message),new Error("AI trả về format không hợp lệ. Thử chọn loại khác hoặc bấm Tạo Quiz lại.")}if(!Array.isArray(u)){const c=(u==null?void 0:u.questions)||(u==null?void 0:u.quiz)||(u==null?void 0:u.data);if(Array.isArray(c))u=c;else throw new Error("AI trả về format không hợp lệ. Vui lòng thử lại.")}const N=u.map(c=>({...c,answer:typeof c.answer=="string"?parseInt(c.answer,10):c.answer})).filter(c=>c.question&&Array.isArray(c.choices)&&c.choices.length>=2&&typeof c.answer=="number"&&!isNaN(c.answer)&&c.answer>=0&&c.answer<c.choices.length);if(N.length===0)throw console.warn("[AI Quiz] Parsed array but 0 valid questions. Raw count:",u.length),new Error(`AI tạo ${u.length} câu nhưng format không đúng. Thử lại.`);return N}async function D(n,t){const e=`Bạn là giáo viên chấm bài viết tiếng Nhật cho học viên Việt Nam trình độ N4.
Luôn trả lời bằng tiếng Việt.
Phân tích chi tiết, nhẹ nhàng, khích lệ.`,a=`Chấm và sửa bài viết tiếng Nhật sau:

"${n}"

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
[1-2 câu nhận xét tổng quan + khích lệ]`;return l(a,t,{systemPrompt:e,maxTokens:1500,temperature:.3})}const f=[{id:"restaurant",label:"🍽️ Nhà hàng",desc:"Gọi món, hỏi thực đơn",character:"nhân viên nhà hàng Nhật Bản"},{id:"hospital",label:"🏥 Bệnh viện",desc:"Khám bệnh, mô tả triệu chứng",character:"bác sĩ tại bệnh viện Nhật"},{id:"hotel",label:"🏨 Khách sạn",desc:"Check-in, hỏi dịch vụ",character:"lễ tân khách sạn"},{id:"station",label:"🚉 Ga tàu",desc:"Mua vé, hỏi đường",character:"nhân viên ga tàu"},{id:"shop",label:"🛍️ Mua sắm",desc:"Hỏi giá, size, màu",character:"nhân viên cửa hàng quần áo"},{id:"school",label:"🏫 Trường học",desc:"Hỏi bài, nói chuyện với bạn",character:"bạn cùng lớp người Nhật"},{id:"work",label:"💼 Công việc",desc:"Họp, xin phép, báo cáo",character:"đồng nghiệp Nhật (senpai)"},{id:"postoffice",label:"📮 Bưu điện",desc:"Gửi thư, bưu kiện",character:"nhân viên bưu điện"},{id:"bank",label:"🏦 Ngân hàng",desc:"Mở tài khoản, chuyển tiền",character:"nhân viên ngân hàng"},{id:"conbini",label:"🏪 Cửa hàng tiện lợi",desc:"Mua đồ, thanh toán",character:"nhân viên konbini"},{id:"phone",label:"📞 Gọi điện",desc:"Hẹn gặp, hỏi thông tin",character:"người nghe điện thoại"},{id:"jikoshoukai",label:"🙋 Tự giới thiệu",desc:"Giới thiệu bản thân",character:"người Nhật mới gặp tại bữa tiệc"}];async function E(n,t,e,a){const i=f.find(o=>o.id===n)||f[0],r=`Bạn đang đóng vai ${i.character} trong tình huống "${i.desc}" tại Nhật Bản.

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
- Điểm: [X/10]`;return l(e,a,{systemPrompt:r,history:t,maxTokens:800,temperature:.7})}async function z(n,t,e){const a=f.find(o=>o.id===n)||f[0],i="Bạn là giáo viên tiếng Nhật. Đánh giá tổng thể buổi luyện tập hội thoại.",r=`Hãy đánh giá tổng thể buổi luyện tập hội thoại tình huống "${a.label} - ${a.desc}".

Dựa trên các tin nhắn của học viên trong lịch sử hội thoại, hãy đưa ra:

📊 ĐIỂM TỔNG: [X/10]

🎯 Ngữ pháp: [★★★☆☆] - [nhận xét]
🗣️ Tự nhiên: [★★★☆☆] - [nhận xét]
📖 Từ vựng: [★★★☆☆] - [nhận xét]
🎌 Phù hợp tình huống: [★★★☆☆] - [nhận xét]

✅ Điểm mạnh: [liệt kê]
❌ Cần cải thiện: [liệt kê + gợi ý cụ thể]
📚 Từ vựng mới nên học: [5 từ liên quan tình huống]
💪 Lời khuyên: [1-2 câu khích lệ]`;return l(r,e,{systemPrompt:i,history:t,maxTokens:1e3,temperature:.4})}async function F(n,t){const e=`Bạn là chuyên gia phân tích ngữ pháp tiếng Nhật cho học viên Việt Nam trình độ N4.
Chỉ phân tích bằng kiến thức N5/N4 phục vụ JLPT N4; nếu câu có điểm vượt N4, ghi rõ "ngoài phạm vi N4" và không mở rộng sang N3/N2/N1.
Luôn trả lời chi tiết, dễ hiểu bằng tiếng Việt.`,a=`Phân tích chi tiết câu tiếng Nhật sau:

"${n}"

Trả lời theo format:

📝 CÂU GỐC: ${n}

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

📊 ĐỘ KHÓ: [N5/N4/ngoài phạm vi N4] — [giải thích ngắn]`;return l(a,t,{systemPrompt:e,maxTokens:1200,temperature:.3})}async function K(n){const t=k(),e=`Bạn là cố vấn học tập JLPT N4 cho học viên Việt Nam.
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
[2-3 câu khích lệ, động viên tiếp tục học]`;return l(a,n,{systemPrompt:e,maxTokens:1500,temperature:.5})}async function Q(n,t,e){const a=`Bạn là gia sư tiếng Nhật. Giải thích ngắn gọn cho học viên Việt Nam N4.
Trả lời dưới 200 từ, súc tích, thực dụng.`;let i="";t==="vocab"?i=`Từ vựng: ${n.word||n.kanji||""}${n.reading?` (${n.reading})`:""}${n.meaning?` — ${n.meaning}`:""}`:t==="kanji"?i=`Kanji: ${n.kanji||n.char||""}${n.kunyomi?` (kun: ${n.kunyomi})`:""}${n.onyomi?` (on: ${n.onyomi})`:""}${n.meaning?` — ${n.meaning}`:""}`:i=`Ngữ pháp: ${n.title||n.pattern||""}${n.meaning?` — ${n.meaning}`:""}`;const r=`${i}

Giải thích ngắn gọn:
🧠 Mẹo nhớ: [mnemonic dễ nhớ cho người Việt]
📝 Cách dùng: [1-2 ví dụ thực tế]
⚠️ Lỗi hay gặp: [lỗi phổ biến khi dùng]
🔗 Liên quan: [2-3 từ/mẫu tương tự hoặc liên quan]`;return l(r,e,{systemPrompt:a,maxTokens:500,temperature:.6})}async function _(n,t,e,a){const i="You are a JLPT N4 learning analytics expert. You MUST respond with ONLY valid JSON. No markdown, no explanation — just a single JSON object starting with { and ending with }.",r=Object.entries(n).filter(([,m])=>m.total>0).map(([m,s])=>`${m}: ${s.correct}/${s.total} (${Math.round(s.correct/s.total*100)}%)`).join("; "),o=Object.entries(t).filter(([,m])=>x(m)<=2).slice(0,15).map(([m])=>{const s=m.split("-");return s.length>2?s.slice(2).join("-"):m}),h=`Phân tích dữ liệu học tập JLPT N4:
Thống kê: ${r||"Chưa có dữ liệu"}
Điểm yếu SRS: ${o.join(", ")||"Chưa có"}
Bookmarks: ${Object.values(e).flat().length} items

Trả JSON:
{
  "overallScore": 0-100,
  "categories": [{ "name": "tên", "accuracy": 0-100, "status": "strong/ok/weak", "tip": "gợi ý" }],
  "errorPatterns": [{ "pattern": "loại lỗi", "description": "mô tả", "fix": "cách sửa" }],
  "recommendations": [{ "action": "hành động", "target": "mục tiêu", "priority": "high/medium/low" }],
  "summary": "nhận xét tổng quan 2-3 câu tiếng Việt"
}`,g=await l(h,a,{systemPrompt:i,maxTokens:1500,temperature:.3,jsonMode:!0});return p(g)}async function q(n,t,e){const a="You are a Japanese interactive story writer for Vietnamese N4 learners. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",r=`Tạo đoạn mở đầu truyện tương tác tiếng Nhật (${{easy:"N5-N4 cơ bản, câu ngắn",normal:"N4 chuẩn",hard:"N4 nâng cao"}[t]||"N4 chuẩn"}) về "${n}".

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
}`,o=await l(r,e,{systemPrompt:a,maxTokens:1500,temperature:.8,jsonMode:!0});return p(o)}async function W(n,t,e){const a="You are a Japanese interactive story writer for Vietnamese N4 learners. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",r=`Tiếp tục truyện tương tác. Lịch sử:
${n.map((h,g)=>`Phần ${g+1}: ${h.paragraph}
Chọn: ${h.chosenChoice||""}`).join(`
`)}

Người chơi chọn: "${t}"

Viết đoạn tiếp theo (3-4 câu N4) và 3 lựa chọn mới.
${n.length>=4?'Đây là đoạn cuối — kết thúc truyện và thêm "isEnding": true, không cần choices.':""}

Trả JSON:
{
  "paragraph": "đoạn tiếp theo JP",
  "paragraphVn": "dịch VN",
  "vocab": [{ "word": "từ", "reading": "đọc", "meaning": "nghĩa" }],
  "choices": [{ "text": "JP", "textVn": "VN" }],
  "isEnding": false
}`,o=await l(r,e,{systemPrompt:a,maxTokens:1500,temperature:.8,jsonMode:!0});return p(o)}async function X(n,t){const e="You are a Japanese diary teacher for Vietnamese N4 learners. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",a=`Chấm nhật ký tiếng Nhật:
"${n}"

Trả JSON:
{
  "score": 75,
  "corrections": [{ "original": "câu gốc", "corrected": "câu đã sửa", "explanation": "giải thích VN" }],
  "goodPoints": ["điểm tốt 1", "điểm tốt 2"],
  "suggestions": ["gợi ý cải thiện 1", "gợi ý 2"],
  "rewritten": "toàn bộ nhật ký đã sửa và cải thiện",
  "newVocab": [{ "word": "từ mới nên học", "reading": "đọc", "meaning": "nghĩa" }],
  "encouragement": "lời khích lệ bằng tiếng Việt"
}`,i=await l(a,t,{systemPrompt:e,maxTokens:1500,temperature:.3,jsonMode:!0});return p(i)}async function Z(n,t){const e="You are a Japanese N4 vocabulary expert. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",a=`Tạo mind map từ vựng cho từ "${n}" (N4 level).

Trả JSON:
{
  "center": { "word": "${n}", "reading": "hiragana", "meaning": "nghĩa VN" },
  "branches": [
    { "word": "từ liên quan", "reading": "hiragana", "meaning": "nghĩa", "relation": "loại quan hệ", "color": "màu CSS" }
  ]
}

Loại quan hệ: synonym, antonym, category, compound, similar-reading, related-topic, collocation, opposite
Màu: #4CAF50 (synonym), #F44336 (antonym), #2196F3 (category), #FF9800 (compound), #9C27B0 (similar), #00BCD4 (related), #795548 (collocation)
Tạo 6-8 branches đa dạng, ưu tiên từ N4-N5.`,i=await l(a,t,{systemPrompt:e,maxTokens:1e3,temperature:.7,jsonMode:!0});return p(i)}async function nn(n){const t=k(),e=`You are a JLPT score prediction expert. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.

CRITICAL SCORING RULES based on data volume:
- If SRS items < 50: totalScore MUST be below 60/180, passingChance below 20%. The learner barely started.
- If SRS items 50-100: totalScore MUST be below 90/180, passingChance below 40%. Still early stage.
- If SRS items 100-200: totalScore range 50-120 depending on accuracy. Moderate progress.
- If SRS items 200+: Score based on actual accuracy and coverage. Advanced learner.
- If a category (Nghe, Đọc, etc.) has NO accuracy data, that section score MUST be below 15/60 and level D.
- NEVER give high scores without strong quantitative evidence. Be conservative and honest.`,a=`Dựa trên dữ liệu học viên, dự đoán điểm JLPT N4:
${t}

Return ONLY this JSON object (no other text):
{
  "totalScore": 120,
  "passingChance": 75,
  "sections": {
    "vocabulary": { "score": 40, "max": 60, "level": "B", "comment": "nhận xét VN" },
    "grammar": { "score": 35, "max": 60, "level": "C", "comment": "nhận xét" },
    "reading": { "score": 25, "max": 60, "level": "C", "comment": "nhận xét" },
    "listening": { "score": 20, "max": 60, "level": "D", "comment": "nhận xét" }
  },
  "strengths": ["điểm mạnh 1", "điểm mạnh 2"],
  "weaknesses": ["điểm yếu 1", "điểm yếu 2"],
  "studyPlan": [{ "week": 1, "focus": "trọng tâm", "activities": "hoạt động cụ thể" }],
  "readinessLevel": "almost",
  "motivation": "lời khích lệ bằng tiếng Việt 1-2 câu"
}

Rules: totalScore 0-180, passingChance 0-100, each section score 0-60, level one of A/B/C/D, readinessLevel one of not-ready/almost/ready/confident. All comments in Vietnamese. Passing: total>=90 AND each section>=19. Score MUST reflect actual data volume — do NOT inflate scores for learners with little data.`,i=await l(a,n,{systemPrompt:e,maxTokens:1500,temperature:.4,jsonMode:!0});return p(i)}async function tn(n,t,e,a){const i=`Bạn đang mô phỏng tình huống thực tế tại Nhật Bản: "${n}".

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
- Điểm: [X/10]`;return l(e,a,{systemPrompt:i,history:t,maxTokens:800,temperature:.7})}async function en(n,t,e,a){const i="You are a JLPT N4 grammar quiz generator. You MUST respond with ONLY a valid JSON array. No markdown, no explanation, no extra text — just the JSON array.",o=`Create ${e} MCQ grammar questions for JLPT N4 learners (Vietnamese speakers).
Difficulty: ${{easy:"Dễ (N5-N4 cơ bản)",normal:"Trung bình (N4)",hard:"Khó (N4 nâng cao)"}[t]||"N4"}.
${n!=null&&n.length?`Focus on these weak patterns: ${n.join(", ")}`:""}

Return ONLY this JSON array (no other text):
[{"question": "日本語の文＿＿正しい答え", "options": ["A", "B", "C", "D"], "answer": 0, "grammar": "grammar pattern name", "explanation": "Vietnamese explanation of why the answer is correct"}]

Rules:
- "question" must be a Japanese sentence with ＿＿ blank
- "options" array of exactly 4 choices (strings)
- "answer" is the 0-based index (0, 1, 2, or 3) of the correct option
- "grammar" is the related grammar pattern
- "explanation" is in Vietnamese
- Wrong options must be plausible (easy to confuse)
- Output ONLY the JSON array, starting with [ and ending with ]`,h=await l(o,a,{systemPrompt:i,maxTokens:2500,temperature:.4,jsonMode:!0}),g=p(h),m=Array.isArray(g)?g:(g==null?void 0:g.questions)||[];if(!Array.isArray(m)||m.length===0)throw new Error("AI không tạo được câu hỏi. Vui lòng thử lại.");return m.map(s=>{const u=s.options||s.choices;return{...s,options:u,choices:u}}).filter(s=>s.question&&Array.isArray(s.options)&&s.options.length>=2&&typeof s.answer=="number"&&s.answer>=0&&s.answer<s.options.length)}async function an(n,t){const e="You are a Kanji expert for Vietnamese JLPT N4 learners. You MUST respond with ONLY valid JSON. No markdown, no explanation outside JSON — just a single JSON object starting with { and ending with }.",a=`Analyze this kanji in detail: ${n}

Return ONLY this JSON object:
{"kanji": "${n}", "meaning": "Vietnamese meaning", "onyomi": "ON reading", "kunyomi": "KUN reading", "hanviet": "Han-Viet reading", "strokes": 8, "radicals": [{"radical": "部首", "name": "radical name", "meaning": "meaning in Vietnamese"}], "etymology": "Origin story in Vietnamese (2-3 sentences)", "mnemonic": "Memory trick for Vietnamese learners (creative)", "lookalikes": [{"kanji": "similar kanji", "meaning": "meaning", "difference": "how to distinguish (Vietnamese)"}], "compounds": [{"word": "compound word", "reading": "hiragana", "meaning": "Vietnamese meaning"}], "funFact": "Fun fact about this kanji (1 sentence, Vietnamese)"}

All descriptions and explanations should be in Vietnamese.
Provide 2-3 radicals, 2-3 lookalikes, and 3-5 common compounds.
Output ONLY the JSON — no other text.`,i=await l(a,t,{systemPrompt:e,maxTokens:1200,temperature:.5,jsonMode:!0});return p(i)}async function rn(n,t){const e="You are a Japanese text simplification expert for N4 learners. Rewrite toward N5/N4 only and label anything harder as outside N4 instead of teaching N3/N2/N1. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",a=`Đơn giản hóa văn bản sau sang N4 level:
"${n}"

Trả JSON:
{
  "original": "văn bản gốc",
  "simplified": "văn bản đã đơn giản hóa (N4, câu ngắn, từ đơn giản)",
  "simplifiedVn": "dịch VN",
  "annotations": [{ "word": "từ khó", "reading": "hiragana", "meaning": "nghĩa VN", "level": "ngoài phạm vi N4" }],
  "vocabList": [{ "word": "từ mới", "reading": "đọc", "meaning": "nghĩa", "example": "ví dụ ngắn" }],
  "comprehensionQs": [{ "question": "câu hỏi VN", "choices": ["A", "B", "C"], "answer": 0 }]
}`,i=await l(a,t,{systemPrompt:e,maxTokens:2e3,temperature:.3,jsonMode:!0});return p(i)}async function on(n,t,e){const a="You are a J-pop songwriter creating original N4-level Japanese lyrics. You MUST respond with ONLY valid JSON. No markdown, no extra text — just a single JSON object.",r=`Viết lời bài hát J-pop ngắn (N4 level):
Chủ đề: ${n}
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

Tạo 2 verse + 1 chorus, mỗi section 3-4 dòng. Dùng từ N4-N5.`,o=await l(r,e,{systemPrompt:a,maxTokens:1500,temperature:.8,jsonMode:!0});return p(o)}async function hn(n,t){return w(n,t,{label:"translate",buildPrompt:e=>{const a=e.map((i,r)=>`${r+1}. ${i}`).join(`
`);return`Dịch ĐẦY ĐỦ từng câu tiếng Nhật sau sang tiếng Việt tự nhiên, súc tích.

QUY TẮC:
• PHẢI trả về ĐÚNG ${e.length} phần tử trong JSON array — không được bỏ sót bất kỳ câu nào, không gộp 2 câu thành 1.
• Giữ đúng thứ tự input → output.
• Dịch tự nhiên kiểu văn nói/văn viết Việt, không dịch word-by-word.
• Giữ ý, không rút gọn quá mức; nếu câu dài vẫn phải dịch TRỌN NGHĨA.
• KHÔNG kèm giải thích, KHÔNG markdown, CHỈ trả về JSON array of strings.

Input (${e.length} câu):
${a}`},tokensPerItem:110,chunkSize:24,temperature:.2})}async function cn(n,t){return w(n,t,{label:"romaji",buildPrompt:e=>{const a=e.map((i,r)=>`${r+1}. ${i}`).join(`
`);return`Phiên âm từng câu tiếng Nhật sau sang romaji Hepburn sửa đổi (kiểu Minna no Nihongo).

QUY TẮC BẮT BUỘC:
• PHẢI trả về ĐÚNG ${e.length} phần tử — không được bỏ sót, không gộp 2 câu thành 1.
• Giữ NGUYÊN thì/thể của động từ — không chuyển về thể từ điển, không chuyển về thể ます. 食べる ⇒ "taberu" (KHÔNG "tabemasu"). 食べます ⇒ "tabemasu". 食べた ⇒ "tabeta".
• Kanji đứng một mình (không okurigana): dùng âm on phổ biến. 語 ⇒ "go" (KHÔNG "kataru"); 人 ⇒ "hito"; 日 ⇒ "hi/nichi"; 本 ⇒ "hon/moto" tùy nghĩa.
• Kanji + okurigana: phiên âm đúng thể hiển thị. 負ける ⇒ "makeru"; 負けます ⇒ "makemasu"; 負けた ⇒ "maketa"; 食べている ⇒ "tabete iru".
• Hậu tố お-/ご-: giữ nguyên.
• Trợ từ は ⇒ "wa", へ ⇒ "e", を ⇒ "o".
• づ ⇒ "zu", ぢ ⇒ "ji". ん trước nguyên âm/y thêm dấu ', ví dụ 店員 ⇒ "ten'in".
• Chōon ー dùng nguyên âm kép. コーヒー ⇒ "koohii".
• Cách từ theo ngữ nghĩa: 私は学生です ⇒ "watashi wa gakusei desu".
• Dấu câu giữ nguyên input. CHỈ trả về ONE JSON array of strings.

Ví dụ:
Input:
1. 私は日本語ကို勉強します。
2. 彼は試合に負けた。
3. 語は難しい。
Output:
["watashi wa nihongo o benkyou shimasu.", "kare wa shiai ni maketa.", "go wa muzukashii."]

Input hiện tại (${e.length} câu):
${a}`},tokensPerItem:90,chunkSize:30,temperature:.1})}async function w(n,t,e){if(!Array.isArray(n)||!n.length)return[];const{buildPrompt:a,chunkSize:i=25,tokensPerItem:r=90,temperature:o=.2,label:h="batch"}=e,g=[];for(let c=0;c<n.length;c+=i)g.push({start:c,items:n.slice(c,c+i)});const m=3,s=new Array(n.length).fill(null);let u=0;async function N(){for(;u<g.length;){const c=u++,{start:d,items:b}=g[c],T=await v(b,t,a,r,o);for(let y=0;y<b.length;y++)s[d+y]=T[y]!=null?String(T[y]):""}}await Promise.all(Array.from({length:Math.min(m,g.length)},()=>N()));for(let c=0;c<s.length;c++)s[c]==null&&(s[c]="");return s}async function v(n,t,e,a,i,r=0){if(!n.length)return[];const o=e(n),h=Math.min(4e3,Math.max(400,n.length*a+600));let g="";try{g=await l(o,t,{maxTokens:h,temperature:i,jsonMode:!0})}catch(d){return console.warn("[batch] chatWithAI failed",(d==null?void 0:d.message)||d),new Array(n.length).fill("")}const m=C(g,n.length);if(m.length===n.length&&m.every(d=>d&&String(d).trim()))return m;if(r>=3||n.length<=1)return n.length===1?[m[0]||""]:m;const u=Math.max(1,Math.ceil(n.length/2)),N=await v(n.slice(0,u),t,e,a,i,r+1),c=await v(n.slice(u),t,e,a,i,r+1);return[...N,...c]}function C(n,t){if(!n)return new Array(t).fill("");let e;try{e=p(n)}catch(r){e=null}const a=r=>{const o=new Array(t).fill("");for(let h=0;h<t&&h<r.length;h++)o[h]=r[h]!=null?String(r[h]):"";return o};if(Array.isArray(e))return a(e);if(e&&typeof e=="object"){const r=Object.values(e).find(h=>Array.isArray(h));if(r)return a(r);const o=Object.values(e);if(o.length>0&&o.every(h=>typeof h=="string"))return a(o)}const i=String(n).split(`
`).map(r=>r.replace(/^\s*(\d+)\.\s*/,"").replace(/^["\-•]\s*/,"").replace(/[",]\s*$/,"").trim()).filter(r=>r&&!/^[{}\[\]]$/.test(r)&&!/^["']\s*:/.test(r));return a(i)}const j=`Features:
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
- /trainer/jlpt-mock: Thi thử JLPT N4 đầy đủ (có đồng hồ)
- /dictionary: Tra từ điển Jisho online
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
- /settings: Cài đặt app, TTS, giao diện, backup`;async function sn(n,t){const e=`You are a Japanese learning app assistant. Help user find the right feature. You MUST respond with ONLY valid JSON. No markdown, no extra text.

${j}`,a=`User muốn: "${n}"

Phân tích nhu cầu và gợi ý 2-4 tính năng CHÍNH XÁC nhất. Ưu tiên trainer routes (/trainer/...) cho luyện tập, AI features (/ai-tutor?feature=...) cho công cụ AI, content routes (/content/...) cho tra cứu.

Trả JSON (KHÔNG có markdown, KHÔNG có text khác):
{
  "recommendations": [
    { "path": "/route", "title": "tên tính năng", "icon": "emoji", "reason": "tại sao phù hợp với nhu cầu này (VN, 1 câu cụ thể)" }
  ],
  "tip": "mẹo học hiệu quả cho nhu cầu này (VN, 1-2 câu)"
}`,i=await l(a,t,{systemPrompt:e,maxTokens:600,temperature:.5,jsonMode:!0});return p(i)}function p(n){if(!n||typeof n!="string")throw new Error("AI không trả về dữ liệu. Vui lòng thử lại.");let t=n.replace(/```json?\s*/gi,"").replace(/```/g,"").trim();t=$(t),t=t.replace(/,\s*([\]\}])/g,"$1").replace(/([{,]\s*)([a-zA-Z_]\w*)\s*:/g,'$1"$2":').replace(/:\s*'([^']*)'\s*([,\}\]])/g,': "$1"$2').replace(/\/\/[^\n]*/g,"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/[\x00-\x1F\x7F]/g,e=>e===`
`||e==="\r"||e==="	"?e:"").replace(/,\s*([\]\}])/g,"$1");try{return JSON.parse(t)}catch(e){const a=P(t);if(a!==null)return a;const i=t.match(/\{[\s\S]*\}/),r=t.match(/\[[\s\S]*\]/),o=i?i[0]:r?r[0]:null;if(o&&o!==t)try{return JSON.parse(o)}catch(h){}throw console.warn("[AI parseJSON] Failed after all attempts:",e.message),new Error("AI trả về format không hợp lệ. Vui lòng thử lại.")}}function $(n){for(let t=0;t<n.length;t++)if(n[t]==="{"||n[t]==="["){const e=n[t],a=e==="{"?"}":"]";let i=0,r=!1,o=!1;for(let h=t;h<n.length;h++){const g=n[h];if(o){o=!1;continue}if(g==="\\"){o=!0;continue}if(g==='"'){r=!r;continue}if(!r){if(g===e)i++;else if(g===a&&(i--,i===0))return n.substring(t,h+1)}}return n.substring(t)}return n}function P(n){let t=!1,e=!1;const a=[];for(let r=0;r<n.length;r++){const o=n[r];if(e){e=!1;continue}if(o==="\\"){e=!0;continue}if(o==='"'){t=!t;continue}t||(o==="{"||o==="["?a.push(o):o==="}"?a.length&&a[a.length-1]==="{"&&a.pop():o==="]"&&a.length&&a[a.length-1]==="["&&a.pop())}if(a.length===0)return null;let i=n;for(t&&(i+='"'),i=i.replace(/,\s*"[^"]*$/,"").replace(/,\s*$/,"");a.length;){const r=a.pop();i+=r==="{"?"}":"]"}try{return JSON.parse(i)}catch(r){return null}}export{ln as DEFAULT_MODELS,mn as ENDPOINTS,pn as GROQ_FALLBACKS,dn as OPENROUTER_FALLBACKS,f as ROLEPLAY_SCENARIOS,Nn as SYSTEM_PROMPT,yn as _activateCooldown,fn as _chatWithAIOverride,C as _extractBatchResult,vn as _setChatWithAIForTests,_ as analyzeMistakes,F as analyzeSentence,cn as batchRomaji,hn as batchTranslate,kn as buildLearnerContextBlock,k as buildLearnerProfile,l as chatWithAI,W as continueStory,bn as detectProvider,Q as explainItem,U as generateExamples,en as generateGrammarDrill,on as generateLyrics,B as generateQuiz,q as generateStory,Z as generateWordMap,Tn as getAIKeyStatus,R as getConversationPrompt,wn as getCooldownRemaining,Sn as getLastMinnaLessonContext,K as getStudyAdvice,S as getWeakStudyItems,G as grammarCheck,an as investigateKanji,xn as isAIAvailable,sn as navigateApp,On as normalizeWeakSrsLabel,nn as predictJLPT,X as reviewDiary,D as reviewWriting,z as roleplayEvaluate,E as roleplayMessage,rn as simplifyText,tn as simulateScene,Cn as summarizeLessonProgress};
