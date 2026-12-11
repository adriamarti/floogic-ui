import React from 'react';
import { Avatar, BadgeDot } from '@floogic/ui';
import { DemoGroup, DemoRow } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'avatar',
  title: 'Avatar',
  category: 'Data Display',
  description: 'Avatars with fallback tones, sizes, status badges, labels, and groups.',
};

export default function AvatarDemo() {
  return (
    <>
      <DemoGroup label="Sizes & Fallback Tones">
        <DemoRow>
          <Avatar size="small">
            <Avatar.Fallback tone="neutral">AM</Avatar.Fallback>
          </Avatar>
          <Avatar size="medium">
            <Avatar.Fallback tone="brand">FL</Avatar.Fallback>
            <Avatar.Badge withRing>
              <BadgeDot status="online" size="small" />
            </Avatar.Badge>
          </Avatar>
          <Avatar size="large">
            <Avatar.Fallback tone="success">UI</Avatar.Fallback>
          </Avatar>
          <Avatar size="medium">
            <Avatar.Fallback tone="warning">DS</Avatar.Fallback>
          </Avatar>
          <Avatar size="medium">
            <Avatar.Fallback tone="error">ER</Avatar.Fallback>
          </Avatar>
        </DemoRow>
      </DemoGroup>

      <DemoGroup label="Avatar.Label & Avatar.Group">
        <DemoRow>
          <Avatar.Label title="Elena Torres" description="Design Systems Lead">
            <Avatar size="medium">
              <Avatar.Fallback tone="brand">ET</Avatar.Fallback>
            </Avatar>
          </Avatar.Label>

          <Avatar.Group limit={3}>
            <Avatar>
              <Avatar.Fallback tone="brand">AL</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback tone="success">BR</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback tone="warning">CM</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback tone="error">DP</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback tone="information">EV</Avatar.Fallback>
            </Avatar>
          </Avatar.Group>
        </DemoRow>
      </DemoGroup>
    </>
  );
}
