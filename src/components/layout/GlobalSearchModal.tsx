'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, FlaskConical, Newspaper, Pill, Search, X } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { NEWS_ARTICLES, TABLET_STRENGTHS, UPCOMING_EVENTS, USFDA_INDICATIONS } from '@/data/brexpil';

type SearchResult = {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  action: () => void;
};

export function GlobalSearchModal() {
  const {
    searchOpen,
    setSearchOpen,
    cms,
    openFlipbook,
    setActiveNeuroTab,
    setActiveProductTab,
  } = useAppState();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const jumpTo = (id: string) => {
    setSearchOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const allItems = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [
      {
        id: 'lab-brain',
        group: '3D Neuroscience Lab',
        title: 'Interactive 3D Human Brain Atlas',
        subtitle: 'Explore cortical regions, orbit view, and neural pathways',
        icon: <FlaskConical className="h-4 w-4 text-[var(--accent-primary)]" />,
        action: () => {
          setActiveNeuroTab('brain');
          jumpTo('neuro-lab');
        },
      },
      {
        id: 'lab-synapse',
        group: '3D Neuroscience Lab',
        title: 'Interactive Synapse Visualization',
        subtitle: 'Educational 3D neurotransmission model with play/pause controls',
        icon: <FlaskConical className="h-4 w-4 text-[var(--accent-primary)]" />,
        action: () => {
          setActiveNeuroTab('synapse');
          jumpTo('neuro-lab');
        },
      },
      {
        id: 'lab-molecule',
        group: '3D Neuroscience Lab',
        title: 'Brexpiprazole 3D Molecular Structure (PubChem CID 11978813)',
        subtitle: 'Verified C25H27N3O2S ball-and-stick geometry · 58 atoms',
        icon: <FlaskConical className="h-4 w-4 text-[var(--accent-champagne)]" />,
        action: () => {
          setActiveNeuroTab('molecule');
          jumpTo('neuro-lab');
        },
      },
    ];

    USFDA_INDICATIONS.forEach((ind) => {
      items.push({
        id: `ind-${ind.id}`,
        group: 'USFDA Indications',
        title: ind.title,
        subtitle: `${ind.population} · Target: ${ind.target}`,
        icon: <Pill className="h-4 w-4 text-[var(--accent-primary)]" />,
        action: () => {
          setActiveProductTab('indications');
          jumpTo('product-info');
        },
      });
    });

    cms.content.forEach((book) => {
      items.push({
        id: `book-${book.id}`,
        group: 'Product Flipbooks',
        title: book.title,
        subtitle: book.meta || 'FlipHTML5 Reference',
        icon: <BookOpen className="h-4 w-4 text-[var(--accent-primary)]" />,
        action: () => {
          setSearchOpen(false);
          openFlipbook(book);
        },
      });
    });

    TABLET_STRENGTHS.forEach((t) => {
      items.push({
        id: `dose-${t.numericMg}`,
        group: 'Tablet Strengths',
        title: `Brexpil™ ${t.dose} (${t.colorName})`,
        subtitle: t.role,
        icon: <Pill className="h-4 w-4 text-[var(--accent-champagne)]" />,
        action: () => {
          setActiveProductTab('prescribing');
          jumpTo('product-info');
        },
      });
    });

    NEWS_ARTICLES.forEach((n) => {
      items.push({
        id: `news-${n.id}`,
        group: 'Psychiatry News Bites',
        title: n.headline,
        subtitle: `${n.source} · ${n.date}`,
        icon: <Newspaper className="h-4 w-4 text-[var(--accent-primary)]" />,
        action: () => jumpTo('news'),
      });
    });

    UPCOMING_EVENTS.forEach((ev) => {
      items.push({
        id: `ev-${ev.id}`,
        group: 'Coming Up',
        title: ev.title,
        subtitle: `${ev.weekLabel} · ${ev.displayDate} · ${ev.type}`,
        icon: <Calendar className="h-4 w-4 text-[var(--accent-champagne)]" />,
        action: () => jumpTo('upcoming'),
      });
    });

    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cms.content]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#263832]/45 px-4 pt-[12vh] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Global resource search"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="glass-panel-strong w-full max-w-2xl overflow-hidden rounded-3xl">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
          <Search className="h-5 w-5 text-[var(--accent-primary)]" />
          <input
            id="global-search"
            name="globalSearch"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search indications, strengths (e.g. 2 mg), flipbooks, WHO news..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="cursor-pointer rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {filtered.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No matching resources for “{query}”
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Try searching “Alzheimer”, “Schizophrenia”, “PubChem”, “WHO”, or “2 mg”.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="group flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left transition hover:bg-[var(--bg-pill)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                      {item.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-[var(--text-muted)]">
                        {item.group} · {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-5 py-2.5 text-[11px] text-[var(--text-muted)]">
          <span>Quick suggestions: MDD · 0.5 mg · DSS · Flipbook</span>
          <span className="font-clinical">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
