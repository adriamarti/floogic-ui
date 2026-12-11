import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { shape } from '../../tokens/shape.stylex';
import { fonts, fontSizes, fontWeights } from '../../tokens/typography.stylex';
import { borders } from '../../tokens/borders.stylex';
import { durations, easings } from '../../tokens/motion.stylex';
import { elevation } from '../../tokens/elevation.stylex';

export const styles = stylex.create({
  root: {
    appearance: 'none',
    backgroundColor: 'transparent',
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.space2,
    borderWidth: borders.hairline,
    borderStyle: 'solid',
    fontFamily: fonts.sans,
    fontWeight: fontWeights.medium,
    borderRadius: shape.radiusMd,
    cursor: 'pointer',
    userSelect: 'none',
    textDecoration: 'none',
    transitionProperty: 'border-color, background-color, color, box-shadow, transform',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
    outline: 'none',
    overflow: 'hidden',
    ':active': {
      transform: 'translateY(1px)',
      boxShadow: 'none',
    },
    ':focus-visible': {
      outlineWidth: borders.medium,
      outlineStyle: 'solid',
      outlineColor: colors.focus,
      outlineOffset: spacing.space05,
    },
    '::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      backgroundColor: 'transparent',
      transitionProperty: 'background-color',
      transitionDuration: durations.fast,
      transitionTimingFunction: easings.standard,
      pointerEvents: 'none',
    },
    ':hover::after': {
      backgroundColor: colors.fillHover,
    },
    ':active::after': {
      backgroundColor: colors.fillPress,
    },
    ':disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
      boxShadow: 'none',
      transform: 'none',
    },
  },

  // -- Sizes --
  small: {
    height: spacing.space8,
    paddingLeft: spacing.space3,
    paddingRight: spacing.space3,
    fontSize: fontSizes.bodySm,
  },
  medium: {
    height: spacing.space10,
    paddingLeft: spacing.space4,
    paddingRight: spacing.space4,
    fontSize: fontSizes.bodyMd,
  },
  large: {
    height: spacing.space12,
    paddingLeft: spacing.space5,
    paddingRight: spacing.space5,
    fontSize: fontSizes.bodyLg,
  },

  // -- Primary CTA Editorial Proportions --
  primary_medium: {
    height: 'auto',
    minHeight: '42px',
    paddingTop: spacing.space2,
    paddingBottom: spacing.space2,
  },
  primaryWithIcon: {
    gap: '10px',
  },
  primaryLeadingIcon_small: {
    paddingLeft: '6px',
    paddingRight: spacing.space3,
  },
  primaryLeadingIcon_medium: {
    paddingLeft: '10px',
    paddingRight: spacing.space5,
  },
  primaryLeadingIcon_large: {
    paddingLeft: '10px',
    paddingRight: spacing.space6,
  },
  primaryTrailingIcon_small: {
    paddingLeft: spacing.space3,
    paddingRight: '6px',
  },
  primaryTrailingIcon_medium: {
    paddingLeft: spacing.space5,
    paddingRight: '10px',
  },
  primaryTrailingIcon_large: {
    paddingLeft: spacing.space6,
    paddingRight: '10px',
  },
  primaryBothIcons_small: {
    paddingLeft: '6px',
    paddingRight: '6px',
  },
  primaryBothIcons_medium: {
    paddingLeft: '10px',
    paddingRight: '10px',
  },
  primaryBothIcons_large: {
    paddingLeft: '10px',
    paddingRight: '10px',
  },

  // -- Icon Only --
  iconOnly_small: {
    width: spacing.space8,
    paddingLeft: 0,
    paddingRight: 0,
  },
  iconOnly_medium: {
    width: spacing.space10,
    paddingLeft: 0,
    paddingRight: 0,
  },
  iconOnly_large: {
    width: spacing.space12,
    paddingLeft: 0,
    paddingRight: 0,
  },

  // -- Group State --
  inGroup: {
    ':not(:first-child)': {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
      marginLeft: '-1px',
    },
    ':not(:last-child)': {
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
    ':hover': {
      zIndex: 1,
    },
    ':focus-visible': {
      zIndex: 2,
    },
  },

  // -- Types / Variants --
  primary: {
    borderColor: 'transparent',
    boxShadow: elevation.elev1,
  },
  secondary: {
    backgroundColor: colors.backgroundRaised,
  },
  tertiary: {
    borderColor: 'transparent',
  },

  // -- Tones --
  primary_brand: {
    backgroundColor: colors.fillStrong,
    color: colors.textInverseStrong,
  },
  primary_neutral: {
    backgroundColor: colors.fillStrong,
    color: colors.textInverseStrong,
  },
  primary_destructive: {
    backgroundColor: colors.fillErrorStrong,
    color: colors.textInverseStrong,
  },
  primary_inverse: {
    backgroundColor: colors.fillInverseStrong,
    color: colors.textStrong,
    boxShadow: elevation.elev2,
  },

  // Secondary Tones
  secondary_brand: {
    borderColor: colors.strokeBrandStrong,
    color: colors.textBrand,
  },
  secondary_neutral: {
    borderColor: colors.strokeWeak,
    color: colors.textStrong,
  },
  secondary_destructive: {
    borderColor: colors.strokeErrorStrong,
    color: colors.textError,
  },
  secondary_inverse: {
    backgroundColor: 'transparent',
    borderColor: colors.strokeInverseStrong,
    color: colors.textInverseStrong,
  },

  // Tertiary Tones
  tertiary_brand: {
    color: colors.textBrand,
  },
  tertiary_neutral: {
    color: colors.textStrong,
  },
  tertiary_destructive: {
    color: colors.textError,
  },
  tertiary_inverse: {
    color: colors.textInverseStrong,
  },

  // Sub-components
  label: {
    zIndex: 1,
  },
  icon: {
    zIndex: 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconBadge: {
    borderRadius: shape.radiusSm,
    flexShrink: 0,
  },
  iconBadge_small: {
    width: '20px',
    height: '20px',
  },
  iconBadge_medium: {
    width: '24px',
    height: '24px',
  },
  iconBadge_large: {
    width: '28px',
    height: '28px',
  },
  iconBadge_accent: {
    backgroundColor: colors.accent,
    color: '#FFFFFF',
  },
  iconBadge_destructive: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    color: '#FFFFFF',
  },
});
