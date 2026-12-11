import React from 'react';
import { BadgeDot } from '@floogic/ui';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'badge-dot',
  title: 'BadgeDot',
  category: 'Data Display',
  description: 'Presence and notification indicator dots.',
};

export default function BadgeDotDemo() {
  return (
    <>
      <DemoGroup label="Statuses">
        <DemoRow>
          <BadgeDot status="online" />
          <BadgeDot status="busy" />
          <BadgeDot status="away" />
          <BadgeDot status="offline" />
          <BadgeDot status="notification" />
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Sizes">
        <DemoRow>
          <BadgeDot status="online" size="small" />
          <BadgeDot status="online" size="medium" />
          <BadgeDot status="online" size="large" />
        </DemoRow>
      </DemoGroup>
    </>
  );
}
