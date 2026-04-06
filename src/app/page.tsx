'use client'
import { SRProvider } from '@/hooks/use-sr'
import { ThemeProvider } from '@/hooks/use-theme'
import DemoTabs from '@/components/aria/DemoTabs'
import AttrCards from '@/components/aria/AttrCards'
import KeyboardRef from '@/components/aria/KeyboardRef'
import A11yTypes from '@/components/aria/A11yTypes'
import ThemeToggle from '@/components/aria/ThemeToggle'

export default function Home() {
  return (
    <ThemeProvider>
    <SRProvider>
      <div className="min-h-screen bg-ink-900">

        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-teal-500 focus:text-ink-900 focus:rounded-lg focus:font-medium focus:text-sm"
        >
          Saltar al contenido principal
        </a>

        {/* Header */}
        <header className="border-b border-ink-700 bg-ink-900/80 backdrop-blur sticky top-0 z-40" role="banner">
          <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded bg-teal-500/20 border border-teal-500/40 flex items-center justify-center">
                <span className="text-teal-400 text-xs font-mono font-bold">A</span>
              </div>
              <span className="text-sm font-medium text-ink-200">WAI-ARIA Demo</span>
              <span className="hidden sm:block text-xs text-ink-400 font-mono">Ingeniería de Software</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-ink-400">
                <span className="text-teal-500">●</span>
                <span>Next.js 14 + TypeScript</span>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main-content" className="max-w-7xl mx-auto px-6 py-8 space-y-10">

          {/* Hero */}
          <section aria-labelledby="hero-heading" className="space-y-2">
            <p className="text-xs font-mono text-teal-500 uppercase tracking-widest">Práctica de laboratorio</p>
            <h1 id="hero-heading" className="text-2xl font-semibold text-ink-100 leading-tight">
              Navegación accesible con WAI-ARIA
            </h1>
            <p className="text-ink-400 text-sm max-w-2xl leading-relaxed">
              Implementación completa de una barra de navegación con{' '}
              <code className="text-amber-400 font-mono text-xs bg-ink-800 px-1.5 py-0.5 rounded">aria-label</code>,{' '}
              <code className="text-amber-400 font-mono text-xs bg-ink-800 px-1.5 py-0.5 rounded">aria-expanded</code>,{' '}
              <code className="text-amber-400 font-mono text-xs bg-ink-800 px-1.5 py-0.5 rounded">aria-controls</code> y{' '}
              <code className="text-amber-400 font-mono text-xs bg-ink-800 px-1.5 py-0.5 rounded">role</code>.
              Interactúa con la barra de navegación de abajo y observa la salida del lector de pantalla en tiempo real.
            </p>
          </section>

          {/* Live Demo — with/without ARIA tabs */}
          <section aria-labelledby="demo-heading" className="space-y-4">
            <h2 id="demo-heading" className="text-xs font-mono font-medium text-ink-400 uppercase tracking-widest">
              Demo interactiva — con ARIA vs sin ARIA
            </h2>
            <DemoTabs />
          </section>

          {/* Accessibility types */}
          <A11yTypes />

          {/* ARIA Attributes Reference */}
          <AttrCards />

          {/* Keyboard Reference */}
          <KeyboardRef />

 
        </main>

        <footer role="contentinfo" className="border-t border-ink-800 mt-16 py-6 px-6">
          <p className="text-center text-xs text-ink-400 font-mono">
            WAI-ARIA Demo · Arquitectura Semántica y Accesibilidad (A11Y) · Ingeniería de Software
          </p>
        </footer>
      </div>
    </SRProvider>
    </ThemeProvider>
  )
}
