import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { Typography } from '@floogic/ui';
import { DemoColumn, DemoGroup, DemoRow, DemoSection } from '../components/DemoSection';
import { styles } from './TokensView.stylex';

type BgStyleKey = Extract<keyof typeof styles, `bg_${string}`>;

interface SwatchGroup {
  label: string;
  tokens: { name: string; styleKey: BgStyleKey }[];
}

const COLOR_GROUPS: SwatchGroup[] = [
  {
    label: 'Backgrounds & Accent',
    tokens: [
      { name: 'backgroundBase', styleKey: 'bg_backgroundBase' },
      { name: 'backgroundRaised', styleKey: 'bg_backgroundRaised' },
      { name: 'backgroundOverlay', styleKey: 'bg_backgroundOverlay' },
      { name: 'backgroundSunken', styleKey: 'bg_backgroundSunken' },
      { name: 'backgroundAlternate', styleKey: 'bg_backgroundAlternate' },
      { name: 'backgroundInput', styleKey: 'bg_backgroundInput' },
      { name: 'backgroundBrand', styleKey: 'bg_backgroundBrand' },
      { name: 'backgroundInverse', styleKey: 'bg_backgroundInverse' },
      { name: 'accent', styleKey: 'bg_accent' },
      { name: 'focus', styleKey: 'bg_focus' },
    ],
  },
  {
    label: 'Text',
    tokens: [
      { name: 'textStrong', styleKey: 'bg_textStrong' },
      { name: 'textWeak', styleKey: 'bg_textWeak' },
      { name: 'textBrand', styleKey: 'bg_textBrand' },
      { name: 'textDisabled', styleKey: 'bg_textDisabled' },
      { name: 'textError', styleKey: 'bg_textError' },
      { name: 'textWarning', styleKey: 'bg_textWarning' },
      { name: 'textSuccess', styleKey: 'bg_textSuccess' },
      { name: 'textInformation', styleKey: 'bg_textInformation' },
      { name: 'textInverseStrong', styleKey: 'bg_textInverseStrong' },
      { name: 'textInverseWeak', styleKey: 'bg_textInverseWeak' },
      { name: 'textInverseDisabled', styleKey: 'bg_textInverseDisabled' },
    ],
  },
  {
    label: 'Fills',
    tokens: [
      { name: 'fillStrong', styleKey: 'bg_fillStrong' },
      { name: 'fillWeak', styleKey: 'bg_fillWeak' },
      { name: 'fillWeaker', styleKey: 'bg_fillWeaker' },
      { name: 'fillHover', styleKey: 'bg_fillHover' },
      { name: 'fillPress', styleKey: 'bg_fillPress' },
      { name: 'fillSelected', styleKey: 'bg_fillSelected' },
      { name: 'fillDisabled', styleKey: 'bg_fillDisabled' },
      { name: 'fillOverlay', styleKey: 'bg_fillOverlay' },
      { name: 'fillBrandStrong', styleKey: 'bg_fillBrandStrong' },
      { name: 'fillBrandWeak', styleKey: 'bg_fillBrandWeak' },
      { name: 'fillErrorStrong', styleKey: 'bg_fillErrorStrong' },
      { name: 'fillErrorWeak', styleKey: 'bg_fillErrorWeak' },
      { name: 'fillWarningStrong', styleKey: 'bg_fillWarningStrong' },
      { name: 'fillWarningWeak', styleKey: 'bg_fillWarningWeak' },
      { name: 'fillSuccessStrong', styleKey: 'bg_fillSuccessStrong' },
      { name: 'fillSuccessWeak', styleKey: 'bg_fillSuccessWeak' },
      { name: 'fillInformationStrong', styleKey: 'bg_fillInformationStrong' },
      { name: 'fillInformationWeak', styleKey: 'bg_fillInformationWeak' },
      { name: 'fillInverseStrong', styleKey: 'bg_fillInverseStrong' },
      { name: 'fillInverseWeak', styleKey: 'bg_fillInverseWeak' },
      { name: 'fillInverseHover', styleKey: 'bg_fillInverseHover' },
      { name: 'fillInversePress', styleKey: 'bg_fillInversePress' },
      { name: 'fillInverseDisabled', styleKey: 'bg_fillInverseDisabled' },
      { name: 'fillWhite', styleKey: 'bg_fillWhite' },
      { name: 'fillYellow', styleKey: 'bg_fillYellow' },
    ],
  },
  {
    label: 'Strokes',
    tokens: [
      { name: 'strokeStrong', styleKey: 'bg_strokeStrong' },
      { name: 'strokeWeak', styleKey: 'bg_strokeWeak' },
      { name: 'strokeSelected', styleKey: 'bg_strokeSelected' },
      { name: 'strokeFocus', styleKey: 'bg_strokeFocus' },
      { name: 'strokeDisabled', styleKey: 'bg_strokeDisabled' },
      { name: 'strokeBrandStrong', styleKey: 'bg_strokeBrandStrong' },
      { name: 'strokeBrandWeak', styleKey: 'bg_strokeBrandWeak' },
      { name: 'strokeErrorStrong', styleKey: 'bg_strokeErrorStrong' },
      { name: 'strokeErrorWeak', styleKey: 'bg_strokeErrorWeak' },
      { name: 'strokeWarningStrong', styleKey: 'bg_strokeWarningStrong' },
      { name: 'strokeWarningWeak', styleKey: 'bg_strokeWarningWeak' },
      { name: 'strokeSuccessStrong', styleKey: 'bg_strokeSuccessStrong' },
      { name: 'strokeSuccessWeak', styleKey: 'bg_strokeSuccessWeak' },
      { name: 'strokeInformationStrong', styleKey: 'bg_strokeInformationStrong' },
      { name: 'strokeInformationWeak', styleKey: 'bg_strokeInformationWeak' },
      { name: 'strokeInverseStrong', styleKey: 'bg_strokeInverseStrong' },
      { name: 'strokeInverseWeak', styleKey: 'bg_strokeInverseWeak' },
      { name: 'strokeInverseDisabled', styleKey: 'bg_strokeInverseDisabled' },
    ],
  },
  {
    label: 'Icons',
    tokens: [
      { name: 'iconNeutral', styleKey: 'bg_iconNeutral' },
      { name: 'iconBrand', styleKey: 'bg_iconBrand' },
      { name: 'iconDisabled', styleKey: 'bg_iconDisabled' },
      { name: 'iconError', styleKey: 'bg_iconError' },
      { name: 'iconWarning', styleKey: 'bg_iconWarning' },
      { name: 'iconSuccess', styleKey: 'bg_iconSuccess' },
      { name: 'iconInformation', styleKey: 'bg_iconInformation' },
      { name: 'iconInverse', styleKey: 'bg_iconInverse' },
      { name: 'iconInverseStrong', styleKey: 'bg_iconInverseStrong' },
      { name: 'iconInverseDisabled', styleKey: 'bg_iconInverseDisabled' },
    ],
  },
];

const SPACING_TOKENS = [
  { name: 'space1 (4px)', key: 'w_space1' as const },
  { name: 'space2 (8px)', key: 'w_space2' as const },
  { name: 'space3 (12px)', key: 'w_space3' as const },
  { name: 'space4 (16px)', key: 'w_space4' as const },
  { name: 'space5 (20px)', key: 'w_space5' as const },
  { name: 'space6 (24px)', key: 'w_space6' as const },
  { name: 'space8 (32px)', key: 'w_space8' as const },
  { name: 'space10 (40px)', key: 'w_space10' as const },
  { name: 'space12 (48px)', key: 'w_space12' as const },
  { name: 'space16 (64px)', key: 'w_space16' as const },
  { name: 'space20 (80px)', key: 'w_space20' as const },
];

const RADIUS_TOKENS = [
  { name: 'radius0', key: 'r_radius0' as const },
  { name: 'radiusSm', key: 'r_radiusSm' as const },
  { name: 'radiusMd', key: 'r_radiusMd' as const },
  { name: 'radiusLg', key: 'r_radiusLg' as const },
  { name: 'radiusXl', key: 'r_radiusXl' as const },
  { name: 'radiusFull', key: 'r_radiusFull' as const },
];

const ELEVATION_TOKENS = [
  { name: 'elev1', key: 'e_elev1' as const },
  { name: 'elev2', key: 'e_elev2' as const },
  { name: 'elev3', key: 'e_elev3' as const },
  { name: 'elev4', key: 'e_elev4' as const },
];

export function TokensView() {
  return (
    <div {...stylex.props(styles.wrapper)}>
      <DemoSection
        title="Color Tokens"
        category="Tokens"
        description="Live StyleX variables from src/tokens/colors.stylex.ts. Toggle Light / Dark / System in the top bar or edit tokens to inspect changes instantly."
      >
        {COLOR_GROUPS.map((group) => (
          <DemoGroup key={group.label} label={group.label}>
            <div {...stylex.props(styles.swatchGrid)}>
              {group.tokens.map((token) => (
                <div key={token.name} {...stylex.props(styles.swatchCard)}>
                  <div {...stylex.props(styles.swatchPreview, styles[token.styleKey])} />
                  <div {...stylex.props(styles.swatchMeta)}>
                    <span {...stylex.props(styles.tokenName)}>colors.{token.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </DemoGroup>
        ))}
      </DemoSection>

      <DemoSection
        title="Typography Scale"
        category="Tokens"
        description="Type scale defined in src/tokens/typography.stylex.ts."
      >
        <DemoColumn>
          <Typography variant="displaySm">Display Small — 40px</Typography>
          <Typography variant="h1">Heading 1 — 40px</Typography>
          <Typography variant="h2">Heading 2 — 28px</Typography>
          <Typography variant="h3">Heading 3 — 20px</Typography>
          <Typography variant="h4">Heading 4 — 18px</Typography>
          <Typography variant="h5">Heading 5 — 16px</Typography>
          <Typography variant="h6">Heading 6 — 14px</Typography>
          <Typography variant="bodyLg">Body Large — 18px readable paragraph copy.</Typography>
          <Typography variant="bodyMd">Body Medium — 16px default UI body text.</Typography>
          <Typography variant="bodySm" color="weak">
            Body Small — 14px secondary or helper text.
          </Typography>
          <Typography variant="captionSm" color="weak">
            Caption Small — 14px metadata label
          </Typography>
        </DemoColumn>
      </DemoSection>

      <DemoSection
        title="Spacing, Shape & Elevation"
        category="Tokens"
        description="4px spatial scale, border radii, and shadow elevation tokens."
      >
        <DemoGroup label="Spacing">
          <DemoColumn>
            {SPACING_TOKENS.map((item) => (
              <div key={item.name} {...stylex.props(styles.spacingRow)}>
                <span {...stylex.props(styles.spacingLabel)}>{item.name}</span>
                <div {...stylex.props(styles.spacingBar, styles[item.key])} />
              </div>
            ))}
          </DemoColumn>
        </DemoGroup>

        <DemoGroup label="Shape (Border Radius)">
          <DemoRow>
            {RADIUS_TOKENS.map((item) => (
              <div key={item.name} {...stylex.props(styles.radiusBox, styles[item.key])}>
                {item.name}
              </div>
            ))}
          </DemoRow>
        </DemoGroup>

        <DemoGroup label="Elevation">
          <DemoRow>
            {ELEVATION_TOKENS.map((item) => (
              <div key={item.name} {...stylex.props(styles.elevBox, styles[item.key])}>
                {item.name}
              </div>
            ))}
          </DemoRow>
        </DemoGroup>
      </DemoSection>
    </div>
  );
}
