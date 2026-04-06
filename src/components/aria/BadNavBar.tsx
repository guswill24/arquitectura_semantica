'use client'
import { useState } from 'react'
import { NAV_ITEMS } from '@/lib/aria-data'

const ISSUES = [
  'div en lugar de <nav> — sin landmark',
  'Sin aria-label — región sin nombre',
  'Sin aria-haspopup / aria-expanded — estado invisible',
  'Sin aria-controls — sin relación botón→menú',
  'Sin role="menu/menuitem" — sin patrón de navegación',
  'Sin gestión de foco — Tab no entra al menú',
  'outline:none — sin indicador de foco',
  'Ítems simples son <div> — no focusables con Tab',
]

export default function BadNavBar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [showIssues, setShowIssues] = useState(false)

  return (
    <div className="space-y-3">
      {/* Bad nav — visually similar but semantically broken */}
      {/* ❌ <div> instead of <nav aria-label="…"> */}
      <div className="relative flex items-center gap-1 px-4 h-14 bg-ink-800 border border-rose-500/40 rounded-xl">

        <span className="text-sm font-semibold text-ink-100 mr-3 pr-3 border-r border-ink-600 font-mono">
          SistemaAcadémico
        </span>

        {NAV_ITEMS.map(item => {
          if (!item.children) {
            return (
              // ❌ <div> onClick — not keyboard accessible, not in tab order
              <div
                key={item.id}
                onClick={() => {}}
                className="px-3 py-1.5 rounded-lg text-sm text-ink-300 hover:bg-ink-700 hover:text-ink-100 cursor-pointer select-none"
              >
                {item.label}
              </div>
            )
          }

          const isOpen = openMenu === item.id
          return (
            <div key={item.id} className="relative">
              {/* ❌ button without aria-haspopup, aria-expanded, aria-controls */}
              <button
                onClick={() => setOpenMenu(isOpen ? null : item.id)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-ink-300 hover:bg-ink-700 hover:text-ink-100 transition-colors"
                style={{ outline: 'none' }}
              >
                {item.label}
                <svg
                  width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"
                  className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {isOpen && (
                // ❌ <div> without role="menu", without aria-label
                <div className="absolute top-full left-0 mt-2 w-56 bg-ink-800 border border-ink-600 rounded-xl p-1.5 z-50">
                  {item.children.map(child => (
                    // ❌ <div> without role="menuitem", no keyboard nav, no focus management
                    <div
                      key={child.id}
                      onClick={() => setOpenMenu(null)}
                      className="flex flex-col px-3 py-2 rounded-lg text-sm text-ink-300 hover:bg-ink-700 cursor-pointer"
                    >
                      <span>{child.label}</span>
                      <span className="text-xs text-ink-500 mt-0.5">{child.description}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Issue list toggle */}
      <button
        onClick={() => setShowIssues(v => !v)}
        className="text-xs font-mono text-rose-400 hover:text-rose-300 flex items-center gap-1.5 transition-colors"
        aria-expanded={showIssues}
        aria-controls="bad-issues-list"
      >
        <span aria-hidden="true">{showIssues ? '▾' : '▸'}</span>
        {showIssues ? 'Ocultar' : 'Ver'} {ISSUES.length} problemas de accesibilidad detectados
      </button>

      {showIssues && (
        <ul
          id="bad-issues-list"
          className="space-y-1"
          aria-label="Problemas de accesibilidad en la navegación sin ARIA"
        >
          {ISSUES.map((issue, i) => (
            <li key={i} className="flex items-start gap-2 text-xs font-mono">
              <span className="text-rose-500 shrink-0 mt-0.5">✕</span>
              <span className="text-ink-400">{issue}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
