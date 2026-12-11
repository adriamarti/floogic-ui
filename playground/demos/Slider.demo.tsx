import React, { useState } from 'react';
import { Slider } from '@floogic/ui';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'slider',
  title: 'Slider',
  category: 'Forms & Inputs',
  description: 'Range sliders with live formatted values.',
};

export default function SliderDemo() {
  const [opacity, setOpacity] = useState([75]);
  const [radius, setRadius] = useState([6]);

  return (
    <DemoGrid>
      <Slider
        label="Surface opacity"
        value={opacity}
        onValueChange={setOpacity}
        min={0}
        max={100}
        formatValue={(v) => `${v}%`}
      />

      <Slider
        label="Corner radius"
        value={radius}
        onValueChange={setRadius}
        min={0}
        max={24}
        step={2}
        formatValue={(v) => `${v}px`}
      />
    </DemoGrid>
  );
}
