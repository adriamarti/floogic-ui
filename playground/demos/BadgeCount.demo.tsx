import React from 'react';
import { BadgeCount } from '@floogic/ui';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'badge-count',
  title: 'BadgeCount',
  category: 'Data Display',
  description: 'Numeric counter pills with tone, emphasis, size, and max overflow.',
};

export default function BadgeCountDemo() {
  return (
    <>
      <DemoGroup label="Tones">
        <DemoRow>
          <BadgeCount count={3} tone="neutral" />
          <BadgeCount count={12} tone="brand" />
          <BadgeCount count={5} tone="success" />
          <BadgeCount count={8} tone="warning" />
          <BadgeCount count={120} max={99} tone="error" />
          <BadgeCount count={4} tone="information" />
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Emphasis & Sizes">
        <DemoRow>
          <BadgeCount count={7} tone="brand" emphasis="strong" />
          <BadgeCount count={7} tone="brand" emphasis="moderate" />
          <BadgeCount count={7} tone="brand" emphasis="weak" />
          <BadgeCount count={9} tone="error" size="small" />
          <BadgeCount count={9} tone="error" size="medium" />
          <BadgeCount count={9} tone="error" size="large" />
        </DemoRow>
      </DemoGroup>
    </>
  );
}
