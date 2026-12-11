import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { borders } from '../../tokens/borders.stylex';
import { shape } from '../../tokens/shape.stylex';
import { fonts, fontSizes, fontWeights, lineHeights } from '../../tokens/typography.stylex';
import { durations, easings } from '../../tokens/motion.stylex';

export const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space1,
    width: '100%',
  },
  labelContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.space1,
  },
  label: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.captionLg,
    lineHeight: lineHeights.captionLg,
    fontWeight: fontWeights.medium,
    color: colors.textStrong,
  },
  requiredAsterisk: {
    color: colors.accent,
  },
  hint: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.captionMd,
    lineHeight: lineHeights.captionMd,
    fontWeight: fontWeights.regular,
    color: colors.textWeak,
  },
  errorContainer: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing.space1,
    color: colors.textError,
  },
  errorIcon: {
    flexShrink: 0,
    marginTop: spacing.space05,
  },
  errorText: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.captionMd,
    lineHeight: lineHeights.captionMd,
    fontWeight: fontWeights.medium,
    color: colors.textError,
  },
  fieldWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'flex-start',
    width: '100%',
    borderWidth: 0,
    borderStyle: 'none',
    outline: 'none',
    boxShadow: 'none',
  },
  field: {
    boxSizing: 'border-box',
    width: '100%',
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodyMd,
    lineHeight: '1.55',
    color: colors.textStrong,
    backgroundColor: colors.backgroundField,
    borderWidth: borders.hairline,
    borderStyle: 'solid',
    borderColor: {
      default: colors.strokeWeak,
      ':hover': colors.strokeStrong,
      ':focus': colors.focus,
      ':focus-visible': colors.focus,
    },
    borderRadius: shape.radiusLg,
    minHeight: '104px',
    paddingTop: spacing.space3,
    paddingBottom: spacing.space3,
    paddingLeft: spacing.space4,
    paddingRight: spacing.space4,
    outline: 'none',
    boxShadow: {
      default: 'none',
      ':hover': 'none',
      ':focus': '0 0 0 3px rgba(255, 77, 28, 0.14)',
      ':focus-visible': '0 0 0 3px rgba(255, 77, 28, 0.14)',
    },
    transitionProperty: 'border-color, box-shadow',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
    resize: 'vertical',
    '::placeholder': {
      color: colors.textWeak,
    },
  },
  fieldDisabled: {
    opacity: 0.5,
    pointerEvents: 'none',
    backgroundColor: colors.fillDisabled,
    borderColor: colors.strokeDisabled,
  },
  fieldInvalid: {
    borderColor: {
      default: colors.strokeErrorStrong,
      ':hover': colors.strokeErrorStrong,
      ':focus': colors.strokeErrorStrong,
      ':focus-visible': colors.strokeErrorStrong,
    },
    backgroundColor: colors.backgroundField,
    outline: 'none',
    boxShadow: {
      default: 'none',
      ':hover': 'none',
      ':focus': '0 0 0 3px rgba(185, 28, 28, 0.14)',
      ':focus-visible': '0 0 0 3px rgba(185, 28, 28, 0.14)',
    },
  },
});
