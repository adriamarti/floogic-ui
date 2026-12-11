import React from 'react';
import { Accordion } from '@floogic/ui';
import { DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'accordion',
  title: 'Accordion',
  category: 'Overlays & Layout',
  description: 'Collapsible disclosure panels built on Radix Accordion.',
};

export default function AccordionDemo() {
  return (
    <DemoGroup label="Single Collapsible">
      <Accordion type="single" collapsible defaultValue="tokens">
        <Accordion.Item value="tokens">
          <Accordion.Header>
            <Accordion.Trigger>How are color tokens themed?</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            Tokens use StyleX defineVars with prefers-color-scheme defaults and explicit lightTheme
            / darkTheme overrides.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="overrides">
          <Accordion.Header>
            <Accordion.Trigger>Can I override styles per component?</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            Yes. Every root and subcomponent accepts a stylex prop alongside standard className and
            style attributes.
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="bundle">
          <Accordion.Header>
            <Accordion.Trigger>Is this playground shipped in dist/?</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            No. The playground uses its own Vite config and is completely excluded from the
            published package.
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </DemoGroup>
  );
}
