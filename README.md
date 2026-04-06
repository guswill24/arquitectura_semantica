# WAI-ARIA Demo — Ingeniería de Software 8vo Semestre

Demo interactiva de navegación accesible construida con **Next.js 14**, **TypeScript** y **Tailwind CSS**.

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en modo desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx          # Root layout con metadatos
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales + tokens de color
├── components/aria/
│   ├── NavBar.tsx          # Barra de navegación accesible
│   ├── ScreenReaderPanel.tsx # Simulador de NVDA/VoiceOver
│   ├── CodeViewer.tsx      # Visor de código ARIA en vivo
│   ├── AttrCards.tsx       # Tarjetas de referencia de atributos
│   └── KeyboardRef.tsx     # Referencia de atajos de teclado
├── hooks/
│   └── use-sr.tsx          # Context + hook del lector de pantalla
└── lib/
    └── aria-data.ts        # Datos, tipos y constantes
```

## Atributos WAI-ARIA implementados

| Atributo | Propósito | WCAG |
|---|---|---|
| `aria-label` | Nombre accesible del componente | 4.1.2 |
| `aria-expanded` | Estado abierto/cerrado del menú | 4.1.2 |
| `aria-controls` | Relación botón → panel controlado | 1.3.1 |
| `aria-haspopup` | Indica que existe un submenú | 4.1.2 |
| `role="menu"` | Patrón de navegación con flechas | 4.1.2 |
| `role="menuitem"` | Ítem individual del menú | 4.1.2 |

## Patrones de teclado implementados

- **Tab / Shift+Tab** → Navegar entre elementos interactivos
- **Enter / Space** → Activar botón o enlace
- **↑ / ↓** → Navegar entre opciones del menú abierto
- **Home / End** → Primera / última opción del menú
- **Escape** → Cerrar menú, regresar foco al botón

## Cómo probar con lector de pantalla real

### NVDA (Windows — gratuito)
1. Descargar desde https://www.nvaccess.org/
2. Activar con `Ctrl+Alt+N`
3. Navegar con Tab y flechas
4. Escuchar los anuncios de aria-expanded y role="menu"

### VoiceOver (macOS — nativo)
1. Activar con `Cmd + F5`
2. Navegar con `VO + →` (Control + Option + Flecha)
3. Verificar que anuncia "botón de menú, contraído/expandido"

## Criterios de evaluación

- [ ] `<nav>` con `aria-label` descriptivo
- [ ] `aria-expanded` actualizado dinámicamente con JS
- [ ] `aria-controls` apunta al ID correcto del panel
- [ ] `role="menu"` + `role="menuitem"` correctamente anidados
- [ ] Navegación completa por teclado (↑ ↓ Esc Tab)
- [ ] Skip link "Saltar al contenido" funcional
- [ ] `focus-visible` visible en todos los elementos interactivos
- [ ] Verificado con NVDA o VoiceOver
