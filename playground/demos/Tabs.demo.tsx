import React from 'react';
import { Tabs, Typography } from '@floogic/ui';
import { Code2, Palette, ShieldCheck } from 'lucide-react';
import { DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'tabs',
  title: 'Tabs',
  category: 'Navigation',
  description: 'Tabbed navigation panels with icons and labels.',
};

export default function TabsDemo() {
  return (
    <DemoGroup label="Default Tabs">
      <Tabs defaultValue="tokens">
        <Tabs.List>
          <Tabs.Item value="tokens">
            <Tabs.Icon>
              <Palette size={15} />
            </Tabs.Icon>
            <Tabs.Label>Tokens</Tabs.Label>
          </Tabs.Item>
          <Tabs.Item value="api">
            <Tabs.Icon>
              <Code2 size={15} />
            </Tabs.Icon>
            <Tabs.Label>API</Tabs.Label>
          </Tabs.Item>
          <Tabs.Item value="a11y">
            <Tabs.Icon>
              <ShieldCheck size={15} />
            </Tabs.Icon>
            <Tabs.Label>Accessibility</Tabs.Label>
          </Tabs.Item>
        </Tabs.List>
        <Tabs.Panel value="tokens">
          <Typography variant="bodySm" color="weak">
            Every visual value resolves from StyleX design tokens with light/dark theme support.
          </Typography>
        </Tabs.Panel>
        <Tabs.Panel value="api">
          <Typography variant="bodySm" color="weak">
            Components follow a strict compound export pattern with universal stylex prop overrides.
          </Typography>
        </Tabs.Panel>
        <Tabs.Panel value="a11y">
          <Typography variant="bodySm" color="weak">
            Keyboard navigation and ARIA roles are inherited from Radix UI primitives.
          </Typography>
        </Tabs.Panel>
      </Tabs>
    </DemoGroup>
  );
}
