import{r as h,j as l}from"./vendor-react-CRWjnRfr.js";import{u as B}from"./useAIKey-DoCn23G-.js";import{c as O}from"./client-Bq6t9tul.js";import{x as Z,d as Q,au as nn,aj as F,an as M}from"./index-DN88ljCW.js";const tn=Object.freeze(["vocab","kanji","grammar","minna"]),en=Object.freeze({vocabulary:"vocab",word:"vocab",words:"vocab",vocab_jlpt:"vocab",vocabjlpt:"vocab",vocab_tree:"vocab",kanji_rock:"kanji",grammar_echo:"grammar",particle_gate:"grammar",particle:"grammar",particles:"grammar",conjugation:"grammar",conjugation_forge:"grammar",ai:"grammar",ai_verification:"grammar",ai_explanation:"grammar",explanation:"grammar",minna_lesson:"minna",lesson:"minna"});function an(n){const t=String(n||"").trim();if(tn.includes(t))return t;const e=t.replace(/[-\s]+/g,"_").toLowerCase();return en[e]||"grammar"}function cn(n,t={}){const e=an(t.itemType),i=String(t.itemType||"").trim(),a=i&&i!==e?i:"",o=a?[t.section,a].filter(Boolean).join(":"):t.section,r=a&&t.description?`[${a}] ${t.description}`:t.description;return{reporter_id:n,item_type:e,item_id:t.itemId,section:o,field:t.field,current_value:t.currentValue,suggested_value:t.suggestedValue,description:r}}async function rn(n,t){const e=cn(n,t),{data:i,error:a}=await Z.from("content_errors").insert(e).select().single();if(a)throw a;return i}function sn(n){let t=0;for(let e=0;e<n.length;e++)t=(t<<5)-t+n.charCodeAt(e)|0;return Math.abs(t).toString(36)}const z="n4-ai-explain-";function I(n){return n?typeof n=="string"?{notes:n}:typeof n!="object"?{notes:String(n)}:n:null}function q(n){if(n==null||n==="")return"";if(typeof n!="object")return String(n);const t=new WeakSet;return JSON.stringify(n,(e,i)=>!i||typeof i!="object"?i:t.has(i)?"[Circular]":(t.add(i),Array.isArray(i)?i:Object.keys(i).sort().reduce((a,o)=>{const r=i[o];return r!=null&&r!==""&&(a[o]=r),a},{})))}function P(n){return n==null||n===""?"":Array.isArray(n)?n.map(P).filter(Boolean).join(`
`):typeof n=="object"?q(n):String(n).trim()}function D(n){if(n==null||n==="")return"";if(typeof n!="object")return String(n);const t=P(n.label||n.word||n.answer||n.text||n.key),e=P(n.reading||n.romaji),i=P(n.meaning||n.vi||n.gloss),a=n.isCorrect?" [đáp án đúng]":"";return[t,e?`(${e})`:"",i?`- ${i}`:""].filter(Boolean).join(" ")+a}function m(n,t,e){const i=P(e);i&&n.push(`- ${t}: ${i}`)}function U(n){if(!n)return"";const t=[];return m(t,"Overlay",n.overlay||n.domain),m(t,"Loại",n.examTypeLabel||n.questionType),m(t,"Prompt",n.questionPrompt||n.prompt),m(t,"Câu gốc",n.blankSentence||n.questionJapanese||n.sentence),m(t,"Romaji câu gốc",n.blankRomaji||n.questionRomaji||n.sentenceRomaji),m(t,"Nghĩa câu gốc",n.questionVietnamese||n.promptVietnamese||n.sentenceVietnamese),m(t,"Đáp án",n.correctAnswer||n.correctAnswerJapanese),m(t,"Reading",n.correctReading||n.correctAnswerReading),m(t,"Romaji đáp án",n.correctRomaji||n.correctAnswerRomaji),m(t,"Nghĩa đáp án",n.correctMeaning||n.correctAnswerVietnamese),m(t,"Người học chọn",n.userAnswer||n.userAnswerJapanese),m(t,"Câu đầy đủ",n.fullSentence||n.fullSentenceJapanese),m(t,"Romaji câu đầy đủ",n.fullSentenceRomaji),m(t,"Nghĩa câu đầy đủ",n.fullSentenceVietnamese||n.fullMeaning),m(t,"Mục tiêu",n.grammarPoint||n.targetForm||n.target),m(t,"Từ gốc",n.base),m(t,"Romaji từ gốc",n.baseRomaji),m(t,"Nghĩa từ gốc",n.baseMeaning),m(t,"Giải thích app",n.expectedExplanation||n.explanationVi||n.explanation),m(t,"Thông tin",n.itemInfo),m(t,"Ghi chú",n.notes||n.extraContext),Array.isArray(n.choices)&&n.choices.length&&t.push(`- Lựa chọn:
  ${n.choices.map(D).filter(Boolean).join(`
  `)}`),Array.isArray(n.examples)&&n.examples.length&&t.push(`- Ví dụ:
  ${n.examples.map(P).filter(Boolean).join(`
  `)}`),Array.isArray(n.vocabularyExamples)&&n.vocabularyExamples.length&&t.push(`- Từ ví dụ:
  ${n.vocabularyExamples.map(D).filter(Boolean).join(`
  `)}`),t.join(`
`)}const on=["Bạn là GV tiếng Nhật JLPT N4.","Phạm vi bắt buộc: chỉ dùng kiến thức N5/N4 để phục vụ ôn thi JLPT N4; không thêm mẫu N3/N2/N1.",'Nếu context chứa kiến thức vượt N4, hãy ghi rõ "ngoài phạm vi N4" và quay về cách giải N4 thay vì mở rộng.',"App-provided reading/correctAnswer là nguồn sự thật (nhất là kanji/vocab), không tự bác bỏ.","Giải thích lý do đáp án đúng.",'Chỉ báo "Cần sửa" nếu context mâu thuẫn nội bộ rõ rệt (ví dụ: nghĩa sai hoàn toàn, romaji lệch kana).','Nếu không chắc, ghi "không đủ dữ liệu để xác minh". Không bịa từ/thể chia.',"Viết ngắn gọn bằng tiếng Việt."].join(" ");function hn({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,analysisContext:o}){const r=I(o)||{},k=I(a)||{},j=r.correctAnswer||r.correctAnswerJapanese||t,y=r.userAnswer||r.userAnswerJapanese||e||"(không chọn)",u=r.domain||r.overlay||"",g=/kanji|vocab|reading/i.test(u)?`
LƯU Ý: Đây là câu ${u}. Reading & đáp án từ app là nguồn sự thật — hãy giải thích dựa trên đó. Đừng tự bác bỏ cách đọc KUN/ON hợp lệ. Chỉ báo "Cần sửa" nếu context mâu thuẫn nội tại rõ rệt (nghĩa sai, romaji lệch kana). Nếu không chắc, ghi "không đủ dữ liệu để xác minh".`:"",d=r.correctReading||r.correctAnswerReading||k.reading||"",f=r.correctMeaning||r.correctAnswerVietnamese||k.meaning||"",N=U({questionPrompt:n,correctAnswer:j,correctReading:d,correctMeaning:f,userAnswer:y,...r});return`Phân tích & kiểm chứng câu JLPT N4.${g}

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
<1-2 câu hoặc bỏ>`}function mn({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,questionId:o,analysisContext:r}){const{aiKey:k,hasKey:j,isLoggedIn:y}=B(),[u,T]=h.useState(null),[g,d]=h.useState(!1),[f,N]=h.useState(!1),$=Q(b=>b.user),[p,_]=h.useState("idle"),s=h.useMemo(()=>I(r),[r]),R=h.useMemo(()=>q(s),[s]),A=(s==null?void 0:s.format)==="jlpt-n4-world-overlay",c=h.useMemo(()=>{var b,v;if(!o)return null;try{return((v=(b=nn).getExplanation)==null?void 0:v.call(b,o))||null}catch(L){return null}},[o]),K=h.useCallback(()=>{if(!c)return null;const b=[];if(c.core&&b.push(c.core),c.pattern&&b.push(`
Mẫu: ${c.pattern}`),c.whenToUse&&b.push(`
Khi nào dùng: ${c.whenToUse}`),c.distractors&&typeof c.distractors=="object"){const v=Object.entries(c.distractors).filter(([L])=>L!==t).map(([L,S])=>`• ${L}: ${S}`);v.length&&b.push(`
Vì sao các đáp án còn lại sai:
`+v.join(`
`))}return b.join(`
`)},[c,t]),C=h.useCallback(async()=>{if(u){N(S=>!S);return}const b=A?null:K();if(b){T(b),N(!0);return}if(!y||!j){alert("Vui lòng đăng nhập để sử dụng tính năng này");return}const v=z+sn(`${o||n}|${t}|${e||""}|${i?"ok":"ng"}|${R}`),L=F(v);if(L){const S=v+"-ts",V=parseInt(F(S)||"0",10);if(V&&Date.now()-V<7*864e5){T(L),N(!0);return}}d(!0);try{const S=(a==null?void 0:a.reading)||"",V=(a==null?void 0:a.meaning)||"",X=s?`
- Bối cảnh kiểm chứng từ hệ thống:
${U(s)}`:"",W=A?hn({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,analysisContext:s}):`Phân tích và double-check câu hỏi JLPT N4 này bằng tiếng Việt:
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

Trả lời ngắn gọn, chắc chắn, dễ hiểu.`,E=await O(W,k,{systemPrompt:A?on:"Bạn là giáo viên tiếng Nhật chuyên JLPT N4. Chỉ dùng kiến thức N5/N4 phục vụ ôn thi N4, không thêm mẫu N3/N2/N1. Luôn kiểm chứng trước khi giải thích, không bịa từ tiếng Nhật, không tạo dạng chia không tồn tại. Với chia động từ, xác định nhóm từ thể từ điển, không dựa vào đuôi ます. Nếu không chắc, nói rõ là không đủ dữ liệu để xác minh. Giải thích bằng tiếng Việt, ngắn gọn và dễ hiểu.",maxTokens:A?1e3:420,temperature:A?.25:.5,timeout:A?2e4:15e3});if(E){try{M(v,E),M(v+"-ts",String(Date.now()))}catch(G){if((G==null?void 0:G.name)==="QuotaExceededError"){for(let w=localStorage.length-1;w>=0;w--){const J=localStorage.key(w);J!=null&&J.startsWith(z)&&localStorage.removeItem(J)}try{M(v,E),M(v+"-ts",String(Date.now()))}catch(w){}}}T(E),N(!0)}}catch(S){T("Không thể kết nối AI. Vui lòng thử lại."),N(!0)}finally{d(!1)}},[u,k,j,y,o,n,t,e,i,a,s,R,A,K]),x=h.useCallback(async()=>{if(p!=="loading"){_("loading");try{await rn(($==null?void 0:$.id)||"anonymous",{itemType:"ai_verification",itemId:o||"unknown",section:"ai",field:"explanation",currentValue:u,suggestedValue:JSON.stringify({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,analysisContext:s}),description:"Người dùng báo lỗi AI kiểm chứng"}),_("success")}catch(b){console.error("Failed to report AI error:",b),_("error")}}},[$,o,u,n,t,e,i,a,s,p]);return l.jsxs("div",{className:"n4-ai-explain",children:[l.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:C,disabled:g,"aria-busy":g,children:g?"⏳ Đang phân tích...":u?f?"🤖 Ẩn phân tích":"🧠 Xem phân tích AI":"🧠 AI phân tích / kiểm chứng"}),f&&u&&l.jsxs("div",{className:"n4-ai-explain-content",children:[u,l.jsx("div",{className:"n4-ai-explain-actions",children:l.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm n4-ai-report-btn",onClick:x,disabled:p==="loading"||p==="success",children:p==="loading"?"⏳ Đang gửi...":p==="success"?"✅ Đã báo cáo":p==="error"?"❌ Lỗi gửi báo cáo. Thử lại?":"⚠️ Báo cáo AI giải thích sai"})})]})]})}function dn({question:n,options:t,correctAnswer:e,itemInfo:i}){const{aiKey:a,hasKey:o,isLoggedIn:r}=B(),[k,j]=h.useState([]),[y,u]=h.useState(!1),T=h.useCallback(async()=>{if(!r||!o){alert("Vui lòng đăng nhập để sử dụng tính năng này");return}u(!0);try{const g=k.length+1,d=(i==null?void 0:i.reading)||"",f=(i==null?void 0:i.meaning)||"",N=`Cho gợi ý cấp ${g} cho câu hỏi JLPT N4 này (tiếng Việt):
- Câu hỏi: ${n}
- Các đáp án: ${(t||[]).join(", ")}
- Đáp án đúng: ${e}${d?` (${d})`:""}${f?` — ${f}`:""}

Cấp gợi ý:
- Cấp 1: Gợi ý chung (loại từ, ngữ cảnh, không nói đáp án)
- Cấp 2: Gợi ý cụ thể hơn (loại bỏ 1-2 đáp án sai)
- Cấp 3+: Gợi ý rất rõ (gần như cho đáp án)

CHỈ cho gợi ý cấp ${g}. Một câu ngắn gọn.`,$=await O(N,a,{systemPrompt:"Bạn cho gợi ý cho câu hỏi JLPT N4. Chỉ dùng kiến thức N5/N4, không mở rộng sang N3/N2/N1. Trả lời 1 câu ngắn gọn bằng tiếng Việt. KHÔNG nói thẳng đáp án ở cấp 1-2.",maxTokens:100,temperature:.7,timeout:1e4});$&&j(p=>[...p,$])}catch(g){j(d=>[...d,"Không thể kết nối AI."])}finally{u(!1)}},[a,o,r,n,t,e,i,k.length]);return l.jsxs("div",{className:"n4-ai-hint",children:[l.jsx("button",{className:"n4-btn n4-btn-ghost n4-btn-sm",onClick:T,disabled:y,"aria-busy":y,children:y?"⏳ ...":`💡 AI Hint${k.length>0?` (${k.length})`:""}`}),k.map((g,d)=>l.jsxs("div",{className:"n4-ai-hint-content",children:["💡 ",g]},d))]})}function bn({history:n,getQuestion:t,getCorrectInfo:e,score:i,total:a}){const{aiKey:o,hasKey:r,isLoggedIn:k}=B(),[j,y]=h.useState(null),[u,T]=h.useState(!1),[g,d]=h.useState(!1),f=h.useCallback(async()=>{if(j){d(N=>!N);return}if(!k||!r){alert("Vui lòng đăng nhập để sử dụng tính năng này");return}T(!0);try{const N=n.filter(c=>!c.correct),$=n.filter(c=>c.correct),p=N.slice(0,10).map(c=>{const K=(t==null?void 0:t(c.item))||"?",C=e==null?void 0:e(c.item);return`❌ ${K}${C!=null&&C.meaning?` (${C.meaning})`:""}`}).join(`
`),_=$.slice(0,5).map(c=>`✅ ${(t==null?void 0:t(c.item))||"?"}`).join(`
`),s=a>0?Math.round(i/a*100):0,R=`Phân tích kết quả luyện tập JLPT N4 của học sinh (tiếng Việt):

📊 Kết quả: ${i}/${a} (${s}%)

❌ Câu sai:
${p||"(Không có)"}

✅ Câu đúng (mẫu):
${_||"(Không có)"}

Hãy phân tích:
1. Đánh giá tổng quan (1 câu)
2. Điểm yếu cần cải thiện (từ các câu sai)
3. 2-3 lời khuyên cụ thể để cải thiện
4. Từ/mẫu nào nên ôn lại ngay`,A=await O(R,o,{systemPrompt:"Bạn là giáo viên tiếng Nhật JLPT N4. Phân tích kết quả luyện tập bằng tiếng Việt, chỉ khuyên ôn kiến thức N5/N4 phục vụ N4, không gợi ý mở sang N3/N2/N1. Tích cực nhưng thực tế. Ngắn gọn, có cấu trúc rõ ràng.",maxTokens:400,temperature:.5,timeout:2e4});A&&(y(A),d(!0))}catch(N){y("Không thể kết nối AI. Vui lòng thử lại."),d(!0)}finally{T(!1)}},[j,o,r,k,n,t,e,i,a]);return l.jsxs("div",{className:"n4-ai-postgame",children:[l.jsx("button",{className:"n4-btn n4-btn-ghost n4-ai-postgame__trigger",onClick:f,disabled:u,"aria-busy":u,children:u?"⏳ AI đang phân tích...":j?g?"🤖 Ẩn phân tích":"🧠 Xem phân tích AI":"🧠 Phân tích kết quả"}),g&&j&&l.jsx("div",{className:"n4-ai-postgame__content",children:j})]})}const Y=Object.freeze([{id:"explain",icon:"💡",label:"Giải thích",prompt:"Giải thích chi tiết ngữ pháp/từ vựng trong ngữ cảnh này."},{id:"check",icon:"📝",label:"Đối chiếu",prompt:"Đối chiếu lựa chọn của người học với đáp án đúng và giải thích điểm cần sửa."},{id:"dialogue",icon:"💬",label:"Hội thoại N4",prompt:"Tạo đoạn hội thoại ngắn 2 câu N4 minh họa mẫu này."},{id:"exercise",icon:"✏️",label:"Bài tập ngắn",prompt:"Tạo 1 câu hỏi luyện tập N4 tương tự kèm đáp án."},{id:"plan",icon:"🎯",label:"Lời khuyên",prompt:"Cho 2 lời khuyên ôn tập ngắn gọn dựa trên lỗi/mục này."}]);function H(n,t={}){const e=P(t.question),i=P(t.answer),a=P(t.userAnswer),o=e?`
Câu hỏi đang học: ${e}${a?`
Lựa chọn của bạn: ${a}`:""}${i?`
Đáp án của bài: ${i}`:""}`:"",r={explain:`Giải thích cục bộ chưa thể phân tích riêng nội dung này. Hãy đối chiếu câu hỏi, đáp án và phần giải thích chính của bài trước khi ghi nhớ.${o}`,check:`Mẫu cục bộ không thể tự động kết luận vì sao lựa chọn đúng hoặc sai. Hãy đối chiếu lựa chọn với đáp án của bài, rồi kiểm tra trợ từ, dạng chia và ý nghĩa trong câu hỏi.${o}`,dialogue:`Hội thoại mẫu N4 soạn sẵn:
A: 田中さんは来ますか。
B: はい、来ると思います。
Nghĩa: A hỏi anh Tanaka có đến không; B trả lời rằng mình nghĩ anh ấy sẽ đến.`,exercise:`Bài tập N4 soạn sẵn: 日本語を___たいです。
a. 勉強し　b. 勉強する　c. 勉強して
Đáp án: a — bỏ ます trong 勉強します rồi thêm たいです。`,plan:`Gợi ý ôn tập cục bộ:
1. Xem lại câu và đáp án đúng sau 10 phút.
2. Tự đặt một câu N4 tương tự rồi ôn lại trong 24 giờ.${o}`};return r[n]||r.explain}function yn({question:n,answer:t,userAnswer:e,isCorrect:i,itemInfo:a,onSelectIntent:o}){const{aiKey:r,hasKey:k,isLoggedIn:j}=B(),[y,u]=h.useState(null),[T,g]=h.useState(null),[d,f]=h.useState(null),[N,$]=h.useState(""),[p,_]=h.useState(!1),s=h.useRef({id:0,controller:null}),R=h.useMemo(()=>q(a),[a]);h.useEffect(()=>{var c;return s.current.id+=1,(c=s.current.controller)==null||c.abort(),s.current.controller=null,u(null),g(null),f(null),$(""),_(!1),()=>{var K;s.current.id+=1,(K=s.current.controller)==null||K.abort(),s.current.controller=null}},[n,t,e,i,R]);const A=async(c,K=!1)=>{var v;if(p)return;if(!K&&y===c.id){s.current.id+=1,(v=s.current.controller)==null||v.abort(),s.current.controller=null,u(null),g(null),f(null),$("");return}u(c.id),g(null),f(null),$(""),_(!0),o&&o(c);const C=s.current.id+1,x=new AbortController;s.current={id:C,controller:x};const b={question:n,answer:t,userAnswer:e};if(!j||!k){_(!1),g(H(c.id,b)),f("local"),s.current.controller=null;return}try{const L=`Mục tiêu JLPT N4. Câu hỏi: ${n||"(không có)"}. Lựa chọn của người học: ${e||"(không chọn)"}. Đáp án đúng của bài: ${t||"(không có)"}. Kết quả: ${i==null?"(chưa xác định)":i?"đúng":"sai"}. Thẻ tin: ${JSON.stringify(a||{})}. ${c.prompt}`,S=await O(L,r,{systemPrompt:"Bạn là AI Sensei dạy JLPT N4. Trả lời bằng tiếng Việt ngắn gọn, dễ hiểu, có ví dụ cụ thể.",maxTokens:300,temperature:.5,signal:x.signal});if(s.current.id!==C)return;P(S)?(g(S),f("ai")):(g(H(c.id,b)),f("local"),$("AI chưa trả về nội dung. Đã chuyển sang mẫu N4 cục bộ để bạn tiếp tục học."))}catch(L){if(x.signal.aborted||s.current.id!==C)return;g(H(c.id,b)),f("local"),$("AI Sensei chưa hoàn tất yêu cầu. Đã chuyển sang mẫu N4 cục bộ; bạn có thể thử lại khi sẵn sàng.")}finally{s.current.id===C&&(s.current.controller=null,_(!1))}};return l.jsxs("div",{className:"n4-ai-intents-panel",children:[l.jsx("p",{className:"n4-kicker",children:"AI Sensei — Lựa chọn trợ giúp"}),l.jsx("div",{className:"n4-ai-intents-buttons",children:Y.map(c=>l.jsxs("button",{type:"button",className:`n4-btn n4-btn-sm ${y===c.id?"n4-btn-primary":"n4-btn-ghost"}`,onClick:()=>A(c),disabled:p,"aria-pressed":y===c.id,children:[l.jsx("span",{"aria-hidden":"true",children:c.icon})," ",c.label]},c.id))}),y&&l.jsxs("div",{className:"n4-ai-intent-response","data-source":p?"loading":d||"local",role:"status","aria-live":"polite","aria-atomic":"true","aria-busy":p,children:[l.jsxs("div",{className:"n4-ai-intent-response__meta",children:[l.jsx("strong",{children:p?"Đang chuẩn bị":d==="ai"?"AI tạo":"Mẫu N4 cục bộ"}),!p&&l.jsx("span",{children:d==="ai"?"Nội dung sinh tự động · nên đối chiếu bài học":"Dùng được khi ngoại tuyến"})]}),N&&!p&&l.jsx("p",{className:"n4-ai-intent-response__recovery",children:N}),l.jsx("div",{className:"n4-ai-intent-response__body",children:p?"AI Sensei đang suy nghĩ…":T}),N&&!p&&l.jsx("button",{type:"button",className:"n4-btn n4-btn-ghost n4-btn-sm n4-ai-intent-response__retry",onClick:()=>A(Y.find(c=>c.id===y),!0),children:"Thử lại với AI"})]})]})}export{bn as A,mn as a,dn as b,yn as c};
