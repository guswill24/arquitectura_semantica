// Static simulation of what NVDA/VoiceOver would actually announce
// when navigating a nav without any ARIA attributes.

const STATIC_EVENTS = [
  {
    id: '1',
    label: 'Tab →',
    type: 'bad',
    text: '"Cursos  botón"',
    note: 'Sin aria-haspopup → el usuario no sabe que tiene submenú',
  },
  {
    id: '2',
    label: 'Enter',
    type: 'bad',
    text: '(silencio)',
    note: 'Sin aria-expanded → el menú se abrió pero nada fue anunciado',
  },
  {
    id: '3',
    label: 'Tab →',
    type: 'bad',
    text: '"Estudiantes  botón"',
    note: 'Tab saltó el menú abierto — los <div> no reciben foco',
  },
  {
    id: '4',
    label: 'Tab →',
    type: 'bad',
    text: '"Dashboard"',
    note: 'Sin role="menuitem" → las opciones del submenú son invisibles para el teclado',
  },
  {
    id: '5',
    label: 'Escape',
    type: 'bad',
    text: '(sin efecto)',
    note: 'Sin gestión de foco → el cursor queda perdido en la página',
  },
]

export default function BadSRPanel() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500/60"></span>
        </span>
        <span className="text-xs font-mono font-medium text-ink-300 uppercase tracking-widest">
          NVDA — salida real (sin ARIA)
        </span>
      </div>

      <div
        role="region"
        aria-label="Simulación de lector de pantalla sin atributos ARIA"
        className="flex-1 bg-ink-900 border border-rose-500/30 rounded-xl p-3 overflow-y-auto min-h-[200px] max-h-[320px] space-y-2"
      >
        {STATIC_EVENTS.map(ev => (
          <div key={ev.id} className="font-mono text-sm space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs text-ink-400 shrink-0 w-14">{ev.label}</span>
              <span className="text-rose-300">{ev.text}</span>
            </div>
            <p className="text-xs text-ink-400 pl-16 leading-snug">{ev.note}</p>
          </div>
        ))}
      </div>

      <p className="mt-2 text-xs text-ink-400 font-mono">
        ↳ Usuario de lector de pantalla no puede completar la navegación
      </p>
    </div>
  )
}
