import React, { useState } from 'react';
import { Button, Modal, Typography } from '@floogic/ui';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'modal',
  title: 'Modal',
  category: 'Overlays & Layout',
  description: 'Accessible dialog overlay with small, medium, and large sizes.',
};

export default function ModalDemo() {
  const [size, setSize] = useState<'small' | 'medium' | 'large' | null>(null);

  return (
    <DemoGroup label="Sizes">
      <DemoRow>
        {(['small', 'medium', 'large'] as const).map((modalSize) => (
          <Button
            key={modalSize}
            variant="secondary"
            tone="neutral"
            onClick={() => setSize(modalSize)}
          >
            <Button.Label>Open {modalSize} modal</Button.Label>
          </Button>
        ))}
      </DemoRow>

      <Modal open={size !== null} onOpenChange={(open) => !open && setSize(null)}>
        <Modal.Content size={size ?? 'medium'}>
          <Modal.Header>
            <Modal.Title>Confirm token update ({size})</Modal.Title>
            <Modal.CloseButton aria-label="Close modal" />
          </Modal.Header>
          <Modal.Body>
            <Modal.Description>
              This modal renders inside a Radix portal and inherits the active Light / Dark StyleX
              theme from the document root.
            </Modal.Description>
            <Typography variant="bodySm" color="weak">
              Press Escape or click outside to dismiss.
            </Typography>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" tone="neutral" onClick={() => setSize(null)}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button variant="primary" tone="brand" onClick={() => setSize(null)}>
              <Button.Label>Confirm</Button.Label>
            </Button>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </DemoGroup>
  );
}
