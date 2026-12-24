'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, Minimize2, X } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';

export function FlipbookReaderModal() {
  const { activeFlipbook, closeFlipbook, cms, openFlipbook } = useAppState();
  const [expanded, setExpanded] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const books = cms.content.filter((b) => b.url?.startsWith('https://online.fliphtml5.com/'));
  const currentIndex = activeFlipbook ? books.findIndex((b) => b.id === activeFlipbook.id) : -1;

  useEffect(() => {
    setLoaded(false);
  }, [activeFlipbook?.id]);

  if (!activeFlipbook) return null;

  const isEmbeddable = /^https:\/\/online\.fliphtml5\.com\/[a-z0-9_-]+\/[a-z0-9_-]+\/?/i.test(
    activeFlipbook.url
  );

  return (
    <div
      className={`fixed inset-0 z-[110] flex items-center justify-center bg-[#263832]/55 backdrop-blur-md ${
        expanded ? 'p-0' : 'p-3 sm:p-6'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={activeFlipbook.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeFlipbook();
      }}
    >
      <div
        className={`glass-panel-strong flex w-full flex-col overflow-hidden ${
          expanded ? 'h-full rounded-none' : 'h-[88vh] max-w-6xl rounded-3xl'
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-3.5">
          <div className="min-w-0">
            <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
              {currentIndex >= 0
                ? `Flipbook ${currentIndex + 1} of ${books.length}`
                : 'Product Literature'}
              {activeFlipbook.docCode ? ` · ${activeFlipbook.docCode}` : ''}
            </p>
            <h2 className="font-display truncate text-base font-bold text-[var(--text-primary)] sm:text-lg">
              {activeFlipbook.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              aria-label={expanded ? 'Exit full screen' : 'Expand full screen'}
            >
              {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={closeFlipbook}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              aria-label="Close reader"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[var(--bg-stage)]">
          {!loaded && isEmbeddable && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-sm text-[var(--text-secondary)]">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#86A99A]/30 border-t-[var(--accent-primary)]" />
              <p>Loading interactive FlipHTML5 literature…</p>
              <a
                href={activeFlipbook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[var(--accent-primary)] underline"
              >
                Taking too long? Open in new tab ↗
              </a>
            </div>
          )}

          {isEmbeddable ? (
            <iframe
              key={activeFlipbook.url}
              src={activeFlipbook.url}
              title={`${activeFlipbook.title} — FlipHTML5`}
              referrerPolicy="no-referrer"
              allow="fullscreen"
              allowFullScreen
              onLoad={() => setLoaded(true)}
              className="h-full w-full border-0"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="max-w-md text-sm text-[var(--text-secondary)]">
                This document is hosted externally and opens directly in a new secure tab.
              </p>
              <a
                href={activeFlipbook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-primary)]"
              >
                Open Document <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-5 py-3">
          <button
            type="button"
            disabled={currentIndex <= 0}
            onClick={() => openFlipbook(books[currentIndex - 1])}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>

          <a
            href={activeFlipbook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            Open in new tab <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            disabled={currentIndex < 0 || currentIndex >= books.length - 1}
            onClick={() => openFlipbook(books[currentIndex + 1])}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
