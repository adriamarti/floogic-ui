import React from 'react';
import { Button, Popover, Typography } from '@floogic/ui';
import { DemoColumn, DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'popover',
  title: 'Popover',
  category: 'Overlays & Layout',
  description: 'Floating content anchored to an interactive trigger.',
};

export default function PopoverDemo() {
  return (
    <DemoGroup label="Anchored Popover">
      <DemoRow>
        <Popover>
          <Popover.Trigger asChild>
            <Button variant="secondary" tone="neutral">
              <Button.Label>Open Popover</Button.Label>
            </Button>
          </Popover.Trigger>
          <Popover.Content>
            <DemoColumn>
              <Typography variant="h6">Popover Surface</Typography>
              <Typography variant="bodySm" color="weak">
                Uses backgroundOverlay, elevation, and hairline border tokens.
              </Typography>
              <Popover.Close asChild>
                <Button size="small" variant="primary" tone="brand">
                  <Button.Label>Got it</Button.Label>
                </Button>
              </Popover.Close>
            </DemoColumn>
          </Popover.Content>
        </Popover>
      </DemoRow>
    </DemoGroup>
  );
}
