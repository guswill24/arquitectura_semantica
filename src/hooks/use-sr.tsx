'use client'
import { createContext, useContext, useState, useCallback, useRef, ReactNode } from 'react'
import type { SREvent } from '@/lib/aria-data'

interface SRContextValue {
  events: SREvent[]
  announce: (text: string, type?: SREvent['type']) => void
  clearLog: () => void
}

const SRContext = createContext<SRContextValue | null>(null)

// Example messages shown on load so students see what ARIA announces
// before interacting. They reflect the exact output of NavBar's announce() calls.
const INITIAL_EVENTS: SREvent[] = [
  {
    id: 'init-5',
    timestamp: '—',
    type: 'info',
    text: '↑ Interactúa con la barra para ver anuncios en tiempo real',
  },
  {
    id: 'init-4',
    timestamp: '—',
    type: 'action',
    text: 'Calendario — elemento seleccionado, menú cerrado',
  },
  {
    id: 'init-3',
    timestamp: '—',
    type: 'navigation',
    text: 'Calendario, opción de menú — Ver el calendario académico',
  },
  {
    id: 'init-2',
    timestamp: '—',
    type: 'navigation',
    text: 'Lista de cursos, opción de menú — Ver todos los cursos disponibles',
  },
  {
    id: 'init-1',
    timestamp: '—',
    type: 'state',
    text: 'Cursos, botón de menú, expandido — submenú con 3 elementos',
  },
]

export function SRProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<SREvent[]>(INITIAL_EVENTS)
  const counter = useRef(0)

  const announce = useCallback((text: string, type: SREvent['type'] = 'navigation') => {
    counter.current += 1
    const now = new Date()
    const ts = now.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    setEvents(prev => [
      { id: String(counter.current), timestamp: ts, text, type },
      ...prev.slice(0, 19),
    ])
  }, [])

  const clearLog = useCallback(() => setEvents([]), [])

  return <SRContext.Provider value={{ events, announce, clearLog }}>{children}</SRContext.Provider>
}

export function useSR() {
  const ctx = useContext(SRContext)
  if (!ctx) throw new Error('useSR must be used within SRProvider')
  return ctx
}
