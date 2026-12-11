import type React from 'react';

export type DemoCategory =
  | 'Actions'
  | 'Forms & Inputs'
  | 'Data Display'
  | 'Feedback'
  | 'Navigation'
  | 'Overlays & Layout';

export const CATEGORY_ORDER: DemoCategory[] = [
  'Actions',
  'Forms & Inputs',
  'Data Display',
  'Feedback',
  'Navigation',
  'Overlays & Layout',
];

export interface DemoMeta {
  id: string;
  title: string;
  category: DemoCategory;
  description?: string;
}

export interface DemoModule {
  meta: DemoMeta;
  default: React.ComponentType;
}

export interface DemoEntry {
  meta: DemoMeta;
  Component: React.ComponentType;
}
