'use client';

import React from 'react';
import { clsx } from 'clsx';

interface BentoResourceCardProps {
  children: React.ReactNode;
  className?: string;
  tone?: 'default' | 'soft' | 'featured' | 'caution';
  interactive?: boolean;
}

export function BentoResourceCard({
  children,
  className,
  tone = 'default',
  interactive = true,
}: BentoResourceCardProps) {
  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-[20px] border p-5 sm:p-6 shadow-[var(--shadow-card)]',
        interactive && 'card-editorial-hover',
        tone === 'default' && 'border-[var(--border-subtle)] bg-[var(--bg-surface)]',
        tone === 'soft' && 'border-[var(--border-subtle)] bg-[var(--bg-deep)]',
        tone === 'featured' &&
          'border-[var(--border-strong)] bg-gradient-to-br from-[var(--bg-surface)] via-[var(--bg-surface)] to-[var(--bg-deep)]',
        tone === 'caution' && 'border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)]',
        className
      )}
    >
      {children}
    </div>
  );
}
