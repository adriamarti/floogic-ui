import React from 'react';
import { Button, useToast } from '@floogic/ui';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'toast',
  title: 'Toast',
  category: 'Feedback',
  description: 'Transient notifications triggered via useToast() and rendered by <Toaster />.',
};

export default function ToastDemo() {
  const { toast } = useToast();

  return (
    <DemoGroup label="Trigger Toasts">
      <DemoRow>
        <Button
          variant="primary"
          tone="brand"
          onClick={() =>
            toast({
              title: 'Changes saved',
              description: 'Your color token adjustments are live.',
              tone: 'success',
            })
          }
        >
          <Button.Label>Success Toast</Button.Label>
        </Button>

        <Button
          variant="secondary"
          tone="neutral"
          onClick={() =>
            toast({
              title: 'Heads up',
              description: 'Background sync is currently paused.',
              tone: 'warning',
            })
          }
        >
          <Button.Label>Warning Toast</Button.Label>
        </Button>

        <Button
          variant="secondary"
          tone="destructive"
          onClick={() =>
            toast({
              title: 'Request failed',
              description: 'Unable to save settings. Please try again.',
              tone: 'error',
            })
          }
        >
          <Button.Label>Error Toast</Button.Label>
        </Button>

        <Button
          variant="tertiary"
          tone="brand"
          onClick={() =>
            toast({
              title: 'New comment',
              description: 'Alex left feedback on the Button component.',
              tone: 'information',
            })
          }
        >
          <Button.Label>Info Toast</Button.Label>
        </Button>
      </DemoRow>
    </DemoGroup>
  );
}
