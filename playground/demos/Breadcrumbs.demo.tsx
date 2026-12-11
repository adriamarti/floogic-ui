import React from 'react';
import { Breadcrumbs } from '@floogic/ui';
import { DemoColumn, DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'breadcrumbs',
  title: 'Breadcrumbs',
  category: 'Navigation',
  description: 'Hierarchical path trail with automatic collapse support.',
};

export default function BreadcrumbsDemo() {
  return (
    <DemoGroup label="Standard & Collapsible">
      <DemoColumn>
        <Breadcrumbs>
          <Breadcrumbs.Item href="#breadcrumbs">Workspace</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#breadcrumbs">Components</Breadcrumbs.Item>
          <Breadcrumbs.Item isCurrent>Breadcrumbs</Breadcrumbs.Item>
        </Breadcrumbs>

        <Breadcrumbs itemsBeforeCollapse={2}>
          <Breadcrumbs.Item href="#breadcrumbs">Home</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#breadcrumbs">Design System</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#breadcrumbs">Navigation</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#breadcrumbs">Trails</Breadcrumbs.Item>
          <Breadcrumbs.Item isCurrent>Current Page</Breadcrumbs.Item>
        </Breadcrumbs>
      </DemoColumn>
    </DemoGroup>
  );
}
