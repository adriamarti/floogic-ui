import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { shape } from '../../tokens/shape.stylex';
import { borders } from '../../tokens/borders.stylex';
import { elevation } from '../../tokens/elevation.stylex';
import { fonts, fontSizes, fontWeights, lineHeights } from '../../tokens/typography.stylex';
import { durations, easings } from '../../tokens/motion.stylex';

const DARK = '@media (prefers-color-scheme: dark)';

export const styles = stylex.create({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: spacing.space2,
  },
  track: {
    all: 'unset',
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    flexShrink: 0,
    cursor: 'pointer',
    borderWidth: 0,
    borderStyle: 'none',
    borderRadius: shape.radiusFull,
    transitionProperty: 'background-color',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
    boxSizing: 'border-box',
    padding: spacing.space05,
    width: spacing.space9,
    height: spacing.space5,
    backgroundColor: {
      default: '#E5E3DC',
      [DARK]: '#2A2521',
    },
    ':focus-visible': {
      outlineWidth: borders.medium,
      outlineStyle: 'solid',
      outlineColor: colors.focus,
      outlineOffset: spacing.space05,
    },
  },
  trackChecked: {
    backgroundColor: colors.accent,
  },
  trackDisabled: {
    opacity: 0.5,
    pointerEvents: 'none',
  },
  thumb: {
    display: 'block',
    boxSizing: 'border-box',
    width: spacing.space4,
    height: spacing.space4,
    backgroundColor: {
      default: '#FFFFFF',
      [DARK]: '#FAF9F5',
    },
    borderWidth: 0,
    borderStyle: 'none',
    borderRadius: shape.radiusFull,
    boxShadow: elevation.elev1,
    transform: 'translateX(0)',
    transitionProperty: 'transform, background-color',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
  },
  thumbChecked: {
    transform: 'translateX(16px)',
  },
  label: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.captionLg,
    lineHeight: lineHeights.captionLg,
    fontWeight: fontWeights.medium,
    color: colors.textStrong,
    userSelect: 'none',
    cursor: 'pointer',
  },
  requiredAsterisk: {
    color: colors.accent,
  },
  labelDisabled: {
    opacity: 0.5,
    pointerEvents: 'none',
  },
});
