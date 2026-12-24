'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Calendar, ExternalLink, Search, X } from 'lucide-react';
import { NEWS_ARTICLES } from '@/data/brexpil';
import type { NewsArticle } from '@/lib/types';
import { useAppState } from '@/components/providers/AppStateProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';

export function NewsBitesSection() {
  const { isBookmarked, toggleBookmark, recordRecent } = useAppState();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const categories = ['All', 'Global Policy', 'Epidemiology'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_ARTICLES.filter((a) => {
      const catOk = category === 'All' || a.category === category;
      const qOk =
        !q ||
        a.headline.toLowerCase().includes(q) ||
        a.body.toLowerCase().includes(q) ||
        a.source.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  const openPreview = (article: NewsArticle) => {
    setActiveArticle(article);
    recordRecent({
      id: `news-${article.id}`,
      title: article.headline,
      type: 'Article',
      href: '#news',
      meta: article.date,
    });
  };

  return (
    <section id="news" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Scientific News Hub"
        title="Psychiatry News Bites"
        description="Curated global mental health policy and epidemiology briefs attributed directly to original World Health Organization sources."
        shareAnchor="news"
      />

      {/* Search & Category Chips */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            id="news-search"
            name="newsSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search WHO briefs or keywords..."
            className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Article Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((article, idx) => {
          const saved = isBookmarked(`news-${article.id}`);
          return (
            <TiltCard key={article.id} maxTilt={4} className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-clinical rounded-full bg-[var(--bg-pill)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <Calendar className="h-3 w-3" />
                      {article.date}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        id: `news-${article.id}`,
                        title: article.headline,
                        type: 'Article',
                        href: '#news',
                        meta: article.date,
                      })
                    }
                    className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
                      saved
                        ? 'border-[var(--accent-champagne-raw)] bg-[var(--bg-champagne-soft)] text-[var(--accent-champagne)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                    aria-label={saved ? 'Remove bookmark' : 'Bookmark article'}
                    aria-pressed={saved}
                  >
                    <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Abstract decorative emblem */}
                <div
                  aria-hidden="true"
                  className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#E8EFE9] to-[#DCE5DE]"
                >
                  <span className="font-display text-sm font-extrabold text-[var(--accent-primary)]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl">
                  {article.headline}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {article.body.split('\n')[0]}
                </p>

                <p className="font-clinical mt-4 text-xs text-[var(--text-muted)]">
                  Source: {article.source} · {article.readingTime}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => openPreview(article)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Read summary preview →
                </button>
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  WHO Source <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </TiltCard>
          );
        })}
      </div>

      {/* Article Reading Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.headline}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#263832]/50 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="glass-panel-strong max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  {activeArticle.category} · {activeArticle.date}
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                  {activeArticle.headline}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">{activeArticle.source}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)]"
                aria-label="Close article preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeArticle.body.split('\n\n').map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <p className="font-clinical mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                Key Points from Source
              </p>
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                {activeArticle.takeaways.map((t, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <a
                href={activeArticle.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-bold text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)]"
              >
                Read original WHO source <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="cursor-pointer text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
