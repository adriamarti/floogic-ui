import * as stylex from '@stylexjs/stylex';
import { colors } from '../../tokens/colors.stylex';
import { spacing } from '../../tokens/spacing.stylex';
import { shape } from '../../tokens/shape.stylex';
import { fonts, fontSizes, fontWeights, lineHeights } from '../../tokens/typography.stylex';
import { elevation } from '../../tokens/elevation.stylex';
import { borders } from '../../tokens/borders.stylex';
import { durations, easings } from '../../tokens/motion.stylex';

export const styles = stylex.create({
  root: {
    display: 'flex',
    borderRadius: shape.radiusXl,
    borderWidth: borders.hairline,
    borderStyle: 'solid',
    overflow: 'hidden',
    position: 'relative',
    textDecoration: 'none',
    color: 'inherit',
    transitionProperty: 'border-color, box-shadow, transform',
    transitionDuration: durations.fast,
    transitionTimingFunction: easings.standard,
  },

  // Surface variants (non-interactive)
  surfaceRaised: {
    backgroundColor: colors.backgroundRaised,
    borderColor: colors.strokeWeak,
    boxShadow: elevation.elev1,
  },
  surfaceSunken: {
    backgroundColor: colors.backgroundSunken,
    borderColor: colors.strokeWeak,
    boxShadow: 'none',
  },
  surfaceInverse: {
    backgroundColor: '#161412',
    color: '#FAF9F5',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    boxShadow: elevation.elev3,
  },

  // Surface variants (interactive / reactive)
  surfaceRaisedInteractive: {
    backgroundColor: colors.backgroundRaised,
    borderColor: {
      default: colors.strokeWeak,
      ':hover': colors.strokeStrong,
    },
    boxShadow: {
      default: elevation.elev1,
      ':hover': elevation.elev2,
    },
  },
  surfaceSunkenInteractive: {
    backgroundColor: colors.backgroundSunken,
    borderColor: {
      default: colors.strokeWeak,
      ':hover': colors.strokeStrong,
    },
    boxShadow: {
      default: 'none',
      ':hover': elevation.elev2,
    },
  },
  surfaceInverseInteractive: {
    backgroundColor: '#161412',
    color: '#FAF9F5',
    borderColor: {
      default: 'rgba(255, 255, 255, 0.08)',
      ':hover': 'rgba(255, 255, 255, 0.24)',
    },
    boxShadow: {
      default: elevation.elev3,
      ':hover': elevation.elev4,
    },
  },

  rootInteractive: {
    cursor: 'pointer',
    ':focus-visible': {
      outlineWidth: borders.medium,
      outlineStyle: 'solid',
      outlineColor: colors.focus,
      outlineOffset: spacing.space05,
    },
  },
  rootReactive: {
    transform: {
      default: 'translateY(0)',
      ':hover': 'translateY(-2px)',
      ':active': 'translateY(0)',
      '@media (prefers-reduced-motion: reduce)': 'none',
    },
  },

  // Layouts
  layoutVertical: {
    flexDirection: 'column',
    width: '100%',
  },
  layoutHorizontal: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'stretch',
  },

  // Content Container
  content: {
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 auto',
    minWidth: 0,
    padding: spacing.space6,
    gap: '10px',
  },

  // Media (Image)
  mediaWrapper: {
    overflow: 'hidden',
    flexShrink: 0,
  },
  mediaWrapperVertical: {
    width: '100%',
  },
  mediaWrapperHorizontal: {
    width: spacing.space20,
    display: 'flex',
  },
  media: {
    display: 'block',
    objectFit: 'cover',
    width: '100%',
    aspectRatio: '16 / 9',
    flexShrink: 0,
  },
  mediaVertical: {
    width: '100%',
    height: 'auto',
  },
  mediaHorizontal: {
    width: '100%',
    height: '100%',
  },
  mediaInteractive: {
    transitionProperty: 'transform',
    transitionDuration: durations.base,
    transitionTimingFunction: easings.standard,
    transform: {
      default: 'scale(1)',
      [stylex.when.ancestor(':hover')]: 'scale(1.03)',
      '@media (prefers-reduced-motion: reduce)': 'none',
    },
  },

  // Icon
  iconContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: spacing.space9,
    height: spacing.space9,
    borderRadius: shape.radiusMd,
    backgroundColor: colors.backgroundSunken,
    color: colors.textStrong,
    flexShrink: 0,
    marginBottom: spacing.space2,
  },
  iconContainerInverse: {
    backgroundColor: 'rgba(250, 249, 245, 0.08)',
    color: '#FAF9F5',
  },

  // Typography
  heading: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.semiBold,
    letterSpacing: '-0.015em',
    lineHeight: '1.25',
    color: colors.textStrong,
    margin: 0,
  },
  headingInverse: {
    color: '#FAF9F5',
  },
  description: {
    fontFamily: fonts.sans,
    fontSize: fontSizes.bodyMd,
    fontWeight: fontWeights.regular,
    color: colors.textWeak,
    margin: 0,
    lineHeight: lineHeights.bodyMd,
  },
  descriptionInverse: {
    color: 'rgba(250, 249, 245, 0.68)',
  },

  // Footer
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.space3,
    borderTopWidth: borders.hairline,
    borderTopStyle: 'solid',
    borderTopColor: colors.strokeWeak,
    paddingTop: '14px',
    marginTop: '12px',
  },
  footerInverse: {
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
});
