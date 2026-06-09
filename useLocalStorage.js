// src/components/SettingsModal.jsx
import { useState } from 'react'
import { X, Eye, EyeOff, KeyRound, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react'
import { MODELS, testApiKey } from '../lib/gemini'

export default function SettingsModal({
  open,
  onClose,
  apiKey,
  setApiKey,
  ocrModel,
  setOcrModel,
  solveModel,
  setSolveModel,
}) {
  const [show, setShow] = useState(false)
  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState(null) // {ok, msg}

  if (!open) return null

  async function handleTest() {
    setTesting(true)
    setResult(null)
    try {
      const ok = await testApiKey({ apiKey, model: ocrModel })
      setResult({ ok, msg: ok ? 'Kết nối thành công! Key hoạt động tốt.' : 'Key phản hồi bất thường.' })
    } catch (e) {
      setResult({ ok: false, msg: e.message })
    } finally {
      setTesting(false)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal-card" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3><KeyRound size={20} /> Cài đặt Gemini API</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Đóng"><X size={20} /></button>
        </div>

        <div className="modal-body">
          <label className="field-label">Gemini API Key</label>
          <div className="key-row">
            <input
              type={show ? 'text' : 'password'}
              className="input"
              placeholder="AIza..."
              value={apiKey}
              onChange={(e) => { setApiKey(e.target.value.trim()); setResult(null) }}
              spellCheck={false}
              autoComplete="off"
            />
            <button className="icon-btn" onClick={() => setShow((s) => !s)} aria-label="Hiện/ẩn">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <p className="hint">
            Key được lưu trong <strong>localStorage</strong> của trình duyệt bạn, không gửi đi đâu ngoài Google.{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">
              Lấy key miễn phí <ExternalLink size={12} />
            </a>
          </p>

          <div className="grid-2">
            <div>
              <label className="field-label">Model cho OCR</label>
              <select className="input" value={ocrModel} onChange={(e) => setOcrModel(e.target.value)}>
                {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Model cho giải bài</label>
              <select className="input" value={solveModel} onChange={(e) => setSolveModel(e.target.value)}>
                {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </div>
          </div>

          {result && (
            <div className={`inline-status ${result.ok ? 'ok' : 'err'}`}>
              {result.ok ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{result.msg}</span>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button className="btn ghost" onClick={handleTest} disabled={!apiKey || testing}>
            {testing ? 'Đang kiểm tra…' : 'Kiểm tra kết nối'}
          </button>
          <button className="btn primary" onClick={onClose}>Xong</button>
        </div>
      </div>
    </div>
  )
}
