import React from 'react';
import { IconButton } from '@floogic/ui';
import { Bell, Plus, Settings, Trash2, X } from 'lucide-react';
import { DemoGroup, DemoInverseSurface, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'icon-button',
  title: 'IconButton',
  category: 'Actions',
  description: 'Square icon-only button with enforced aria-label.',
};

export default function IconButtonDemo() {
  return (
    <>
      <DemoGroup label="Variants & Tones">
        <DemoRow>
          <IconButton aria-label="Add item" variant="primary" tone="brand">
            <Plus size={16} />
          </IconButton>
          <IconButton aria-label="Notifications" variant="secondary" tone="neutral">
            <Bell size={16} />
          </IconButton>
          <IconButton aria-label="Settings" variant="tertiary" tone="neutral">
            <Settings size={16} />
          </IconButton>
          <IconButton aria-label="Delete" variant="secondary" tone="destructive">
            <Trash2 size={16} />
          </IconButton>
          <IconButton aria-label="Disabled action" variant="secondary" tone="neutral" disabled>
            <X size={16} />
          </IconButton>
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Sizes">
        <DemoRow>
          <IconButton aria-label="Small" size="small" variant="secondary" tone="brand">
            <Plus size={14} />
          </IconButton>
          <IconButton aria-label="Medium" size="medium" variant="secondary" tone="brand">
            <Plus size={16} />
          </IconButton>
          <IconButton aria-label="Large" size="large" variant="secondary" tone="brand">
            <Plus size={18} />
          </IconButton>
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Inverse">
        <DemoInverseSurface>
          <IconButton aria-label="Close" variant="tertiary" tone="inverse">
            <X size={16} />
          </IconButton>
          <IconButton aria-label="Add" variant="primary" tone="inverse">
            <Plus size={16} />
          </IconButton>
        </DemoInverseSurface>
      </DemoGroup>
    </>
  );
}
