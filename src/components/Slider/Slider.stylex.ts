import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { fonts, fontSizes, fontWeights, lineHeights } from '../../tokens/typography.stylex';
import { borders } from '../../tokens/borders.stylex';
import { shape } from '../../tokens/shape.stylex';
import { elevation } from '../../tokens/elevation.stylex';
import { durations, easings } from '../../tokens/motion.stylex';

export const styles = stylex.create({
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space1,
    width: '100%',
  },

  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.space2,
  },

  label: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.captionLg,
    lineHeight: lineHeights.captionLg,
    fontWeight: fontWeights.medium,
    color: colors.textStrong,
  },

  value: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.captionMd,
    lineHeight: lineHeights.captionMd,
    fontWeight: fontWeights.regular,
    fontVariantNumeric: 'tabular-nums',
    color: colors.textWeak,
  },

  root: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    userSelect: 'none',
    touchAction: 'none',
    width: '100%',
    height: spacing.space5,
  },

  track: {
    backgroundColor: colors.strokeWeak,
    position: 'relative',
    flexGrow: 1,
    borderRadius: shape.radiusFull,
    height: spacing.space1,
    overflow: 'hidden',
  },

  range: {
    position: 'absolute',
    backgroundColor: colors.accent,
    borderRadius: shape.radiusFull,
    height: '100%',
  },

  thumb: {
    boxSizing: 'border-box',
    display: 'block',
    width: '18px',
    height: '18px',
    backgroundColor: '#FFFFFF',
    boxShadow: elevation.elev1,
    borderWidth: borders.medium,
    borderStyle: 'solid',
    borderColor: colors.textStrong,
    borderRadius: shape.radiusFull,
    transitionProperty: 'box-shadow, transform',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
    outline: 'none',
    cursor: 'grab',

    ':hover': {
      boxShadow: elevation.elev2,
    },

    ':active': {
      cursor: 'grabbing',
    },

    ':focus-visible': {
      outlineWidth: borders.medium,
      outlineStyle: 'solid',
      outlineColor: colors.focus,
      outlineOffset: spacing.space05,
    },
  },

  disabled: {
    opacity: 0.5,
    pointerEvents: 'none',
  },
});
