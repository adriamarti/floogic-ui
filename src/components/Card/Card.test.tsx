import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Card } from './Card';

describe('Card Component', () => {
  it('renders card title, content and footer', () => {
    render(
      <Card>
        <Card.Media src="image.png" alt="Card Header Media" />
        <Card.Content>
          <Card.Icon>★</Card.Icon>
          <Card.Heading>Card Title</Card.Heading>
          <Card.Description>Card Description Body</Card.Description>
        </Card.Content>
        <Card.Footer>Card Footer</Card.Footer>
      </Card>
    );

    expect(screen.getByText('Card Title')).toBeInTheDocument();
    expect(screen.getByText('Card Description Body')).toBeInTheDocument();
    expect(screen.getByText('Card Footer')).toBeInTheDocument();
    expect(screen.getByText('★')).toBeInTheDocument();
    expect(screen.getByAltText('Card Header Media')).toBeInTheDocument();
  });

  it('supports raised, sunken, and inverse surface variants', () => {
    const { rerender } = render(
      <Card surface="raised">
        <Card.Content>
          <Card.Heading>Raised Card</Card.Heading>
        </Card.Content>
      </Card>
    );
    expect(screen.getByText('Raised Card')).toBeInTheDocument();

    rerender(
      <Card surface="sunken">
        <Card.Content>
          <Card.Heading>Sunken Card</Card.Heading>
        </Card.Content>
      </Card>
    );
    expect(screen.getByText('Sunken Card')).toBeInTheDocument();

    rerender(
      <Card surface="inverse">
        <Card.Content>
          <Card.Icon>I</Card.Icon>
          <Card.Heading>Inverse Card</Card.Heading>
          <Card.Description>Dark espresso surface</Card.Description>
          <Card.Footer>Inverse Footer</Card.Footer>
        </Card.Content>
      </Card>
    );
    expect(screen.getByText('Inverse Card')).toBeInTheDocument();
    expect(screen.getByText('Dark espresso surface')).toBeInTheDocument();
    expect(screen.getByText('Inverse Footer')).toBeInTheDocument();
  });

  it('supports interactive and reactive cards with media', () => {
    const handleClick = vi.fn();
    render(
      <Card reactive onClick={handleClick}>
        <Card.Media src="preview.png" alt="Interactive Preview" />
        <Card.Content>
          <Card.Heading>Clickable Card</Card.Heading>
        </Card.Content>
      </Card>
    );

    fireEvent.click(screen.getByText('Clickable Card'));
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.getByAltText('Interactive Preview')).toBeInTheDocument();
  });
});
