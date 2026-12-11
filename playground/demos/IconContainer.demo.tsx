import React from 'react';
import { IconContainer } from '@floogic/ui';
import { AlertTriangle, Check, Info, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'icon-container',
  title: 'IconContainer',
  category: 'Data Display',
  description: 'Shaped icon wrappers across tones, variants, shapes, and sizes.',
};

export default function IconContainerDemo() {
  return (
    <>
      <DemoGroup label="Tones (Filled)">
        <DemoRow>
          <IconContainer tone="neutral" variant="filled">
            <Layers size={18} />
          </IconContainer>
          <IconContainer tone="brand" variant="filled">
            <Sparkles size={18} />
          </IconContainer>
          <IconContainer tone="success" variant="filled">
            <Check size={18} />
          </IconContainer>
          <IconContainer tone="warning" variant="filled">
            <AlertTriangle size={18} />
          </IconContainer>
          <IconContainer tone="destructive" variant="filled">
            <ShieldAlert size={18} />
          </IconContainer>
          <IconContainer tone="information" variant="filled">
            <Info size={18} />
          </IconContainer>
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Variants, Shapes & Sizes">
        <DemoRow>
          <IconContainer tone="brand" variant="stroked" shape="circle" size="sm">
            <Sparkles size={14} />
          </IconContainer>
          <IconContainer tone="brand" variant="stroked" shape="square" size="md">
            <Sparkles size={18} />
          </IconContainer>
          <IconContainer tone="brand" variant="ghost" shape="circle" size="lg">
            <Sparkles size={22} />
          </IconContainer>
        </DemoRow>
      </DemoGroup>
    </>
  );
}
