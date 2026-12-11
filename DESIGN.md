# Floogic Design System — Visual Constitution & StyleX Migration Guide (`DESIGN.md`)

> **Fuente de verdad estética de Floogic**, destilada a partir de la web corporativa (`apps/floogic-web`) y diseñada como contrato ejecutable para alinear la librería React + StyleX (`@floogic/ui` en `floogic-ui`) **reemplazando sus tokens por defecto (Opción A)**.
>
> **Regla arquitectónica**: `floogic-web` (Astro + Tailwind v4) y `@floogic/ui` (React + StyleX + Radix UI) **no comparten runtime** (sin React Islands en Astro). Comparten exactamente el mismo lenguaje visual a través de este documento.

---

## 1. Identidad, Atmósfera y Principios

Floogic combina **calidez editorial europea** con **precisión de ingeniería industrial**. La interfaz debe sentirse como un estudio boutique de arquitectura y software senior: nada genérico, nada frío, nada saturado de degradados neon o grises azulados por defecto.

### Pilares estéticos
1. **Calidez estructural (Zero Cold Greys)**: Toda la escala neutra está tintada hacia el papel alabastro en claro (`#FAF9F5` / `#F0EFEA`) y hacia espresso/obsidiana cálido en oscuro (`#161412` / `#1D1A17` / `#25211D`). Nunca se usa blanco puro `#FFFFFF` como lienzo base ni grises fríos tipo `slate`/`zinc`/`hsb(230)`.
2. **Contraste de tinta antes que color de marca**: En UI de producto y marketing, la acción principal es **tinta sobre papel** (`#1A1614` en claro, `#FAF9F5` en oscuro). El bermellón **`#FF4D1C`** se reserva como **acento quirúrgico** (foco, indicadores activos, micro-badges de acción `↗`, estados seleccionados, acentos de marca).
3. **Trío tipográfico con roles estrictos**:
   - **Editorial Display Serif (`Newsreader`)**: Títulos de gran jerarquía y momentos editoriales. Siempre peso `400` (máx. `500`) y **estrictamente roman-only (nunca cursiva)**.
   - **Precision UI Sans (`Geist`)**: Interfaz, navegación, labels, párrafos y controles.
   - **Telemetry Mono (`Geist Mono`)**: Métricas, índices `{01}`, etiquetas de estado, badges técnicos, código y tablas numéricas (`tabular-nums`).
4. **Superficies contenidas y bordes antes que sombras**: La jerarquía se construye con contraste tonal de superficies (`base` → `raised` → `sunken`) y bordes cálidos de `1px` translúcidos (`rgba(26, 22, 20, 0.08)` / `rgba(250, 249, 245, 0.08)`). Las sombras son sutiles y tintadas en espresso, nunca negras planas.
5. **Accesibilidad y movimiento con propósito**: Todos los pares texto/fondo cumplen **WCAG 2.1 AA (≥ 4.5:1)** y los elementos interactivos/foco cumplen **≥ 3:1**. Todo movimiento usa desaceleración exponencial suave (`cubic-bezier(0.22, 1, 0.36, 1)`) y respeta `prefers-reduced-motion`.

---

## 2. Sistema de Color (Primitivos + Extensión Semántica de Producto)

### 2.1 Primitivos de Marca (Extraídos de `floogic-web`)

| Familia | Token Web | Hex | Rol Visual |
| :--- | :--- | :--- | :--- |
| **Warm Alabaster** | `--color-canvas` | `#FAF9F5` | Lienzo base en modo claro / texto principal en modo oscuro |
| **Warm Stone** | `--color-stone` | `#F0EFEA` | Superficies secundarias, bandejas contenedoras, áreas hundidas |
| **Warm Stone Deep** | `--color-stone-deep` | `#E5E3DC` | Hover sobre stone, separadores enfatizados |
| **Pure Paper** | `--color-surface` | `#FFFFFF` | Cards elevadas, inputs y popovers sobre `#FAF9F5` |
| **Warm Ink** | `--color-ink` | `#1A1614` | Tinta principal y CTA primario en modo claro |
| **Warm Ink Body** | *(nav)* | `#494643` | Navegación y texto secundario denso |
| **Warm Ink Muted** | `--color-ink-muted` | `#68635E` | Texto secundario y descripciones (5.64:1 sobre `#FAF9F5`) |
| **Warm Ink Subtle** | `--color-ink-subtle` | `#948E88` | Placeholders y metadatos decorativos (no usar para texto crítico) |
| **Espresso Deep** | *(inputs dark)* | `#141210` | Superficies hundidas e inputs en modo oscuro |
| **Espresso Base** | `--color-dark` | `#161412` | Lienzo base en modo oscuro / bloques inversos |
| **Espresso Card** | `--color-dark-card` | `#1D1A17` | Cards y contenedores elevados en modo oscuro |
| **Espresso Elevated** | `--color-dark-elevated` | `#25211D` | Overlays, dropdowns, modales y hover en modo oscuro |
| **Vermilion Accent** | `--color-accent` | `#FF4D1C` | Acento gráfico principal en claro (logo, foco, tabs, badge `↗`) |
| **Vermilion Dark** | *(logo dark)* | `#FF5D32` | Acento principal y marca en modo oscuro (6.01:1 sobre `#161412`) |
| **Sage** | `--color-sage` / `sage-surface` | `#8FA882` / `#E4EAE0` | Familia orgánica de éxito / sistema activo / acompañamiento |
| **Warm Amber / Sand** | `--color-amber-warm` / `sand-surface` | `#D48C56` / `#F2E4D7` | Familia cálida de avisos / precaución / fases intermedias |

### 2.2 Extensión de Producto con Contraste Verificado (WCAG AA/AAA)

Una web editorial solo necesita el acento gráfico `#FF4D1C`, pero un Design System de producto necesita enlaces de texto, botones destructivos, alertas y estados de validación accesibles:

| Rol Semántico | Light Mode | Contraste (vs `#FAF9F5`) | Dark Mode | Contraste (vs `#1D1A17`) | Notas de Diseño |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Text Strong** | `rgba(26, 22, 20, 0.96)` | **15.51:1** (AAA) | `rgba(250, 249, 245, 0.96)` | **16.11:1** (AAA) | Títulos, labels y cuerpo |
| **Text Weak** | `rgba(26, 22, 20, 0.68)` | **6.02:1** (AA+) | `rgba(250, 249, 245, 0.68)` | **8.16:1** (AAA) | Subtítulos, ayudas, metadatos |
| **Icon Neutral** | `rgba(26, 22, 20, 0.48)` | **3.18:1** (AA UI) | `rgba(250, 249, 245, 0.50)` | **5.03:1** (AA+) | Iconos neutros y bordes fuertes |
| **Brand Text / Strong Fill** | `#C9330A` | **5.03:1** (AA) | `#FF5D32` | **6.01:1** (AA+) | Enlaces de marca y fills con texto encima (`#FAF9F5` en light, `#161412` en dark) |
| **Brand Accent (Gráfico)** | `#FF4D1C` | **3.15:1** (AA UI) | `#FF5D32` | **6.01:1** (AA+) | Focus rings, indicadores de tab, micro-cuadrado `↗`, dots, logos |
| **Success (Sage)** | `#3E5E36` (tint `#E4EAE0`) | **6.97:1** (AA+) | `#9AB58D` | **7.73:1** (AAA) | Derivado de `#8FA882` ajustado a contraste AA en texto |
| **Warning (Warm Amber)** | `#9A581B` (tint `#F2E4D7`) | **5.27:1** (AA) | `#E0A46E` | **8.00:1** (AAA) | Derivado de `#D48C56` ajustado a contraste AA en texto |
| **Error (Deep Crimson)** | `#B91C1C` | **6.14:1** (AA+) | `#F87171` | **6.26:1** (AA+) | **Separado intencionadamente** del bermellón `#FF4D1C` para que un error jamás se confunda con marca |
| **Information (Slate Petrol)** | `#2A6478` | **6.24:1** (AA+) | `#7EB4C9` | **7.64:1** (AAA) | Azul petróleo desaturado y sobrio que armoniza con tonos tierra |

> **Regla crítica de Brand vs Error**: `#FF4D1C` tiene matiz cálido anaranjado (~13°). Nunca usar naranja-rojo para errores de validación ni botones destructivos; reservar siempre Crimson (`#B91C1C` / `#F87171`, matiz ~0°).

---

## 3. Tipografía

### 3.1 Familias y Carga
```html
<!-- Google Fonts (o equivalente next/font en Next.js) -->
Newsreader: opsz 6..72, weights 400, 500 (roman only)
Geist: weights 400, 500, 600
Geist Mono: weights 400, 500
```

| Token | Stack | Uso |
| :--- | :--- | :--- |
| `fonts.serif` | `'Newsreader', Georgia, 'Times New Roman', serif` | Display (`displayLg`, `displayMd`, `displaySm`) y titulares editoriales de página |
| `fonts.sans` | `'Geist', -apple-system, BlinkMacSystemFont, system-ui, sans-serif` | Interfaz general, headings de producto (`h2`–`h6`), botones, inputs, cuerpo |
| `fonts.mono` | `'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace` | Badges, KPIs, índices `{01}`, tags de estado, código, tablas numéricas |

### 3.2 Escala y Reglas Duras
- **Regla Roman-Only**: `h1, h2, h3, h4, h5, h6` llevan siempre `font-style: normal`. Prohibido usar cursiva en títulos con `Newsreader`.
- **Display Editorial**: `Newsreader` en peso **`400`** (nunca `700`/`900`), `letter-spacing: -0.022em` a `-0.024em`, `line-height: 1.05–1.10`.
- **Headings de UI**: `Geist` en peso `500`–`600`, `letter-spacing: -0.015em` a `-0.02em`.
- **Micro-etiquetas / Eyebrows**: `Geist Mono`, `11px`–`12px`, `uppercase`, `letter-spacing: 0.06em`, `font-variant-numeric: tabular-nums`.
- **Cuerpo**: `Geist`, `14px`–`16px`, `line-height: 1.55–1.65`.

---

## 4. Superficies, Radios, Elevación y Motivos de Firma

### 4.1 Jerarquía de Superficies

| Nivel | Light Mode | Dark Mode | Uso en Producto |
| :--- | :--- | :--- | :--- |
| `backgroundBase` | `#FAF9F5` | `#161412` | Lienzo principal de la aplicación |
| `backgroundRaised` | `#FFFFFF` | `#1D1A17` | Cards, paneles principales, contenedores de formulario |
| `backgroundOverlay` | `#FFFFFF` | `#25211D` | Modales, Popovers, Dropdowns, Tooltips, Drawers |
| `backgroundSunken` | `#F0EFEA` | `#141210` | Bandejas contenedoras (ej. fondo de acordeones), wells, inputs en dark mode |
| `backgroundAlternate` | `#F0EFEA` | `#1D1A17` | Bandas alternas, cabeceras de tabla, sidebars suaves |
| `backgroundInverse` | `#161412` | `#FAF9F5` | Bloques de alto contraste, barras flotantes inversas, badges de tinta |

### 4.2 Bordes y Divisores
- **Borde por defecto (`strokeWeak`)**: `1px solid rgba(26, 22, 20, 0.08)` en claro · `1px solid rgba(250, 249, 245, 0.08)` en oscuro.
- **Borde de control (`strokeStrong`)**: `1px solid rgba(26, 22, 20, 0.22)` en claro · `1px solid rgba(250, 249, 245, 0.20)` en oscuro.
- **Divisor arquitectónico**: `1px dashed rgba(26, 22, 20, 0.12)` (claro) / `rgba(250, 249, 245, 0.12)` (oscuro) para separar grandes bloques de página o secciones.
- **Focus ring**: `2px solid #FF4D1C` (`#FF5D32` en dark) con `outline-offset: 2px`.

### 4.3 Radios (`shape.stylex.ts`)
Geometría contenida y técnica (múltiplos de `4px` / `2px`):
- `radius0`: `0px`
- `radiusSm`: `5px` — Micro-badges internos (cuadrado `↗` de CTAs), checkboxes, tags compactos.
- `radiusMd`: `8px` — **Botones, IconButtons, Tabs compactos, Pills de métrica**.
- `radiusLg`: `12px` — **Inputs, TextAreas, Cards estándar, Header flotante, Dropdowns**.
- `radiusXl`: `16px` — Cards amplias, Modales, Paneles.
- `radius2xl`: `24px` — Contenedores macro (bandejas `stone`, tarjetas editoriales grandes).
- `radiusFull`: `9999px` — Avatars, dots de estado, badges pill.

### 4.4 Motivos de Firma (*Signature Motifs*)
Patrones opcionales que identifican inmediatamente una interfaz de Floogic:
1. **CTA Ink + Micro-badge `↗`**: Botón primario en tinta (`#1A1614` en claro / `#FAF9F5` en oscuro) con opcional cuadrado interno de `20px–24px` (`rounded-[5px]`) en `#FF4D1C` con flecha blanca `↗` que desplaza `+2px, -2px` en hover.
2. **Framed Mat (`antimetal-mat`)**: Marco translúcido cálido (`padding: 12px–18px`, `border-radius: 18px–22px`, gradiente beige translúcido `rgba(214, 196, 180, 0.24)` + borde `rgba(255, 255, 255, 0.09)`) envolviendo ventanas de producto o previews oscuros.
3. **Corner Targeting Brackets (`.corner-brackets`)**: Escuadras de `8px × 8px` con borde `1px solid currentColor` al `35%` de opacidad en esquinas opuestas (`top-left` y `bottom-right`) para paneles técnicos o bloques de telemetría.
4. **Status Dot + Mono Label**: Indicador circular de `6px` (`#8FA882` activo, `#FF4D1C` acción/alerta brand, `#D48C56` en curso) junto a texto `Geist Mono` de `11px`.
5. **Glass Flotante Cálido**: `rgba(250, 249, 245, 0.88)` (claro) o `rgba(22, 20, 18, 0.82)` (oscuro) + `backdrop-filter: blur(12px)` + hairline cálido.

---

## 5. Motion y Transiciones

- **Curva principal (Editorial Ease-Out)**: `cubic-bezier(0.22, 1, 0.36, 1)` — arranque instantáneo y asentamiento sedoso sin rebote artificial.
- **Duraciones**:
  - `instant`: `0ms`
  - `fast`: `140ms` (hover de botones, cambios de color/borde)
  - `base`: `240ms` (tabs, dropdowns, toggles, accordions)
  - `slow`: `380ms` (entrada de modales, paneles, drawers)
  - `slower`: `600ms` (reveals de sección o transiciones editoriales)
- **Propiedades permitidas**: Solo compositor GPU (`transform`, `opacity`, `color`, `background-color`, `border-color`).
- **Accesibilidad**: Siempre incluir `@media (prefers-reduced-motion: reduce)` eliminando traslaciones/escalados y dejando solo fades cortos (`≤ 200ms`).

---

## 6. Guía de Implementación Exacta en `@floogic/ui` (StyleX — Opción A)

Esta sección mapea el sistema visual directamente a los archivos existentes en `/Users/adriamartiblasco/Developer/floogic/floogic-ui/src/tokens/`.

### 6.1 `src/tokens/generate-colors.mjs` (Reemplazo de Primitivas `P` y `Ps`)

Mantén la misma API pública de tokens semánticos (`colors.textStrong`, `colors.backgroundBase`, `colors.fillBrandStrong`, `darkTheme`, `lightTheme`, etc.) para **no romper ningún consumidor existente**, y reemplaza las primitivas base y asignaciones de superficies por las siguientes:

```js
// Primitivas Warm Alabaster + Warm Espresso + Vermilion + Sage + Warm Amber
const P = {
  // Neutros cálidos (Ink #1A1614 en light · Warm Alabaster #FAF9F5 en dark)
  grey: {
    l: {
      1000: 'rgba(26, 22, 20, 0.96)',   // textStrong / fillStrong (#1A1614)
      700:  'rgba(26, 22, 20, 0.68)',   // textWeak (~#68635E, 6.02:1 sobre #FAF9F5)
      500:  'rgba(26, 22, 20, 0.48)',   // iconNeutral / strokeStrong (3.18:1)
      100:  'rgba(26, 22, 20, 0.10)',   // strokeWeak / press / disabled
      50:   'rgba(26, 22, 20, 0.05)',   // fillWeak / hover
      25:   'rgba(26, 22, 20, 0.025)',  // fillWeaker
    },
    d: {
      1000: 'rgba(250, 249, 245, 0.96)', // textStrong (#FAF9F5)
      700:  'rgba(250, 249, 245, 0.68)', // textWeak (~#A39D96, 8.16:1)
      500:  'rgba(250, 249, 245, 0.50)', // iconNeutral / strokeStrong (5.03:1)
      100:  'rgba(250, 249, 245, 0.12)', // strokeWeak / press / disabled
      50:   'rgba(250, 249, 245, 0.06)', // fillWeak / hover
      25:   'rgba(250, 249, 245, 0.03)', // fillWeaker
    },
  },
  // Marca: Vermilion (#C9330A accesible en texto/fill light · #FF5D32 en dark)
  brand: {
    l: {
      1000: 'rgba(201, 51, 10, 1)',     // #C9330A (5.03:1 AA sobre #FAF9F5)
      800:  'rgba(255, 77, 28, 0.90)',  // #FF4D1C para iconos/bordes de marca
      200:  'rgba(255, 77, 28, 0.22)',
      50:   'rgba(255, 77, 28, 0.08)',
    },
    d: {
      1000: 'rgba(255, 93, 50, 1)',     // #FF5D32 (6.01:1 sobre #161412)
      800:  'rgba(255, 93, 50, 0.85)',
      200:  'rgba(255, 93, 50, 0.24)',
      50:   'rgba(255, 93, 50, 0.10)',
    },
  },
  // Error: Deep Crimson (diferenciado de Vermilion)
  red: {
    l: {
      1000: 'rgba(185, 28, 28, 1)',     // #B91C1C (6.14:1)
      800:  'rgba(185, 28, 28, 0.82)',
      200:  'rgba(185, 28, 28, 0.18)',
      50:   'rgba(185, 28, 28, 0.07)',
    },
    d: {
      1000: 'rgba(248, 113, 113, 1)',   // #F87171 (6.26:1)
      800:  'rgba(248, 113, 113, 0.82)',
      200:  'rgba(248, 113, 113, 0.22)',
      50:   'rgba(248, 113, 113, 0.10)',
    },
  },
  // Warning: Warm Amber / Sand (#D48C56 / #F2E4D7)
  amber: {
    l: {
      1000: 'rgba(154, 88, 27, 1)',     // #9A581B (5.27:1)
      800:  'rgba(180, 108, 42, 0.85)',
      200:  'rgba(212, 140, 86, 0.30)',
      50:   'rgba(242, 228, 215, 0.75)', // Sand surface #F2E4D7
    },
    d: {
      1000: 'rgba(224, 164, 110, 1)',   // #E0A46E (8.00:1)
      800:  'rgba(224, 164, 110, 0.85)',
      200:  'rgba(212, 140, 86, 0.26)',
      50:   'rgba(212, 140, 86, 0.12)',
    },
  },
  // Success: Sage (#8FA882 / #E4EAE0)
  green: {
    l: {
      1000: 'rgba(62, 94, 54, 1)',      // #3E5E36 (6.97:1)
      800:  'rgba(86, 122, 76, 0.88)',
      200:  'rgba(143, 168, 130, 0.34)',
      50:   'rgba(228, 234, 224, 0.85)', // Sage surface #E4EAE0
    },
    d: {
      1000: 'rgba(154, 181, 141, 1)',   // #9AB58D (7.73:1)
      800:  'rgba(143, 168, 130, 0.88)',
      200:  'rgba(143, 168, 130, 0.26)',
      50:   'rgba(143, 168, 130, 0.12)',
    },
  },
  // Information: Slate Petrol cálido-neutro
  teal: {
    l: {
      1000: 'rgba(42, 100, 120, 1)',    // #2A6478 (6.24:1)
      800:  'rgba(42, 100, 120, 0.82)',
      200:  'rgba(42, 100, 120, 0.20)',
      50:   'rgba(42, 100, 120, 0.07)',
    },
    d: {
      1000: 'rgba(126, 180, 201, 1)',   // #7EB4C9 (7.64:1)
      800:  'rgba(126, 180, 201, 0.82)',
      200:  'rgba(126, 180, 201, 0.22)',
      50:   'rgba(126, 180, 201, 0.10)',
    },
  },
};

// Superficies sólidas (Warm Alabaster ↔ Warm Espresso)
const Ps = {
  0:    '#FFFFFF', // backgroundRaised / backgroundOverlay (light)
  25:   '#FAF9F5', // backgroundBase (light) — Warm Alabaster
  50:   '#F0EFEA', // backgroundSunken / backgroundAlternate (light) — Warm Stone
  100:  '#E5E3DC', // stoneDeep (light)
  800:  '#25211D', // backgroundOverlay (dark) — Espresso Elevated
  850:  '#1D1A17', // backgroundRaised / backgroundAlternate (dark) — Espresso Card
  900:  '#161412', // backgroundBase (dark) / backgroundInverse (light) — Espresso Base
  1000: '#141210', // backgroundSunken (dark) — Espresso Deep
};
```

#### Ajustes críticos en el mapeo de `background.*`, `accent` y `focus` dentro de `generate-colors.mjs`:
- `background.base`: Light → `Ps[25]` (`#FAF9F5`) · Dark → `Ps[900]` (`#161412`)
- `background.raised`: Light → `Ps[0]` (`#FFFFFF`) · Dark → `Ps[850]` (`#1D1A17`)
- `background.overlay`: Light → `Ps[0]` (`#FFFFFF`) · Dark → `Ps[800]` (`#25211D`)
- `background.sunken`: Light → `Ps[50]` (`#F0EFEA`) · Dark → `Ps[1000]` (`#141210`)
- `background.field` *(recomendado para inputs/controles)*: Light → `Ps[0]` (`#FFFFFF`) · Dark → `Ps[1000]` (`#141210`) — garantiza campos nítidos en claro y sutilmente hundidos dentro de cards `#1D1A17` en oscuro
- `background.alternate`: Light → `Ps[50]` (`#F0EFEA`) · Dark → `Ps[850]` (`#1D1A17`)
- `background.inverse`: Light → `Ps[900]` (`#161412`) · Dark → `Ps[25]` (`#FAF9F5`)
- `fill.inverse.strong`: Light → `Ps[25]` (`#FAF9F5`) · Dark → `Ps[900]` (`#161412`)
- `accent`: Light → `'#FF4D1C'` · Dark → `'#FF5D32'`
- `focus` / `stroke.focus`: Light → `'#FF4D1C'` · Dark → `'#FF5D32'`
- `stroke.selected` / `fill.selected`: Light → `'#1A1614'` (o `'#FF4D1C'` en indicadores de subrayado/radio) · Dark → `'#FAF9F5'` (o `'#FF5D32'` en acentos de estado).

---

### 6.2 `src/tokens/typography.stylex.ts`

```ts
import * as stylex from '@stylexjs/stylex';

export const fonts = stylex.defineVars({
  serif: "'Newsreader', Georgia, 'Times New Roman', serif",
  sans: "'Geist', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  mono: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
});

export const fontSizes = stylex.defineVars({
  displayLg: '60px',
  displayMd: '46px',
  displaySm: '36px',
  h1: '36px',
  h2: '28px',
  h3: '22px',
  h4: '18px',
  h5: '16px',
  h6: '14px',
  bodyLg: '18px',
  bodyMd: '15px',
  bodySm: '13.5px',
  captionLg: '13px',
  captionMd: '12px',
  captionSm: '11px',
});

export const lineHeights = stylex.defineVars({
  displayLg: '1.05',
  displayMd: '1.08',
  displaySm: '1.12',
  h1: '1.1',
  h2: '1.15',
  h3: '1.25',
  h4: '1.35',
  h5: '1.4',
  h6: '1.4',
  bodyLg: '1.6',
  bodyMd: '1.6',
  bodySm: '1.5',
  captionLg: '1.45',
  captionMd: '1.4',
  captionSm: '1.35',
});

export const fontWeights = stylex.defineVars({
  extraLight: '200',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  black: '900',
});

export const letterSpacings = stylex.defineVars({
  displayLg: '-0.024em',
  displayMd: '-0.022em',
  displaySm: '-0.02em',
  h1: '-0.02em',
  h2: '-0.018em',
  caption: '0.06em',
});
```

---

### 6.3 `src/tokens/elevation.stylex.ts`

Sombras tintadas en espresso cálido (`rgba(26, 22, 20, ...)` en claro, `rgba(0, 0, 0, ...)` contenidas en oscuro):

```ts
import * as stylex from '@stylexjs/stylex';

const DARK = '@media (prefers-color-scheme: dark)';

export const elevation = stylex.defineVars({
  elev1: {
    default: '0 2px 8px rgba(26, 22, 20, 0.03), 0 1px 2px rgba(26, 22, 20, 0.04)',
    [DARK]: '0 2px 8px rgba(0, 0, 0, 0.35)',
  },
  elev2: {
    default: '0 4px 20px rgba(26, 22, 20, 0.05), 0 1px 3px rgba(26, 22, 20, 0.04)',
    [DARK]: '0 8px 24px rgba(0, 0, 0, 0.40)',
  },
  elev3: {
    default: '0 12px 32px -8px rgba(26, 22, 20, 0.12)',
    [DARK]: '0 14px 36px -8px rgba(0, 0, 0, 0.50)',
  },
  elev4: {
    default: '0 24px 60px -15px rgba(26, 22, 20, 0.22)',
    [DARK]: '0 24px 60px -15px rgba(0, 0, 0, 0.60)',
  },
});
```

---

### 6.4 `src/tokens/motion.stylex.ts`, `shape.stylex.ts` y `layout.stylex.ts`

```ts
// motion.stylex.ts
export const durations = stylex.defineVars({
  instant: '0ms',
  fast: '140ms',
  base: '240ms',
  slow: '380ms',
  slower: '600ms',
});

export const easings = stylex.defineVars({
  standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
  decelerate: 'cubic-bezier(0.16, 1, 0.3, 1)',
  accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
});
```

```ts
// shape.stylex.ts
export const shape = stylex.defineVars({
  radius0: '0px',
  radiusSm: '5px',
  radiusMd: '8px',
  radiusLg: '12px',
  radiusXl: '16px',
  radiusFull: '9999px',
});
```

```ts
// layout.stylex.ts
export const layout = stylex.defineVars({
  containerMaxWidth: '1360px', // Alineado al rail editorial de floogic-web
  gridGutter: '24px',
});
```

---

## 7. Prescripciones por Componente Clave (`@floogic/ui`)

Una vez regenerados los tokens, revisar estos 7 componentes núcleo para garantizar que el resultado se sienta 100% Floogic (y no simplemente "Practical UI recolorado"):

1. **`Button` & `IconButton`**
   - **Primary (default)**: Fondo `colors.fillStrong` (`#1A1614` en light, `#FAF9F5` en dark) con texto `colors.textInverseStrong` (`#FAF9F5` en light, `#161412` en dark), hover a `#000000` (light) / `#FFFFFF` (dark). *No usar bermellón como fondo completo del botón primario por defecto.*
   - **Signature `Button.Icon` Badge (obligatorio en `variant="primary"` cuando `!iconOnly`)**: En `floogic-web`, cuando un botón primario lleva icono (`<Button.Icon>`), el icono **NO va suelto sobre el fondo del botón**: vive dentro de un micro-badge cuadrado redondeado con fondo distinto al del botón:
     - **Contexto**: Añadir `variant` e `iconOnly` a `ButtonContextValue` para que `Button.Icon` conozca el contexto del botón padre.
     - **Dimensiones del badge**: `small` → `20px × 20px`, `medium` → `24px × 24px`, `large` → `28px × 28px`, `borderRadius: shape.radiusSm` (`5px`), `display: 'inline-flex'`, `alignItems: 'center'`, `justifyContent: 'center'`, `flexShrink: 0`.
     - **Color del badge en `variant="primary"` (`!iconOnly`)**:
       - `tone="brand"` o `tone="neutral"` o `tone="inverse"`: `backgroundColor: colors.accent` (`#FF4D1C` light / `#FF5D32` dark), `color: '#FFFFFF'`.
       - `tone="destructive"`: `backgroundColor: 'rgba(255, 255, 255, 0.16)'`, `color: '#FFFFFF'`.
     - **En `variant="secondary"` / `variant="tertiary"` o `iconOnly={true}`**: `Button.Icon` va limpio (`backgroundColor: 'transparent'`, heredando `color: 'currentColor'`).
     - **Padding y gap del botón**: `gap: '10px'`, `borderRadius: shape.radiusMd` (`8px`), altura mínima táctil `40px`–`46px`, `fontWeight: 500`. Cuando lleva `Button.Icon` a la izquierda en `primary`, el padding izquierdo es más ajustado (`paddingInlineStart: '10px'`, `paddingInlineEnd: '20px'`) para que el cuadrado `#FF4D1C` encaje ópticamente con el borde redondeado del botón.
   - **Secondary**: Fondo `colors.backgroundRaised` (`#FFFFFF` en light, `#1D1A17` en dark) + borde `1px solid colors.strokeWeak`, hover a `colors.fillHover` (o inversión a `colors.fillStrong`).

2. **`Typography`**
   - Variantes `displayLg` / `displayMd` / `displaySm` (y opcionalmente `h1` editorial): `fonts.serif` (`Newsreader`), `fontWeight: 400`, `fontStyle: 'normal'`, `letterSpacing: -0.022em`.
   - Variantes `h2`–`h6` de producto: `fonts.sans` (`Geist`), `fontWeight: 500`–`600`, `fontStyle: 'normal'`.
   - Variantes `caption` / `eyebrow` / `telemetry`: `fonts.mono` (`Geist Mono`), `fontVariantNumeric: 'tabular-nums'`.

3. **`Card`**
   - **Geometría editorial (alineada con `floogic-web`)**: `borderRadius: shape.radiusXl` (`16px`; `24px` para variantes de bandeja/comparativa), `border: 1px solid colors.strokeWeak` siempre visible (incluyendo en `reactive={true}` — nunca `borderStyle: 'none'`), `Card.Content` con `padding: 24px` (`spacing.space6`) y `gap: 10px`.
   - **Eliminar el velo `::after` gris en hover**: En `floogic-web`, las cards interactivas **NO** pintan un overlay translúcido `::after` en hover/active. En hover (`as="a"`, `as="button"`, `onClick` o `reactive`):
     - Refuerzan el borde (`borderColor: colors.strokeStrong`, o en acento sutil) y elevan suavemente la sombra (`elevation.elev1` → `elevation.elev2`), con `transform: translateY(-2px)` solo si `reactive={true}`.
     - Si contiene `Card.Media`, aplicar transición suave de escala a la imagen (`scale(1.03)` con `easings.standard`) dentro de `overflow: hidden`.
   - **Variantes de superficie (`surface?: 'raised' | 'sunken' | 'inverse'`, default `'raised'`)**:
     - `raised` (default): `backgroundColor: colors.backgroundRaised` (`#FFFFFF` light / `#1D1A17` dark), `border: 1px solid colors.strokeWeak`, sombra sutil `elevation.elev1`.
     - `sunken` (bandeja / Soft Stone de `ServicesSection` y `RoiAndRoadmapSection`): `backgroundColor: colors.backgroundSunken` (`#F0EFEA` light / `#141210` dark), `border: 1px solid colors.strokeWeak`, sin sombra, ideal para agrupar ítems elevados o acordeones.
     - `inverse` (Warm Espresso contrast card): `backgroundColor: '#161412'`, `color: '#FAF9F5'`, `border: 1px solid rgba(255, 255, 255, 0.08)`, `elevation.elev3`.
   - **Subcomponentes internos**:
     - `Card.Icon`: Contenedor compacto cálido (`36px × 36px`, `borderRadius: shape.radiusMd`, `backgroundColor: colors.backgroundSunken`, `color: colors.textStrong`) — nunca tinta azulada/fría.
     - `Card.Heading`: `fonts.sans`, `18px`, `fontWeight: 600`, `letterSpacing: -0.015em`, `lineHeight: 1.25`, `color: colors.textStrong`.
     - `Card.Description`: `fonts.sans`, `14px`–`15px`, `color: colors.textWeak`, `lineHeight: 1.6`.
     - `Card.Footer`: `borderTop: 1px solid colors.strokeWeak`, `paddingTop: 14px`, `marginTop: 12px`, `gap: 12px`.

4. **`Badge`, `BadgeDot` & `BadgeCount`**
   - Tipografía `fonts.mono`, `11px`–`12px`, `fontWeight: 500`, `shape.radiusSm` (`5px`) o `radiusFull`.
   - Variantes semánticas alineadas: `neutral` (`#F0EFEA` / `#68635E`), `inverse` (`#1A1614` / `#FAF9F5`), `success` (Sage `#E4EAE0` / `#3E5E36` + dot `#8FA882`), `warning` (Sand `#F2E4D7` / `#9A581B`), `brand` (Vermilion tint).

5. **Contrato Unificado de Formularios (`TextInput`, `TextArea`, `Select`, `DatePicker`, `RadioGroup`, `CheckboxGroup`, `Switch`, `Slider`)**
   - **Contrato visual compartido para campos de texto y triggers (`TextInput.Field`, `TextArea.Field`, `Select.Trigger`, `DatePicker.Trigger`)**:
     - **Regla anti-doble-borde (crítica)**: Solo **un único elemento** lleva `border` (`<input>`, `<textarea>` o `<button>`). El `fieldWrapper` debe tener `border: 'none'`, `outline: 'none'`, `boxShadow: 'none'`.
     - **Superficie**: `backgroundColor: colors.backgroundField` (`#FFFFFF` en light / `#141210` en dark).
     - **Geometría**: `borderRadius: shape.radiusLg` (`12px`), `border: 1px solid colors.strokeWeak`, `padding: '12px 16px'`, `fontSize: '15px'`, `lineHeight: 1.5`, `minHeight: '46px'` en campos de una línea.
     - **`TextArea.Field`**: Misma geometría y estados exactos que `TextInput.Field`, con `minHeight: '104px'`, `resize: 'vertical'`, `lineHeight: 1.55`.
     - **Estado `:hover`**: Cambiar **únicamente** `borderColor` a `colors.strokeStrong`. Prohibido cambiar `backgroundColor` a `fillHover` o añadir `outline`/`boxShadow`.
     - **Estado `:focus` / `:focus-visible`**: Un único borde limpio sin doble línea: `borderColor: colors.focus` (`#FF4D1C` / `#FF5D32`), `outline: 'none'`, `boxShadow: '0 0 0 3px rgba(255, 77, 28, 0.14)'`.
     - **Estado `invalid`**: `borderColor: colors.strokeErrorStrong` (`#B91C1C` / `#F87171`), mantener el fondo limpio (`colors.backgroundField`, sin teñir toda la caja de rosa/rojo intenso) y foco con `boxShadow: '0 0 0 3px rgba(185, 28, 28, 0.14)'`.
     - **Chrome de campo (`Label`, `Hint`, `Error`)**: `Label` en `13px` `fontWeight: 500` con asterisco requerido `*` en `colors.accent` (`#FF4D1C` / `#FF5D32`, nunca rojo error); `Hint` en `12px` `colors.textWeak`; `Error` en `12px` `fontWeight: 500` `colors.textError`.
   - **`RadioGroup` (estilo Selectable Tile de `ContactSection.astro`)**:
     - Soportar `variant?: 'card' | 'plain'` con **`'card'` como valor por defecto** para igualar `floogic-web`:
       - Cada `RadioGroup.Item` envuelve control + label en una tarjeta clicable (`borderRadius: shape.radiusLg` / `12px`, `padding: '10px 14px'`, `gap: '10px'`, `border: 1px solid colors.strokeWeak`, `backgroundColor: colors.backgroundField`, `cursor: 'pointer'`).
       - `:hover`: `borderColor: colors.strokeStrong` (sin tinte gris de fondo).
       - Seleccionado (`checked`): borde destacado (`rgba(255, 77, 28, 0.55)` light / `rgba(255, 93, 50, 0.55)` dark) + tinte cálido imperceptible (`rgba(255, 77, 28, 0.04)` light / `rgba(255, 93, 50, 0.07)` dark).
       - Círculo de radio (`14px × 14px`, estilo nativo Chrome `accent-[#FF4D1C]` de `ContactSection.astro` — **aro hueco + punto central**, nunca donut naranja relleno con agujero blanco):
         - Base: `width: '14px'`, `height: '14px'`, `minWidth: '14px'`, `minHeight: '14px'`, `flexShrink: 0`, `boxSizing: 'border-box'`, `borderRadius: '9999px'`, `backgroundColor: 'transparent'`, `border: 1.5px solid colors.strokeStrong`.
         - Marcado (`checked`): mantiene `backgroundColor: 'transparent'`, cambia `borderColor: colors.accent` (`#FF4D1C` light / `#FF5D32` dark) y renderiza el indicador interior (`6px × 6px`, `borderRadius: '9999px'`, `backgroundColor: colors.accent`).
         - Inválido marcado: mantiene `backgroundColor: 'transparent'`, `borderColor: colors.strokeErrorStrong` y punto interior en `colors.strokeErrorStrong`.
     - `variant="plain"` conserva el listado compacto sin contenedor exterior.
   - **`CheckboxGroup`**:
     - Soportar `variant?: 'plain' | 'card'` (default `'plain'` para consentimientos inline como en `ContactSection.astro`, y `'card'` con el mismo estilo de tile que `RadioGroup`).
     - Caja `16px × 16px`, `borderRadius: shape.radiusSm` (`5px`), fondo `colors.backgroundField`, borde `1.5px solid colors.strokeStrong`; marcado en `colors.accent` (`#FF4D1C` / `#FF5D32`) con check blanco.
   - **`Select` & `DatePicker` (Popovers)**:
     - Trigger idéntico a `TextInput.Field` (`minHeight: 46px`, `radiusLg`, `backgroundField`, hover solo borde, foco sin doble línea).
     - Popover (`Select.Content` / calendario): `backgroundColor: colors.backgroundOverlay` (`#FFFFFF` / `#25211D`), `border: 1px solid colors.strokeWeak`, `borderRadius: shape.radiusLg` (`12px`), `elevation.elev3`, ítems con `borderRadius: shape.radiusMd` (`8px`) e indicador activo en `colors.accent`.
   - **`Switch` & `Slider`**:
     - `Switch`: Track apagado `#E5E3DC` (light) / `#2A2521` (dark); encendido `colors.accent` (`#FF4D1C` / `#FF5D32`); thumb `#FFFFFF` / `#FAF9F5`.
     - `Slider`: Track fino de `4px` (`rgba(26,22,20,0.10)` / `rgba(255,255,255,0.12)`), rango activo en `colors.accent` (`#FF4D1C` / `#FF5D32`), thumb circular `18px` en `#FFFFFF` con borde `2px solid #1A1614` (light) / `#FAF9F5` (dark).

6. **`Tabs` & `Accordion`**
   - **Tabs**: Subrayado activo de `2px` en `colors.accent` (`#FF4D1C` / `#FF5D32`), transición con `easings.standard` (`240ms`), label activo en `colors.textStrong` e inactivo en `colors.textWeak`.
   - **Accordion**: Ítems blancos/raised (`#FFFFFF` / `#1D1A17`) con borde `colors.strokeWeak` y radio `12px`, opcionalmente agrupables en contenedor `backgroundSunken` (`#F0EFEA`), indicador `+` / `−` en `fonts.mono`.

7. **`Modal`, `Drawer`, `Popover`, `Toast`**
   - Superficie `colors.backgroundOverlay` (`#FFFFFF` / `#25211D`), borde `1px solid colors.strokeWeak`, sombra `elevation.elev3`/`elev4`.
   - Scrim de fondo tintado en espresso (`rgba(18, 16, 14, 0.55)` en claro, `rgba(10, 9, 8, 0.72)` en oscuro) con `backdrop-filter: blur(4px)`.

---

## 8. Do's & Don'ts (Anti-Patterns)

| Hacer (Do) | Evitar (Don't) |
| :--- | :--- |
| Usar `#FAF9F5` como canvas base en claro y `#161412` en oscuro. | Usar `#FFFFFF` como fondo general de página o `#000000` / `#0F172A` en dark mode. |
| Usar `#1A1614` (claro) / `#FAF9F5` (oscuro) para botones primarios. | Pintar todos los botones primarios, headers o sidebars en `#FF4D1C`. |
| Mantener `Newsreader` en peso `400` y estilo `normal` (*roman-only*). | Aplicar cursivas (`italic`) o negritas pesadas (`700`) en titulares serif. |
| Usar `Geist Mono` + `tabular-nums` para KPIs, etiquetas de estado e índices. | Usar fuentes sans proporcionales para tablas numéricas o badges de telemetría. |
| Separar errores (`#B91C1C` / `#F87171`) del bermellón de marca (`#FF4D1C`). | Reutilizar `#FF4D1C` para validaciones de error o botones destructivos. |
| Apoyarse en bordes cálidos de `1px` y contraste tonal entre superficies. | Abusar de sombras negras intensas (`rgba(0,0,0,0.25)`) sobre fondos claros. |
| Cargar `Newsreader`, `Geist` y `Geist Mono` en el root layout de cada app consumidora. | Dejar `Source Serif 4` / `Source Sans 3` o caer en `Inter` / `Arial`. |

---

## 9. Checklist de Migración en `floogic-ui`

1. Copiar este `DESIGN.md` a la raíz de `/Users/adriamartiblasco/Developer/floogic/floogic-ui/DESIGN.md`.
2. Actualizar `src/tokens/generate-colors.mjs` con las primitivas y superficies de la Sección 6.1 y ejecutarlo para regenerar `src/tokens/colors.stylex.ts`.
3. Actualizar `src/tokens/typography.stylex.ts`, `elevation.stylex.ts`, `motion.stylex.ts`, `shape.stylex.ts` y `layout.stylex.ts` (Secciones 6.2–6.4).
4. Revisar y ajustar los 7 componentes núcleo listados en la Sección 7 (especialmente `Button` primary → `fillStrong`, `Typography` serif roman-only, `Tabs` indicator → `accent`, `TextInput` dark surface → `backgroundSunken`).
5. Actualizar las fuentes cargadas en el showcase (`apps/floogic-ui`) y en `.ai/floogic-ui/llm.txt` / `llms-full.txt` para reflejar los nuevos defaults.
6. Comparar visualmente lado a lado `apps/floogic-ui` (puerto `3003`, modo claro y oscuro) contra `apps/floogic-web` (puerto `3006`).
7. Publicar nueva versión de `@floogic/ui` (ej. `0.3.0` o `1.0.0` al ser cambio visual breaking de marca) y actualizar la dependencia en `floogic-hub`.
