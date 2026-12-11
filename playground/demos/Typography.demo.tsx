import React from 'react';
import { Typography } from '@floogic/ui';
import { DemoColumn, DemoGroup, DemoInverseSurface, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'typography',
  title: 'Typography',
  category: 'Data Display',
  description: 'Semantic text scale, weights, and color tokens.',
};

export default function TypographyDemo() {
  return (
    <>
      <DemoGroup label="Scale">
        <DemoColumn>
          <Typography variant="h1">Heading 1</Typography>
          <Typography variant="h2">Heading 2</Typography>
          <Typography variant="h3">Heading 3</Typography>
          <Typography variant="h4">Heading 4</Typography>
          <Typography variant="bodyMd">
            Body Medium — The quick brown fox jumps over the lazy dog.
          </Typography>
          <Typography variant="bodySm" color="weak">
            Body Small — Supporting text with weaker visual hierarchy.
          </Typography>
          <Typography variant="captionSm" color="weak">
            CAPTION SMALL — METADATA
          </Typography>
        </DemoColumn>
      </DemoGroup>

      <DemoGroup label="Semantic Colors">
        <DemoRow>
          <Typography color="strong">Strong</Typography>
          <Typography color="weak">Weak</Typography>
          <Typography color="brand">Brand</Typography>
          <Typography color="success">Success</Typography>
          <Typography color="warning">Warning</Typography>
          <Typography color="error">Error</Typography>
          <Typography color="disabled">Disabled</Typography>
        </DemoRow>
        <DemoInverseSurface>
          <Typography color="inverseStrong">Inverse Strong</Typography>
          <Typography color="inverseWeak">Inverse Weak</Typography>
        </DemoInverseSurface>
      </DemoGroup>
    </>
  );
}
