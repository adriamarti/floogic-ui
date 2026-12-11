import React, { useState } from 'react';
import { RadioGroup } from '@floogic/ui';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'radio-group',
  title: 'RadioGroup',
  category: 'Forms & Inputs',
  description: 'Single-choice radio groups in vertical and horizontal layouts.',
};

export default function RadioGroupDemo() {
  const [plan, setPlan] = useState('pro');

  return (
    <DemoGrid>
      <RadioGroup value={plan} onValueChange={setPlan}>
        <RadioGroup.Label>Workspace plan</RadioGroup.Label>
        <RadioGroup.Item value="free">Free — Personal projects</RadioGroup.Item>
        <RadioGroup.Item value="pro">Pro — Growing design teams</RadioGroup.Item>
        <RadioGroup.Item value="enterprise">Enterprise — Custom SLA</RadioGroup.Item>
        <RadioGroup.Hint>Current selection: {plan}</RadioGroup.Hint>
      </RadioGroup>

      <RadioGroup layout="horizontal" defaultValue="comfortable">
        <RadioGroup.Label>Density</RadioGroup.Label>
        <RadioGroup.Item value="compact">Compact</RadioGroup.Item>
        <RadioGroup.Item value="comfortable">Comfortable</RadioGroup.Item>
        <RadioGroup.Item value="spacious">Spacious</RadioGroup.Item>
      </RadioGroup>
    </DemoGrid>
  );
}
