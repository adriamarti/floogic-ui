import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { shape } from '../../tokens/shape.stylex';
import { borders } from '../../tokens/borders.stylex';
import { fonts, fontSizes, fontWeights } from '../../tokens/typography.stylex';

export const styles = stylex.create({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    borderRadius: shape.radiusFull,
    fontFamily: fonts.mono,
    fontWeight: fontWeights.medium,
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1,
    whiteSpace: 'nowrap',
  },
  
  // Sizes
  sizeSmall: {
    height: spacing.space5,
    minWidth: spacing.space5,
    paddingLeft: spacing.space15,
    paddingRight: spacing.space15,
    fontSize: fontSizes.captionSm,
  },
  sizeMedium: {
    height: spacing.space6,
    minWidth: spacing.space6,
    paddingLeft: spacing.space2,
    paddingRight: spacing.space2,
    fontSize: fontSizes.captionMd,
  },
  sizeLarge: {
    height: spacing.space7,
    minWidth: spacing.space7,
    paddingLeft: spacing.space3,
    paddingRight: spacing.space3,
    fontSize: fontSizes.captionLg,
  },

  // Tones - Strong
  strong_neutral: { backgroundColor: colors.fillStrong, color: colors.textInverseStrong },
  strong_brand: { backgroundColor: colors.fillBrandStrong, color: colors.textInverseStrong },
  strong_error: { backgroundColor: colors.fillErrorStrong, color: colors.textInverseStrong },
  strong_warning: { backgroundColor: colors.fillWarningStrong, color: colors.textInverseStrong },
  strong_success: { backgroundColor: colors.fillSuccessStrong, color: colors.textInverseStrong },
  strong_information: { backgroundColor: colors.fillInformationStrong, color: colors.textInverseStrong },

  // Tones - Moderate
  moderate_neutral: { 
    backgroundColor: colors.fillWeaker, 
    color: colors.textStrong, 
    borderWidth: borders.hairline,
    borderStyle: 'solid',
    borderColor: colors.strokeWeak,
  },
  moderate_brand: { backgroundColor: colors.fillBrandWeak, color: colors.textBrand },
  moderate_error: { backgroundColor: colors.fillErrorWeak, color: colors.textError },
  moderate_warning: { backgroundColor: colors.fillWarningWeak, color: colors.textWarning },
  moderate_success: { backgroundColor: colors.fillSuccessWeak, color: colors.textSuccess },
  moderate_information: { backgroundColor: colors.fillInformationWeak, color: colors.textInformation },

  // Tones - Weak
  weak_neutral: { backgroundColor: colors.fillWeak, color: colors.textWeak },
  weak_brand: { backgroundColor: colors.fillWeak, color: colors.textBrand },
  weak_error: { backgroundColor: colors.fillWeak, color: colors.textError },
  weak_warning: { backgroundColor: colors.fillWeak, color: colors.textWarning },
  weak_success: { backgroundColor: colors.fillWeak, color: colors.textSuccess },
  weak_information: { backgroundColor: colors.fillWeak, color: colors.textInformation },
});
