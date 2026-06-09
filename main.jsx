// src/components/Uploader.jsx
import { useRef, useState, useEffect } from 'react'
import { UploadCloud, FileText, ImageIcon, X } from 'lucide-react'
import { readFileAsBase64 } from '../lib/useLocalStorage'

const ACCEPT = 'image/*,application/pdf'
const MAX_MB = 18 // giới hạn an toàn cho inline request của Gemini

export default function Uploader({ file, onFile, onClear }) {
  const inputRef = useRef(null)
  const [drag, setDrag] = useState(false)
  const [error, setError] = useState('')

  async function handleFiles(fileList) {
    setError('')
    const f = fileList && fileList[0]
    if (!f) return
    const isImg = f.type.startsWith('image/')
    const isPdf = f.type === 'application/pdf'
    if (!isImg && !isPdf) {
      setError('Chỉ hỗ trợ ảnh (JPG, PNG…) hoặc PDF.')
      return
    }
    if (f.size / (1024 * 1024) > MAX_MB) {
      setError(`File quá lớn (giới hạn ${MAX_MB}MB cho gửi trực tiếp tới Gemini).`)
      return
    }
    try {
      const data = await readFileAsBase64(f)
      onFile({ ...data, kind: isPdf ? 'pdf' : 'image' })
    } catch (e) {
      setError(e.message)
    }
  }

  // Dán ảnh từ clipboard
  useEffect(() => {
    function onPaste(e) {
      const items = e.clipboardData?.items
      if (!items) return
      for (const it of items) {
        if (it.type.startsWith('image/')) {
          const blob = it.getAsFile()
          if (blob) { handleFiles([blob]); e.preventDefault(); break }
        }
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, []) // eslint-disable-line

  if (file) {
    return (
      <div className="file-card">
        <div className="file-card-main">
          {file.kind === 'pdf' ? (
            <div className="file-thumb pdf"><FileText size={26} /></div>
          ) : (
            <img className="file-thumb" src={file.dataUrl} alt={file.name} />
          )}
          <div className="file-meta">
            <div className="file-name" title={file.name}>{file.name}</div>
            <div className="file-sub">
              {file.kind === 'pdf' ? 'PDF' : 'Ảnh'} · {file.sizeMB.toFixed(2)} MB
            </div>
          </div>
          <button className="icon-btn" onClick={onClear} aria-label="Xóa file"><X size={18} /></button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div
        className={`dropzone ${drag ? 'drag' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={(e) => { e.preventDefault(); setDrag(false) }}
        onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files) }}
      >
        <div className="dz-icon"><UploadCloud size={40} /></div>
        <div className="dz-title">Kéo thả ảnh hoặc PDF vào đây</div>
        <div className="dz-sub">
          <ImageIcon size={14} /> JPG / PNG &nbsp;·&nbsp; <FileText size={14} /> PDF &nbsp;·&nbsp; hoặc nhấn để chọn · Ctrl+V để dán ảnh
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {error && <div className="inline-status err" style={{ marginTop: 10 }}>{error}</div>}
    </div>
  )
}
