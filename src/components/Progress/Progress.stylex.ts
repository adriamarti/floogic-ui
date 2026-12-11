import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { shape } from '../../tokens/shape.stylex';
import { fonts, fontSizes } from '../../tokens/typography.stylex';
import { durations, easings } from '../../tokens/motion.stylex';

export const styles = stylex.create({
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.space3,
    width: '100%',
  },
  root: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: colors.fillWeaker,
    borderRadius: shape.radiusFull,
    width: '100%',
    height: spacing.space2,
    transform: 'translateZ(0)',
  },
  indicator: {
    backgroundColor: colors.fillBrandStrong,
    width: '100%',
    height: '100%',
    borderRadius: shape.radiusFull,
    transitionProperty: 'transform',
    transitionDuration: durations.slower,
    transitionTimingFunction: easings.standard,
    transform: 'translateX(-100%)', 
  },
  indicatorDynamic: (offset: number) => ({
    transform: `translateX(-${offset}%)`,
  }),
  label: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodyMd,
    color: colors.textWeak,
    minWidth: spacing.space10,
    textAlign: 'right',
  }
});
