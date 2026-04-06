'use client'
import { useState } from 'react'

const BASE_CODE = `<nav
  aria-label="Navegación principal"
>
  <button
    id="btn-cursos"
    aria-haspopup="true"
    aria-expanded="{{EXPANDED}}"
    aria-controls="menu-cursos"
  >
    Cursos ▾
  </button>

  <div
    id="menu-cursos"
    role="menu"
    aria-label="Submenú de Cursos"
    {{VISIBILITY}}
  >
    <a role="menuitem" href="#">
      Lista de cursos
      <span>Ver todos los cursos disponibles</span>
    </a>
    <a role="menuitem" href="#">
      Nuevo curso
      <span>Crear un nuevo curso académico</span>
    </a>
    <a role="menuitem" href="#">
      Calendario
      <span>Ver el calendario académico</span>
    </a>
  </div>
</nav>`

interface Token {
  type: 'tag' | 'attr' | 'value' | 'text' | 'comment' | 'role'
  content: string
}

function tokenize(code: string): Token[] {
  const tokens: Token[] = []
  let i = 0
  while (i < code.length) {
    if (code[i] === '<' && code[i+1] !== '!') {
      let j = i + 1
      while (j < code.length && code[j] !== ' ' && code[j] !== '\n' && code[j] !== '>') j++
      tokens.push({ type: 'tag', content: code.slice(i, j) })
      i = j
    } else if (code.slice(i, i+4) === 'aria') {
      let j = i
      while (j < code.length && code[j] !== '=') j++
      tokens.push({ type: 'attr', content: code.slice(i, j) })
      i = j
    } else if (code.slice(i, i+4) === 'role') {
      let j = i
      while (j < code.length && code[j] !== '=') j++
      tokens.push({ type: 'role', content: code.slice(i, j) })
      i = j
    } else if (code[i] === '"') {
      let j = i + 1
      while (j < code.length && code[j] !== '"') j++
      tokens.push({ type: 'value', content: code.slice(i, j + 1) })
      i = j + 1
    } else {
      let j = i + 1
      while (j < code.length && code[j] !== '<' && code[j] !== '"') {
        if (code.slice(j, j+4) === 'aria' || code.slice(j, j+4) === 'role') break
        j++
      }
      const chunk = code.slice(i, j)
      if (chunk.trim()) tokens.push({ type: 'text', content: chunk })
      else tokens.push({ type: 'text', content: chunk })
      i = j
    }
  }
  return tokens
}

const colorMap: Record<Token['type'], string> = {
  tag: 'code-token-tag',
  attr: 'code-token-attr',
  value: 'code-token-value',
  text: 'code-token-text',
  comment: 'code-token-comment',
  role: 'code-token-role',
}

interface Props { expanded: boolean; menuOpen: boolean }

export default function CodeViewer({ expanded, menuOpen }: Props) {
  const [copied, setCopied] = useState(false)

  const code = BASE_CODE
    .replace('{{EXPANDED}}', String(expanded))
    .replace('{{VISIBILITY}}', menuOpen ? '' : '{/* oculto */}')

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const tokens = tokenize(code)

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-medium text-ink-300 uppercase tracking-widest">
          Código ARIA — en vivo
        </span>
        <button
          onClick={copy}
          aria-label="Copiar código al portapapeles"
          className="text-xs text-ink-500 hover:text-ink-300 transition-colors font-mono px-2 py-1 rounded hover:bg-ink-700"
        >
          {copied ? '✓ copiado' : 'copiar'}
        </button>
      </div>

      <pre
        aria-label="Código HTML con atributos ARIA"
        className="flex-1 bg-ink-900 border border-ink-700 rounded-xl p-4 text-xs font-mono leading-relaxed overflow-auto min-h-[200px] whitespace-pre-wrap"
      >
        {tokens.map((tok, i) => (
          <span key={i} className={colorMap[tok.type]}>{tok.content}</span>
        ))}
      </pre>

      <div className="mt-2 grid grid-cols-2 gap-1 text-xs font-mono text-ink-400">
        <span><span className="code-token-tag">■</span> etiquetas HTML</span>
        <span><span className="code-token-attr">■</span> atributos aria-*</span>
        <span><span className="code-token-value">■</span> valores</span>
        <span><span className="code-token-role">■</span> roles WAI-ARIA</span>
      </div>
    </div>
  )
}
