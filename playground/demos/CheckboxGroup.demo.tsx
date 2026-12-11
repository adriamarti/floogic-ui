import React, { useState } from 'react';
import { CheckboxGroup } from '@floogic/ui';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'checkbox-group',
  title: 'CheckboxGroup',
  category: 'Forms & Inputs',
  description: 'Multi-selection checkboxes in vertical and horizontal layouts.',
};

export default function CheckboxGroupDemo() {
  const [selected, setSelected] = useState<string[]>(['email', 'push']);

  return (
    <DemoGrid>
      <CheckboxGroup value={selected} onValueChange={setSelected}>
        <CheckboxGroup.Label>Notification channels</CheckboxGroup.Label>
        <CheckboxGroup.Item value="email">Email digests</CheckboxGroup.Item>
        <CheckboxGroup.Item value="push">Push notifications</CheckboxGroup.Item>
        <CheckboxGroup.Item value="sms">SMS alerts</CheckboxGroup.Item>
        <CheckboxGroup.Hint>Selected: {selected.join(', ') || 'none'}</CheckboxGroup.Hint>
      </CheckboxGroup>

      <CheckboxGroup layout="horizontal" invalid defaultValue={[]}>
        <CheckboxGroup.Label>Required agreements</CheckboxGroup.Label>
        <CheckboxGroup.Item value="tos">Terms of Service</CheckboxGroup.Item>
        <CheckboxGroup.Item value="privacy">Privacy Policy</CheckboxGroup.Item>
        <CheckboxGroup.Error>Select at least one option to continue.</CheckboxGroup.Error>
      </CheckboxGroup>
    </DemoGrid>
  );
}
