import React, { useState } from 'react';
import { Button, Progress } from '@floogic/ui';
import { DemoColumn, DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'progress',
  title: 'Progress',
  category: 'Feedback',
  description: 'Linear progress indicator with optional percentage label.',
};

export default function ProgressDemo() {
  const [value, setValue] = useState(64);

  return (
    <DemoGroup label="Interactive & Static">
      <DemoColumn>
        <Progress value={value} showLabel />
        <DemoRow>
          <Button
            size="small"
            variant="secondary"
            tone="neutral"
            onClick={() => setValue((v) => Math.max(0, v - 15))}
          >
            <Button.Label>-15%</Button.Label>
          </Button>
          <Button
            size="small"
            variant="secondary"
            tone="neutral"
            onClick={() => setValue((v) => Math.min(100, v + 15))}
          >
            <Button.Label>+15%</Button.Label>
          </Button>
        </DemoRow>
        <Progress value={25} />
        <Progress value={100} showLabel />
      </DemoColumn>
    </DemoGroup>
  );
}
