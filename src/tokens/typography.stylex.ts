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
