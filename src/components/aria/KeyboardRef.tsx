export default function KeyboardRef() {
  const shortcuts = [
    { key: 'Tab', desc: 'Mover al siguiente elemento interactivo' },
    { key: 'Shift+Tab', desc: 'Mover al elemento anterior' },
    { key: 'Enter / Space', desc: 'Activar botón o enlace' },
    { key: '↑ / ↓', desc: 'Navegar entre opciones del menú' },
    { key: 'Home / End', desc: 'Ir a primera / última opción' },
    { key: 'Escape', desc: 'Cerrar el menú y regresar al botón' },
  ]

  return (
    <section aria-label="Referencia de teclado para navegación accesible">
      <h2 className="text-xs font-mono font-medium text-ink-400 uppercase tracking-widest mb-3">
        Navegación por teclado — patrones estándar
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {shortcuts.map(s => (
          <div
            key={s.key}
            className="flex items-center gap-3 bg-ink-800/50 border border-ink-700 rounded-lg px-3 py-2"
          >
            <kbd
              aria-label={`Tecla ${s.key}`}
              className="shrink-0 px-2 py-0.5 rounded bg-ink-700 border border-ink-600 text-xs font-mono text-amber-300 whitespace-nowrap"
            >
              {s.key}
            </kbd>
            <span className="text-xs text-ink-400">{s.desc}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-400 font-mono">
        ↳ Patrón WAI-ARIA Authoring Practices 1.2 — Menu Button
      </p>
    </section>
  )
}
