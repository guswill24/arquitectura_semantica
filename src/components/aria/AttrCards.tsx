'use client'
import { useState } from 'react'
import { ARIA_ATTRIBUTES, type AriaAttribute } from '@/lib/aria-data'
import { useSR } from '@/hooks/use-sr'

const colorMap: Record<AriaAttribute['color'], { bg: string; border: string; badge: string; text: string }> = {
  teal:  { bg: 'bg-teal-500/5',  border: 'border-teal-500/30',  badge: 'bg-teal-500/15 text-teal-300',  text: 'text-teal-400'  },
  amber: { bg: 'bg-amber-500/5', border: 'border-amber-500/30', badge: 'bg-amber-500/15 text-amber-300', text: 'text-amber-400' },
  rose:  { bg: 'bg-rose-500/5',  border: 'border-rose-500/30',  badge: 'bg-rose-500/15 text-rose-300',   text: 'text-rose-400'  },
  blue:  { bg: 'bg-blue-500/5',  border: 'border-blue-500/30',  badge: 'bg-blue-500/15 text-blue-300',   text: 'text-blue-400'  },
}

export default function AttrCards() {
  const [selected, setSelected] = useState<string | null>(null)
  const { announce } = useSR()

  const handleSelect = (attr: AriaAttribute) => {
    setSelected(attr.name === selected ? null : attr.name)
    announce(`Atributo seleccionado: ${attr.name} — ${attr.description}`, 'info')
  }

  return (
    <section aria-label="Referencia de atributos WAI-ARIA">
      <h2 className="text-xs font-mono font-medium text-ink-400 uppercase tracking-widest mb-3">
        Atributos ARIA — selecciona uno para explorar
      </h2>
      <div
        role="list"
        aria-label="Lista de atributos WAI-ARIA"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3"
      >
        {ARIA_ATTRIBUTES.map(attr => {
          const c = colorMap[attr.color]
          const isSelected = selected === attr.name
          return (
            <button
              key={attr.name}
              role="listitem"
              aria-pressed={isSelected}
              aria-label={`${attr.name}: ${attr.description}`}
              onClick={() => handleSelect(attr)}
              className={`text-left p-3 rounded-xl border transition-all duration-200 outline-none
                ${isSelected
                  ? `${c.bg} ${c.border} ring-1 ring-inset ${c.border}`
                  : 'bg-ink-800/50 border-ink-700 hover:border-ink-500'
                }`}
            >
              <span className={`block font-mono text-xs font-semibold mb-1 ${c.text}`}>
                {attr.name}
              </span>
              <span className={`inline-block text-xs px-1.5 py-0.5 rounded font-mono mb-2 ${c.badge}`}>
                {attr.value}
              </span>
              {isSelected && (
                <p className="text-xs text-ink-300 leading-relaxed mt-2 border-t border-ink-700 pt-2 animate-fade-in">
                  {attr.description}
                  <span className={`block mt-2 text-xs font-mono ${c.text} opacity-70`}>
                    ↳ {attr.wcag}
                  </span>
                </p>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
