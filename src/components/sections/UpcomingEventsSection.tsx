'use client';

import React from 'react';
import { Calendar } from 'lucide-react';
import { UPCOMING_EVENTS } from '@/data/brexpil';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BentoResourceCard } from '@/components/ui/cards/BentoResourceCard';
import { TimelineCard } from '@/components/ui/cards/TimelineCard';

export function UpcomingEventsSection() {
  return (
    <section id="upcoming" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Upcoming Schedule · From Archive"
        title="Coming Up · January Brand Capsules"
        description="Planned short updates and clinical sessions referenced in the original Brexpil roadmap. Exact release dates, registration links, and calendar invites will be activated once confirmed and approved by Alteus Medical Affairs."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Status Summary Bento Card */}
        <BentoResourceCard
          tone="default"
          interactive={false}
          className="flex h-fit flex-col justify-between lg:sticky lg:top-24 lg:col-span-4"
        >
          <div>
            <div className="mb-4 flex items-center gap-2.5 text-[var(--accent-primary)]">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-pill)]">
                <Calendar className="h-4 w-4" />
              </span>
              <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                Release Calendar Status
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              On the live Brexpil site, January brand capsules and live chemist sheets appear
              automatically as soon as they are published in the CMS.
            </p>
            <div className="mt-5 space-y-1.5 rounded-xl border border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)] p-4 text-xs">
              <p className="font-display font-bold text-[var(--accent-primary)]">
                No unverified dates shown
              </p>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                Exact webinar timings and registration links have intentionally been omitted until
                officially announced by Alteus – Cilapam Division.
              </p>
            </div>
          </div>

          <p className="font-clinical mt-5 text-[11px] text-[var(--text-muted)]">
            4 planned weekly capsule topics · All pending final approval
          </p>
        </BentoResourceCard>

        {/* Interconnected Vertical Timeline */}
        <div className="relative space-y-5 lg:col-span-8">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[9px] top-6 w-[2px] bg-[var(--border-strong)]"
          />
          {UPCOMING_EVENTS.map((ev, idx) => (
            <TimelineCard
              key={ev.id}
              weekLabel={ev.weekLabel}
              type={ev.type}
              title={ev.title}
              summary={ev.summary}
              dateLabel={ev.displayDate}
              timeLabel={ev.time}
              status={ev.status}
              defaultExpanded={idx < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
