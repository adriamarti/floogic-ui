import React, { useState } from 'react';
import { DatePicker } from '@floogic/ui';
import { DemoGrid } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'date-picker',
  title: 'DatePicker',
  category: 'Forms & Inputs',
  description: 'Popover calendar date picker with validation and disabled states.',
};

export default function DatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <DemoGrid>
      <DatePicker value={date} onValueChange={setDate}>
        <DatePicker.Label>Release date</DatePicker.Label>
        <DatePicker.Trigger placeholder="Pick a date..." />
        <DatePicker.Hint>
          Selected: {date ? date.toLocaleDateString() : 'None'}
        </DatePicker.Hint>
      </DatePicker>

      <DatePicker invalid required>
        <DatePicker.Label>Deadline</DatePicker.Label>
        <DatePicker.Trigger placeholder="Required date..." />
        <DatePicker.Error>Please select a valid target date.</DatePicker.Error>
      </DatePicker>

      <DatePicker disabled defaultValue={new Date(2026, 0, 15)}>
        <DatePicker.Label>Created on</DatePicker.Label>
        <DatePicker.Trigger />
      </DatePicker>
    </DemoGrid>
  );
}
