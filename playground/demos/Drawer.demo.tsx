import React, { useState } from 'react';
import { Button, Drawer } from '@floogic/ui';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'drawer',
  title: 'Drawer',
  category: 'Overlays & Layout',
  description: 'Sliding side or edge panel overlays.',
};

export default function DrawerDemo() {
  const [position, setPosition] = useState<'left' | 'right' | 'bottom' | null>(null);

  return (
    <DemoGroup label="Positions">
      <DemoRow>
        {(['left', 'right', 'bottom'] as const).map((pos) => (
          <Button
            key={pos}
            variant="secondary"
            tone="neutral"
            onClick={() => setPosition(pos)}
          >
            <Button.Label>Open {pos} drawer</Button.Label>
          </Button>
        ))}
      </DemoRow>

      <Drawer open={position !== null} onOpenChange={(open) => !open && setPosition(null)}>
        <Drawer.Content position={position ?? 'right'} size="medium">
          <Drawer.Header>
            <Drawer.Title>Inspector Drawer ({position})</Drawer.Title>
            <Drawer.CloseButton aria-label="Close drawer" />
          </Drawer.Header>
          <Drawer.Body>
            <Drawer.Description>
              Inspect spacing, overlay backdrop, slide transitions, and theme contrast in real time.
            </Drawer.Description>
          </Drawer.Body>
          <Drawer.Footer>
            <Button variant="secondary" tone="neutral" onClick={() => setPosition(null)}>
              <Button.Label>Close</Button.Label>
            </Button>
            <Button variant="primary" tone="brand" onClick={() => setPosition(null)}>
              <Button.Label>Apply</Button.Label>
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </DemoGroup>
  );
}
