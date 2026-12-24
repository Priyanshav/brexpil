'use client';

import React, { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { NEWS_ARTICLES } from '@/data/brexpil';
import type { NewsArticle } from '@/lib/types';
import { useAppState } from '@/components/providers/AppStateProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EditorialCard } from '@/components/ui/cards/EditorialCard';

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

      {/* Editorial News Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((article, idx) => {
          const saved = isBookmarked(`news-${article.id}`);
          return (
            <EditorialCard
              key={article.id}
              index={idx}
              category={article.category}
              date={article.date}
              readingTime={article.readingTime}
              headline={article.headline}
              excerpt={article.body.split('\n')[0]}
              source={article.source}
              sourceUrl={article.sourceUrl}
              bookmarked={saved}
              illustrationVariant={idx === 0 ? 'community' : 'connection'}
              onToggleBookmark={() =>
                toggleBookmark({
                  id: `news-${article.id}`,
                  title: article.headline,
                  type: 'Article',
                  href: '#news',
                  meta: article.date,
                })
              }
              onReadPreview={() => openPreview(article)}
            />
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
