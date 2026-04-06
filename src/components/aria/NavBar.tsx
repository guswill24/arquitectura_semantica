'use client'
import { useState, useRef, useEffect, KeyboardEvent } from 'react'
import { NAV_ITEMS } from '@/lib/aria-data'
import { useSR } from '@/hooks/use-sr'

export default function AccessibleNavBar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const { announce } = useSR()
  const navRef = useRef<HTMLElement>(null)
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const menuRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const closeAll = () => setOpenMenu(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) closeAll()
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && openMenu) {
        closeAll()
        buttonRefs.current[openMenu]?.focus()
        announce('Menú cerrado. Foco regresó al botón.', 'action')
      }
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [openMenu, announce])

  const toggleMenu = (itemId: string, label: string) => {
    if (openMenu === itemId) {
      closeAll()
      announce(`${label}, botón de menú, contraído`, 'state')
    } else {
      setOpenMenu(itemId)
      const item = NAV_ITEMS.find(i => i.id === itemId)
      const count = item?.children?.length ?? 0
      announce(`${label}, botón de menú, expandido — submenú con ${count} elementos`, 'state')
      setTimeout(() => {
        const firstLink = menuRefs.current[itemId]?.querySelector('a')
        firstLink?.focus()
      }, 50)
    }
  }

  const handleMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>, itemId: string) => {
    const links = Array.from(menuRefs.current[itemId]?.querySelectorAll('a') ?? []) as HTMLElement[]
    const idx = links.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'ArrowDown') { e.preventDefault(); links[(idx + 1) % links.length]?.focus() }
    if (e.key === 'ArrowUp')   { e.preventDefault(); links[(idx - 1 + links.length) % links.length]?.focus() }
    if (e.key === 'Home')      { e.preventDefault(); links[0]?.focus() }
    if (e.key === 'End')       { e.preventDefault(); links[links.length - 1]?.focus() }
    if (e.key === 'Tab')       { closeAll() }
  }

  const selectItem = (label: string, parentId: string) => {
    setActiveItem(label)
    closeAll()
    announce(`${label} — elemento seleccionado, menú cerrado`, 'action')
    buttonRefs.current[parentId]?.focus()
  }

  const handleSimpleNav = (label: string) => {
    setActiveItem(label)
    announce(`${label}, enlace — página actual`, 'navigation')
  }

  const colorClass: Record<string, string> = {
    cursos: 'text-teal-400 border-teal-500/30',
    estudiantes: 'text-amber-400 border-amber-500/30',
  }

  return (
    <nav
      ref={navRef}
      aria-label="Navegación principal"
      className="relative flex items-center gap-1 px-4 h-14 bg-ink-800 border border-ink-600 rounded-xl"
    >
      <span className="text-sm font-semibold text-ink-100 mr-3 pr-3 border-r border-ink-600 font-mono">
        SistemaAcadémico
      </span>

      {NAV_ITEMS.map(item => {
        if (!item.children) {
          return (
            <a
              key={item.id}
              href="#"
              role="link"
              onClick={e => { e.preventDefault(); handleSimpleNav(item.label) }}
              onFocus={() => announce(`${item.label}, enlace`, 'navigation')}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-150 outline-none
                ${activeItem === item.label
                  ? 'bg-ink-600 text-ink-100'
                  : 'text-ink-300 hover:bg-ink-700 hover:text-ink-100'
                }`}
            >
              {item.label}
            </a>
          )
        }

        const isOpen = openMenu === item.id
        return (
          <div key={item.id} className="relative">
            <button
              ref={el => { buttonRefs.current[item.id] = el }}
              id={`btn-${item.id}`}
              aria-haspopup="true"
              aria-expanded={isOpen}
              aria-controls={`menu-${item.id}`}
              onClick={() => toggleMenu(item.id, item.label)}
              onFocus={() => announce(`${item.label}, botón de menú, ${isOpen ? 'expandido' : 'contraído'}`, 'navigation')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-150 outline-none
                ${isOpen
                  ? `bg-ink-600 ${colorClass[item.id]?.split(' ')[0] ?? 'text-ink-100'}`
                  : 'text-ink-300 hover:bg-ink-700 hover:text-ink-100'
                }`}
            >
              {item.label}
              <svg
                width="10" height="10" viewBox="0 0 10 10" fill="none"
                className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {isOpen && (
              <div
                ref={el => { menuRefs.current[item.id] = el }}
                id={`menu-${item.id}`}
                role="menu"
                aria-label={`Submenú de ${item.label}`}
                onKeyDown={e => handleMenuKeyDown(e, item.id)}
                className="absolute top-full left-0 mt-2 w-56 bg-ink-800 border border-ink-600 rounded-xl p-1.5 z-50 animate-slide-down"
              >
                {item.children.map(child => (
                  <a
                    key={child.id}
                    href="#"
                    role="menuitem"
                    tabIndex={0}
                    onClick={e => { e.preventDefault(); selectItem(child.label, item.id) }}
                    onFocus={() => announce(`${child.label}, opción de menú — ${child.description}`, 'navigation')}
                    className="flex flex-col px-3 py-2 rounded-lg text-sm text-ink-300 hover:bg-ink-700 hover:text-ink-100 transition-all duration-100 outline-none group"
                  >
                    <span className="font-medium group-hover:text-ink-100">{child.label}</span>
                    <span className="text-xs text-ink-500 group-hover:text-ink-400 mt-0.5">{child.description}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )
      })}

      {activeItem && (
        <span className="ml-auto text-xs text-ink-500 font-mono">
          activo: <span className="text-teal-400">{activeItem}</span>
        </span>
      )}
    </nav>
  )
}
