import React from 'react';
import { Alert, Button } from '@floogic/ui';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { DemoColumn, DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'alert',
  title: 'Alert',
  category: 'Feedback',
  description: 'Contextual status messages across tones and layouts.',
};

export default function AlertDemo() {
  return (
    <DemoGroup label="Tones">
      <DemoColumn>
        <Alert tone="information">
          <Alert.Icon>
            <Info size={18} />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Heading>Information</Alert.Heading>
            <Alert.Description>A new version of Floogic UI is available to review.</Alert.Description>
          </Alert.Content>
        </Alert>

        <Alert tone="success" borderLeft>
          <Alert.Icon>
            <CheckCircle2 size={18} />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Heading>Changes published</Alert.Heading>
            <Alert.Description>Design tokens compiled and verified with zero errors.</Alert.Description>
          </Alert.Content>
        </Alert>

        <Alert tone="warning" layout="horizontal">
          <Alert.Icon>
            <AlertTriangle size={18} />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Heading>Unsaved tokens</Alert.Heading>
            <Alert.Description>Run yarn build before cutting a release changeset.</Alert.Description>
          </Alert.Content>
          <Alert.Actions>
            <Button size="small" variant="secondary" tone="neutral">
              <Button.Label>Review</Button.Label>
            </Button>
          </Alert.Actions>
        </Alert>

        <Alert tone="error">
          <Alert.Icon>
            <AlertCircle size={18} />
          </Alert.Icon>
          <Alert.Content>
            <Alert.Heading>Validation failed</Alert.Heading>
            <Alert.Description>One or more required fields need attention.</Alert.Description>
          </Alert.Content>
          <Alert.CloseButton aria-label="Dismiss alert" />
        </Alert>

        <Alert tone="neutral">
          <Alert.Content>
            <Alert.Heading>Neutral note</Alert.Heading>
            <Alert.Description>Helpful supporting context without status urgency.</Alert.Description>
          </Alert.Content>
        </Alert>
      </DemoColumn>
    </DemoGroup>
  );
}
