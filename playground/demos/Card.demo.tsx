import React from 'react';
import { Button, Card, IconContainer } from '@floogic/ui';
import { Palette } from 'lucide-react';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'card',
  title: 'Card',
  category: 'Data Display',
  description: 'Vertical, horizontal, and reactive cards with compound subcomponents.',
};

export default function CardDemo() {
  return (
    <DemoGrid>
      <Card>
        <Card.Content>
          <Card.Icon>
            <IconContainer tone="brand" variant="filled" shape="square">
              <Palette size={18} />
            </IconContainer>
          </Card.Icon>
          <Card.Heading>Token-Driven Surfaces</Card.Heading>
          <Card.Description>
            Cards inherit raised surfaces, hairline borders, and elevation directly from StyleX
            tokens.
          </Card.Description>
          <Card.Footer>
            <Button size="small" variant="primary" tone="brand">
              <Button.Label>Inspect</Button.Label>
            </Button>
          </Card.Footer>
        </Card.Content>
      </Card>

      <Card reactive onClick={() => undefined}>
        <Card.Content>
          <Card.Heading>Reactive Card</Card.Heading>
          <Card.Description>
            Hover or focus this card to inspect interactive border, surface, and elevation
            transitions.
          </Card.Description>
        </Card.Content>
      </Card>
    </DemoGrid>
  );
}
