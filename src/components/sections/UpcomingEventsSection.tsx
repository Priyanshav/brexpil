'use client';

import React from 'react';
import { Calendar, Clock, Sparkles } from 'lucide-react';
import { UPCOMING_EVENTS } from '@/data/brexpil';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';

export function UpcomingEventsSection() {
  return (
    <section id="upcoming" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Upcoming Schedule · From Archive"
        title="Coming Up · January Brand Capsules"
        description="Planned short updates and clinical sessions referenced in the original Brexpil roadmap. Exact release dates, registration links, and calendar invites will be activated once confirmed and approved by Alteus Medical Affairs."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Status Summary Card */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 lg:col-span-4">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[var(--accent-primary)]">
              <Calendar className="h-5 w-5" />
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                Release Calendar Status
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              On the live Brexpil site, January brand capsules, additional RTM recordings, and live
              chemist sheets appear automatically as soon as they are published in the CMS.
            </p>
            <div className="mt-5 space-y-2.5 rounded-2xl border border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)] p-4 text-xs text-[var(--text-primary)]">
              <p className="font-display font-bold text-[var(--accent-champagne)]">No unverified dates shown</p>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                Exact webinar timings and registration links have intentionally been omitted until
                officially announced by Alteus – Cilapam Division.
              </p>
            </div>
          </div>

          <p className="font-clinical mt-5 text-[11px] text-[var(--text-muted)]">
            4 planned weekly capsule topics · All pending final approval
          </p>
        </div>

        {/* Planned Weekly Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {UPCOMING_EVENTS.map((ev) => (
            <TiltCard key={ev.id} maxTilt={4} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-clinical inline-flex items-center gap-1 rounded-full bg-[var(--bg-pill)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    <Sparkles className="h-3 w-3" />
                    {ev.weekLabel} · {ev.type}
                  </span>
                  <span className="rounded-full bg-[var(--bg-champagne-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-champagne)]">
                    {ev.status}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-lg font-bold text-[var(--text-primary)]">
                  {ev.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {ev.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                <span className="font-clinical inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  {ev.displayDate} · {ev.time}
                </span>
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  CMS release pending
                </span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
