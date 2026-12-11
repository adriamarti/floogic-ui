---
"@floogic/ui": minor
---

Align `@floogic/ui` 1:1 with the Floogic Visual Constitution (`DESIGN.md`) and add local dev playground:

- **Design Tokens**: Migrated color primitives and semantic tokens to Warm Alabaster / Warm Espresso / Vermilion (`#FF4D1C` / `#FF5D32`) / Sage / Warm Amber / Deep Crimson / Slate Petrol, added `colors.backgroundField` (`#FFFFFF` light / `#141210` dark), and updated typography (`Newsreader` roman-only, `Geist`, `Geist Mono`), elevation, motion, shape, and layout tokens.
- **Core Components**: Aligned `Button` (ink primary + signature vermilion icon badge), `Typography`, `Badge`, `BadgeCount`, `Accordion`, `Tabs`, `Progress`, `Modal`, `Drawer`, `Popover`, and `Toast`.
- **Card**: Added `surface?: 'raised' | 'sunken' | 'inverse'` prop (default `'raised'`), removed `::after` hover overlay, enforced persistent `1px solid` borders, refined geometry (`radiusXl`, `24px` content padding, `36px` icon container, divider footer), and added smooth `Card.Media` hover scale inside interactive cards.
- **Unified Form Controls**: Aligned `TextInput`, `TextArea`, `Select`, and `DatePicker` to a single-border `backgroundField` contract (`12px` radius, `46px` / `104px` min-height, border-only hover, clean vermilion focus halo, clean invalid state, and unified `Label`/`Hint`/`Error` chrome). Added `variant?: 'card' | 'plain'` to `RadioGroup` (default `'card'`, hollow `14px` vermilion ring + `6px` dot) and `CheckboxGroup` (default `'plain'`), and aligned `Select.Content`, `DatePicker` popover, `Switch`, and `Slider`.
- **Local Dev Playground & Docs**: Added standalone Vite playground (`yarn dev`, `yarn typecheck:playground`), `DESIGN.md`, and updated AI catalog/documentation.
