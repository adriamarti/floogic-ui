# @floogic/ui

## 0.3.1

### Patch Changes

- 777c105: Fix `Select` displaying raw values instead of item labels before opening the popover, preserve original value casing on selection with `cmdk`, and support searching by displayed label via `keywords`.

## 0.3.0

### Minor Changes

- d0462d8: Align `@floogic/ui` 1:1 with the Floogic Visual Constitution (`DESIGN.md`) and add local dev playground:

  - **Design Tokens**: Migrated color primitives and semantic tokens to Warm Alabaster / Warm Espresso / Vermilion (`#FF4D1C` / `#FF5D32`) / Sage / Warm Amber / Deep Crimson / Slate Petrol, added `colors.backgroundField` (`#FFFFFF` light / `#141210` dark), and updated typography (`Newsreader` roman-only, `Geist`, `Geist Mono`), elevation, motion, shape, and layout tokens.
  - **Core Components**: Aligned `Button` (ink primary + signature vermilion icon badge), `Typography`, `Badge`, `BadgeCount`, `Accordion`, `Tabs`, `Progress`, `Modal`, `Drawer`, `Popover`, and `Toast`.
  - **Card**: Added `surface?: 'raised' | 'sunken' | 'inverse'` prop (default `'raised'`), removed `::after` hover overlay, enforced persistent `1px solid` borders, refined geometry (`radiusXl`, `24px` content padding, `36px` icon container, divider footer), and added smooth `Card.Media` hover scale inside interactive cards.
  - **Unified Form Controls**: Aligned `TextInput`, `TextArea`, `Select`, and `DatePicker` to a single-border `backgroundField` contract (`12px` radius, `46px` / `104px` min-height, border-only hover, clean vermilion focus halo, clean invalid state, and unified `Label`/`Hint`/`Error` chrome). Added `variant?: 'card' | 'plain'` to `RadioGroup` (default `'card'`, hollow `14px` vermilion ring + `6px` dot) and `CheckboxGroup` (default `'plain'`), and aligned `Select.Content`, `DatePicker` popover, `Switch`, and `Slider`.
  - **Local Dev Playground & Docs**: Added standalone Vite playground (`yarn dev`, `yarn typecheck:playground`), `DESIGN.md`, and updated AI catalog/documentation.

## 0.2.0

### Minor Changes

- **Breaking Change**: Renamed StyleX style prop from `style` to `stylex` across all 34 design system components.
- **Native HTML Overrides**: Enabled standard `className` and HTML `style` overrides using `mergeStyles` utility across all components.
- **Semantic HTML & Accessibility**: Added accessible default HTML tags and attributes (`type="button"`, `type="text"`, `<p>` for descriptions, `role="group"` / `role="radiogroup"`).
- **Unified Design Tokens**: Added grouped token imports via `@floogic/ui/tokens` powered by `@floogic/ui/babel` pre-transform plugin.
- **Recipe Extraction**: Cleaned library footprint and extracted recipes to documentation app.

## 0.1.1

### Patch Changes

- 4ed5c1f: Export token subpaths (`./tokens/*`) in package.json exports map
