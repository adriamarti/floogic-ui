import * as stylex from '@stylexjs/stylex';
import React, { forwardRef } from 'react';
import { styles } from './Button.stylex';
import { ButtonGroupContext } from '../ButtonGroup';
import { mergeStyles } from '../../utils/mergeStyles';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface ButtonContextValue {
  variant: 'primary' | 'secondary' | 'tertiary';
  size: 'small' | 'medium' | 'large';
  tone: 'brand' | 'neutral' | 'destructive' | 'inverse';
  iconOnly: boolean;
}

const ButtonContext = React.createContext<ButtonContextValue>({
  variant: 'primary',
  size: 'medium',
  tone: 'neutral',
  iconOnly: false,
});

export function useButtonContext() {
  return React.useContext(ButtonContext);
}

// ---------------------------------------------------------------------------
// Sub-components (Button.Label, Button.Icon)
// ---------------------------------------------------------------------------

export interface ButtonLabelProps extends React.ComponentPropsWithoutRef<'span'> {
  stylex?: stylex.StyleXStyles;
}

const ButtonLabel = forwardRef<HTMLSpanElement, ButtonLabelProps>(
  ({ stylex: stylexProp, className, style, ...props }, ref) => {
    return (
      <span
        ref={ref}
        {...props}
        {...mergeStyles(stylex.props(styles.label, stylexProp), className, style)}
      />
    );
  }
);
ButtonLabel.displayName = 'Button.Label';

export interface ButtonIconProps extends React.ComponentPropsWithoutRef<'span'> {
  stylex?: stylex.StyleXStyles;
}

const ButtonIcon = forwardRef<HTMLSpanElement, ButtonIconProps>(
  ({ stylex: stylexProp, className, style, ...props }, ref) => {
    const { variant, size, tone, iconOnly } = useButtonContext();
    const isPrimaryBadge = variant === 'primary' && !iconOnly;

    return (
      <span
        ref={ref}
        {...props}
        {...mergeStyles(
          stylex.props(
            styles.icon,
            isPrimaryBadge && styles.iconBadge,
            isPrimaryBadge && styles[`iconBadge_${size}` as keyof typeof styles],
            isPrimaryBadge &&
              (tone === 'destructive' ? styles.iconBadge_destructive : styles.iconBadge_accent),
            stylexProp
          ),
          className,
          style
        )}
      />
    );
  }
);
ButtonIcon.displayName = 'Button.Icon';

// ---------------------------------------------------------------------------
// Root Component
// ---------------------------------------------------------------------------

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  tone?: 'brand' | 'neutral' | 'destructive' | 'inverse';
  size?: 'small' | 'medium' | 'large';
  iconOnly?: boolean;
  stylex?: stylex.StyleXStyles;
}

/**
 * Button
 *
 * Used to trigger actions. The button type should indicate the importance of the action.
 *
 * @example
 * <Button variant="primary">
 *   <Button.Icon>...</Button.Icon>
 *   <Button.Label>Label</Button.Label>
 * </Button>
 */
const ButtonRoot = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      type = 'button',
      variant = 'primary',
      tone = 'neutral',
      size = 'medium',
      iconOnly = false,
      stylex: stylexProp,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const inGroup = React.useContext(ButtonGroupContext);

    const childElements = React.Children.toArray(children).filter((child): child is React.ReactElement =>
      React.isValidElement(child)
    );
    const hasLeadingIcon = childElements.length > 0 && childElements[0].type === ButtonIcon;
    const hasTrailingIcon =
      childElements.length > 0 && childElements[childElements.length - 1].type === ButtonIcon;
    const isPrimaryWithIcon = variant === 'primary' && !iconOnly && (hasLeadingIcon || hasTrailingIcon);

    return (
      <ButtonContext.Provider value={{ variant, size, tone, iconOnly }}>
        <button
          ref={ref}
          type={type}
          {...props}
          {...mergeStyles(
            stylex.props(
              styles.root,
              styles[variant],
              styles[`${variant}_${tone}` as keyof typeof styles],
              styles[size],
              variant === 'primary' && !iconOnly && size === 'medium' && styles.primary_medium,
              isPrimaryWithIcon && styles.primaryWithIcon,
              isPrimaryWithIcon &&
                hasLeadingIcon &&
                !hasTrailingIcon &&
                styles[`primaryLeadingIcon_${size}` as keyof typeof styles],
              isPrimaryWithIcon &&
                hasTrailingIcon &&
                !hasLeadingIcon &&
                styles[`primaryTrailingIcon_${size}` as keyof typeof styles],
              isPrimaryWithIcon &&
                hasLeadingIcon &&
                hasTrailingIcon &&
                styles[`primaryBothIcons_${size}` as keyof typeof styles],
              iconOnly && styles[`iconOnly_${size}` as keyof typeof styles],
              inGroup && styles.inGroup,
              stylexProp
            ),
            className,
            style
          )}
        >
          {children}
        </button>
      </ButtonContext.Provider>
    );
  }
);
ButtonRoot.displayName = 'Button';

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export const Button = Object.assign(ButtonRoot, {
  Label: ButtonLabel,
  Icon: ButtonIcon,
});
