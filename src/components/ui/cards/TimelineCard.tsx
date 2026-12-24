'use client';

import React, { useState } from 'react';
import { ChevronDown, Clock } from 'lucide-react';
import { clsx } from 'clsx';

interface TimelineCardProps {
  weekLabel: string;
  type: string;
  title: string;
  summary: string;
  dateLabel: string;
  timeLabel: string;
  status: 'Active' | 'Upcoming' | 'Pending Approval';
  defaultExpanded?: boolean;
}

export function TimelineCard({
  weekLabel,
  type,
  title,
  summary,
  dateLabel,
  timeLabel,
  status,
  defaultExpanded = true,
}: TimelineCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="relative pl-9 sm:pl-11">
      {/* Timeline Node */}
      <span
        aria-hidden="true"
        className={clsx(
          'absolute left-0 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[var(--bg-surface)] transition-colors',
          status === 'Active'
            ? 'border-[var(--accent-primary)]'
            : 'border-[var(--border-strong)]'
        )}
      >
        <span
          className={clsx(
            'h-2 w-2 rounded-full',
            status === 'Active' ? 'bg-[var(--accent-primary)]' : 'bg-[var(--accent-secondary)]'
          )}
        />
      </span>

      <article className="card-editorial-hover rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-clinical rounded-md bg-[var(--accent-primary)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-on-primary)]">
              {weekLabel}
            </span>
            <span className="font-clinical text-[11px] font-medium text-[var(--text-muted)]">
              {type}
            </span>
          </div>

          <span
            className={clsx(
              'rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
              status === 'Active'
                ? 'border-[var(--accent-primary)] bg-[var(--bg-pill)] text-[var(--accent-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-deep)] text-[var(--text-secondary)]'
            )}
          >
            {status}
          </span>
        </div>

        <h3 className="font-editorial mt-3 text-lg font-semibold leading-snug text-[var(--text-primary)]">
          {title}
        </h3>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="mt-1.5 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--accent-primary)]"
        >
          {expanded ? 'Hide details' : 'Show details'}
          <ChevronDown className={clsx('h-3.5 w-3.5 transition-transform duration-200', expanded && 'rotate-180')} />
        </button>

        {expanded && (
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{summary}</p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
          <span className="font-clinical inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            {dateLabel} · {timeLabel}
          </span>
          <span className="text-[11px] font-medium text-[var(--text-muted)]">
            {status === 'Active' ? 'Published' : 'CMS release pending'}
          </span>
        </div>
      </article>
    </div>
  );
}
