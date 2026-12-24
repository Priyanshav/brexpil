'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Play, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND, QUICK_SHORTCUTS } from '@/lib/constants';
import { TABLET_STRENGTHS } from '@/data/brexpil';
import { useAppState } from '@/components/providers/AppStateProvider';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { BRAIN_REGIONS, type BrainRegion } from '@/components/three/BrainHeroScene';

const BrainHeroScene = dynamic(
  () => import('@/components/three/BrainHeroScene').then((m) => m.BrainHeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#DCE5DE] border-t-[var(--accent-primary)]" />
          <span className="font-clinical text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
            Initializing 3D Brain Atlas
          </span>
        </div>
      </div>
    ),
  }
);

const BrexpilProduct3D = dynamic(
  () => import('@/components/three/pharma/BrexpilProduct3D').then((m) => m.BrexpilProduct3D),
  { ssr: false }
);

export function HeroSection() {
  const { cms, setActiveNeuroTab, setActiveProductTab } = useAppState();
  const [selectedRegion, setSelectedRegion] = useState<BrainRegion>(BRAIN_REGIONS[0]);
  const [heroStage, setHeroStage] = useState<'brain' | 'product'>('brain');

  const heroLine = cms.settings.hero?.trim() || BRAND.heroLine;
  const strengthsList = (cms.settings.strengths || '0.25 mg, 0.5 mg, 1 mg, 2 mg, 3 mg, 4 mg')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const jump = (id: string, tab?: string) => {
    if (id === 'neuro-lab' && tab) {
      setActiveNeuroTab(tab as 'brain' | 'synapse' | 'molecule' | 'product');
    }
    if (id === 'product-info' && tab) {
      setActiveProductTab(tab as 'prescribing');
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="surface-hero relative overflow-hidden border-b border-[var(--border-subtle)] pb-14 pt-8 sm:pb-20 sm:pt-12"
    >
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              Neuroscience Platform · {BRAND.division}
            </div>

            <h1 className="sr-only">Brexpil™ — {heroLine}</h1>
            <img
              src="/assets/brexpil-opt.webp"
              alt="Brexpil"
              width={290}
              height={85}
              className="logo-adaptive h-14 w-auto object-contain sm:h-[72px]"
            />

            <p className="font-display mt-5 max-w-xl text-2xl font-bold leading-[1.2] tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {heroLine}
            </p>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              An interactive clinical information centre for registered psychiatrists and
              neurologists. Explore Brexpiprazole tablets, verified molecular geometry, and
              approved literature.
            </p>

            {/* Strength Pills */}
            <div className="mt-6">
              <p className="font-clinical mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Brexpiprazole Film-Coated Tablets
              </p>
              <div className="flex flex-wrap gap-2">
                {strengthsList.map((dose) => {
                  const match = TABLET_STRENGTHS.find((t) => t.dose === dose);
                  return (
                    <button
                      key={dose}
                      type="button"
                      onClick={() => jump('product-info', 'prescribing')}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: match?.colorHex ?? '#174C43' }}
                      />
                      {dose}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton variant="primary" onClick={() => jump('product-info', 'overview')}>
                <FileText className="h-4 w-4" />
                Product Information
              </MagneticButton>
              <MagneticButton variant="secondary" onClick={() => jump('films')}>
                <Play className="h-4 w-4 fill-current" />
                Watch the Launch Film
              </MagneticButton>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Schedule H Prescription Drug
              </span>
              <span>·</span>
              <span className="font-clinical">Ref: {BRAND.docReference}</span>
            </div>
          </motion.div>

          {/* Right Interactive 3D Brain Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            <div className="glass-panel relative h-[390px] w-full overflow-hidden rounded-[2rem] sm:h-[480px] lg:h-[520px]">
              {/* Subtle radial glow behind brain */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 52% 48%, rgba(232, 239, 233, 0.7), transparent 62%)',
                }}
              />

              {/* Top HUD readout + subtle 3D stage toggle (Brain Atlas | Tablets & Pack) */}
              <div className="pointer-events-none absolute left-4 right-4 top-4 z-20 flex items-start justify-between gap-2">
                {heroStage === 'brain' ? (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-3 py-2 backdrop-blur-md">
                    <p className="font-clinical text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                      Active Focus · Educational
                    </p>
                    <p className="font-display text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      {selectedRegion.name}
                    </p>
                  </div>
                ) : (
                  <div />
                )}

                <div className="pointer-events-auto flex shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] p-1 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setHeroStage('brain')}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold transition ${
                      heroStage === 'brain'
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    3D Brain
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroStage('product')}
                    className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold transition ${
                      heroStage === 'product'
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="sm:hidden">3D Pack</span>
                    <span className="hidden sm:inline">3D Pack & Tablets</span>
                  </button>
                </div>
              </div>

              {heroStage === 'brain' ? (
                <BrainHeroScene
                  interactive
                  compact
                  externalRegion={selectedRegion}
                  onRegionChange={setSelectedRegion}
                />
              ) : (
                <BrexpilProduct3D compact showPosterToggle={false} />
              )}
            </div>

            {/* Region Pills beneath brain */}
            {heroStage === 'brain' && (
              <div className="mt-3 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                {BRAIN_REGIONS.map((region) => (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition ${
                      selectedRegion.id === region.id
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-semibold'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: region.color }}
                    />
                    {region.pathway.replace(' Pathway', '')}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Quick-Access Clinician Shortcuts Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-6">
          <span className="font-clinical mr-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            Quick Access
          </span>
          {QUICK_SHORTCUTS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => jump(s.href.replace('#', ''), 'tab' in s ? s.tab : undefined)}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {s.label}
              <ArrowDownRight className="h-3.5 w-3.5 text-[var(--accent-primary)] transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
