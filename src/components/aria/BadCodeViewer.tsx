// Code viewer showing the stripped (no-ARIA) version of the same nav

const BAD_CODE = `<!-- ❌ Sin landmark: div en lugar de nav -->
<div>

  <!-- ❌ Sin aria-haspopup ni aria-expanded -->
  <button>
    Cursos ▾
  </button>

  <!-- ❌ Sin role="menu" ni aria-label -->
  <div>

    <!-- ❌ Sin role="menuitem", no focusable -->
    <div onclick="...">Lista de cursos</div>
    <div onclick="...">Nuevo curso</div>
    <div onclick="...">Calendario</div>

  </div>

</div>`

export default function BadCodeViewer() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono font-medium text-rose-400 uppercase tracking-widest">
          Código sin ARIA
        </span>
        <span className="text-xs font-mono text-rose-500/60 px-2 py-0.5 rounded border border-rose-500/20 bg-rose-500/5">
          inaccesible
        </span>
      </div>

      <pre
        aria-label="Código HTML sin atributos ARIA — ejemplo incorrecto"
        className="flex-1 bg-ink-900 border border-rose-500/30 rounded-xl p-4 text-xs font-mono leading-relaxed overflow-auto min-h-[200px] whitespace-pre-wrap text-ink-400"
      >
        {BAD_CODE.split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('<!--')
          return (
            <span
              key={i}
              className={`block ${isComment ? 'text-rose-500/70 italic' : ''}`}
            >
              {line}
              {'\n'}
            </span>
          )
        })}
      </pre>

      <p className="mt-2 text-xs text-ink-400 font-mono">
        ↳ Visualmente igual — semánticamente roto
      </p>
    </div>
  )
}
