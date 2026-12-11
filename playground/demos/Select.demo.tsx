import React, { useState } from 'react';
import { Select } from '@floogic/ui';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'select',
  title: 'Select',
  category: 'Forms & Inputs',
  description: 'Single-select, searchable, and multi-select dropdown controls.',
};

export default function SelectDemo() {
  const [framework, setFramework] = useState('react');
  const [tags, setTags] = useState<string[]>(['tokens', 'a11y']);

  return (
    <DemoGrid>
      <Select value={framework} onValueChange={setFramework}>
        <Select.Label>Framework</Select.Label>
        <Select.Trigger placeholder="Select a framework..." />
        <Select.Content>
          <Select.Item value="react">React 19</Select.Item>
          <Select.Item value="vite">Vite 8</Select.Item>
          <Select.Item value="stylex">StyleX</Select.Item>
          <Select.Item value="radix">Radix UI</Select.Item>
        </Select.Content>
        <Select.Hint>Single selection dropdown.</Select.Hint>
      </Select>

      <Select multiselect searchable value={tags} onValueChange={setTags}>
        <Select.Label>Labels (Multi + Search)</Select.Label>
        <Select.Trigger placeholder="Filter & select labels..." />
        <Select.Content emptyMessage="No matching labels">
          <Select.Item value="tokens">Design Tokens</Select.Item>
          <Select.Item value="a11y">Accessibility</Select.Item>
          <Select.Item value="motion">Motion</Select.Item>
          <Select.Item value="docs">Documentation</Select.Item>
        </Select.Content>
        <Select.Hint>Selected: {tags.join(', ') || 'none'}</Select.Hint>
      </Select>

      <Select invalid>
        <Select.Label>Region</Select.Label>
        <Select.Trigger placeholder="Choose region..." />
        <Select.Content>
          <Select.Item value="eu">Europe (EU)</Select.Item>
          <Select.Item value="us">United States (US)</Select.Item>
        </Select.Content>
        <Select.Error>A deployment region is required.</Select.Error>
      </Select>
    </DemoGrid>
  );
}
