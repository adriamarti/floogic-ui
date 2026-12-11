import React from 'react';
import { Button } from '@floogic/ui';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { DemoGroup, DemoInverseSurface, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'button',
  title: 'Button',
  category: 'Actions',
  description: 'Variants, tones, sizes, icons, disabled state, and inverse surface.',
};

export default function ButtonDemo() {
  return (
    <>
      <DemoGroup label="Variants & Tones">
        <DemoRow>
          <Button variant="primary" tone="brand">
            <Button.Label>Primary Brand</Button.Label>
          </Button>
          <Button variant="primary" tone="neutral">
            <Button.Label>Primary Neutral</Button.Label>
          </Button>
          <Button variant="primary" tone="destructive">
            <Button.Icon>
              <Trash2 size={16} />
            </Button.Icon>
            <Button.Label>Destructive</Button.Label>
          </Button>
        </DemoRow>
        <DemoRow>
          <Button variant="secondary" tone="brand">
            <Button.Label>Secondary Brand</Button.Label>
          </Button>
          <Button variant="secondary" tone="neutral">
            <Button.Label>Secondary Neutral</Button.Label>
          </Button>
          <Button variant="secondary" tone="destructive">
            <Button.Label>Secondary Destructive</Button.Label>
          </Button>
        </DemoRow>
        <DemoRow>
          <Button variant="tertiary" tone="brand">
            <Button.Label>Tertiary Brand</Button.Label>
          </Button>
          <Button variant="tertiary" tone="neutral">
            <Button.Label>Tertiary Neutral</Button.Label>
          </Button>
          <Button variant="tertiary" tone="destructive">
            <Button.Label>Tertiary Destructive</Button.Label>
          </Button>
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Sizes, Icons & Disabled">
        <DemoRow>
          <Button size="small" variant="primary" tone="brand">
            <Button.Label>Small</Button.Label>
          </Button>
          <Button size="medium" variant="primary" tone="brand">
            <Button.Icon>
              <Plus size={16} />
            </Button.Icon>
            <Button.Label>Medium</Button.Label>
          </Button>
          <Button size="large" variant="primary" tone="brand">
            <Button.Label>Large</Button.Label>
            <Button.Icon>
              <ArrowRight size={16} />
            </Button.Icon>
          </Button>
          <Button variant="primary" tone="brand" disabled>
            <Button.Label>Disabled</Button.Label>
          </Button>
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Inverse Tone">
        <DemoInverseSurface>
          <Button variant="primary" tone="inverse">
            <Button.Label>Primary Inverse</Button.Label>
          </Button>
          <Button variant="secondary" tone="inverse">
            <Button.Label>Secondary Inverse</Button.Label>
          </Button>
          <Button variant="tertiary" tone="inverse">
            <Button.Label>Tertiary Inverse</Button.Label>
          </Button>
        </DemoInverseSurface>
      </DemoGroup>
    </>
  );
}
