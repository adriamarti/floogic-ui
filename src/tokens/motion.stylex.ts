import * as stylex from '@stylexjs/stylex';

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
