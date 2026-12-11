import React from 'react';
import { Button, IconButton, Tooltip } from '@floogic/ui';
import { HelpCircle } from 'lucide-react';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'tooltip',
  title: 'Tooltip',
  category: 'Overlays & Layout',
  description: 'Contextual hover/focus helper overlays.',
};

export default function TooltipDemo() {
  return (
    <DemoGroup label="Hover or Focus">
      <DemoRow>
        <Tooltip>
          <Tooltip.Trigger asChild>
            <Button variant="secondary" tone="neutral">
              <Button.Label>Hover for tooltip</Button.Label>
            </Button>
          </Tooltip.Trigger>
          <Tooltip.Content showArrow>
            Helpful context shown on hover or keyboard focus
          </Tooltip.Content>
        </Tooltip>

        <Tooltip>
          <Tooltip.Trigger asChild>
            <IconButton aria-label="Help information" variant="tertiary" tone="neutral">
              <HelpCircle size={16} />
            </IconButton>
          </Tooltip.Trigger>
          <Tooltip.Content side="right">
            Tooltips work with IconButton triggers too
          </Tooltip.Content>
        </Tooltip>
      </DemoRow>
    </DemoGroup>
  );
}
