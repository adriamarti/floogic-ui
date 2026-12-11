import React from 'react';
import { Divider, Typography } from '@floogic/ui';
import { DemoColumn, DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'divider',
  title: 'Divider',
  category: 'Overlays & Layout',
  description: 'Weak and strong horizontal hairline separators.',
};

export default function DividerDemo() {
  return (
    <DemoGroup label="Weak vs Strong">
      <DemoColumn>
        <Typography variant="bodySm" color="weak">
          Weak divider (default)
        </Typography>
        <Divider type="weak" />
        <Typography variant="bodySm" color="weak">
          Strong divider
        </Typography>
        <Divider type="strong" />
      </DemoColumn>
    </DemoGroup>
  );
}
