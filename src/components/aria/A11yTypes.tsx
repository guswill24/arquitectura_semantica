'use client'
import { useState } from 'react'

// ─── Demo: Visual ────────────────────────────────────────────────────────────
function VisualDemo() {
  const [mode, setMode] = useState<'bad' | 'good'>('bad')
  const [showAlt, setShowAlt] = useState(false)
  const isBad = mode === 'bad'

  return (
    <div className="space-y-3">
      {/* Contrast toggle */}
      <div className="flex gap-1 text-xs font-mono">
        <button
          onClick={() => setMode('bad')}
          aria-pressed={isBad}
          className={`px-2 py-0.5 rounded transition-colors ${isBad ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-ink-400 hover:text-ink-400'}`}
        >
          sin contraste
        </button>
        <button
          onClick={() => setMode('good')}
          aria-pressed={!isBad}
          className={`px-2 py-0.5 rounded transition-colors ${!isBad ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40' : 'text-ink-400 hover:text-ink-400'}`}
        >
          con contraste
        </button>
      </div>

      {/* Contrast sample */}
      <div
        aria-live="polite"
        className={`rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 ${
          isBad
            ? 'bg-[#2a2b30] text-[#4a4d5e]'   // ratio ≈ 1.9:1  ✕ falla WCAG AA
            : 'bg-[#1a1b22] text-[#e8e9ef]'    // ratio ≈ 13.5:1 ✓ pasa WCAG AAA
        }`}
      >
        Texto de ejemplo — legibilidad
        <span className={`ml-2 text-xs font-mono ${isBad ? 'text-rose-500' : 'text-teal-500'}`}>
          {isBad ? '≈1.9:1 ✕ falla AA' : '≈13.5:1 ✓ pasa AAA'}
        </span>
      </div>

      {/* Alt text simulation */}
      <div className="flex items-center gap-2">
        <div
          className="w-10 h-10 rounded-lg bg-ink-700 border border-ink-600 flex items-center justify-center shrink-0"
          role="img"
          aria-label={showAlt ? 'Gráfica de barras: matrículas 2024' : undefined}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.5" className="text-ink-500" aria-hidden="true">
            <rect x="3" y="12" width="4" height="8"/><rect x="10" y="8" width="4" height="12"/>
            <rect x="17" y="4" width="4" height="16"/>
          </svg>
        </div>
        <div className="flex-1 text-xs font-mono">
          <p className={`${showAlt ? 'text-teal-400' : 'text-rose-400'}`}>
            {showAlt
              ? 'SR: "Gráfica de barras: matrículas 2024"'
              : 'SR: "imagen" (sin contexto)'}
          </p>
        </div>
        <button
          onClick={() => setShowAlt(v => !v)}
          aria-pressed={showAlt}
          aria-label={showAlt ? 'Quitar alt text' : 'Agregar alt text'}
          className="text-xs font-mono px-2 py-0.5 rounded border border-ink-600 text-ink-500 hover:text-ink-300 hover:border-ink-500 transition-colors"
        >
          alt=""
        </button>
      </div>
    </div>
  )
}

// ─── Demo: Auditiva ──────────────────────────────────────────────────────────
function AuditivaDemo() {
  const [captionsOn, setCaptionsOn] = useState(false)
  const [notification, setNotification] = useState<string | null>(null)

  const triggerAlert = () => {
    setNotification(null)
    setTimeout(() => {
      setNotification(captionsOn
        ? '¡Nueva calificación registrada! — Cálculo II: 4.5'
        : null
      )
    }, 10)
  }

  return (
    <div className="space-y-3">
      {/* Captions toggle */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-ink-500 font-mono">Subtítulos / alertas visuales</span>
        <button
          role="switch"
          aria-checked={captionsOn}
          onClick={() => setCaptionsOn(v => !v)}
          aria-label={captionsOn ? 'Desactivar subtítulos' : 'Activar subtítulos'}
          className={`relative w-9 h-5 rounded-full border transition-colors ${
            captionsOn ? 'bg-amber-500/30 border-amber-500/50' : 'bg-ink-700 border-ink-600'
          }`}
        >
          <span className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${
            captionsOn ? 'left-4 bg-amber-400' : 'left-0.5 bg-ink-500'
          }`} />
        </button>
      </div>

      {/* Mock video player */}
      <div className="bg-ink-900 border border-ink-700 rounded-lg p-3 space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-ink-700 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"
              className="text-ink-400 ml-0.5" aria-hidden="true">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <div className="flex-1 h-1 bg-ink-700 rounded-full">
            <div className="w-1/3 h-full bg-amber-500/60 rounded-full" />
          </div>
          <button
            onClick={triggerAlert}
            aria-label="Simular alerta de notificación"
            className="text-xs font-mono text-ink-500 hover:text-ink-300 px-2 py-0.5 rounded border border-ink-700 hover:border-ink-600 transition-colors"
          >
            🔔 alerta
          </button>
        </div>

        {/* Caption bar */}
        <div
          role="status"
          aria-live="polite"
          aria-label="Área de subtítulos"
          className={`text-xs rounded px-2 py-1 min-h-[28px] transition-all duration-300 ${
            captionsOn
              ? 'bg-black/60 text-white border border-amber-500/20'
              : 'bg-ink-800/50 text-ink-400 border border-ink-700 italic'
          }`}
        >
          {captionsOn
            ? (notification ?? '"…el campus virtual estará disponible a partir del lunes…"')
            : 'Subtítulos desactivados — usuario sordo no recibe la información'}
        </div>
      </div>
    </div>
  )
}

// ─── Demo: Cognitiva ─────────────────────────────────────────────────────────
function CognitivaDemo() {
  const [mode, setMode] = useState<'bad' | 'good'>('bad')
  const [value, setValue] = useState('')
  const [touched, setTouched] = useState(false)
  const isBad = mode === 'bad'
  const hasError = touched && value.trim() === ''
  const fieldId = 'cog-demo-field'
  const hintId = 'cog-demo-hint'
  const errId = 'cog-demo-err'

  return (
    <div className="space-y-3">
      <div className="flex gap-1 text-xs font-mono">
        <button
          onClick={() => { setMode('bad'); setValue(''); setTouched(false) }}
          aria-pressed={isBad}
          className={`px-2 py-0.5 rounded transition-colors ${isBad ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-ink-400 hover:text-ink-400'}`}
        >
          etiqueta confusa
        </button>
        <button
          onClick={() => { setMode('good'); setValue(''); setTouched(false) }}
          aria-pressed={!isBad}
          className={`px-2 py-0.5 rounded transition-colors ${!isBad ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' : 'text-ink-400 hover:text-ink-400'}`}
        >
          etiqueta clara
        </button>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={fieldId}
          className="block text-xs font-medium text-ink-300"
        >
          {isBad ? 'Campo 1 *' : 'Nombre completo'}
          {!isBad && <span className="text-rose-400 ml-0.5" aria-hidden="true">*</span>}
          {!isBad && <span className="sr-only"> (obligatorio)</span>}
        </label>

        {!isBad && (
          <p id={hintId} className="text-xs text-ink-500">
            Como aparece en tu documento de identidad
          </p>
        )}

        <input
          id={fieldId}
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder={isBad ? '' : 'Ej: María García López'}
          aria-describedby={!isBad ? `${hintId}${hasError ? ` ${errId}` : ''}` : undefined}
          aria-invalid={hasError || undefined}
          aria-required={!isBad || undefined}
          className={`w-full bg-ink-900 border rounded-lg px-3 py-1.5 text-xs text-ink-200 outline-none transition-colors
            focus-visible:ring-2 focus-visible:ring-blue-500
            ${hasError ? 'border-rose-500' : 'border-ink-600 focus:border-ink-400'}`}
        />

        {hasError && (
          <p id={errId} role="alert" className="text-xs text-rose-400">
            {isBad ? '✕ Error.' : '✕ El nombre completo es obligatorio.'}
          </p>
        )}
      </div>

      <p className="text-xs text-ink-400 font-mono">
        {isBad
          ? '↳ El usuario no sabe qué ingresar ni el formato esperado'
          : '↳ aria-describedby + aria-invalid + placeholder orientan al usuario'}
      </p>
    </div>
  )
}

// ─── Demo: Motriz ────────────────────────────────────────────────────────────
function MotrizDemo() {
  const [smallCount, setSmallCount] = useState(0)
  const [largeCount, setLargeCount] = useState(0)
  const [keyboardDemo, setKeyboardDemo] = useState(false)

  return (
    <div className="space-y-3">
      {/* Target size comparison */}
      <p className="text-xs text-ink-500 font-mono">Área de toque — WCAG 2.5.3</p>

      <div className="flex items-end gap-6">
        {/* Small button — fails */}
        <div className="flex flex-col items-center gap-1.5">
          <button
            onClick={() => setSmallCount(c => c + 1)}
            aria-label={`Botón pequeño, pulsado ${smallCount} veces`}
            style={{ outline: 'none', width: 16, height: 16 }}
            className="bg-rose-500/40 border border-rose-500/60 rounded flex items-center justify-center text-rose-300 hover:bg-rose-500/60 transition-colors"
          >
            <span style={{ fontSize: 8 }} aria-hidden="true">+</span>
          </button>
          <span className="text-xs font-mono text-rose-400">16px ✕</span>
          <span className="text-xs font-mono text-ink-400">{smallCount} clics</span>
        </div>

        {/* Large button — passes */}
        <div className="flex flex-col items-center gap-1.5">
          <button
            onClick={() => setLargeCount(c => c + 1)}
            aria-label={`Botón accesible, pulsado ${largeCount} veces`}
            className="w-11 h-11 bg-teal-500/20 border border-teal-500/40 rounded-xl flex items-center justify-center text-teal-300 text-lg hover:bg-teal-500/30 transition-colors focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <span aria-hidden="true">+</span>
          </button>
          <span className="text-xs font-mono text-teal-400">44px ✓</span>
          <span className="text-xs font-mono text-ink-400">{largeCount} clics</span>
        </div>

        <div className="flex-1 text-xs text-ink-400 font-mono leading-relaxed">
          El botón pequeño:<br/>
          · difícil con temblor<br/>
          · sin foco visible<br/>
          · inacc. con switch
        </div>
      </div>

      {/* Keyboard trap demo */}
      <div className="border-t border-ink-700 pt-2">
        <p className="text-xs text-ink-500 font-mono mb-1.5">Trampa de foco — WCAG 2.1.2</p>
        <button
          onClick={() => setKeyboardDemo(v => !v)}
          className="text-xs font-mono text-ink-500 hover:text-ink-300 border border-ink-700 hover:border-ink-600 px-2 py-0.5 rounded transition-colors"
          aria-expanded={keyboardDemo}
        >
          {keyboardDemo ? '▾ ocultar' : '▸ ver ejemplo'}
        </button>
        {keyboardDemo && (
          <div
            role="region"
            aria-label="Ejemplo de trampa de foco"
            className="mt-2 bg-ink-900 border border-ink-700 rounded-lg p-2 space-y-1"
          >
            <input
              type="text"
              placeholder="Campo A (Tab...)"
              className="w-full bg-ink-800 border border-ink-600 rounded px-2 py-1 text-xs text-ink-300 outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            />
            <input
              type="text"
              placeholder="Campo B (Tab regresa a A — trampa)"
              onKeyDown={e => { if (e.key === 'Tab') e.preventDefault() }}
              className="w-full bg-ink-800 border border-rose-500/40 rounded px-2 py-1 text-xs text-ink-300 outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            />
            <p className="text-xs text-rose-400 font-mono">↳ Tab en Campo B no avanza — usuario queda atrapado</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Main component ──────────────────────────────────────────────────────────
const DEMOS: Record<string, React.ReactNode> = {
  visual:   <VisualDemo />,
  auditiva: <AuditivaDemo />,
  cognitiva: <CognitivaDemo />,
  motriz:   <MotrizDemo />,
}

const TYPES = [
  {
    id: 'visual',
    title: 'Visual',
    subtitle: 'Ceguera, baja visión, daltonismo',
    color: 'teal',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    techniques: [
      { label: 'Texto alternativo', detail: 'alt="" en imágenes, aria-label en íconos' },
      { label: 'Contraste WCAG AA', detail: '≥4.5:1 texto normal, ≥3:1 texto grande' },
      { label: 'Escala de texto', detail: 'Soportar zoom hasta 200% sin scroll horizontal' },
      { label: 'No depender del color', detail: 'Añadir texto o icono además del color' },
    ],
    wcag: '1.1.1 · 1.4.1 · 1.4.3 · 1.4.4',
    stat: '2.2 mil millones de personas con discapacidad visual (OMS)',
  },
  {
    id: 'auditiva',
    title: 'Auditiva',
    subtitle: 'Sordera, hipoacusia',
    color: 'amber',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
      </svg>
    ),
    techniques: [
      { label: 'Subtítulos (captions)', detail: 'Para todo video con audio — WCAG 1.2.2' },
      { label: 'Transcripciones', detail: 'Texto completo de podcasts y audios' },
      { label: 'Alertas visuales', detail: 'Notificaciones no sólo por sonido' },
      { label: 'Lenguaje de señas', detail: 'Interpretación en videos importantes' },
    ],
    wcag: '1.2.1 · 1.2.2 · 1.2.3 · 1.4.2',
    stat: '430 millones con pérdida de audición discapacitante (OMS)',
  },
  {
    id: 'cognitiva',
    title: 'Cognitiva',
    subtitle: 'Dislexia, autismo, TDAH, memoria',
    color: 'blue',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.14z"/>
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.14z"/>
      </svg>
    ),
    techniques: [
      { label: 'Lenguaje claro', detail: 'Oraciones cortas, vocabulario simple' },
      { label: 'Navegación consistente', detail: 'Mismo menú en todas las páginas' },
      { label: 'Encabezados jerárquicos', detail: 'h1 > h2 > h3 como índice visual' },
      { label: 'Sin auto-play', detail: 'No iniciar animaciones ni videos solos' },
    ],
    wcag: '1.3.1 · 2.4.6 · 3.1.1 · 3.2.3',
    stat: '15–20% de la población tiene alguna diferencia neurológica',
  },
  {
    id: 'motriz',
    title: 'Motriz',
    subtitle: 'Parálisis, temblor, movilidad reducida',
    color: 'rose',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="5" r="2"/>
        <path d="m11 7-3 9 3-1.5L14 16l-3-9z"/>
        <path d="M7.5 20.5 11 16l3.5 4.5"/>
      </svg>
    ),
    techniques: [
      { label: 'Navegación por teclado', detail: 'Todo accesible con Tab, Enter, Escape' },
      { label: 'Sin trampa de foco', detail: 'Siempre poder salir con Escape o Tab' },
      { label: 'Área de toque ≥44px', detail: 'Botones con target size suficiente' },
      { label: 'Gestión de foco', detail: 'focus() programático tras abrir/cerrar UI' },
    ],
    wcag: '2.1.1 · 2.1.2 · 2.4.3 · 2.5.3',
    stat: '75 millones de personas usan silla de ruedas (OMS)',
  },
]

const colorMap: Record<string, { border: string; badge: string; text: string; icon: string; bg: string; divider: string }> = {
  teal:  { border: 'border-teal-500/30',  badge: 'bg-teal-500/10 text-teal-400',  text: 'text-teal-300',  icon: 'text-teal-400',  bg: 'bg-teal-500/5',  divider: 'border-teal-500/20'  },
  amber: { border: 'border-amber-500/30', badge: 'bg-amber-500/10 text-amber-400', text: 'text-amber-300', icon: 'text-amber-400', bg: 'bg-amber-500/5', divider: 'border-amber-500/20' },
  blue:  { border: 'border-blue-500/30',  badge: 'bg-blue-500/10 text-blue-400',  text: 'text-blue-300',  icon: 'text-blue-400',  bg: 'bg-blue-500/5',  divider: 'border-blue-500/20'  },
  rose:  { border: 'border-rose-500/30',  badge: 'bg-rose-500/10 text-rose-400',  text: 'text-rose-300',  icon: 'text-rose-400',  bg: 'bg-rose-500/5',  divider: 'border-rose-500/20'  },
}

export default function A11yTypes() {
  const [openDemo, setOpenDemo] = useState<string | null>(null)

  return (
    <section aria-labelledby="a11y-types-heading">
      <div className="mb-4">
        <h2 id="a11y-types-heading" className="text-xs font-mono font-medium text-ink-400 uppercase tracking-widest mb-1">
          Dimensiones de la accesibilidad — WCAG 2.1
        </h2>
        <p className="text-xs text-ink-400 max-w-2xl">
          La accesibilidad web cubre cuatro categorías de discapacidad. Un diseño verdaderamente inclusivo debe considerar las cuatro simultáneamente.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {TYPES.map(type => {
          const c = colorMap[type.color]
          const isOpen = openDemo === type.id
          const panelId = `demo-panel-${type.id}`
          const btnId = `demo-btn-${type.id}`

          return (
            <article
              key={type.id}
              aria-labelledby={`a11y-${type.id}-title`}
              className={`${c.bg} border ${c.border} rounded-2xl p-4 space-y-3`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className={`${c.icon} mb-1`}>{type.icon}</div>
                  <h3 id={`a11y-${type.id}-title`} className={`text-sm font-semibold ${c.text}`}>
                    {type.title}
                  </h3>
                  <p className="text-xs text-ink-400 mt-0.5">{type.subtitle}</p>
                </div>
                <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${c.badge} shrink-0`}>
                  WCAG
                </span>
              </div>

              {/* Techniques */}
              <ul className="space-y-2" aria-label={`Técnicas para accesibilidad ${type.title}`}>
                {type.techniques.map((t, i) => (
                  <li key={i} className="flex flex-col gap-0.5">
                    <span className={`text-xs font-medium ${c.text}`}>{t.label}</span>
                    <span className="text-xs text-ink-400 leading-snug">{t.detail}</span>
                  </li>
                ))}
              </ul>

              {/* Demo toggle */}
              <div className={`border-t ${c.divider} pt-3`}>
                <button
                  id={btnId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenDemo(isOpen ? null : type.id)}
                  className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${
                    isOpen ? c.text : 'text-ink-400 hover:text-ink-400'
                  }`}
                >
                  <span aria-hidden="true">{isOpen ? '▾' : '▸'}</span>
                  {isOpen ? 'ocultar demo' : 'ver demo interactiva'}
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="mt-3 pt-3 border-t border-ink-800"
                  >
                    {DEMOS[type.id]}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-ink-800 pt-2 space-y-1">
                <p className="text-xs font-mono text-ink-400">↳ {type.wcag}</p>
                <p className="text-xs text-ink-400 italic leading-snug">{type.stat}</p>
              </div>
            </article>
          )
        })}
      </div>

      {/* POUR principle note */}
      <div className="mt-4 flex flex-wrap gap-2 items-center">
        <span className="text-xs text-ink-400 font-mono">Principios WCAG (POUR):</span>
        {['Perceptible', 'Operable', 'Comprensible', 'Robusto'].map((p, i) => (
          <span key={i} className="text-xs font-mono px-2 py-0.5 rounded bg-ink-800 border border-ink-700 text-ink-400">
            {p}
          </span>
        ))}
      </div>
    </section>
  )
}
