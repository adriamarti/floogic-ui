import React, { forwardRef } from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import * as stylex from '@stylexjs/stylex';
import { styles } from './Accordion.stylex';
import { mergeStyles } from '../../utils/mergeStyles';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const AccordionContext = React.createContext<string[]>([]);
const AccordionItemContext = React.createContext<boolean>(false);

function toOpenValues(val: string | string[] | undefined): string[] {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string' && val.length > 0) return [val];
  return [];
}

// ---------------------------------------------------------------------------
// Root Component
// ---------------------------------------------------------------------------

export type AccordionProps = (
  | AccordionPrimitive.AccordionSingleProps
  | AccordionPrimitive.AccordionMultipleProps
) & {
  stylex?: stylex.StyleXStyles;
};

const AccordionRoot = forwardRef<HTMLDivElement, AccordionProps>(
  ({ stylex: stylexProp, className, style, ...props }, ref) => {
    const controlledValue = 'value' in props ? props.value : undefined;
    const defaultVal = 'defaultValue' in props ? props.defaultValue : undefined;
    const [uncontrolledValues, setUncontrolledValues] = React.useState<string[]>(() =>
      toOpenValues(defaultVal)
    );

    const openValues =
      controlledValue !== undefined ? toOpenValues(controlledValue) : uncontrolledValues;

    const handleValueChange = (nextValue: string | string[]) => {
      if (controlledValue === undefined) {
        setUncontrolledValues(toOpenValues(nextValue));
      }
      if ('onValueChange' in props && typeof props.onValueChange === 'function') {
        (props.onValueChange as (value: string | string[]) => void)(nextValue);
      }
    };

    return (
      <AccordionContext.Provider value={openValues}>
        <AccordionPrimitive.Root
          ref={ref}
          {...(props as any)}
          onValueChange={handleValueChange}
          {...mergeStyles(stylex.props(styles.root, stylexProp), className, style)}
        />
      </AccordionContext.Provider>
    );
  }
);
AccordionRoot.displayName = 'Accordion';

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

export interface AccordionItemProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> {
  stylex?: stylex.StyleXStyles;
}

const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ stylex: stylexProp, className, style, value, ...props }, ref) => {
    const openValues = React.useContext(AccordionContext);
    const isOpen = openValues.includes(value);

    return (
      <AccordionItemContext.Provider value={isOpen}>
        <AccordionPrimitive.Item
          ref={ref}
          value={value}
          {...props}
          {...mergeStyles(stylex.props(styles.item, stylexProp), className, style)}
        />
      </AccordionItemContext.Provider>
    );
  }
);
AccordionItem.displayName = 'Accordion.Item';

export interface AccordionHeaderProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Header> {
  stylex?: stylex.StyleXStyles;
}

const AccordionHeader = forwardRef<HTMLHeadingElement, AccordionHeaderProps>(
  ({ stylex: stylexProp, className, style, ...props }, ref) => {
    return (
      <AccordionPrimitive.Header
        ref={ref}
        {...props}
        {...mergeStyles(stylex.props(styles.header, stylexProp), className, style)}
      />
    );
  }
);
AccordionHeader.displayName = 'Accordion.Header';

export interface AccordionTriggerProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  stylex?: stylex.StyleXStyles;
}

const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ stylex: stylexProp, className, style, children, ...props }, ref) => {
    const isOpen = React.useContext(AccordionItemContext);
    const indicatorResolved = stylex.props(styles.indicator);
    return (
      <AccordionPrimitive.Trigger
        ref={ref}
        {...props}
        {...mergeStyles(stylex.props(styles.trigger, stylexProp), className, style)}
      >
        <span>{children}</span>
        <span
          className={indicatorResolved.className}
          style={indicatorResolved.style}
          aria-hidden="true"
        >
          {isOpen ? '−' : '+'}
        </span>
      </AccordionPrimitive.Trigger>
    );
  }
);
AccordionTrigger.displayName = 'Accordion.Trigger';

export interface AccordionContentProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content> {
  stylex?: stylex.StyleXStyles;
}

const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ stylex: stylexProp, className, style, children, ...props }, ref) => {
    const innerResolved = stylex.props(styles.contentInner);
    return (
      <AccordionPrimitive.Content
        ref={ref}
        {...props}
        {...mergeStyles(stylex.props(styles.content, stylexProp), className, style)}
      >
        <div className={innerResolved.className} style={innerResolved.style}>
          {children}
        </div>
      </AccordionPrimitive.Content>
    );
  }
);
AccordionContent.displayName = 'Accordion.Content';

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Header: AccordionHeader,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});
