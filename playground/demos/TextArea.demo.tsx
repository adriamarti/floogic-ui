import React, { useState } from 'react';
import { TextArea } from '@floogic/ui';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'text-area',
  title: 'TextArea',
  category: 'Forms & Inputs',
  description: 'Multi-line text input with label, hint, validation, and disabled states.',
};

export default function TextAreaDemo() {
  const [notes, setNotes] = useState('Testing color contrast across raised and sunken surfaces.');

  return (
    <DemoGrid>
      <TextArea>
        <TextArea.Label>Release notes</TextArea.Label>
        <TextArea.Field
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Describe what changed..."
        />
        <TextArea.Hint>Markdown supported in changelogs.</TextArea.Hint>
      </TextArea>

      <TextArea invalid required>
        <TextArea.Label>Rejection reason</TextArea.Label>
        <TextArea.Field rows={3} placeholder="Explain why this request was declined" />
        <TextArea.Error>Please provide at least 10 characters.</TextArea.Error>
      </TextArea>
    </DemoGrid>
  );
}
