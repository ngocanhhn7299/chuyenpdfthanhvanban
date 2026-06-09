// src/components/MathPreview.jsx
import { useMemo } from 'react'
import { MathJax } from 'better-react-mathjax'
import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: true })

// Bảo vệ các đoạn $...$ / $$...$$ khỏi bị marked "ăn" mất ký tự (vd dấu _),
// chuyển markdown -> HTML, rồi trả lại công thức gốc để MathJax xử lý.
function renderMarkdownWithMath(src) {
  if (!src) return ''
  const math = []
  let text = src.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (m) => {
    const token = `@@MATH${math.length}@@`
    math.push(m)
    return token
  })

  let html = marked.parse(text)
  html = html.replace(/@@MATH(\d+)@@/g, (_, i) => math[Number(i)] ?? '')
  return html
}

export default function MathPreview({ content }) {
  const html = useMemo(() => renderMarkdownWithMath(content), [content])

  return (
    <MathJax dynamic key={content}>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </MathJax>
  )
}
