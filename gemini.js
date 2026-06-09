// src/components/ResultPanel.jsx
import { useState } from 'react'
import { Copy, Check, Code2, Eye } from 'lucide-react'
import MathPreview from './MathPreview'

export default function ResultPanel({ text }) {
  const [tab, setTab] = useState('preview')
  const [copied, setCopied] = useState(false)

  async function copy() {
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
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="result">
      <div className="result-bar">
        <div className="seg">
          <button className={`seg-btn ${tab === 'preview' ? 'active' : ''}`} onClick={() => setTab('preview')}>
            <Eye size={15} /> Xem trước
          </button>
          <button className={`seg-btn ${tab === 'raw' ? 'active' : ''}`} onClick={() => setTab('raw')}>
            <Code2 size={15} /> Raw text
          </button>
        </div>
        <button className="btn ghost sm" onClick={copy}>
          {copied ? <><Check size={15} /> Đã copy</> : <><Copy size={15} /> Copy raw</>}
        </button>
      </div>

      <div className="result-body">
        {tab === 'preview'
          ? <MathPreview content={text} />
          : <pre className="raw">{text}</pre>}
      </div>
    </div>
  )
}
