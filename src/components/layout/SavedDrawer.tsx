'use client';

import React from 'react';
import { Bookmark, Clock, ExternalLink, Trash2, X } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';

export function SavedDrawer() {
  const { savedOpen, setSavedOpen, bookmarks, recent, toggleBookmark } = useAppState();

  if (!savedOpen) return null;

  const navigate = (href: string) => {
    setSavedOpen(false);
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex justify-end bg-[#263832]/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saved bookmarks and recently viewed"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSavedOpen(false);
      }}
    >
      <div className="glass-panel-strong flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)]">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-5">
          <div>
            <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              Clinician Workspace
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Saved & Recently Viewed
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSavedOpen(false)}
            className="cursor-pointer rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
            aria-label="Close saved drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          <section>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Bookmark className="h-3.5 w-3.5 text-[var(--accent-champagne)]" />
              Bookmarks ({bookmarks.length})
            </h3>
            {bookmarks.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-[var(--border-subtle)] p-4 text-xs text-[var(--text-muted)]">
                Bookmark any news bite, flipbook, or indication for rapid clinic access.
              </p>
            ) : (
              <ul className="space-y-2">
                {bookmarks.map((b) => (
                  <li
                    key={b.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => navigate(b.href)}
                      className="min-w-0 flex-1 cursor-pointer text-left"
                    >
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {b.title}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {b.type}
                        {b.meta ? ` · ${b.meta}` : ''}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(b)}
                      className="cursor-pointer rounded-full p-1.5 text-[var(--text-muted)] hover:bg-rose-500/15 hover:text-rose-400"
                      aria-label={`Remove ${b.title} bookmark`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              Recently Viewed ({recent.length})
            </h3>
            {recent.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-[var(--border-subtle)] p-4 text-xs text-[var(--text-muted)]">
                Items you open during this session will appear here.
              </p>
            ) : (
              <ul className="space-y-2">
                {recent.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => navigate(r.href)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-left transition hover:border-[var(--border-strong)]"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                          {r.title}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">{r.type}</p>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
