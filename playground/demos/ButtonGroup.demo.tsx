import React from 'react';
import { Button, ButtonGroup } from '@floogic/ui';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'button-group',
  title: 'ButtonGroup',
  category: 'Actions',
  description: 'Grouped action buttons aligned in a shared layout.',
};

export default function ButtonGroupDemo() {
  return (
    <DemoGroup label="Action Bar">
      <DemoRow>
        <ButtonGroup>
          <Button variant="secondary" tone="neutral">
            <Button.Label>Cancel</Button.Label>
          </Button>
          <Button variant="primary" tone="brand">
            <Button.Label>Save Changes</Button.Label>
          </Button>
        </ButtonGroup>

        <ButtonGroup>
          <Button variant="secondary" tone="neutral" size="small">
            <Button.Label>Left</Button.Label>
          </Button>
          <Button variant="secondary" tone="neutral" size="small">
            <Button.Label>Center</Button.Label>
          </Button>
          <Button variant="secondary" tone="neutral" size="small">
            <Button.Label>Right</Button.Label>
          </Button>
        </ButtonGroup>
      </DemoRow>
    </DemoGroup>
  );
}
