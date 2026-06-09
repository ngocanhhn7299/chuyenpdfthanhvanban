// src/components/QuestionSolver.jsx
import { useState } from 'react'
import { ListChecks, Wand2, Loader2, ChevronDown, ChevronUp, Sparkles, Zap, Copy, Check } from 'lucide-react'
import { splitQuestions, solveQuestion } from '../lib/gemini'
import MathPreview from './MathPreview'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
}

function CopyBtn({ text, label = 'Copy', done = 'Đã copy' }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      className="btn ghost sm"
      onClick={async () => { await copyText(text); setCopied(true); setTimeout(() => setCopied(false), 1600) }}
    >
      {copied ? <><Check size={14} /> {done}</> : <><Copy size={14} /> {label}</>}
    </button>
  )
}

export default function QuestionSolver({ ocrText, apiKey, solveModel }) {
  const [questions, setQuestions] = useState([]) // [{id, text, selected, solution, solving, open, mode}]
  const [splitting, setSplitting] = useState(false)
  const [error, setError] = useState('')
  const [batchMode, setBatchMode] = useState('detailed')

  async function handleSplit() {
    setError('')
    setSplitting(true)
    try {
      const arr = await splitQuestions({ apiKey, model: solveModel, text: ocrText })
      if (arr.length === 0) {
        setError('Không tách được câu hỏi nào. Bạn có thể giải trực tiếp bằng cách dùng nút giải toàn bộ.')
      }
      setQuestions(arr.map((t, i) => ({
        id: i, text: t, selected: false, solution: '', solving: false, open: false,
      })))
    } catch (e) {
      setError(e.message)
    } finally {
      setSplitting(false)
    }
  }

  function toggleSelect(id) {
    setQuestions((qs) => qs.map((q) => q.id === id ? { ...q, selected: !q.selected } : q))
  }
  function toggleOpen(id) {
    setQuestions((qs) => qs.map((q) => q.id === id ? { ...q, open: !q.open } : q))
  }
  function selectAll(v) {
    setQuestions((qs) => qs.map((q) => ({ ...q, selected: v })))
  }

  async function solveOne(id, mode) {
    setQuestions((qs) => qs.map((q) => q.id === id ? { ...q, solving: true, open: true } : q))
    try {
      const q = questions.find((x) => x.id === id)
      const sol = await solveQuestion({ apiKey, model: solveModel, question: q.text, mode })
      setQuestions((qs) => qs.map((x) => x.id === id ? { ...x, solution: sol, solving: false } : x))
    } catch (e) {
      setQuestions((qs) => qs.map((x) => x.id === id
        ? { ...x, solution: `⚠️ Lỗi: ${e.message}`, solving: false } : x))
    }
  }

  async function solveSelected() {
    const selected = questions.filter((q) => q.selected)
    if (selected.length === 0) { setError('Chưa chọn câu nào.'); return }
    setError('')
    for (const q of selected) {
      // giải tuần tự để tránh dính giới hạn tốc độ (429)
      // eslint-disable-next-line no-await-in-loop
      await solveOne(q.id, batchMode)
    }
  }

  const selectedCount = questions.filter((q) => q.selected).length

  return (
    <div className="solver">
      <div className="solver-head">
        <div>
          <h3><ListChecks size={18} /> Tách câu hỏi & tạo lời giải</h3>
          <p className="hint">Tách đề thành từng câu, chọn câu cần giải rồi để Gemini làm bài.</p>
        </div>
        <button className="btn primary" onClick={handleSplit} disabled={splitting}>
          {splitting ? <><Loader2 size={16} className="spin" /> Đang tách…</> : <><ListChecks size={16} /> Tách câu hỏi</>}
        </button>
      </div>

      {error && <div className="inline-status err">{error}</div>}

      {questions.length > 0 && (
        <>
          <div className="solver-toolbar">
            <div className="left">
              <button className="link" onClick={() => selectAll(true)}>Chọn tất cả</button>
              <span className="dot">·</span>
              <button className="link" onClick={() => selectAll(false)}>Bỏ chọn</button>
              <span className="count">{selectedCount}/{questions.length} câu</span>
            </div>
            <div className="right">
              <div className="seg sm">
                <button className={`seg-btn ${batchMode === 'detailed' ? 'active' : ''}`} onClick={() => setBatchMode('detailed')}>
                  <Sparkles size={14} /> Chi tiết
                </button>
                <button className={`seg-btn ${batchMode === 'concise' ? 'active' : ''}`} onClick={() => setBatchMode('concise')}>
                  <Zap size={14} /> Ngắn gọn
                </button>
              </div>
              <button className="btn solve" onClick={solveSelected} disabled={selectedCount === 0}>
                <Wand2 size={16} /> Giải câu đã chọn
              </button>
            </div>
          </div>

          <div className="q-list">
            {questions.map((q, idx) => (
              <div className={`q-item ${q.selected ? 'sel' : ''}`} key={q.id}>
                <div className="q-row">
                  <label className="q-check">
                    <input type="checkbox" checked={q.selected} onChange={() => toggleSelect(q.id)} />
                    <span className="q-index">Câu {idx + 1}</span>
                  </label>
                  <div className="q-actions">
                    <CopyBtn text={q.text} label="Copy đề" />
                    <button className="btn ghost sm" onClick={() => solveOne(q.id, 'detailed')} disabled={q.solving}>
                      <Sparkles size={14} /> Giải chi tiết
                    </button>
                    <button className="btn ghost sm" onClick={() => solveOne(q.id, 'concise')} disabled={q.solving}>
                      <Zap size={14} /> Ngắn gọn
                    </button>
                    <button className="icon-btn" onClick={() => toggleOpen(q.id)} aria-label="Mở/đóng">
                      {q.open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  </div>
                </div>

                <div className="q-body">
                  <MathPreview content={q.text} />
                </div>

                {(q.open || q.solving || q.solution) && (
                  <div className="q-solution">
                    {q.solving ? (
                      <div className="solving"><Loader2 size={16} className="spin" /> Đang giải…</div>
                    ) : q.solution ? (
                      <>
                        <div className="q-solution-bar">
                          <span className="q-solution-title"><Wand2 size={14} /> Lời giải</span>
                          <CopyBtn text={q.solution} label="Copy lời giải" />
                        </div>
                        <MathPreview content={q.solution} />
                      </>
                    ) : (
                      <div className="hint">Chưa có lời giải. Nhấn “Giải chi tiết” hoặc “Ngắn gọn”.</div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
