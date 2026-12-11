import React, { useState } from 'react';
import { Switch } from '@floogic/ui';
import { DemoColumn, DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'switch',
  title: 'Switch',
  category: 'Forms & Inputs',
  description: 'Binary toggle switches in active, inactive, and disabled states.',
};

export default function SwitchDemo() {
  const [autoSave, setAutoSave] = useState(true);
  const [beta, setBeta] = useState(false);

  return (
    <DemoGroup label="States">
      <DemoColumn>
        <Switch>
          <Switch.Field checked={autoSave} onCheckedChange={setAutoSave} />
          <Switch.Label>Auto-save token changes ({autoSave ? 'On' : 'Off'})</Switch.Label>
        </Switch>

        <Switch>
          <Switch.Field checked={beta} onCheckedChange={setBeta} />
          <Switch.Label>Enable experimental animations</Switch.Label>
        </Switch>

        <Switch disabled>
          <Switch.Field defaultChecked />
          <Switch.Label>Locked workspace policy (disabled)</Switch.Label>
        </Switch>
      </DemoColumn>
    </DemoGroup>
  );
}
