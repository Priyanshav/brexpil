'use client';

import React from 'react';
import { Link2 } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';

interface SectionHeaderProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  shareAnchor?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  shareAnchor,
  rightSlot,
}: SectionHeaderProps) {
  const { showToast } = useAppState();

  const handleShare = async () => {
    if (!shareAnchor) return;
    const url = `${window.location.origin}/#${shareAnchor}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`${title} link copied`);
    } catch {
      showToast(`Section link: #${shareAnchor}`);
    }
  };

  return (
    <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="font-clinical mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          <span className="inline-block h-[2px] w-6 rounded-full bg-[var(--accent-primary)]" />
          {eyebrow}
        </p>
        <h2
          id={id}
          className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {description}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {shareAnchor && (
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label={`Copy link to ${title}`}
          >
            <Link2 className="h-3.5 w-3.5" />
            Copy link
          </button>
        )}
        {rightSlot}
      </div>
    </div>
  );
}
