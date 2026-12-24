'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, Bookmark, Calendar } from 'lucide-react';
import { clsx } from 'clsx';

interface EditorialCardProps {
  index: number;
  category: string;
  date: string;
  readingTime: string;
  headline: string;
  excerpt: string;
  source: string;
  sourceUrl: string;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  onReadPreview: () => void;
  illustrationVariant?: 'community' | 'connection';
}

function EditorialIllustration({ variant }: { variant: 'community' | 'connection' }) {
  if (variant === 'community') {
    return (
      <svg viewBox="0 0 84 64" className="h-14 w-20 text-[var(--accent-primary)]" fill="none">
        <circle cx="42" cy="32" r="22" stroke="currentColor" strokeWidth="1.25" opacity="0.3" />
        <ellipse cx="42" cy="32" rx="10" ry="22" stroke="currentColor" strokeWidth="1.25" opacity="0.55" />
        <line x1="20" y1="32" x2="64" y2="32" stroke="currentColor" strokeWidth="1.25" opacity="0.4" />
        <circle cx="29" cy="22" r="3" fill="currentColor" opacity="0.85" />
        <circle cx="55" cy="25" r="2.5" fill="var(--accent-secondary)" />
        <circle cx="44" cy="43" r="3" fill="currentColor" opacity="0.7" />
        <path d="M29 22 L44 43 L55 25" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 2.5" opacity="0.55" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 84 64" className="h-14 w-20 text-[var(--accent-primary)]" fill="none">
      <circle cx="30" cy="32" r="16" stroke="currentColor" strokeWidth="1.25" opacity="0.45" />
      <circle cx="54" cy="32" r="16" stroke="var(--accent-secondary)" strokeWidth="1.35" opacity="0.8" />
      <circle cx="42" cy="32" r="4" fill="currentColor" opacity="0.85" />
      <circle cx="22" cy="24" r="2" fill="var(--accent-secondary)" />
      <circle cx="62" cy="40" r="2" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

export function EditorialCard({
  index,
  category,
  date,
  readingTime,
  headline,
  excerpt,
  source,
  sourceUrl,
  bookmarked,
  onToggleBookmark,
  onReadPreview,
  illustrationVariant = 'community',
}: EditorialCardProps) {
  return (
    <article
      className={clsx(
        'group card-editorial-hover relative flex h-full flex-col justify-between rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8',
        'shadow-[var(--shadow-card)]'
      )}
    >
      <div>
        {/* Top Metadata Strip */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-clinical rounded-md bg-[var(--accent-primary)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-on-primary)]">
              {category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {date}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={bookmarked ? `Remove bookmark for ${headline}` : `Bookmark ${headline}`}
            aria-pressed={bookmarked}
            className={clsx(
              'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors duration-200',
              bookmarked
                ? 'border-[var(--accent-primary)] bg-[var(--bg-pill)] text-[var(--accent-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            )}
          >
            <Bookmark className={clsx('h-4 w-4', bookmarked && 'fill-current')} />
          </button>
        </div>

        {/* Dedicated Soft-Sage Editorial Illustration Strip */}
        <div className="mt-6 flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deep)] px-5 py-3.5">
          <EditorialIllustration variant={illustrationVariant} />
          <div className="text-right">
            <span className="font-editorial block text-2xl font-semibold leading-none text-[var(--accent-primary)] opacity-80">
              0{index + 1}
            </span>
            <span className="font-clinical mt-1 block text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {readingTime}
            </span>
          </div>
        </div>

        {/* Large Serif Editorial Headline */}
        <h3 className="font-editorial mt-6 text-[1.45rem] font-semibold leading-[1.28] text-[var(--text-primary)] sm:text-[1.68rem]">
          {headline}
        </h3>

        {/* Comfortable Reading Excerpt */}
        <p className="mt-3.5 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
          {excerpt}
        </p>

        <p className="font-clinical mt-4 text-xs text-[var(--text-muted)]">
          Attribution: <span className="font-medium text-[var(--text-secondary)]">{source}</span>
        </p>
      </div>

      {/* Bottom Action Row */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={onReadPreview}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-primary-hover)]"
        >
          Read summary preview
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
        >
          Original WHO source
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
