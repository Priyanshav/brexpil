'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useAppState } from '@/components/providers/AppStateProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Product3DCard } from '@/components/ui/cards/Product3DCard';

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
    <section
      id="capsules"
      className="relative mx-auto max-w-[1320px] overflow-hidden px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Subtle floating decorative glass capsules & beveled tablets (behind cards) */}
      <PharmaFloatingAmbient variant="capsules" className="opacity-45" />

      <div className="relative z-10">
        <SectionHeader
          eyebrow="Interactive Brand Capsules"
          title="Literature & Reference Flipbooks"
          description="Official Brexpil™ detailing aid and scientific reference cards synced with FlipHTML5. Hover for subtle depth tilt, bookmark for quick access, or open in the fullscreen reader."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cms.content.map((book, idx) => (
            <Product3DCard
              key={book.id}
              index={idx}
              eyebrow={book.kind === 'va' ? 'Product Guide' : book.meta || 'Reference Deck'}
              title={book.title}
              summary={book.summary}
              cover={book.localCover || book.img}
              url={book.url}
              featured={book.kind === 'va'}
              bookmarked={isBookmarked(`book-${book.id}`)}
              onToggleBookmark={() =>
                toggleBookmark({
                  id: `book-${book.id}`,
                  title: book.title,
                  type: 'Flipbook',
                  href: '#capsules',
                  meta: book.meta,
                })
              }
              onPreview={() => openFlipbook(book)}
            />
          ))}
        </div>

        <p className="font-clinical mt-5 text-center text-[10px] text-[var(--text-muted)]">
          Background floating capsule graphics are decorative brand-capsule illustrations only —
          Brexpil™ (Brexpiprazole) is supplied exclusively as film-coated tablets.
        </p>
      </div>
    </section>
  );
}
