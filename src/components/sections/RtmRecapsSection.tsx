'use client';

import React, { useMemo, useState } from 'react';
import { Calendar, ChevronDown, Clock, Film, MapPin, Play, Search, X } from 'lucide-react';
import { RTM_EVENTS } from '@/data/brexpil';
import type { RtmEvent } from '@/lib/types';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';

export function RtmRecapsSection() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'All' | 'Launch Film' | 'Round Table' | 'Teaser'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(RTM_EVENTS[0]?.id ?? null);
  const [modalEvent, setModalEvent] = useState<RtmEvent | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RTM_EVENTS.filter((e) => {
      const matchCat = filter === 'All' || e.format === filter;
      const matchQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, filter]);

  return (
    <section id="rtm" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Interactive Event Archive"
        title="RTM Recaps"
        description="Round table meeting recordings and official launch previews. Additional verified RTM entries sync automatically from the live Brexpil CMS as published."
        shareAnchor="rtm"
      />

      {/* Search & Filter Toolbar */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            id="rtm-search"
            name="rtmSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search RTM meetings or teasers..."
            className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Launch Film', 'Round Table', 'Teaser'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === cat
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Perspective Timeline */}
      {filtered.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-12 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-pill)] text-[var(--accent-primary)]">
            <Film className="h-6 w-6" />
          </div>
          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
            {query.trim() || filter !== 'All'
              ? 'No matching RTM recaps found'
              : 'No Round Table Meeting recordings published yet'}
          </p>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
            {query.trim() || filter !== 'All'
              ? 'Try clearing your search or switching back to All formats.'
              : 'Verified Round Table Meeting (RTM) recaps will appear here automatically once published in the live Brexpil CMS.'}
          </p>
          <button
            type="button"
            onClick={() =>
              document.getElementById('films')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-semibold text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Watch the Launch Film instead
          </button>
        </div>
      ) : (
        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-[2px] before:bg-gradient-to-b before:from-[#174C43] before:via-[#86A99A] before:to-transparent md:before:left-7">
          {filtered.map((ev) => {
            const open = expandedId === ev.id;
            return (
              <div key={ev.id} className="relative pl-14 md:pl-20">
                {/* Timeline Node */}
                <span className="absolute left-3.5 top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-page)] shadow-sm md:left-[22px]" />

                <TiltCard maxTilt={3} className="p-0">
                  <div className="grid gap-0 md:grid-cols-12">
                    {/* Media Poster */}
                    <button
                      type="button"
                      onClick={() => setModalEvent(ev)}
                      className="group relative flex min-h-[220px] cursor-pointer items-center justify-center overflow-hidden bg-[var(--bg-stage)] md:col-span-5"
                      aria-label={`Play ${ev.title}`}
                    >
                      {ev.poster && (
                        <img
                          src={ev.poster}
                          alt={ev.title}
                          className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#174C43]/82 via-transparent to-transparent" />
                      <span className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-2xl transition group-hover:scale-110">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                      <span className="font-clinical absolute bottom-3 left-3 rounded-full bg-[#FFFFFF]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)] backdrop-blur-md">
                        {ev.format} · {ev.duration}
                      </span>
                    </button>

                    {/* Content */}
                    <div className="flex flex-col justify-between p-6 md:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                            {ev.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[var(--accent-champagne)]" />
                            {ev.location}
                          </span>
                          {ev.hasCaptions && (
                            <span className="rounded-full border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-primary)]">
                              CC English
                            </span>
                          )}
                        </div>

                        <h3 className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)]">
                          {ev.title}
                        </h3>

                        <button
                          type="button"
                          onClick={() => setExpandedId(open ? null : ev.id)}
                          className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--accent-primary)]"
                        >
                          {open ? 'Hide details' : 'Expand recap details'}
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
                          />
                        </button>

                        {open && (
                          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {ev.summary}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setModalEvent(ev)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-bold text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-primary-hover)]"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          Play Preview
                        </button>
                        <span className="font-clinical inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                          <Clock className="h-3.5 w-3.5" />
                          Duration: {ev.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      )}

      {/* Fullscreen Video Modal */}
      {modalEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalEvent.title}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#263832]/55 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalEvent(null);
          }}
        >
          <div className="glass-panel-strong w-full max-w-4xl overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div>
                <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  RTM Recaps · {modalEvent.format}
                </p>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {modalEvent.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalEvent(null)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                aria-label="Close video preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-black">
              <video
                src={modalEvent.videoUrl}
                poster={modalEvent.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[72vh] w-full object-contain"
              >
                <track
                  kind="captions"
                  label="English"
                  srcLang="en"
                  src="/assets/brexpil-film.vtt"
                  default
                />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
