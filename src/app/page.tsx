'use client';

import React from 'react';
import { useAppState } from '@/components/providers/AppStateProvider';
import { DoctorGate } from '@/components/gate/DoctorGate';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { GlobalSearchModal } from '@/components/layout/GlobalSearchModal';
import { SavedDrawer } from '@/components/layout/SavedDrawer';
import { FlipbookReaderModal } from '@/components/layout/FlipbookReaderModal';
import { BackToTop } from '@/components/layout/BackToTop';
import { ScrollRevealLayer } from '@/components/providers/ScrollRevealLayer';
import { PharmaLoader } from '@/components/three/pharma/PharmaLoader';
import { ScrollPharmaStrip } from '@/components/three/pharma/ScrollPharmaStrip';
import { HeroSection } from '@/components/sections/HeroSection';
import { NeuroLabSection } from '@/components/sections/NeuroLabSection';
import { ProductInfoSection } from '@/components/sections/ProductInfoSection';
import { MediaGallerySection } from '@/components/sections/MediaGallerySection';
import { BrandCapsulesSection } from '@/components/sections/BrandCapsulesSection';
import { NewsBitesSection } from '@/components/sections/NewsBitesSection';
import { ChemistLocatorSection } from '@/components/sections/ChemistLocatorSection';
import { UpcomingEventsSection } from '@/components/sections/UpcomingEventsSection';
import { MedicalContactSection } from '@/components/sections/MedicalContactSection';

export default function HomePage() {
  const { ready, verified } = useAppState();

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[var(--bg-page)]">
        <PharmaLoader label="Loading Brexpil™" />
      </div>
    );
  }

  if (!verified) {
    return <DoctorGate />;
  }

  return (
    <div className="relative min-h-screen">
      <a
        href="#neuro-lab"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[var(--accent-on-primary)]"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <main>
        <HeroSection />
        <ScrollRevealLayer>
          <div className="surface-product border-b border-[var(--border-subtle)]">
            <ScrollPharmaStrip label="Neuroscience Lab · Interactive 3D" />
            <div data-reveal>
              <NeuroLabSection />
            </div>
          </div>
          <div className="surface-product border-b border-[var(--border-subtle)]">
            <ScrollPharmaStrip label="Product Information · Film-Coated Tablets" flip />
            <div data-reveal>
              <ProductInfoSection />
            </div>
          </div>
          <div className="surface-films border-b border-[var(--border-subtle)]" data-reveal>
            <MediaGallerySection />
          </div>
          <div className="surface-capsules border-b border-[var(--border-subtle)]">
            <ScrollPharmaStrip label="Brand Literature · Reference Capsules" />
            <div data-reveal>
              <BrandCapsulesSection />
            </div>
          </div>
          <div className="surface-news border-b border-[var(--border-subtle)]" data-reveal>
            <NewsBitesSection />
          </div>
          <div className="surface-chemist border-b border-[var(--border-subtle)]">
            <ScrollPharmaStrip label="Availability · Regional Directory" flip />
            <div data-reveal>
              <ChemistLocatorSection />
            </div>
          </div>
          <div className="surface-upcoming border-b border-[var(--border-subtle)]" data-reveal>
            <UpcomingEventsSection />
          </div>
          <div className="surface-contact" data-reveal>
            <MedicalContactSection />
          </div>
        </ScrollRevealLayer>
      </main>

      <Footer />
      <GlobalSearchModal />
      <SavedDrawer />
      <FlipbookReaderModal />
      <BackToTop />
    </div>
  );
}
