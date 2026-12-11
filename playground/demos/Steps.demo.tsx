import React, { useState } from 'react';
import { Button, Steps } from '@floogic/ui';
import { DemoColumn, DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'steps',
  title: 'Steps',
  category: 'Navigation',
  description: 'Multi-step progress indicator with optional back trigger.',
};

export default function StepsDemo() {
  const [step, setStep] = useState(2);
  const totalSteps = 4;

  return (
    <DemoGroup label="Interactive Stepper">
      <DemoColumn>
        <Steps
          currentStep={step}
          totalSteps={totalSteps}
          onBack={step > 1 ? () => setStep((s) => Math.max(1, s - 1)) : undefined}
        />
        <DemoRow>
          <Button
            size="small"
            variant="secondary"
            tone="neutral"
            disabled={step <= 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
          >
            <Button.Label>Previous</Button.Label>
          </Button>
          <Button
            size="small"
            variant="primary"
            tone="brand"
            disabled={step >= totalSteps}
            onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
          >
            <Button.Label>Next Step</Button.Label>
          </Button>
        </DemoRow>
      </DemoColumn>
    </DemoGroup>
  );
}
