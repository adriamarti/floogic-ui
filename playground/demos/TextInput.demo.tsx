import React, { useState } from 'react';
import { TextInput } from '@floogic/ui';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'text-input',
  title: 'TextInput',
  category: 'Forms & Inputs',
  description: 'Single-line text input with label, hint, error, required, and disabled states.',
};

export default function TextInputDemo() {
  const [email, setEmail] = useState('designer@floogic.io');

  return (
    <DemoGrid>
      <TextInput required>
        <TextInput.Label>Email address</TextInput.Label>
        <TextInput.Field
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <TextInput.Hint>We will only use this for workspace alerts.</TextInput.Hint>
      </TextInput>

      <TextInput invalid required>
        <TextInput.Label>Project slug</TextInput.Label>
        <TextInput.Field defaultValue="Invalid Slug!" />
        <TextInput.Error>Use lowercase letters and hyphens only.</TextInput.Error>
      </TextInput>

      <TextInput disabled>
        <TextInput.Label>Organization ID</TextInput.Label>
        <TextInput.Field defaultValue="org_floogic_01" />
        <TextInput.Hint>Read-only workspace identifier.</TextInput.Hint>
      </TextInput>
    </DemoGrid>
  );
}
