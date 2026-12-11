import React from 'react';
import { Avatar, Button, HoverCard, Typography } from '@floogic/ui';
import { DemoColumn, DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'hover-card',
  title: 'HoverCard',
  category: 'Overlays & Layout',
  description: 'Rich preview card revealed on hover.',
};

export default function HoverCardDemo() {
  return (
    <DemoGroup label="Preview Card">
      <DemoRow>
        <HoverCard openDelay={150}>
          <HoverCard.Trigger asChild>
            <Button variant="tertiary" tone="brand">
              <Button.Label>@floogic/ui</Button.Label>
            </Button>
          </HoverCard.Trigger>
          <HoverCard.Content>
            <DemoColumn>
              <Avatar.Label title="Floogic Design System" description="@floogic/ui">
                <Avatar size="medium">
                  <Avatar.Fallback tone="brand">FL</Avatar.Fallback>
                </Avatar>
              </Avatar.Label>
              <Typography variant="bodySm" color="weak">
                Token-driven React components powered by StyleX and Radix UI primitives.
              </Typography>
            </DemoColumn>
          </HoverCard.Content>
        </HoverCard>
      </DemoRow>
    </DemoGroup>
  );
}
