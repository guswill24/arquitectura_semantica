'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useSR } from '@/hooks/use-sr'

const typeColors: Record<string, string> = {
  navigation: 'text-teal-400',
  action: 'text-amber-400',
  state: 'text-blue-400',
  info: 'text-ink-400',
}

const typeLabels: Record<string, string> = {
  navigation: 'nav',
  action: 'acción',
  state: 'estado',
  info: 'info',
}

export default function ScreenReaderPanel() {
  const { events, clearLog } = useSR()
  const listRef = useRef<HTMLUListElement>(null)
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const prevCountRef = useRef(0)

  const toggleVoice = useCallback(() => {
    setVoiceEnabled(prev => {
      const next = !prev
      if (!next) window.speechSynthesis?.cancel()
      return next
    })
  }, [])

  // Speak new events when voice is enabled
  useEffect(() => {
    if (!voiceEnabled || events.length === 0) return
    if (events.length <= prevCountRef.current) return
    prevCountRef.current = events.length

    const utt = new SpeechSynthesisUtterance(events[0].text)
    utt.lang = 'es-CO'
    utt.rate = 0.95
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utt)
  }, [events, voiceEnabled])

  useEffect(() => {
    listRef.current?.firstElementChild?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [events])

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-40"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
          </span>
          <span className="text-xs font-mono font-medium text-ink-300 uppercase tracking-widest">
            VoiceOver — salida simulada
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* Voice assistant toggle */}
          <button
            onClick={toggleVoice}
            role="switch"
            aria-checked={voiceEnabled}
            aria-label={voiceEnabled ? 'Desactivar asistente de voz' : 'Activar asistente de voz'}
            className={`flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg border transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-teal-500
              ${voiceEnabled
                ? 'bg-teal-500/15 border-teal-500/40 text-teal-300 hover:bg-teal-500/25'
                : 'bg-ink-800 border-ink-600 text-ink-500 hover:text-ink-300 hover:border-ink-500'
              }`}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              {voiceEnabled ? (
                <>
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="23"/>
                  <line x1="8" y1="23" x2="16" y2="23"/>
                </>
              ) : (
                <>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                  <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/>
                  <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/>
                  <line x1="12" y1="19" x2="12" y2="23"/>
                  <line x1="8" y1="23" x2="16" y2="23"/>
                </>
              )}
            </svg>
            {voiceEnabled ? 'voz activa' : 'activar voz'}
          </button>

          <button
            onClick={clearLog}
            className="text-xs text-ink-500 hover:text-ink-300 transition-colors font-mono px-2 py-1 rounded hover:bg-ink-700"
            aria-label="Limpiar registro del lector de pantalla"
          >
            limpiar
          </button>
        </div>
      </div>

      <div
        role="log"
        aria-live="polite"
        aria-label="Registro del lector de pantalla simulado"
        aria-relevant="additions"
        className="flex-1 bg-ink-900 border border-ink-700 rounded-xl p-3 overflow-y-auto min-h-[200px] max-h-[320px]"
      >
        {events.length === 0 ? (
          <p className="text-ink-400 text-sm font-mono italic text-center mt-6">
            Interactúa con la barra de navegación…
          </p>
        ) : (
          <ul ref={listRef} className="space-y-1.5" aria-label="Eventos del lector de pantalla">
            {events.map((ev, i) => {
              const isExample = ev.id.startsWith('init-')
              const isLatestReal = i === 0 && !isExample
              return (
                <li
                  key={ev.id}
                  className={`flex gap-3 items-start font-mono text-sm transition-opacity duration-300
                    ${isExample ? 'opacity-40' : isLatestReal ? 'opacity-100' : 'opacity-60'}`}
                >
                  <span className="text-ink-400 text-xs mt-0.5 shrink-0 tabular-nums w-14">
                    {isExample ? (
                      <span className="text-ink-500 italic">ej.</span>
                    ) : ev.timestamp}
                  </span>
                  <span className={`text-xs mt-0.5 shrink-0 font-medium uppercase tracking-wide ${typeColors[ev.type]}`}>
                    [{typeLabels[ev.type]}]
                  </span>
                  <span className={`leading-snug ${isLatestReal ? 'text-ink-100' : isExample ? 'text-ink-400' : 'text-ink-300'}`}>
                    {isLatestReal && (
                      <span className="inline-block w-0.5 h-3.5 bg-teal-400 ml-0.5 align-middle animate-blink" aria-hidden="true" />
                    )}
                    {' '}{ev.text}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-400 font-mono">
        {Object.entries(typeLabels).map(([k, v]) => (
          <span key={k} className="flex items-center gap-1">
            <span className={`font-medium ${typeColors[k]}`}>[{v}]</span>
            <span>{k}</span>
          </span>
        ))}
        <span className="ml-auto text-ink-500 italic">ej. = ejemplo precargado</span>
      </div>
    </div>
  )
}
