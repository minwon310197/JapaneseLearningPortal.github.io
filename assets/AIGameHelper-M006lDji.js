import{r as l,j as o}from"./vendor-react-CRWjnRfr.js";import{u as B}from"./useAIKey-DrgnfRrF.js";import{c as G}from"./client-DxjOmxHe.js";import{x as Z,d as Q,ay as nn,ap as z,as as M}from"./index-5z0JWqIF.js";import{E as tn,l as en,I as an}from"./vendor-icons-1ntaGVlU.js";const rn=Object.freeze(["vocab","kanji","grammar","minna"]),cn=Object.freeze({vocabulary:"vocab",word:"vocab",words:"vocab",vocab_jlpt:"vocab",vocabjlpt:"vocab",vocab_tree:"vocab",kanji_rock:"kanji",grammar_echo:"grammar",particle_gate:"grammar",particle:"grammar",particles:"grammar",conjugation:"grammar",conjugation_forge:"grammar",ai:"grammar",ai_verification:"grammar",ai_explanation:"grammar",explanation:"grammar",minna_lesson:"minna",lesson:"minna"});function sn(n){const t=String(n||"").trim();if(rn.includes(t))return t;const e=t.replace(/[-\s]+/g,"_").toLowerCase();return cn[e]||"grammar"}function hn(n,t={}){const e=sn(t.itemType),i=String(t.itemType||"").trim(),a=i&&i!==e?i:"",h=a?[t.section,a].filter(Boolean).join(":"):t.section,c=a&&t.description?`[${a}] ${t.description}`:t.description;return{reporter_id:n,item_type:e,item_id:t.itemId,section:h,field:t.field,current_value:t.currentValue,suggested_value:t.suggestedValue,description:c}}async function on(n,t){const e=hn(n,t),{data:i,error:a}=await Z.from("content_errors").insert(e).select().single();if(a)throw a;return i}function ln(n){let t=0;for(let e=0;e<n.length;e++)t=(t<<5)-t+n.charCodeAt(e)|0;return Math.abs(t).toString(36)}const F="n4-ai-explain-";function q(n){return n?typeof n=="string"?{notes:n}:typeof n!="object"?{notes:String(n)}:n:null}function I(n){if(n==null||n==="")return"";if(typeof n!="object")return String(n);const t=new WeakSet;return JSON.stringify(n,(e,i)=>!i||typeof i!="object"?i:t.has(i)?"[Circular]":(t.add(i),Array.isArray(i)?i:Object.keys(i).sort().reduce((a,h)=>{const c=i[h];return c!=null&&c!==""&&(a[h]=c),a},{})))}function x(n){return n==null||n===""?"":Array.isArray(n)?n.map(x).filter(Boolean).join(`
`):typeof n=="object"?I(n):String(n).trim()}function D(n){if(n==null||n==="")return"";if(typeof n!="object")return String(n);const t=x(n.label||n.word||n.answer||n.text||n.key),e=x(n.reading||n.romaji),i=x(n.meaning||n.vi||n.gloss),a=n.isCorrect?" [đáp án đúng]":"";return[t,e?`(${e})`:"",i?`- ${i}`:""].filter(Boolean).join(" ")+a}function m(n,t,e){const i=x(e);i&&n.push(`- ${t}: ${i}`)}function U(n){if(!n)return"";const t=[];return m(t,"Overlay",n.overlay||n.domain),m(t,"Loại",n.examTypeLabel||n.questionType),m(t,"Prompt",n.questionPrompt||n.prompt),m(t,"Câu gốc",n.blankSentence||n.questionJapanese||n.sentence),m(t,"Romaji câu gốc",n.blankRomaji||n.questionRomaji||n.sentenceRomaji),m(t,"Nghĩa câu gốc",n.questionVietnamese||n.promptVietnamese||n.sentenceVietnamese),m(t,"Đáp án",n.correctAnswer||n.correctAnswerJapanese),m(t,"Reading",n.correctReading||n.correctAnswerReading),m(t,"Romaji đáp án",n.correctRomaji||n.correctAnswerRomaji),m(t,"Nghĩa đáp án",n.correctMeaning||n.correctAnswerVietnamese),m(t,"Người học chọn",n.userAnswer||n.userAnswerJapanese),m(t,"Câu đầy đủ",n.fullSentence||n.fullSentenceJapanese),m(t,"Romaji câu đầy đủ",n.fullSentenceRomaji),m(t,"Nghĩa câu đầy đủ",n.fullSentenceVietnamese||n.fullMeaning),m(t,"Mục tiêu",n.grammarPoint||n.targetForm||n.target),m(t,"Từ gốc",n.base),m(t,"Romaji từ gốc",n.baseRomaji),m(t,"Nghĩa từ gốc",n.baseMeaning),m(t,"Giải thích app",n.expectedExplanation||n.explanationVi||n.explanation),m(t,"Thông tin",n.itemInfo),m(t,"Ghi chú",n.notes||n.extraContext),Array.isArray(n.choices)&&n.choices.length&&t.push(`- Lựa chọn:
  ${n.choices.map(D).filter(Boolean).join(`
  `)}`),Array.isArray(n.examples)&&n.examples.length&&t.push(`- Ví dụ:
  ${n.examples.map(x).filter(Boolean).join(`
  `)}`),Array.isArray(n.vocabularyExamples)&&n.vocabularyExamples.length&&t.push(`- Từ ví dụ:
  ${n.vocabularyExamples.map(D).filter(Boolean).join(`
  `)}`),t.join(`
`)}const gn=["Bạn là GV tiếng Nhật JLPT N4.","Phạm vi bắt buộc: chỉ dùng kiến thức N5/N4 để phục vụ ôn thi JLPT N4; không thêm mẫu N3/N2/N1.",'Nếu context chứa kiến thức vượt N4, hãy ghi rõ "ngoài phạm vi N4" và quay về cách giải N4 thay vì mở rộng.',"App-provided reading/correctAnswer là nguồn sự thật (nhất là kanji/vocab), không tự bác bỏ.","Giải thích lý do đáp án đúng.",'Chỉ báo "Cần sửa" nếu context mâu thuẫn nội bộ rõ rệt (ví dụ: nghĩa sai hoàn toàn, romaji lệch kana).','Nếu không chắc, ghi "không đủ dữ liệu để xác minh". Không bịa từ/thể chia.',"Viết ngắn gọn bằng tiếng Việt."].join(" ");function un({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,analysisContext:h}){const c=q(h)||{},k=q(a)||{},j=c.correctAnswer||c.correctAnswerJapanese||t,y=c.userAnswer||c.userAnswerJapanese||e||"(không chọn)",u=c.domain||c.overlay||"",g=/kanji|vocab|reading/i.test(u)?`
LƯU Ý: Đây là câu ${u}. Reading & đáp án từ app là nguồn sự thật — hãy giải thích dựa trên đó. Đừng tự bác bỏ cách đọc KUN/ON hợp lệ. Chỉ báo "Cần sửa" nếu context mâu thuẫn nội tại rõ rệt (nghĩa sai, romaji lệch kana). Nếu không chắc, ghi "không đủ dữ liệu để xác minh".`:"",d=c.correctReading||c.correctAnswerReading||k.reading||"",f=c.correctMeaning||c.correctAnswerVietnamese||k.meaning||"",N=U({questionPrompt:n,correctAnswer:j,correctReading:d,correctMeaning:f,userAnswer:y,...c});return`Phân tích & kiểm chứng câu JLPT N4.${g}

Dữ liệu app:
${N||"- Không có."}
- Kết quả: ${i?"Chọn đúng":"Chọn sai"}

Nhiệm vụ:
- Giữ phân tích trong phạm vi N5/N4 phục vụ ôn thi JLPT N4; không thêm kiến thức N3/N2/N1.
- Nếu dữ liệu app có dấu hiệu vượt N4, ghi "ngoài phạm vi N4" và chỉ giải thích phần cần thiết cho N4.
- Giải thích đáp án đúng dựa vào dữ liệu app (reading từ app là nguồn sự thật).
- Chỉ báo "Cần sửa" nếu context mâu thuẫn nội bộ rõ rệt.
- Không chắc chắn thì ghi "không đủ dữ liệu để xác minh".
- Khôi phục câu đầy đủ. Phân tích cụm (cụm / romaji: vai trò) nếu là ngữ pháp/thể/trợ từ.
- Không trả JSON hay bảng.

Format trả về bắt buộc:

Kết luận kiểm chứng
Trạng thái: Hợp lệ / Cần sửa / Không đủ dữ liệu
Ghi chú: ...

Câu hỏi
<câu gốc/chỗ trống>
Romaji: ...
Nghĩa: ...

Đáp án đúng
<đáp án> / <romaji>

Câu đầy đủ:
<câu đầy đủ>
Romaji: ...
Nghĩa: ...

Ngữ pháp trong câu
<phân tích cụm Nhật/romaji: vai trò>

Vì sao chọn ${j||"<đáp án đúng>"}
<giải thích ngắn gọn>

Vì sao bạn chọn sai: ${y}
<nếu người học chọn sai, giải thích lý do. Nếu chọn đúng, ghi: "Bạn đã chọn đúng, không có đáp án sai.">

Mẹo ghi nhớ
<1-2 câu hoặc bỏ>`}function Nn({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,questionId:h,analysisContext:c}){const{aiKey:k,hasKey:j,isLoggedIn:y}=B(),[u,A]=l.useState(null),[g,d]=l.useState(!1),[f,N]=l.useState(!1),$=Q(b=>b.user),[p,_]=l.useState("idle"),s=l.useMemo(()=>q(c),[c]),P=l.useMemo(()=>I(s),[s]),T=(s==null?void 0:s.format)==="jlpt-n4-world-overlay",r=l.useMemo(()=>{var b,v;if(!h)return null;try{return((v=(b=nn).getExplanation)==null?void 0:v.call(b,h))||null}catch(L){return null}},[h]),K=l.useCallback(()=>{if(!r)return null;const b=[];if(r.core&&b.push(r.core),r.pattern&&b.push(`
Mẫu: ${r.pattern}`),r.whenToUse&&b.push(`
Khi nào dùng: ${r.whenToUse}`),r.distractors&&typeof r.distractors=="object"){const v=Object.entries(r.distractors).filter(([L])=>L!==t).map(([L,S])=>`• ${L}: ${S}`);v.length&&b.push(`
Vì sao các đáp án còn lại sai:
`+v.join(`
`))}return b.join(`
`)},[r,t]),C=l.useCallback(async()=>{if(u){N(S=>!S);return}const b=T?null:K();if(b){A(b),N(!0);return}if(!y||!j){alert("Vui lòng đăng nhập để sử dụng tính năng này");return}const v=F+ln(`${h||n}|${t}|${e||""}|${i?"ok":"ng"}|${P}`),L=z(v);if(L){const S=v+"-ts",V=parseInt(z(S)||"0",10);if(V&&Date.now()-V<7*864e5){A(L),N(!0);return}}d(!0);try{const S=(a==null?void 0:a.reading)||"",V=(a==null?void 0:a.meaning)||"",X=s?`
- Bối cảnh kiểm chứng từ hệ thống:
${U(s)}`:"",W=T?un({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,analysisContext:s}):`Phân tích và double-check câu hỏi JLPT N4 này bằng tiếng Việt:
- Câu hỏi: ${n}
- Đáp án đúng: ${t}${S?` (${S})`:""}${V?` — ${V}`:""}
- Người học chọn: ${e||"(không chọn)"}
- Kết quả: ${i?"Đúng":"Sai"}
${X}

Yêu cầu bắt buộc:
- Kiểm chứng đáp án đúng trước khi giải thích; nếu dữ liệu có dấu hiệu sai hoặc không tồn tại trong tiếng Nhật, hãy nói rõ.
- Không tự bịa từ tiếng Nhật, không ghép các hậu tố mâu thuẫn như ました + たい hoặc ます + たい.
- Nếu là bài chia động từ: xác định thể từ điển trước, xác định nhóm động từ từ thể từ điển, rồi mới nêu quy tắc.
- Với たい形: lấy ます形, bỏ toàn bộ ます để được thân động từ, rồi thêm たい.
- Chỉ dùng kiến thức N5/N4 cho kỳ thi JLPT N4; không gợi ý học tiếp N3/N2/N1 trong phần giải thích.
- Nếu không đủ dữ liệu để xác minh chắc chắn, hãy nói "không đủ dữ liệu để xác minh" thay vì đoán.

Hãy giải thích:
1. Kết luận kiểm chứng: đáp án có hợp lệ không
2. Tại sao đáp án đúng là "${t}"
3. ${i?"Điểm cần nhớ":`Tại sao "${e}" sai`}
4. Mẹo ghi nhớ (nếu có)

Trả lời ngắn gọn, chắc chắn, dễ hiểu.`,E=await G(W,k,{systemPrompt:T?gn:"Bạn là giáo viên tiếng Nhật chuyên JLPT N4. Chỉ dùng kiến thức N5/N4 phục vụ ôn thi N4, không thêm mẫu N3/N2/N1. Luôn kiểm chứng trước khi giải thích, không bịa từ tiếng Nhật, không tạo dạng chia không tồn tại. Với chia động từ, xác định nhóm từ thể từ điển, không dựa vào đuôi ます. Nếu không chắc, nói rõ là không đủ dữ liệu để xác minh. Giải thích bằng tiếng Việt, ngắn gọn và dễ hiểu.",maxTokens:T?1e3:420,temperature:T?.25:.5,timeout:T?2e4:15e3});if(E){try{M(v,E),M(v+"-ts",String(Date.now()))}catch(O){if((O==null?void 0:O.name)==="QuotaExceededError"){for(let w=localStorage.length-1;w>=0;w--){const J=localStorage.key(w);J!=null&&J.startsWith(F)&&localStorage.removeItem(J)}try{M(v,E),M(v+"-ts",String(Date.now()))}catch(w){}}}A(E),N(!0)}}catch(S){A("Không thể kết nối AI. Vui lòng thử lại."),N(!0)}finally{d(!1)}},[u,k,j,y,h,n,t,e,i,a,s,P,T,K]),R=l.useCallback(async()=>{if(p!=="loading"){_("loading");try{await on(($==null?void 0:$.id)||"anonymous",{itemType:"ai_verification",itemId:h||"unknown",section:"ai",field:"explanation",currentValue:u,suggestedValue:JSON.stringify({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,analysisContext:s}),description:"Người dùng báo lỗi AI kiểm chứng"}),_("success")}catch(b){console.error("Failed to report AI error:",b),_("error")}}},[$,h,u,n,t,e,i,a,s,p]);return o.jsxs("div",{className:"n4-ai-explain",children:[o.jsxs("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:C,disabled:g,"aria-busy":g,children:[o.jsx(tn,{size:18,"aria-hidden":"true"}),g?"Đang phân tích…":u?f?"Ẩn phân tích":"Xem phân tích":"Nhờ AI giải thích"]}),f&&u&&o.jsxs("div",{className:"n4-ai-explain-content",children:[u,o.jsx("div",{className:"n4-ai-explain-actions",children:o.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm n4-ai-report-btn",onClick:R,disabled:p==="loading"||p==="success",children:p==="loading"?"Đang gửi…":p==="success"?"Đã báo cáo":p==="error"?"Gửi lại báo cáo":"Báo lỗi giải thích"})})]})]})}function fn({question:n,options:t,correctAnswer:e,itemInfo:i}){const{aiKey:a,hasKey:h,isLoggedIn:c}=B(),[k,j]=l.useState([]),[y,u]=l.useState(!1),A=l.useCallback(async()=>{if(!c||!h){alert("Vui lòng đăng nhập để sử dụng tính năng này");return}u(!0);try{const g=k.length+1,d=(i==null?void 0:i.reading)||"",f=(i==null?void 0:i.meaning)||"",N=`Cho gợi ý cấp ${g} cho câu hỏi JLPT N4 này (tiếng Việt):
- Câu hỏi: ${n}
- Các đáp án: ${(t||[]).join(", ")}
- Đáp án đúng: ${e}${d?` (${d})`:""}${f?` — ${f}`:""}

Cấp gợi ý:
- Cấp 1: Gợi ý chung (loại từ, ngữ cảnh, không nói đáp án)
- Cấp 2: Gợi ý cụ thể hơn (loại bỏ 1-2 đáp án sai)
- Cấp 3+: Gợi ý rất rõ (gần như cho đáp án)

CHỈ cho gợi ý cấp ${g}. Một câu ngắn gọn.`,$=await G(N,a,{systemPrompt:"Bạn cho gợi ý cho câu hỏi JLPT N4. Chỉ dùng kiến thức N5/N4, không mở rộng sang N3/N2/N1. Trả lời 1 câu ngắn gọn bằng tiếng Việt. KHÔNG nói thẳng đáp án ở cấp 1-2.",maxTokens:100,temperature:.7,timeout:1e4});$&&j(p=>[...p,$])}catch(g){j(d=>[...d,"Không thể kết nối AI."])}finally{u(!1)}},[a,h,c,n,t,e,i,k.length]);return o.jsxs("div",{className:"n4-ai-hint",children:[o.jsxs("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:A,disabled:y,"aria-busy":y,children:[o.jsx(en,{size:18,"aria-hidden":"true"}),y?"Đang lấy gợi ý…":`Gợi ý${k.length>0?` (${k.length})`:""}`]}),k.map((g,d)=>o.jsx("div",{className:"n4-ai-hint-content",children:g},d))]})}function kn({history:n,getQuestion:t,getCorrectInfo:e,score:i,total:a}){const{aiKey:h,hasKey:c,isLoggedIn:k}=B(),[j,y]=l.useState(null),[u,A]=l.useState(!1),[g,d]=l.useState(!1),f=l.useCallback(async()=>{if(j){d(N=>!N);return}if(!k||!c){alert("Vui lòng đăng nhập để sử dụng tính năng này");return}A(!0);try{const N=n.filter(r=>!r.correct),$=n.filter(r=>r.correct),p=N.slice(0,10).map(r=>{const K=(t==null?void 0:t(r.item))||"?",C=e==null?void 0:e(r.item);return`❌ ${K}${C!=null&&C.meaning?` (${C.meaning})`:""}`}).join(`
`),_=$.slice(0,5).map(r=>`✅ ${(t==null?void 0:t(r.item))||"?"}`).join(`
`),s=a>0?Math.round(i/a*100):0,P=`Phân tích kết quả luyện tập JLPT N4 của học sinh (tiếng Việt):

📊 Kết quả: ${i}/${a} (${s}%)

❌ Câu sai:
${p||"(Không có)"}

✅ Câu đúng (mẫu):
${_||"(Không có)"}

Hãy phân tích:
1. Đánh giá tổng quan (1 câu)
2. Điểm yếu cần cải thiện (từ các câu sai)
3. 2-3 lời khuyên cụ thể để cải thiện
4. Từ/mẫu nào nên ôn lại ngay`,T=await G(P,h,{systemPrompt:"Bạn là giáo viên tiếng Nhật JLPT N4. Phân tích kết quả luyện tập bằng tiếng Việt, chỉ khuyên ôn kiến thức N5/N4 phục vụ N4, không gợi ý mở sang N3/N2/N1. Tích cực nhưng thực tế. Ngắn gọn, có cấu trúc rõ ràng.",maxTokens:400,temperature:.5,timeout:2e4});T&&(y(T),d(!0))}catch(N){y("Không thể kết nối AI. Vui lòng thử lại."),d(!0)}finally{A(!1)}},[j,h,c,k,n,t,e,i,a]);return o.jsxs("div",{className:"n4-ai-postgame",children:[o.jsxs("button",{className:"n4-btn n4-btn-ghost n4-ai-postgame__trigger",onClick:f,disabled:u,"aria-busy":u,children:[o.jsx(an,{size:18,"aria-hidden":"true"}),u?"Đang phân tích…":j?g?"Ẩn phân tích":"Xem phân tích":"Phân tích kết quả"]}),g&&j&&o.jsx("div",{className:"n4-ai-postgame__content",children:j})]})}const Y=Object.freeze([{id:"explain",label:"Giải thích",prompt:"Giải thích chi tiết ngữ pháp/từ vựng trong ngữ cảnh này."},{id:"check",label:"Đối chiếu",prompt:"Đối chiếu lựa chọn của người học với đáp án đúng và giải thích điểm cần sửa."},{id:"dialogue",label:"Hội thoại N4",prompt:"Tạo đoạn hội thoại ngắn 2 câu N4 minh họa mẫu này."},{id:"exercise",label:"Bài tập ngắn",prompt:"Tạo 1 câu hỏi luyện tập N4 tương tự kèm đáp án."},{id:"plan",label:"Lời khuyên",prompt:"Cho 2 lời khuyên ôn tập ngắn gọn dựa trên lỗi/mục này."}]);function H(n,t={}){const e=x(t.question),i=x(t.answer),a=x(t.userAnswer),h=e?`
Câu hỏi đang học: ${e}${a?`
Lựa chọn của bạn: ${a}`:""}${i?`
Đáp án của bài: ${i}`:""}`:"",c={explain:`Giải thích cục bộ chưa thể phân tích riêng nội dung này. Hãy đối chiếu câu hỏi, đáp án và phần giải thích chính của bài trước khi ghi nhớ.${h}`,check:`Mẫu cục bộ không thể tự động kết luận vì sao lựa chọn đúng hoặc sai. Hãy đối chiếu lựa chọn với đáp án của bài, rồi kiểm tra trợ từ, dạng chia và ý nghĩa trong câu hỏi.${h}`,dialogue:`Hội thoại mẫu N4 soạn sẵn:
A: 田中さんは来ますか。
B: はい、来ると思います。
Nghĩa: A hỏi anh Tanaka có đến không; B trả lời rằng mình nghĩ anh ấy sẽ đến.`,exercise:`Bài tập N4 soạn sẵn: 日本語を___たいです。
a. 勉強し　b. 勉強する　c. 勉強して
Đáp án: a — bỏ ます trong 勉強します rồi thêm たいです。`,plan:`Gợi ý ôn tập cục bộ:
1. Xem lại câu và đáp án đúng sau 10 phút.
2. Tự đặt một câu N4 tương tự rồi ôn lại trong 24 giờ.${h}`};return c[n]||c.explain}function jn({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,onSelectIntent:h}){const{aiKey:c,hasKey:k,isLoggedIn:j}=B(),[y,u]=l.useState(null),[A,g]=l.useState(null),[d,f]=l.useState(null),[N,$]=l.useState(""),[p,_]=l.useState(!1),s=l.useRef({id:0,controller:null}),P=l.useMemo(()=>I(a),[a]);l.useEffect(()=>{var r;return s.current.id+=1,(r=s.current.controller)==null||r.abort(),s.current.controller=null,u(null),g(null),f(null),$(""),_(!1),()=>{var K;s.current.id+=1,(K=s.current.controller)==null||K.abort(),s.current.controller=null}},[n,t,e,i,P]);const T=async(r,K=!1)=>{var v;if(p)return;if(!K&&y===r.id){s.current.id+=1,(v=s.current.controller)==null||v.abort(),s.current.controller=null,u(null),g(null),f(null),$("");return}u(r.id),g(null),f(null),$(""),_(!0),h&&h(r);const C=s.current.id+1,R=new AbortController;s.current={id:C,controller:R};const b={question:n,answer:t,userAnswer:e};if(!j||!k){_(!1),g(H(r.id,b)),f("local"),s.current.controller=null;return}try{const L=`Mục tiêu JLPT N4. Câu hỏi: ${n||"(không có)"}. Lựa chọn của người học: ${e||"(không chọn)"}. Đáp án đúng của bài: ${t||"(không có)"}. Kết quả: ${i==null?"(chưa xác định)":i?"đúng":"sai"}. Thẻ tin: ${JSON.stringify(a||{})}. ${r.prompt}`,S=await G(L,c,{systemPrompt:"Bạn là AI Sensei dạy JLPT N4. Trả lời bằng tiếng Việt ngắn gọn, dễ hiểu, có ví dụ cụ thể.",maxTokens:300,temperature:.5,signal:R.signal});if(s.current.id!==C)return;x(S)?(g(S),f("ai")):(g(H(r.id,b)),f("local"),$("AI chưa trả về nội dung. Đã chuyển sang mẫu N4 cục bộ để bạn tiếp tục học."))}catch(L){if(R.signal.aborted||s.current.id!==C)return;g(H(r.id,b)),f("local"),$("AI Sensei chưa hoàn tất yêu cầu. Đã chuyển sang mẫu N4 cục bộ; bạn có thể thử lại khi sẵn sàng.")}finally{s.current.id===C&&(s.current.controller=null,_(!1))}};return o.jsxs("div",{className:"n4-ai-intents-panel",children:[o.jsx("p",{className:"n4-kicker",children:"Bạn muốn tìm hiểu thêm điều gì?"}),o.jsx("div",{className:"n4-ai-intents-buttons",children:Y.map(r=>o.jsx("button",{type:"button",className:`n4-btn n4-btn-sm ${y===r.id?"n4-btn-primary":"n4-btn-ghost"}`,onClick:()=>T(r),disabled:p,"aria-pressed":y===r.id,children:r.label},r.id))}),y&&o.jsxs("div",{className:"n4-ai-intent-response","data-source":p?"loading":d||"local",role:"status","aria-live":"polite","aria-atomic":"true","aria-busy":p,children:[o.jsxs("div",{className:"n4-ai-intent-response__meta",children:[o.jsx("strong",{children:p?"Đang chuẩn bị":d==="ai"?"AI tạo":"Mẫu N4 cục bộ"}),!p&&o.jsx("span",{children:d==="ai"?"Nội dung sinh tự động · nên đối chiếu bài học":"Dùng được khi ngoại tuyến"})]}),N&&!p&&o.jsx("p",{className:"n4-ai-intent-response__recovery",children:N}),o.jsx("div",{className:"n4-ai-intent-response__body",children:p?"AI Sensei đang suy nghĩ…":A}),N&&!p&&o.jsx("button",{type:"button",className:"n4-btn n4-btn-ghost n4-btn-sm n4-ai-intent-response__retry",onClick:()=>T(Y.find(r=>r.id===y),!0),children:"Thử lại với AI"})]})]})}export{Nn as A,fn as a,kn as b,jn as c};
