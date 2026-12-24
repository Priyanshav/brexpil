'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Bookmark, ExternalLink, Sparkles } from 'lucide-react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';

const PharmaFloatingAmbient = dynamic(
  () =>
    import('@/components/three/pharma/PharmaFloatingAmbient').then(
      (m) => m.PharmaFloatingAmbient
    ),
  { ssr: false }
);

export function BrandCapsulesSection() {
  const { cms, openFlipbook, isBookmarked, toggleBookmark } = useAppState();

  return (
    <section id="capsules" className="relative mx-auto max-w-[1320px] overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      {/* Subtle floating decorative glass capsules & beveled tablets (behind cards) */}
      <PharmaFloatingAmbient variant="capsules" className="opacity-45" />

      <div className="relative z-10">
        <SectionHeader
          eyebrow="Interactive Brand Capsules"
          title="Literature & Reference Flipbooks"
          description="Official Brexpil™ detailing aid and scientific reference cards synced with FlipHTML5. Hover for depth tilt, bookmark for quick access, or open in the fullscreen reader."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cms.content.map((book, idx) => {
            const cover = book.localCover || book.img;
            const saved = isBookmarked(`book-${book.id}`);
            return (
              <TiltCard key={book.id} maxTilt={7} className="group flex flex-col overflow-hidden p-0">
                <div className="relative aspect-[1556/2100] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-stage)]">
                  {cover && (
                    <img
                      src={cover}
                      alt={book.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#174C43]/72 via-transparent to-transparent opacity-60 transition group-hover:opacity-80" />

                  <span className="font-clinical absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#FFFFFF]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)] backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    0{idx + 1}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        id: `book-${book.id}`,
                        title: book.title,
                        type: 'Flipbook',
                        href: '#capsules',
                        meta: book.meta,
                      })
                    }
                    aria-label={saved ? `Remove ${book.title} bookmark` : `Bookmark ${book.title}`}
                    className={`absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition ${
                      saved
                        ? 'bg-[var(--accent-champagne-raw)] text-[var(--accent-on-primary)]'
                        : 'bg-[#FFFFFF]/92 text-[var(--text-primary)] shadow-sm hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)]'
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-clinical text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                    {book.kind === 'va' ? 'Product Guide' : book.meta || 'Reference Deck'}
                  </p>
                  <h3 className="font-display mt-1.5 text-base font-bold leading-snug text-[var(--text-primary)]">
                    {book.title}
                  </h3>
                  {book.summary && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {book.summary}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => openFlipbook(book)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-bold text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-primary-hover)]"
                    >
                      Preview Reader
                    </button>
                    <a
                      href={book.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                      aria-label={`Open ${book.title} in new tab`}
                    >
                      Open <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        <p className="font-clinical mt-5 text-center text-[10px] text-[var(--text-muted)]">
          Background floating capsule graphics are decorative brand-capsule illustrations only —
          Brexpil™ (Brexpiprazole) is supplied exclusively as film-coated tablets.
        </p>
      </div>
    </section>
  );
}
