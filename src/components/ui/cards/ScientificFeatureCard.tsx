'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

export type ScientificTabId = 'brain' | 'synapse' | 'molecule' | 'product';

interface ScientificFeatureCardProps {
  id: ScientificTabId;
  label: string;
  description: string;
  active: boolean;
  onSelect: () => void;
}

/**
 * Miniature scientific vector illustrations using each model's own independent palette.
 */
function MiniSciIcon({ id }: { id: ScientificTabId }) {
  if (id === 'brain') {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
        <rect width="36" height="36" rx="10" fill="#FAF5F2" stroke="#EADAD3" />
        <path
          d="M17.5 11.5c-3.8 0-6.8 2.8-6.8 6.4 0 2.5 1.3 4.6 3.3 5.6V26h3.5V11.5Z"
          fill="#DFB4A8"
        />
        <path
          d="M18.5 11.5c3.8 0 6.8 2.8 6.8 6.4 0 2.5-1.3 4.6-3.3 5.6V26h-3.5V11.5Z"
          fill="#ECD0C6"
        />
        <circle cx="14.5" cy="15.5" r="2" fill="#C7934B" />
        <circle cx="21.5" cy="18.5" r="1.8" fill="#3F8C8F" />
      </svg>
    );
  }
  if (id === 'synapse') {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
        <rect width="36" height="36" rx="10" fill="#F6F5FA" stroke="#DDD8EC" />
        <path d="M11 8h14l-1.5 6.5c-.4 1.8-2.4 2.5-5.5 2.5s-5.1-.7-5.5-2.5L11 8Z" fill="#9C89C9" />
        <circle cx="15" cy="20.2" r="1.6" fill="#F0B84D" />
        <circle cx="20.5" cy="20.8" r="1.5" fill="#F0B84D" />
        <circle cx="18" cy="19.1" r="1.4" fill="#F0B84D" />
        <path d="M10 28c1.5-2.8 4.4-4 8-4s6.5 1.2 8 4H10Z" fill="#E8A5A5" />
        <rect x="13" y="23" width="2.2" height="3" rx="1" fill="#529C99" />
        <rect x="20.8" y="23" width="2.2" height="3" rx="1" fill="#529C99" />
      </svg>
    );
  }
  if (id === 'molecule') {
    return (
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
        <rect width="36" height="36" rx="10" fill="#F1F3F5" stroke="#D4D9DF" />
        <polygon points="18,9.5 25,13.5 25,21.5 18,25.5 11,21.5 11,13.5" stroke="#9CA3AF" strokeWidth="1.6" />
        <circle cx="18" cy="9.5" r="2.6" fill="#3050F8" />
        <circle cx="25" cy="13.5" r="2.4" fill="#E8C547" />
        <circle cx="11" cy="21.5" r="2.4" fill="#FF3030" />
        <circle cx="18" cy="25.5" r="2.2" fill="#4A4A4A" />
        <circle cx="25" cy="21.5" r="2.2" fill="#4A4A4A" />
        <circle cx="11" cy="13.5" r="2.2" fill="#4A4A4A" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
      <rect width="36" height="36" rx="10" fill="#FAF9F6" stroke="#E4E0D8" />
      <rect x="8" y="13" width="13" height="12" rx="2.5" fill="#FFFFFF" stroke="#B6C7BB" />
      <rect x="8.5" y="21" width="12" height="3.5" rx="1" fill="#BFE4CA" />
      <circle cx="24" cy="20" r="5" fill="#F1C2D4" stroke="#C593A8" strokeWidth="1" />
      <circle cx="23.5" cy="11.5" r="3.8" fill="#DDD1EE" stroke="#A696BF" strokeWidth="1" />
    </svg>
  );
}

export function ScientificFeatureCard({
  id,
  label,
  description,
  active,
  onSelect,
}: ScientificFeatureCardProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onSelect}
      className={clsx(
        'group card-editorial-hover flex w-full cursor-pointer items-center gap-3.5 rounded-[18px] border p-4 text-left shadow-[var(--shadow-card)]',
        active
          ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent-primary)]/20'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 hover:bg-[var(--bg-surface)]'
      )}
    >
      <span className="shrink-0">
        <MiniSciIcon id={id} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-display text-sm font-bold text-[var(--text-primary)]">{label}</p>
        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[var(--text-muted)]">
          {description}
        </p>
      </div>

      <ChevronRight
        className={clsx(
          'h-4 w-4 shrink-0 transition-transform duration-200',
          active
            ? 'translate-x-0.5 text-[var(--accent-primary)]'
            : 'text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]'
        )}
      />
    </button>
  );
}
