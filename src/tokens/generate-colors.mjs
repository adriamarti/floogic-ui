import fs from 'fs';

// Primitivas Warm Alabaster + Warm Espresso + Vermilion + Sage + Warm Amber + Deep Crimson + Slate Petrol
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
  0:    '#FFFFFF', // backgroundRaised / backgroundOverlay / backgroundInput (light)
  25:   '#FAF9F5', // backgroundBase (light) — Warm Alabaster
  50:   '#F0EFEA', // backgroundSunken / backgroundAlternate (light) — Warm Stone
  100:  '#E5E3DC', // stoneDeep (light)
  800:  '#25211D', // backgroundOverlay (dark) — Espresso Elevated
  850:  '#1D1A17', // backgroundRaised / backgroundAlternate (dark) — Espresso Card
  900:  '#161412', // backgroundBase (dark) / backgroundInverse (light) — Espresso Base
  1000: '#141210', // backgroundSunken / backgroundInput (dark) — Espresso Deep
};

const ACCENT_LIGHT = '#FF4D1C';
const ACCENT_DARK = '#FF5D32';
const INK_LIGHT = '#1A1614';
const ALABASTER_DARK = '#FAF9F5';
const YELLOW_WARM = '#FFC72E';

const pillL = { pbg: '#FAF9F5', pfg: '#1A1614', pbd: 'rgba(26, 22, 20, 0.10)' };
const pillD = { pbg: '#161412', pfg: 'rgba(250, 249, 245, 0.96)', pbd: 'rgba(250, 249, 245, 0.12)' };

const R = (fam, mode, step, pillMode) => ({
  ref: `${fam}.${mode}.${step}`,
  val: P[fam][mode === 'dark' ? 'd' : 'l'][step],
  ...(((pillMode || mode) === 'dark') ? pillD : pillL),
});
const Rc = (ref, val, colMode) => ({ ref, val, ...(colMode === 'dark' ? pillD : pillL) });
const Rs = (colMode, step) => ({ ref: `grey.solid.${step}`, val: Ps[step], ...(colMode === 'dark' ? pillD : pillL) });
const T = (name, usage, l, d) => ({ name, usage, l, d });

const elements = [
  ...[
    T('text.strong', 'Texto principal: titulares, cuerpo y form labels, para que sea prominente y legible.', R('grey', 'light', 1000), R('grey', 'dark', 1000)),
    T('text.weak', 'Texto secundario, para hacerlo menos prominente.', R('grey', 'light', 700), R('grey', 'dark', 700)),
    T('text.brand', 'Enlaces de texto para indicar que son interactivos.', R('brand', 'light', 1000), R('brand', 'dark', 1000)),
    T('text.disabled', 'Texto en elementos con estado deshabilitado, como botones inactivos.', R('grey', 'light', 100), R('grey', 'dark', 100)),
    T('text.error', 'Texto de mensaje negativo, como un error que requiere atención urgente.', R('red', 'light', 1000), R('red', 'dark', 1000)),
    T('text.warning', 'Texto que advierte de precaución; tomar la acción podría ser arriesgado.', R('amber', 'light', 1000), R('amber', 'dark', 1000)),
    T('text.success', 'Texto de mensaje positivo o acción completada con éxito.', R('green', 'light', 1000), R('green', 'dark', 1000)),
    T('text.information', 'Texto que transmite información neutral en un badge o alerta.', R('teal', 'light', 1000), R('teal', 'dark', 1000)),
    T('text.inverse.strong', 'Texto principal sobre fondos de alto contraste.', R('grey', 'dark', 1000), R('grey', 'light', 1000)),
    T('text.inverse.weak', 'Texto secundario sobre fondos de alto contraste.', R('grey', 'dark', 700), R('grey', 'light', 700)),
    T('text.inverse.disabled', 'Texto deshabilitado sobre fondos de alto contraste.', R('grey', 'dark', 100), R('grey', 'light', 100)),
  ],
  ...[
    T('icon.neutral', 'Color de icono por defecto, cuando acompaña a text.strong.', R('grey', 'light', 500), R('grey', 'dark', 500)),
    T('icon.brand', 'Iconos en elementos interactivos, como botones, que transmiten la personalidad de marca.', R('brand', 'light', 800), R('brand', 'dark', 800)),
    T('icon.disabled', 'Iconos en elementos con estado deshabilitado.', R('grey', 'light', 100), R('grey', 'dark', 100)),
    T('icon.error', 'Iconos que indican un mensaje negativo, como un error que requiere atención.', R('red', 'light', 800), R('red', 'dark', 800)),
    T('icon.warning', 'Iconos en elementos que advierten precaución.', R('amber', 'light', 800), R('amber', 'dark', 800)),
    T('icon.success', 'Iconos en elementos que indican un mensaje positivo, como alertas de éxito.', R('green', 'light', 800), R('green', 'dark', 800)),
    T('icon.information', 'Iconos en elementos que transmiten información neutral, como un badge o alerta.', R('teal', 'light', 800), R('teal', 'dark', 800)),
    T('icon.inverse', 'Iconos sobre fondos de alto contraste.', R('grey', 'dark', 500), R('grey', 'light', 500)),
    T('icon.inverse.strong', 'Iconos de alto contraste sobre fondos de alto contraste.', R('grey', 'dark', 1000), R('grey', 'light', 1000)),
    T('icon.inverse.disabled', 'Iconos deshabilitados sobre fondos de alto contraste.', R('grey', 'dark', 100), R('grey', 'light', 100)),
  ],
  ...[
    T('stroke.strong', 'Bordes no decorativos de elementos como campos de formulario.', R('grey', 'light', 500), R('grey', 'dark', 500)),
    T('stroke.weak', 'Bordes decorativos, como líneas divisorias, no críticos para identificar elementos.', R('grey', 'light', 100), R('grey', 'dark', 100)),
    T('stroke.selected', 'Bordes de elementos seleccionados.', Rc('ink.light', INK_LIGHT, 'light'), Rc('alabaster.dark', ALABASTER_DARK, 'dark')),
    T('stroke.focus', 'Anillo de foco de elementos en estado de foco.', Rc('accent.light', ACCENT_LIGHT, 'light'), Rc('accent.dark', ACCENT_DARK, 'dark')),
    T('stroke.disabled', 'Bordes de elementos en estado deshabilitado, como botones inactivos.', R('grey', 'light', 100), R('grey', 'dark', 100)),
    T('stroke.brand.strong', 'Bordes de elementos interactivos como botones.', R('brand', 'light', 800), R('brand', 'dark', 800)),
    T('stroke.brand.weak', 'Bordes decorativos de elementos interactivos.', R('brand', 'light', 200), R('brand', 'dark', 200)),
    T('stroke.error.strong', 'Bordes en botones destructivos y campos inválidos.', R('red', 'light', 800), R('red', 'dark', 800)),
    T('stroke.error.weak', 'Bordes decorativos en mensajes urgentes o negativos, como alertas de error.', R('red', 'light', 200), R('red', 'dark', 200)),
    T('stroke.warning.strong', 'Bordes en elementos que advierten precaución.', R('amber', 'light', 800), R('amber', 'dark', 800)),
    T('stroke.warning.weak', 'Bordes decorativos en elementos de precaución, como alertas de aviso.', R('amber', 'light', 200), R('amber', 'dark', 200)),
    T('stroke.success.strong', 'Bordes en elementos que indican un mensaje positivo, como alertas de éxito.', R('green', 'light', 800), R('green', 'dark', 800)),
    T('stroke.success.weak', 'Bordes decorativos en mensajes positivos, como alertas de éxito.', R('green', 'light', 200), R('green', 'dark', 200)),
    T('stroke.information.strong', 'Bordes en elementos que transmiten información neutral, como un badge o alerta.', R('teal', 'light', 800), R('teal', 'dark', 800)),
    T('stroke.information.weak', 'Bordes decorativos en elementos con información neutral, como un badge o alerta.', R('teal', 'light', 200), R('teal', 'dark', 200)),
    T('stroke.inverse.strong', 'Bordes no decorativos sobre fondos de alto contraste.', R('grey', 'dark', 500), R('grey', 'light', 500)),
    T('stroke.inverse.weak', 'Bordes decorativos sobre fondos de alto contraste.', R('grey', 'dark', 100), R('grey', 'light', 100)),
    T('stroke.inverse.disabled', 'Bordes de elementos deshabilitados sobre fondos de alto contraste.', R('grey', 'dark', 100), R('grey', 'light', 100)),
  ],
  ...[
    T('fill.strong', 'Fill neutral de alto contraste para componentes de primer plano, como botones primarios.', R('grey', 'light', 1000), R('grey', 'dark', 1000)),
    T('fill.weak', 'Fill neutral de bajo contraste, como badges.', R('grey', 'light', 50), R('grey', 'dark', 50)),
    T('fill.weaker', 'Fill neutral para componentes grandes, para que no sean demasiado prominentes.', R('grey', 'light', 25), R('grey', 'dark', 25)),
    T('fill.hover', 'Fill para elementos interactivos en estado hover.', R('grey', 'light', 50), R('grey', 'dark', 50)),
    T('fill.press', 'Fill para elementos interactivos en estado press.', R('grey', 'light', 100), R('grey', 'dark', 100)),
    T('fill.selected', 'Fill para elementos interactivos en estado seleccionado.', Rc('ink.light', INK_LIGHT, 'light'), Rc('alabaster.dark', ALABASTER_DARK, 'dark')),
    T('fill.disabled', 'Fill para elementos interactivos en estado deshabilitado.', R('grey', 'light', 100), R('grey', 'dark', 100)),
    T('fill.overlay', 'Fill para scrims tintados en espresso tras diálogos modales y drawers.', Rc('scrim.light', 'rgba(18, 16, 14, 0.55)', 'light'), Rc('scrim.dark', 'rgba(10, 9, 8, 0.72)', 'dark')),
    T('fill.brand.strong', 'Fill de alto contraste de marca (Vermilion accesible) para CTAs explícitos.', R('brand', 'light', 1000), R('brand', 'dark', 1000)),
    T('fill.brand.weak', 'Fill de bajo contraste de marca para elementos como badges.', R('brand', 'light', 50), R('brand', 'dark', 50)),
    T('fill.error.strong', 'Fill de alto contraste para elementos destructivos (Deep Crimson).', R('red', 'light', 1000), R('red', 'dark', 1000)),
    T('fill.error.weak', 'Fill de bajo contraste para mensajes negativos, como alertas de error y badges.', R('red', 'light', 50), R('red', 'dark', 50)),
    T('fill.warning.strong', 'Fill de alto contraste para elementos que advierten precaución (Warm Amber).', R('amber', 'light', 1000), R('amber', 'dark', 1000)),
    T('fill.warning.weak', 'Fill de bajo contraste para avisos (Sand surface), como alertas y badges.', R('amber', 'light', 50), R('amber', 'dark', 50)),
    T('fill.success.strong', 'Fill de alto contraste para elementos que indican un mensaje positivo (Sage).', R('green', 'light', 1000), R('green', 'dark', 1000)),
    T('fill.success.weak', 'Fill de bajo contraste para mensajes positivos (Sage surface), como alertas y badges.', R('green', 'light', 50), R('green', 'dark', 50)),
    T('fill.information.strong', 'Fill de alto contraste para información neutral (Slate Petrol).', R('teal', 'light', 1000), R('teal', 'dark', 1000)),
    T('fill.information.weak', 'Fill de bajo contraste para información neutral, como un badge o alerta.', R('teal', 'light', 50), R('teal', 'dark', 50)),
    T('fill.inverse.strong', 'Fill neutral de alto contraste para componentes sobre fondos de alto contraste.', Rc('grey.solid.25', Ps[25], 'dark'), Rc('grey.solid.900', Ps[900], 'light')),
    T('fill.inverse.weak', 'Fill neutral de bajo contraste para componentes sobre fondos de alto contraste.', R('grey', 'dark', 50), R('grey', 'light', 50)),
    T('fill.inverse.hover', 'Fill para elementos interactivos sobre fondos de alto contraste en estado hover.', R('grey', 'dark', 50), R('grey', 'light', 50)),
    T('fill.inverse.press', 'Fill para elementos interactivos sobre fondos de alto contraste en estado press.', R('grey', 'dark', 100), R('grey', 'light', 100)),
    T('fill.inverse.disabled', 'Fill para elementos interactivos sobre fondos de alto contraste en estado deshabilitado.', R('grey', 'dark', 100), R('grey', 'light', 100)),
    T('fill.white', 'Fill que permanece blanco en modo claro y oscuro.', Rc('grey.solid.0', Ps[0], 'light'), Rc('grey.solid.0', Ps[0], 'dark')),
    T('fill.yellow', 'Fill que permanece amarillo cálido en modo claro y oscuro.', Rc('yellow.solid.1000', YELLOW_WARM, 'light'), Rc('yellow.solid.1000', YELLOW_WARM, 'dark')),
  ],
  ...[
    T('background.base', 'Lienzo base de la aplicación (Warm Alabaster / Espresso Base).', Rs('light', 25), Rs('dark', 900)),
    T('background.raised', 'Superficie elevada sobre la base para cards y paneles.', Rs('light', 0), Rs('dark', 850)),
    T('background.overlay', 'Superficie flotante para modales, popovers, dropdowns y drawers.', Rs('light', 0), Rs('dark', 800)),
    T('background.sunken', 'Superficie hundida para bandejas, wells e inputs en modo oscuro.', Rs('light', 50), Rs('dark', 1000)),
    T('background.field', 'Superficie de campos de formulario y controles (#FFFFFF en claro, #141210 hundido en oscuro).', Rs('light', 0), Rs('dark', 1000)),
    T('background.alternate', 'Superficie alterna para bandas, cabeceras de tabla y sidebars suaves.', Rs('light', 50), Rs('dark', 850)),
    T('background.input', 'Superficie de controles e inputs (#FFFFFF en claro, #141210 hundido en oscuro).', Rs('light', 0), Rs('dark', 1000)),
    T('background.brand', 'Fondo de alto contraste que transmite la personalidad de marca.', R('brand', 'light', 1000), R('brand', 'dark', 1000)),
    T('background.inverse', 'Fondo de alto contraste inverso para bloques destacados.', Rs('light', 900), Rs('dark', 25)),
  ],
];

// Generar el contenido del archivo
let stylexContent = `import * as stylex from '@stylexjs/stylex';\n\n`;
stylexContent += `// Mapeo semántico generado automáticamente (Floogic Design System — DESIGN.md) con soporte nativo para media queries del sistema\n`;
stylexContent += `export const colors = stylex.defineVars({\n`;

elements.forEach(el => {
  const camelCaseName = el.name.split('.').map((part, index) => {
    if (index === 0) return part;
    return part.charAt(0).toUpperCase() + part.slice(1);
  }).join('');

  stylexContent += `  ${camelCaseName}: {\n`;
  stylexContent += `    default: '${el.l.val}',\n`;
  stylexContent += `    '@media (prefers-color-scheme: dark)': '${el.d.val}',\n`;
  stylexContent += `  },\n`;
});

stylexContent += `  accent: {\n`;
stylexContent += `    default: '${ACCENT_LIGHT}',\n`;
stylexContent += `    '@media (prefers-color-scheme: dark)': '${ACCENT_DARK}',\n`;
stylexContent += `  },\n`;
stylexContent += `  focus: {\n`;
stylexContent += `    default: '${ACCENT_LIGHT}',\n`;
stylexContent += `    '@media (prefers-color-scheme: dark)': '${ACCENT_DARK}',\n`;
stylexContent += `  },\n`;
stylexContent += `});\n\n`;

stylexContent += `export const darkTheme = stylex.createTheme(colors, {\n`;
elements.forEach(el => {
  const camelCaseName = el.name.split('.').map((part, index) => {
    if (index === 0) return part;
    return part.charAt(0).toUpperCase() + part.slice(1);
  }).join('');

  stylexContent += `  ${camelCaseName}: '${el.d.val}',\n`;
});
stylexContent += `  accent: '${ACCENT_DARK}',\n`;
stylexContent += `  focus: '${ACCENT_DARK}',\n`;
stylexContent += `});\n\n`;

stylexContent += `export const lightTheme = stylex.createTheme(colors, {\n`;
elements.forEach(el => {
  const camelCaseName = el.name.split('.').map((part, index) => {
    if (index === 0) return part;
    return part.charAt(0).toUpperCase() + part.slice(1);
  }).join('');

  stylexContent += `  ${camelCaseName}: '${el.l.val}',\n`;
});
stylexContent += `  accent: '${ACCENT_LIGHT}',\n`;
stylexContent += `  focus: '${ACCENT_LIGHT}',\n`;
stylexContent += `});\n`;

fs.writeFileSync('src/tokens/colors.stylex.ts', stylexContent);
console.log('colors.stylex.ts generated successfully with ' + elements.length + ' tokens.');
