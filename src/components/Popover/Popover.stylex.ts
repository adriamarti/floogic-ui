import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { elevation } from '../../tokens/elevation.stylex';
import { borders } from '../../tokens/borders.stylex';
import { shape } from '../../tokens/shape.stylex';
import { durations, easings } from '../../tokens/motion.stylex';
import { spacing } from '../../tokens/spacing.stylex';

const slideUpAndFade = stylex.keyframes({
  from: { opacity: 0, transform: 'translateY(4px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
});
const slideRightAndFade = stylex.keyframes({
  from: { opacity: 0, transform: 'translateX(-4px)' },
  to: { opacity: 1, transform: 'translateX(0)' },
});
const slideDownAndFade = stylex.keyframes({
  from: { opacity: 0, transform: 'translateY(-4px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
});
const slideLeftAndFade = stylex.keyframes({
  from: { opacity: 0, transform: 'translateX(4px)' },
  to: { opacity: 1, transform: 'translateX(0)' },
});

const fadeOnly = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

export const styles = stylex.create({
  content: {
    boxSizing: 'border-box',
    backgroundColor: colors.backgroundOverlay,
    borderRadius: shape.radiusLg,
    paddingTop: spacing.space3,
    paddingBottom: spacing.space3,
    paddingLeft: spacing.space3,
    paddingRight: spacing.space3,
    boxShadow: elevation.elev3,
    borderStyle: 'solid',
    borderWidth: borders.hairline,
    borderColor: colors.strokeWeak,
    zIndex: 50,
    animationDuration: {
      default: durations.base,
      '@media (prefers-reduced-motion: reduce)': durations.fast,
    },
    animationTimingFunction: easings.standard,
    willChange: 'transform, opacity',
  },
  sideTop: {
    animationName: {
      default: slideUpAndFade,
      '@media (prefers-reduced-motion: reduce)': fadeOnly,
    },
  },
  sideRight: {
    animationName: {
      default: slideRightAndFade,
      '@media (prefers-reduced-motion: reduce)': fadeOnly,
    },
  },
  sideBottom: {
    animationName: {
      default: slideDownAndFade,
      '@media (prefers-reduced-motion: reduce)': fadeOnly,
    },
  },
  sideLeft: {
    animationName: {
      default: slideLeftAndFade,
      '@media (prefers-reduced-motion: reduce)': fadeOnly,
    },
  }
});
