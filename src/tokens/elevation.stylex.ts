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
