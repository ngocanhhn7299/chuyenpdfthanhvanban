// src/lib/gemini.js
// Toàn bộ giao tiếp với Gemini API (Google Generative Language API).
// Chỉ dùng Gemini — không dùng Mistral hay backend nào khác.

const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models/'

export const MODELS = [
  { id: 'gemini-3.5-flash', label: 'Gemini 3.5 Flash' },
  { id: 'gemini-3-flash-preview', label: 'Gemini 3 Flash' },
  { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash Lite' },
]

const OCR_PROMPT = `Hãy gõ lại [CHÍNH XÁC] toàn bộ nội dung trong tài liệu thành văn bản Markdown.
 
Yêu cầu:
1. Giữ nguyên định dạng gốc (câu hỏi, đáp án, tiêu đề, danh sách...).
2. TẤT CẢ công thức toán học viết dưới dạng LaTeX, bọc trong dấu $ cho công thức inline và $$ cho công thức tách dòng.
3. Bảng biểu chuyển thành bảng Markdown chuẩn (dùng dấu |).
4. Không bỏ sót bất kỳ thông tin nào, không thêm lời bình.
5. Giữ nguyên cấu trúc câu hỏi trắc nghiệm (A, B, C, D) nếu có.
6. Nếu tài liệu nhiều trang, gộp nội dung theo thứ tự, có thể chèn "--- Trang n ---" giữa các trang.
 
Chỉ trả về nội dung văn bản Markdown, không thêm giải thích.`
 
function endpoint(model, apiKey) {
  return `${BASE_URL}${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`
}
 
function extractText(data) {
  const cand = data?.candidates?.[0]
  if (!cand) return ''
  const parts = cand.content?.parts || []
  return parts.map((p) => p.text || '').join('').trim()
}
 
function readableError(data, status) {
  const msg = data?.error?.message || ''
  if (status === 400 && /API key not valid/i.test(msg)) return 'API key không hợp lệ. Kiểm tra lại key trong phần Cài đặt.'
  if (status === 403) return 'Bị từ chối (403). Key có thể bị giới hạn hoặc chưa bật Generative Language API.'
  if (status === 429) return 'Vượt giới hạn yêu cầu (429). Thử lại sau ít phút hoặc dùng key khác.'
  if (msg) return msg
  return `Lỗi API (mã ${status}).`
}
 
async function callGemini({ apiKey, model, parts, generationConfig }) {
  if (!apiKey) throw new Error('Chưa nhập Gemini API key. Mở Cài đặt để thêm key.')
  const body = { contents: [{ parts }] }
  if (generationConfig) body.generationConfig = generationConfig
 
  const res = await fetch(endpoint(model, apiKey), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
 
  let data
  const raw = await res.text()
  try {
    data = JSON.parse(raw)
  } catch {
    throw new Error(`Không đọc được phản hồi từ API: ${raw.slice(0, 200)}`)
  }
 
  if (!res.ok) throw new Error(readableError(data, res.status))
 
  const text = extractText(data)
  if (!text) {
    const reason = data?.candidates?.[0]?.finishReason
    if (reason === 'SAFETY') throw new Error('Nội dung bị chặn bởi bộ lọc an toàn của Gemini.')
    throw new Error('API trả về rỗng. Thử lại hoặc đổi model.')
  }
  return text
}
 
// data: chuỗi base64 thuần (không có tiền tố data:...;base64,)
function inlinePart(mimeType, data) {
  return { inline_data: { mime_type: mimeType, data } }
}
 
/** OCR một file (ảnh hoặc PDF). */
export async function ocrFile({ apiKey, model, mimeType, base64 }) {
  return callGemini({
    apiKey,
    model,
    parts: [{ text: OCR_PROMPT }, inlinePart(mimeType, base64)],
  })
}
 
// Dấu phân tách giữa các câu — dùng cách này thay JSON để tránh lỗi escape
// backslash của LaTeX (\geq, \widehat...) khi model trả JSON không hợp lệ.
const SPLIT_DELIM = '@@@===CAU-HOI===@@@'
 
/** Tách văn bản OCR thành danh sách câu hỏi (mảng chuỗi Markdown). */
export async function splitQuestions({ apiKey, model, text }) {
  const prompt = `Dưới đây là nội dung một đề bài đã OCR (Markdown, công thức LaTeX bọc trong $).
Hãy tách thành các CÂU HỎI / BÀI TẬP riêng biệt.
 
Quy tắc:
- Giữ NGUYÊN VĂN nội dung từng câu (gồm LaTeX, đáp án A/B/C/D, bảng nếu có).
- KHÔNG sửa nội dung, KHÔNG thêm lời giải, KHÔNG đánh số lại.
- Bỏ qua phần tiêu đề/đầu đề không phải câu hỏi.
- Ngăn cách GIỮA hai câu liền nhau bằng ĐÚNG một dòng chỉ chứa: ${SPLIT_DELIM}
- Tuyệt đối KHÔNG bọc trong dấu nháy hay khối code, KHÔNG thêm chữ nào khác.
 
NỘI DUNG:
"""
${text}
"""`
 
  let out = await callGemini({
    apiKey,
    model,
    parts: [{ text: prompt }],
    generationConfig: { temperature: 0 },
  })
 
  // Gỡ rào code fence nếu model lỡ thêm
  out = out.replace(/^```[a-z]*\s*/i, '').replace(/```$/i, '').trim()
 
  return out
    .split(SPLIT_DELIM)
    .map((q) => q.trim())
    .filter(Boolean)
}
 
/** Giải một câu hỏi. mode: 'detailed' | 'concise'. */
export async function solveQuestion({ apiKey, model, question, mode = 'detailed' }) {
  const detailed = `Bạn là chuyên gia toán học với 20 năm kinh nghiệm giảng dạy. Hãy cung cấp BÀI GIẢI HOÀN CHỈNH cho đề sau:
 
====== ĐỀ BÀI ======
${question}
====================
 
YÊU CẦU:
- Dùng LaTeX cho mọi công thức (bọc trong $ hoặc $$).
- Dùng ký hiệu $\\Leftrightarrow$, $\\Rightarrow$ phù hợp.
- Trình bày sạch, chuẩn sách giáo khoa.
 
FORMAT (Markdown):
## 📚 Kiến thức cần nhớ
[công thức, định lý dùng tới]
 
## 🎯 Lời giải
[lời giải từng bước]
 
## 📋 Đáp án
[kết quả cuối cùng]
 
Trả về Markdown theo format trên.`
 
  const concise = `Bạn là giáo viên toán giàu kinh nghiệm. Giải bài sau theo PHONG CÁCH NGẮN GỌN, đi thẳng tới đáp án.
 
====== ĐỀ BÀI ======
${question}
====================
 
YÊU CẦU:
- Chỉ các bước tính toán cần thiết, không lý thuyết dài dòng.
- LaTeX cho công thức (bọc trong $ hoặc $$).
 
FORMAT (Markdown):
**Lời giải:**
[các bước tính toán]
 
**Đáp án:** [kết quả]
 
Trả về Markdown theo format trên.`
 
  return callGemini({
    apiKey,
    model,
    parts: [{ text: mode === 'concise' ? concise : detailed }],
  })
}
 
/** Kiểm tra nhanh API key có hợp lệ không. */
export async function testApiKey({ apiKey, model }) {
  const text = await callGemini({
    apiKey,
    model,
    parts: [{ text: 'Trả lời đúng một từ: OK' }],
  })
  return /ok/i.test(text)
}
