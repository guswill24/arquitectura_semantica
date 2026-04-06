import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WAI-ARIA Demo — Ingeniería de Software',
  description: 'Demo interactiva de navegación accesible con WAI-ARIA para estudiantes de 8vo semestre',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
