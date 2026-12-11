import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders label and icon correctly', () => {
    render(
      <Button variant="primary" tone="brand">
        <Button.Icon data-testid="button-icon">Icon</Button.Icon>
        <Button.Label>Click Me</Button.Label>
      </Button>
    );

    expect(screen.getByText('Click Me')).toBeInTheDocument();
    expect(screen.getByTestId('button-icon')).toBeInTheDocument();
  });

  it('triggers onClick handler when clicked', () => {
    const handleClick = vi.fn();
    render(
      <Button onClick={handleClick}>
        <Button.Label>Submit</Button.Label>
      </Button>
    );

    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not trigger onClick when disabled', () => {
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        <Button.Label>Disabled</Button.Label>
      </Button>
    );

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('defaults to type="button" and supports className, style, and stylex', () => {
    render(
      <Button className="custom-test-class" style={{ marginTop: '20px' }}>
        <Button.Label>Styled</Button.Label>
      </Button>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
    expect(button.className).toContain('custom-test-class');
    expect(button.style.marginTop).toBe('20px');
  });

  it('applies primary icon badge styling only for non-iconOnly primary buttons', () => {
    const { rerender } = render(
      <Button variant="primary" tone="brand">
        <Button.Icon data-testid="icon">→</Button.Icon>
        <Button.Label>Primary</Button.Label>
      </Button>
    );
    const primaryIconClass = screen.getByTestId('icon').className;

    rerender(
      <Button variant="secondary" tone="neutral">
        <Button.Icon data-testid="icon">→</Button.Icon>
        <Button.Label>Secondary</Button.Label>
      </Button>
    );
    const secondaryIconClass = screen.getByTestId('icon').className;

    rerender(
      <Button variant="primary" tone="brand" iconOnly aria-label="Action">
        <Button.Icon data-testid="icon">→</Button.Icon>
      </Button>
    );
    const iconOnlyClass = screen.getByTestId('icon').className;

    expect(primaryIconClass).not.toBe(secondaryIconClass);
    expect(iconOnlyClass).toBe(secondaryIconClass);
  });
});
