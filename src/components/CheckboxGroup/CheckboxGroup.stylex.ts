import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { borders } from '../../tokens/borders.stylex';
import { shape } from '../../tokens/shape.stylex';
import { fonts, fontSizes, fontWeights, lineHeights } from '../../tokens/typography.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { durations, easings } from '../../tokens/motion.stylex';

const DARK = '@media (prefers-color-scheme: dark)';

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
  group: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space2,
  },
  itemsGroup: {
    display: 'flex',
    gap: spacing.space2,
  },
  layoutVertical: {
    flexDirection: 'column',
  },
  layoutHorizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.space3,
    rowGap: spacing.space2,
  },
  itemContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.space2,
  },
  itemCard: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    paddingTop: '10px',
    paddingBottom: '10px',
    paddingLeft: '14px',
    paddingRight: '14px',
    borderRadius: shape.radiusLg,
    borderWidth: borders.hairline,
    borderStyle: 'solid',
    borderColor: {
      default: colors.strokeWeak,
      ':hover': colors.strokeStrong,
    },
    backgroundColor: colors.backgroundField,
    cursor: 'pointer',
    transitionProperty: 'border-color, background-color',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
  },
  itemCardChecked: {
    borderColor: {
      default: 'rgba(255, 77, 28, 0.55)',
      ':hover': {
        default: 'rgba(255, 77, 28, 0.55)',
        [DARK]: 'rgba(255, 93, 50, 0.55)',
      },
      [DARK]: 'rgba(255, 93, 50, 0.55)',
    },
    backgroundColor: {
      default: 'rgba(255, 77, 28, 0.04)',
      [DARK]: 'rgba(255, 93, 50, 0.07)',
    },
  },
  itemCardInvalid: {
    borderColor: {
      default: colors.strokeErrorStrong,
      ':hover': colors.strokeErrorStrong,
    },
  },
  itemCardDisabled: {
    opacity: 0.5,
    pointerEvents: 'none',
    cursor: 'not-allowed',
  },
  checkboxRoot: {
    all: 'unset',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderRadius: shape.radiusSm,
    cursor: 'pointer',
    backgroundColor: colors.backgroundField,
    borderColor: colors.strokeStrong,
    transitionProperty: 'border-color, background-color',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
    ':focus-visible': {
      outlineWidth: borders.medium,
      outlineStyle: 'solid',
      outlineColor: colors.focus,
      outlineOffset: spacing.space05,
    },
  },
  checkboxControl: {
    width: spacing.space4,
    height: spacing.space4,
  },
  checkboxRootChecked: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkboxRootInvalid: {
    borderColor: colors.strokeErrorStrong,
    backgroundColor: colors.backgroundField,
  },
  checkboxRootDisabled: {
    opacity: 0.5,
    pointerEvents: 'none',
    backgroundColor: colors.fillDisabled,
    borderColor: colors.strokeDisabled,
  },
  indicator: {
    color: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemLabel: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodyMd,
    lineHeight: lineHeights.bodyMd,
    color: colors.textStrong,
    cursor: 'pointer',
    userSelect: 'none',
  },
  itemLabelDisabled: {
    opacity: 0.5,
    pointerEvents: 'none',
  },
});
