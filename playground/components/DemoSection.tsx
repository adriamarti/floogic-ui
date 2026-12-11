import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { styles } from './DemoSection.stylex';

interface DemoSectionProps {
  id?: string;
  title: string;
  category?: string;
  description?: string;
  children: React.ReactNode;
}

export function DemoSection({ id, title, category, description, children }: DemoSectionProps) {
  return (
    <section id={id} {...stylex.props(styles.section)}>
      <header {...stylex.props(styles.header)}>
        <div {...stylex.props(styles.headerRow)}>
          <h2 {...stylex.props(styles.title)}>{title}</h2>
          {category && <span {...stylex.props(styles.categoryTag)}>{category}</span>}
        </div>
        {description && <p {...stylex.props(styles.description)}>{description}</p>}
      </header>
      {children}
    </section>
  );
}

export function DemoGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div {...stylex.props(styles.group)}>
      <span {...stylex.props(styles.groupLabel)}>{label}</span>
      {children}
    </div>
  );
}

export function DemoRow({ children }: { children: React.ReactNode }) {
  return <div {...stylex.props(styles.row)}>{children}</div>;
}

export function DemoColumn({ children }: { children: React.ReactNode }) {
  return <div {...stylex.props(styles.column)}>{children}</div>;
}

export function DemoGrid({ children }: { children: React.ReactNode }) {
  return <div {...stylex.props(styles.grid)}>{children}</div>;
}

export function DemoInverseSurface({ children }: { children: React.ReactNode }) {
  return <div {...stylex.props(styles.inverseBox)}>{children}</div>;
}
