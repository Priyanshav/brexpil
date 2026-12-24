'use client';

import React from 'react';
import { Palette } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import type { ThemeMode } from '@/lib/types';

const OPTIONS: {
  id: ThemeMode;
  label: string;
  short: string;
  swatchBg: string;
  swatchDot: string;
}[] = [
  {
    id: 'clinical-white',
    label: 'Clinical White',
    short: 'White',
    swatchBg: '#FFFFFF',
    swatchDot: '#285346',
  },
  {
    id: 'eucalyptus-green',
    label: 'Eucalyptus Green',
    short: 'Eucalyptus',
    swatchBg: '#E5EEE7',
    swatchDot: '#416B55',
  },
];

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setThemeMode } = useAppState();

  return (
    <div
      role="radiogroup"
      aria-label="Visual theme"
      className="inline-flex items-center gap-0.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deep)] p-0.5 transition-colors duration-200"
    >
      <Palette
        className="ml-1.5 mr-0.5 hidden h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] lg:inline"
        aria-hidden="true"
      />
      {OPTIONS.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`Switch to ${opt.label} theme`}
            title={opt.label}
            onClick={() => setThemeMode(opt.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-semibold transition-all duration-200 ${
              active
                ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm ring-1 ring-[var(--border-subtle)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-black/15"
              style={{ backgroundColor: opt.swatchBg }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: opt.swatchDot }}
              />
            </span>
            {!compact && <span className="hidden md:inline">{opt.short}</span>}
          </button>
        );
      })}
    </div>
  );
}
