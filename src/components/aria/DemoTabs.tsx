'use client'
import { useState, useId } from 'react'
import AccessibleNavBar from './NavBar'
import ScreenReaderPanel from './ScreenReaderPanel'
import CodeViewer from './CodeViewer'
import BadNavBar from './BadNavBar'
import BadSRPanel from './BadSRPanel'
import BadCodeViewer from './BadCodeViewer'

const TABS = [
  {
    id: 'with-aria',
    label: 'Con ARIA',
    badge: '✓ accesible',
    badgeClass: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    description: 'Navegación con atributos WAI-ARIA completos: roles semánticos, estados dinámicos y gestión de foco.',
  },
  {
    id: 'without-aria',
    label: 'Sin ARIA',
    badge: '✕ inaccesible',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    description: 'Mismo componente visualmente, pero sin semántica: el lector de pantalla no puede comunicar estado, rol ni relaciones.',
  },
]

export default function DemoTabs() {
  const [active, setActive] = useState('with-aria')
  const uid = useId()

  return (
    <div>
      {/* Tab list — itself a WAI-ARIA pattern demo */}
      <div
        role="tablist"
        aria-label="Comparación de navegación con y sin ARIA"
        className="flex gap-1 mb-4"
      >
        {TABS.map(tab => {
          const isSelected = active === tab.id
          return (
            <button
              key={tab.id}
              role="tab"
              id={`${uid}-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`${uid}-panel-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 outline-none
                focus-visible:ring-2 focus-visible:ring-teal-500
                ${isSelected
                  ? 'bg-ink-700 text-ink-100 border border-ink-600'
                  : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800'
                }`}
            >
              {tab.label}
              <span className={`text-xs font-mono px-1.5 py-0.5 rounded border ${tab.badgeClass}`}>
                {tab.badge}
              </span>
            </button>
          )
        })}

        {/* Comparison hint */}
        <span className="ml-auto self-center text-xs text-ink-400 font-mono hidden sm:block">
          Cambia de pestaña para comparar
        </span>
      </div>

      {/* Tab panels */}
      {TABS.map(tab => {
        const isSelected = active === tab.id
        return (
          <div
            key={tab.id}
            role="tabpanel"
            id={`${uid}-panel-${tab.id}`}
            aria-labelledby={`${uid}-tab-${tab.id}`}
            hidden={!isSelected}
            className="bg-ink-800/30 border border-ink-700 rounded-2xl p-5 space-y-5"
          >
            <p className="text-xs text-ink-400 leading-relaxed border-l-2 border-ink-600 pl-3">
              {tab.description}
            </p>

            {tab.id === 'with-aria' ? (
              <>
                <AccessibleNavBar />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <ScreenReaderPanel />
                  <CodeViewer expanded={false} menuOpen={false} />
                </div>
              </>
            ) : (
              <>
                <BadNavBar />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <BadSRPanel />
                  <BadCodeViewer />
                </div>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
