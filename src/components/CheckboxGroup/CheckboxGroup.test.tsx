import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CheckboxGroup } from './CheckboxGroup';

describe('CheckboxGroup Component', () => {
  it('renders label and items in plain variant by default', () => {
    render(
      <CheckboxGroup defaultValue={['opt1']}>
        <CheckboxGroup.Label>Select Preferences</CheckboxGroup.Label>
        <CheckboxGroup.Item value="opt1">Option 1</CheckboxGroup.Item>
        <CheckboxGroup.Item value="opt2">Option 2</CheckboxGroup.Item>
      </CheckboxGroup>
    );

    expect(screen.getByText('Select Preferences')).toBeInTheDocument();
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Option 1' }).closest('label')).toBeNull();
  });

  it('triggers onValueChange when item checked state toggles', () => {
    const handleValueChange = vi.fn();
    render(
      <CheckboxGroup value={['opt1']} onValueChange={handleValueChange}>
        <CheckboxGroup.Label>Select Preferences</CheckboxGroup.Label>
        <CheckboxGroup.Item value="opt1">Option 1</CheckboxGroup.Item>
        <CheckboxGroup.Item value="opt2">Option 2</CheckboxGroup.Item>
      </CheckboxGroup>
    );

    const checkbox2 = screen.getByRole('checkbox', { name: 'Option 2' });
    fireEvent.click(checkbox2);

    expect(handleValueChange).toHaveBeenCalledWith(['opt1', 'opt2']);
  });

  it('supports card variant with full clickable tile', () => {
    const handleValueChange = vi.fn();
    render(
      <CheckboxGroup variant="card" value={['opt1']} onValueChange={handleValueChange}>
        <CheckboxGroup.Label>Select Add-ons</CheckboxGroup.Label>
        <CheckboxGroup.Item value="opt1">Analytics</CheckboxGroup.Item>
        <CheckboxGroup.Item value="opt2">Priority Support</CheckboxGroup.Item>
      </CheckboxGroup>
    );

    const analyticsCard = screen.getByText('Analytics').closest('label');
    expect(analyticsCard).toHaveAttribute('data-state', 'checked');

    const supportCheckbox = screen.getByRole('checkbox', { name: 'Priority Support' });
    fireEvent.click(supportCheckbox);

    expect(handleValueChange).toHaveBeenCalledWith(['opt1', 'opt2']);
  });
});
