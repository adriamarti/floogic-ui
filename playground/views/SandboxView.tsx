import React, { useState } from 'react';
import { Button, Card, TextInput, Switch, Badge, Typography } from '@floogic/ui';
import { Sparkles } from 'lucide-react';
import { DemoColumn, DemoRow, DemoSection } from '../components/DemoSection';

/**
 * Scratchpad for ad-hoc experiments while developing or debugging components.
 * Edit this file freely to test combinations without modifying component demos.
 */
export function SandboxView() {
  const [name, setName] = useState('Floogic');
  const [enabled, setEnabled] = useState(true);

  return (
    <DemoSection
      title="Sandbox"
      category="Scratchpad"
      description="Edit playground/views/SandboxView.tsx to quickly test compositions, edge cases, or bug reproductions."
    >
      <Card>
        <Card.Content>
          <DemoRow>
            <Badge tone={enabled ? 'success' : 'neutral'}>
              <Badge.Label>{enabled ? 'Active' : 'Paused'}</Badge.Label>
            </Badge>
            <Typography variant="bodySm" color="weak">
              Live interactive scratchpad
            </Typography>
          </DemoRow>

          <Card.Heading>Hello, {name || 'world'}</Card.Heading>
          <Card.Description>
            Combine any Floogic UI components here and see changes immediately with Vite HMR.
          </Card.Description>

          <DemoColumn>
            <TextInput>
              <TextInput.Label>Preview name</TextInput.Label>
              <TextInput.Field
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type something..."
              />
            </TextInput>

            <Switch>
              <Switch.Field checked={enabled} onCheckedChange={setEnabled} />
              <Switch.Label>Enable active badge</Switch.Label>
            </Switch>
          </DemoColumn>

          <Card.Footer>
            <Button variant="primary" tone="brand" onClick={() => setName('Floogic UI')}>
              <Button.Icon>
                <Sparkles size={16} />
              </Button.Icon>
              <Button.Label>Reset Sample</Button.Label>
            </Button>
          </Card.Footer>
        </Card.Content>
      </Card>
    </DemoSection>
  );
}
