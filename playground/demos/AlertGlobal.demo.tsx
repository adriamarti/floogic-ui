import React from 'react';
import { AlertGlobal, Button } from '@floogic/ui';
import { AlertTriangle, Info, Megaphone } from 'lucide-react';
import { DemoColumn, DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'alert-global',
  title: 'AlertGlobal',
  category: 'Feedback',
  description: 'Full-width system banners in solid and transparent variants.',
};

export default function AlertGlobalDemo() {
  return (
    <DemoGroup label="Banners">
      <DemoColumn>
        <AlertGlobal tone="brand" variant="solid">
          <AlertGlobal.Icon>
            <Megaphone size={16} />
          </AlertGlobal.Icon>
          <AlertGlobal.Content>
            <AlertGlobal.Description>
              Scheduled maintenance window starts Sunday at 02:00 UTC.
            </AlertGlobal.Description>
          </AlertGlobal.Content>
          <AlertGlobal.Actions>
            <Button size="small" variant="secondary" tone="inverse">
              <Button.Label>Details</Button.Label>
            </Button>
          </AlertGlobal.Actions>
          <AlertGlobal.CloseButton aria-label="Dismiss global alert" />
        </AlertGlobal>

        <AlertGlobal tone="warning" variant="solid">
          <AlertGlobal.Icon>
            <AlertTriangle size={16} />
          </AlertGlobal.Icon>
          <AlertGlobal.Content>
            <AlertGlobal.Description>
              API rate limits are approaching 85% of your monthly quota.
            </AlertGlobal.Description>
          </AlertGlobal.Content>
        </AlertGlobal>

        <AlertGlobal tone="information" variant="transparent">
          <AlertGlobal.Icon>
            <Info size={16} />
          </AlertGlobal.Icon>
          <AlertGlobal.Content>
            <AlertGlobal.Description>
              Transparent variant blends into the surrounding surface.
            </AlertGlobal.Description>
          </AlertGlobal.Content>
        </AlertGlobal>
      </DemoColumn>
    </DemoGroup>
  );
}
