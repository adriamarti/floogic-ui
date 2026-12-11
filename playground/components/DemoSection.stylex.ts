import * as stylex from '@stylexjs/stylex';
import { colors } from '../../src/tokens/colors.stylex';
import { spacing } from '../../src/tokens/spacing.stylex';
import { shape } from '../../src/tokens/shape.stylex';
import { borders } from '../../src/tokens/borders.stylex';
import { fonts, fontSizes, fontWeights, lineHeights } from '../../src/tokens/typography.stylex';

export const styles = stylex.create({
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space4,
    padding: spacing.space6,
    backgroundColor: colors.backgroundRaised,
    borderWidth: borders.hairline,
    borderStyle: 'solid',
    borderColor: colors.strokeWeak,
    borderRadius: shape.radiusLg,
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space1,
    paddingBottom: spacing.space3,
    borderBottomWidth: borders.hairline,
    borderBottomStyle: 'solid',
    borderBottomColor: colors.strokeWeak,
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.space3,
    flexWrap: 'wrap',
  },
  title: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.h3,
    fontWeight: fontWeights.semiBold,
    lineHeight: lineHeights.h3,
    color: colors.textStrong,
    margin: 0,
  },
  categoryTag: {
    fontFamily: fonts.mono,
    fontSize: '12px',
    color: colors.textWeak,
    backgroundColor: colors.fillWeak,
    paddingBlock: spacing.space05,
    paddingInline: spacing.space2,
    borderRadius: shape.radiusFull,
  },
  description: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.bodySm,
    color: colors.textWeak,
    margin: 0,
  },
  group: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space2,
  },
  groupLabel: {
    fontFamily: fonts.mono,
    fontSize: '12px',
    fontWeight: fontWeights.medium,
    color: colors.textWeak,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.space3,
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.space3,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: spacing.space4,
  },
  inverseBox: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.space3,
    padding: spacing.space4,
    backgroundColor: colors.backgroundInverse,
    borderRadius: shape.radiusMd,
  },
});
