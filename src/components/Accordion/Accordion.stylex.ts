import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { shape } from '../../tokens/shape.stylex';
import { fonts, fontSizes, fontWeights, lineHeights } from '../../tokens/typography.stylex';
import { borders } from '../../tokens/borders.stylex';
import { durations, easings } from '../../tokens/motion.stylex';

export const styles = stylex.create({
  root: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space2,
  },
  item: {
    overflow: 'hidden',
    backgroundColor: colors.backgroundRaised,
    borderWidth: borders.hairline,
    borderStyle: 'solid',
    borderColor: colors.strokeWeak,
    borderRadius: shape.radiusLg,
  },
  header: {
    display: 'flex',
    margin: 0,
  },
  trigger: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodyMd,
    fontWeight: fontWeights.medium,
    color: colors.textStrong,
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.fillHover,
      ':active': colors.fillPress,
    },
    paddingTop: spacing.space4,
    paddingBottom: spacing.space4,
    paddingLeft: spacing.space4,
    paddingRight: spacing.space4,
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.space3,
    borderWidth: 0,
    cursor: 'pointer',
    textAlign: 'left',
    transitionProperty: 'background-color, color',
    transitionDuration: durations.base,
    transitionTimingFunction: easings.standard,
    ':focus-visible': {
      outlineWidth: borders.medium,
      outlineStyle: 'solid',
      outlineColor: colors.focus,
      outlineOffset: '-2px',
    },
    '[data-disabled]': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
  indicator: {
    fontFamily: fonts.mono,
    fontSize: fontSizes.bodyMd,
    fontWeight: fontWeights.regular,
    lineHeight: 1,
    color: colors.textWeak,
    flexShrink: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: spacing.space4,
    height: spacing.space4,
    userSelect: 'none',
  },
  content: {
    overflow: 'hidden',
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodyMd,
    color: colors.textWeak,
    backgroundColor: 'transparent',
    lineHeight: lineHeights.bodyMd,
  },
  contentInner: {
    paddingTop: spacing.space1,
    paddingBottom: spacing.space4,
    paddingLeft: spacing.space4,
    paddingRight: spacing.space4,
  },
});
