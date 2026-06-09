// src/App.jsx
import { useState } from 'react'
import { MathJaxContext } from 'better-react-mathjax'
import { Settings, ScanText, Loader2, KeyRound, Sigma } from 'lucide-react'
import { useLocalStorage } from './lib/useLocalStorage'
import { ocrFile } from './lib/gemini'
import SettingsModal from './components/SettingsModal'
import Uploader from './components/Uploader'
import ResultPanel from './components/ResultPanel'
import QuestionSolver from './components/QuestionSolver'

const mathJaxConfig = {
  loader: { load: ['[tex]/ams', '[tex]/color'] },
  tex: {
    inlineMath: [['$', '$'], ['\\(', '\\)']],
    displayMath: [['$$', '$$'], ['\\[', '\\]']],
    packages: { '[+]': ['ams', 'color'] },
  },
  options: { enableMenu: false },
}

export default function App() {
  const [apiKey, setApiKey] = useLocalStorage('gemini_api_key', '')
  const [ocrModel, setOcrModel] = useLocalStorage('gemini_ocr_model_v2', 'gemini-3.5-flash')
  const [solveModel, setSolveModel] = useLocalStorage('gemini_solve_model_v2', 'gemini-3.5-flash')

  const [settingsOpen, setSettingsOpen] = useState(false)
  const [file, setFile] = useState(null)
  const [ocrText, setOcrText] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // {type, msg}

  function note(type, msg) { setStatus({ type, msg }) }

  async function runOcr() {
    if (!apiKey) { setSettingsOpen(true); note('warn', 'Hãy nhập Gemini API key trước.'); return }
    if (!file) { note('warn', 'Hãy chọn ảnh hoặc PDF.'); return }
    setLoading(true)
    setOcrText('')
    note('info', 'Đang nhận dạng nội dung bằng Gemini…')
    try {
      const text = await ocrFile({ apiKey, model: ocrModel, mimeType: file.mimeType, base64: file.base64 })
      setOcrText(text)
      note('ok', 'OCR hoàn tất! Xem trước, copy raw, hoặc tách câu hỏi để giải.')
    } catch (e) {
      note('err', e.message)
    } finally {
      setLoading(false)
    }
  }

  const hasKey = Boolean(apiKey)

  return (
    <MathJaxContext config={mathJaxConfig} version={3}>
      <div className="app">
        <header className="topbar">
          <div className="brand">
            <div className="logo"><Sigma size={22} /></div>
            <div>
              <h1>Gemini OCR <span>Studio</span></h1>
              <p>OCR ảnh &amp; PDF · Preview MathJax · Tách câu hỏi &amp; giải toán — chỉ dùng Gemini</p>
            </div>
          </div>
          <button className={`btn ${hasKey ? 'ghost' : 'primary'}`} onClick={() => setSettingsOpen(true)}>
            {hasKey ? <Settings size={16} /> : <KeyRound size={16} />}
            {hasKey ? 'Cài đặt' : 'Nhập API key'}
          </button>
        </header>

        <main className="layout">
          <section className="panel">
            <div className="panel-head">
              <h2><ScanText size={18} /> Nguồn OCR</h2>
              {!hasKey && <span className="badge warn">Chưa có API key</span>}
            </div>

            <Uploader file={file} onFile={setFile} onClear={() => { setFile(null) }} />

            <button className="btn primary block" onClick={runOcr} disabled={loading || !file}>
              {loading ? <><Loader2 size={18} className="spin" /> Đang OCR…</> : <><ScanText size={18} /> Nhận dạng (OCR)</>}
            </button>

            {status && (
              <div className={`inline-status ${status.type}`}>{status.msg}</div>
            )}

            <div className="model-tag">
              Model OCR: <code>{ocrModel}</code> · Giải: <code>{solveModel}</code>
            </div>
          </section>

          <section className="panel grow">
            <div className="panel-head">
              <h2>Kết quả</h2>
            </div>

            {!ocrText && !loading && (
              <div className="empty">
                <Sigma size={42} />
                <p>Kết quả OCR sẽ hiện ở đây.</p>
                <span>Tải ảnh/PDF bên trái rồi nhấn “Nhận dạng (OCR)”.</span>
              </div>
            )}

            {loading && (
              <div className="empty">
                <Loader2 size={40} className="spin" />
                <p>Đang xử lý…</p>
                <span>Có thể mất vài giây đến một phút tùy độ dài tài liệu.</span>
              </div>
            )}

            {ocrText && (
              <>
                <ResultPanel text={ocrText} />
                <QuestionSolver ocrText={ocrText} apiKey={apiKey} solveModel={solveModel} />
              </>
            )}
          </section>
        </main>

        <footer className="footer">
          <span>Dữ liệu xử lý trực tiếp trên trình duyệt · API key lưu cục bộ (localStorage)</span>
        </footer>

        <SettingsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          apiKey={apiKey}
          setApiKey={setApiKey}
          ocrModel={ocrModel}
          setOcrModel={setOcrModel}
          solveModel={solveModel}
          setSolveModel={setSolveModel}
        />
      </div>
    </MathJaxContext>
  )
}
