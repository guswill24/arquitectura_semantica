export interface AriaAttribute {
  name: string
  value: string
  description: string
  wcag: string
  color: 'teal' | 'amber' | 'rose' | 'blue'
}

export interface NavItem {
  id: string
  label: string
  children?: { id: string; label: string; description: string }[]
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'cursos',
    label: 'Cursos',
    children: [
      { id: 'lista', label: 'Lista de cursos', description: 'Ver todos los cursos disponibles' },
      { id: 'nuevo', label: 'Nuevo curso', description: 'Crear un nuevo curso académico' },
      { id: 'calendario', label: 'Calendario', description: 'Ver el calendario académico' },
    ],
  },
  {
    id: 'estudiantes',
    label: 'Estudiantes',
    children: [
      { id: 'directorio', label: 'Directorio', description: 'Directorio completo de estudiantes' },
      { id: 'inscripciones', label: 'Inscripciones', description: 'Gestionar inscripciones' },
      { id: 'calificaciones', label: 'Calificaciones', description: 'Registro de calificaciones' },
    ],
  },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'perfil', label: 'Perfil' },
]

export const ARIA_ATTRIBUTES: AriaAttribute[] = [
  {
    name: 'aria-label',
    value: '"Navegación principal"',
    description: 'Proporciona un nombre accesible al elemento. El lector de pantalla anuncia este texto cuando el usuario llega al componente.',
    wcag: 'WCAG 2.1 — 4.1.2 Nombre, función, valor',
    color: 'teal',
  },
  {
    name: 'aria-expanded',
    value: '"false" | "true"',
    description: 'Comunica el estado abierto/cerrado de un elemento colapsable. Debe actualizarse dinámicamente con JavaScript en cada interacción.',
    wcag: 'WCAG 2.1 — 4.1.2 Nombre, función, valor',
    color: 'amber',
  },
  {
    name: 'aria-controls',
    value: '"menu-cursos"',
    description: 'Establece la relación entre el botón y el panel que controla, referenciando su ID. Permite a los lectores saltar directamente al contenido controlado.',
    wcag: 'WCAG 2.1 — 1.3.1 Información y relaciones',
    color: 'rose',
  },
  {
    name: 'aria-haspopup',
    value: '"true" | "menu"',
    description: 'Indica que el elemento abrirá un submenú o popup. El lector anuncia "botón de menú" para preparar al usuario antes de activarlo.',
    wcag: 'WCAG 2.1 — 4.1.2 Nombre, función, valor',
    color: 'blue',
  },
  {
    name: 'role="menu"',
    value: '"menu" + "menuitem"',
    description: 'Define el patrón de navegación del componente. Con este rol, los lectores activan navegación por teclas de flecha dentro del menú en lugar de Tab.',
    wcag: 'WCAG 2.1 — 4.1.2 Nombre, función, valor',
    color: 'teal',
  },
]

export interface SREvent {
  id: string
  timestamp: string
  text: string
  type: 'navigation' | 'action' | 'state' | 'info'
}
