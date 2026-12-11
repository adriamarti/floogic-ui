import React, { useState } from 'react';
import { SegmentedControl } from '@floogic/ui';
import { Grid, List } from 'lucide-react';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'segmented-control',
  title: 'SegmentedControl',
  category: 'Navigation',
  description: 'Compact horizontal option switchers in small and medium sizes.',
};

export default function SegmentedControlDemo() {
  const [period, setPeriod] = useState('week');
  const [view, setView] = useState('grid');

  return (
    <DemoGroup label="Sizes & Icon Items">
      <DemoRow>
        <SegmentedControl value={period} onValueChange={setPeriod} size="medium">
          <SegmentedControl.Item value="day">
            <SegmentedControl.Label>Day</SegmentedControl.Label>
          </SegmentedControl.Item>
          <SegmentedControl.Item value="week">
            <SegmentedControl.Label>Week</SegmentedControl.Label>
          </SegmentedControl.Item>
          <SegmentedControl.Item value="month">
            <SegmentedControl.Label>Month</SegmentedControl.Label>
          </SegmentedControl.Item>
        </SegmentedControl>

        <SegmentedControl value={view} onValueChange={setView} size="small">
          <SegmentedControl.Item value="grid">
            <SegmentedControl.Icon>
              <Grid size={14} />
            </SegmentedControl.Icon>
            <SegmentedControl.Label>Grid</SegmentedControl.Label>
          </SegmentedControl.Item>
          <SegmentedControl.Item value="list">
            <SegmentedControl.Icon>
              <List size={14} />
            </SegmentedControl.Icon>
            <SegmentedControl.Label>List</SegmentedControl.Label>
          </SegmentedControl.Item>
        </SegmentedControl>
      </DemoRow>
    </DemoGroup>
  );
}
