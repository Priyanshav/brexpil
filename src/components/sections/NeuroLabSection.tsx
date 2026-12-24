'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Activity, Atom, Brain, Box } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useAppState } from '@/components/providers/AppStateProvider';
import { BRAIN_REGIONS, type BrainRegion } from '@/components/three/BrainHeroScene';

const BrainHeroScene = dynamic(
  () => import('@/components/three/BrainHeroScene').then((m) => m.BrainHeroScene),
  { ssr: false }
);
const SynapseScene = dynamic(
  () => import('@/components/three/SynapseScene').then((m) => m.SynapseScene),
  { ssr: false }
);
const MoleculeViewer = dynamic(
  () => import('@/components/three/MoleculeViewer').then((m) => m.MoleculeViewer),
  { ssr: false }
);
const ProductShowcase3D = dynamic(
  () => import('@/components/three/ProductShowcase3D').then((m) => m.ProductShowcase3D),
  { ssr: false }
);

const TABS = [
  { id: 'brain', label: 'Brain Atlas', icon: Brain, desc: '360° cortical regions & pathway hotspots' },
  { id: 'synapse', label: 'Synapse View', icon: Activity, desc: 'Educational neurotransmission simulation' },
  { id: 'molecule', label: '3D Molecule', icon: Atom, desc: 'Verified PubChem CID 11978813 conformer' },
  { id: 'product', label: 'Strength Range', icon: Box, desc: '6 tablet strengths & official poster' },
] as const;

export function NeuroLabSection() {
  const { activeNeuroTab, setActiveNeuroTab } = useAppState();
  const [region, setRegion] = useState<BrainRegion>(BRAIN_REGIONS[0]);

  return (
    <section id="neuro-lab" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Interactive 3D Studio"
        title="Neuroscience Visualization Lab"
        description="Explore anatomical brain regions, general synaptic signaling, the verified 3D molecular geometry of brexpiprazole, and the six-strength tablet portfolio."
      />

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="3D visualization modules"
        className="mb-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeNeuroTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveNeuroTab(tab.id)}
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--bg-pill)] shadow-[var(--shadow-glow)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                    : 'bg-[var(--bg-pill)] text-[var(--accent-primary)]'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {tab.label}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                  {tab.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main 3D Stage */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-panel relative h-[430px] overflow-hidden rounded-[1.75rem] sm:h-[520px] lg:col-span-8">
          {activeNeuroTab === 'brain' && (
            <BrainHeroScene interactive externalRegion={region} onRegionChange={setRegion} />
          )}
          {activeNeuroTab === 'synapse' && <SynapseScene />}
          {activeNeuroTab === 'molecule' && <MoleculeViewer />}
          {activeNeuroTab === 'product' && <ProductShowcase3D />}
        </div>

        {/* Contextual Clinical/Technical Side Panel */}
        <aside className="glass-panel flex flex-col justify-between rounded-[1.75rem] p-6 lg:col-span-4">
          {activeNeuroTab === 'brain' && (
            <div className="space-y-4">
              <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Anatomical Region Selector
              </p>
              <div className="space-y-2">
                {BRAIN_REGIONS.map((r) => {
                  const sel = region.id === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRegion(r)}
                      className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                        sel
                          ? 'border-[var(--accent-primary)] bg-[var(--bg-pill)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: r.color }}
                        />
                        <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {r.name}
                        </p>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">
                        {r.pathway}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {r.role}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                Note: Procedural 3D cortical representation for clinician education.
              </p>
            </div>
          )}

          {activeNeuroTab === 'synapse' && (
            <div className="space-y-4">
              <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Educational Schematic
              </p>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Synaptic Neurotransmission
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Visualizes vesicular release from the presynaptic axon terminal, diffusion across
                the synaptic cleft, and receptor interaction on the postsynaptic membrane.
              </p>
              <div className="rounded-2xl border border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
                <strong>Accuracy Notice:</strong> This general educational model illustrates
                canonical chemical neurotransmission and is intentionally not labeled as a
                proprietary mechanism-of-action diagram for Brexpil™.
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Drag to orbit · Click hotspots for labels · Use Play / Pause / Reset controls.
              </p>
            </div>
          )}

          {activeNeuroTab === 'molecule' && (
            <div className="space-y-4">
              <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Verified Chemical Source
              </p>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Brexpiprazole
              </h3>
              <dl className="font-clinical space-y-2.5 text-xs">
                <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                  <dt className="text-[var(--text-muted)]">Molecular Formula</dt>
                  <dd className="font-semibold text-[var(--text-primary)]">C25H27N3O2S</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                  <dt className="text-[var(--text-muted)]">Molecular Weight</dt>
                  <dd className="font-semibold text-[var(--text-primary)]">433.6 g/mol</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                  <dt className="text-[var(--text-muted)]">3D Geometry Source</dt>
                  <dd className="font-semibold text-[var(--accent-primary)]">PubChem CID 11978813</dd>
                </div>
                <div className="flex justify-between border-b border-[var(--border-subtle)] pb-2">
                  <dt className="text-[var(--text-muted)]">Atoms / Bonds</dt>
                  <dd className="font-semibold text-[var(--text-primary)]">58 atoms · 62 bonds</dd>
                </div>
              </dl>
              <p className="font-clinical rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                IUPAC: 7-[4-[4-(1-benzothiophen-4-yl)piperazin-1-yl]butoxy]-1H-quinolin-2-one
              </p>
              <a
                href="https://pubchem.ncbi.nlm.nih.gov/compound/11978813"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                Verify record on NCBI PubChem ↗
              </a>
            </div>
          )}

          {activeNeuroTab === 'product' && (
            <div className="space-y-4">
              <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Dosage Portfolio
              </p>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Six Flexible Strengths
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Click any tablet around the pedestal to highlight its color code and blister
                presentation, or switch to the Official Poster view to inspect the authentic Brexpil™
                packaging photography.
              </p>
              <div className="rounded-2xl border border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)] p-4 text-xs leading-relaxed text-[var(--text-primary)]">
                <strong>Placeholder Transparency:</strong> The central 3D box is an explicitly
                labeled development mockup. Authentic Brexpil carton visuals are available via the
                “View Official Poster” toggle.
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
