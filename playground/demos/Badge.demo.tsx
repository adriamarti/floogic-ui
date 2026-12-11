import React from 'react';
import { Badge } from '@floogic/ui';
import { Check, Info, Sparkles } from 'lucide-react';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'badge',
  title: 'Badge',
  category: 'Data Display',
  description: 'Status tags across semantic tones and sizes.',
};

export default function BadgeDemo() {
  return (
    <>
      <DemoGroup label="Tones">
        <DemoRow>
          <Badge tone="neutral">
            <Badge.Label>Neutral</Badge.Label>
          </Badge>
          <Badge tone="brand">
            <Badge.Icon>
              <Sparkles size={12} />
            </Badge.Icon>
            <Badge.Label>Brand</Badge.Label>
          </Badge>
          <Badge tone="success">
            <Badge.Icon>
              <Check size={12} />
            </Badge.Icon>
            <Badge.Label>Success</Badge.Label>
          </Badge>
          <Badge tone="warning">
            <Badge.Label>Warning</Badge.Label>
          </Badge>
          <Badge tone="error">
            <Badge.Label>Error</Badge.Label>
          </Badge>
          <Badge tone="information">
            <Badge.Icon>
              <Info size={12} />
            </Badge.Icon>
            <Badge.Label>Information</Badge.Label>
          </Badge>
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Sizes">
        <DemoRow>
          <Badge size="small" tone="brand">
            <Badge.Label>Small</Badge.Label>
          </Badge>
          <Badge size="medium" tone="brand">
            <Badge.Label>Medium</Badge.Label>
          </Badge>
          <Badge size="large" tone="brand">
            <Badge.Label>Large</Badge.Label>
          </Badge>
        </DemoRow>
      </DemoGroup>
    </>
  );
}
