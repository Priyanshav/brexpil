'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import {
  AlertTriangle,
  BarChart3,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  Pill,
  ShieldAlert,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  COST_COMPARISON_2MG,
  DSS_PATHWAYS,
  QUALITATIVE_RECEPTOR_PROFILE,
  SAFETY_ITEMS,
  TABLET_STRENGTHS,
  USFDA_INDICATIONS,
} from '@/data/brexpil';
import { BRAND } from '@/lib/constants';
import { useAppState } from '@/components/providers/AppStateProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';

const BrexpilProduct3D = dynamic(
  () => import('@/components/three/pharma/BrexpilProduct3D').then((m) => m.BrexpilProduct3D),
  { ssr: false }
);

const PRODUCT_TABS = [
  { id: 'overview', label: 'Overview', icon: FileText },
  { id: 'indications', label: 'Indications', icon: CheckCircle2 },
  { id: 'prescribing', label: 'Strengths & Dosing', icon: Pill },
  { id: 'safety', label: 'Safety & Warnings', icon: ShieldAlert },
  { id: 'evidence', label: 'Charts & Profile', icon: BarChart3 },
  { id: 'references', label: 'Flipbooks & Refs', icon: BookOpen },
] as const;

export function ProductInfoSection() {
  const {
    theme,
    activeProductTab,
    setActiveProductTab,
    cms,
    openFlipbook,
    isBookmarked,
    toggleBookmark,
  } = useAppState();
  const isEucalyptus = theme === 'eucalyptus-green';
  const chartPrimary = isEucalyptus ? '#416B55' : '#285346';
  const chartSecondary = isEucalyptus ? '#A3BFA0' : '#7C9D8E';
  const chartTertiary = isEucalyptus ? '#D2E2D4' : '#C5D1C8';
  const chartGrid = isEucalyptus ? 'rgba(65,107,85,0.1)' : 'rgba(40,83,70,0.08)';
  const chartTick = isEucalyptus ? '#485F52' : '#516256';
  const chartTooltipBg = '#FFFFFF';
  const chartTooltipBorder = isEucalyptus ? '#CDDCCF' : '#DDE5DF';
  const chartTooltipText = isEucalyptus ? '#263A30' : '#26382F';

  return (
    <section id="product-info" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Information Centre"
        title="Product Information Dashboard"
        description="Structured clinical reference for Brexpil™ (Brexpiprazole Tablets) derived exclusively from verified brand literature and live FlipHTML5 documents."
      />

      {/* Accessible Horizontal Tab Strip */}
      <div
        role="tablist"
        aria-label="Product information tabs"
        className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-2"
      >
        {PRODUCT_TABS.map((t) => {
          const Icon = t.icon;
          const active = activeProductTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveProductTab(t.id)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-sm'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content Panel */}
      <div className="glass-panel rounded-[1.75rem] p-5 sm:p-8">
        {/* 1. OVERVIEW */}
        {activeProductTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <p className="font-clinical text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                  Serotonin Dopamine Activity Modulator (SDAM)
                </p>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  Brexpil™ ({BRAND.generic})
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Engineered to balance dopaminergic and serotonergic signaling across positive,
                  negative, and mood symptom domains while preserving motor, endocrine, and
                  cardiometabolic tolerability.
                </p>
                <div className="grid gap-3 pt-2 sm:grid-cols-3">
                  {[
                    { k: 'Class', v: 'SDAM' },
                    { k: 'Administration', v: 'Once Daily' },
                    { k: 'Portfolio', v: '0.25–4 mg (6)' },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                    >
                      <p className="font-clinical text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {item.k}
                      </p>
                      <p className="font-display mt-1 whitespace-nowrap text-base font-bold text-[var(--text-primary)]">
                        {item.v}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-deep)] to-[var(--bg-page)] p-5">
                  <p className="font-clinical text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-champagne)]">
                    Dual Stabilization Pathways
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                    {DSS_PATHWAYS.map((p) => (
                      <li key={p.id} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>
                          <strong className="text-[var(--text-primary)]">{p.pathway}:</strong>{' '}
                          {p.outcome} ({p.badge})
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-clinical mt-3 text-[10px] text-[var(--text-muted)]">
                    Source: Brand Literature · Ref {BRAND.docReference}
                  </p>
                </div>
              </div>

              {/* Interactive 360° Brexpil Blister, Tablets & Carton Viewer */}
              <div className="relative h-[380px] overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]/60 sm:h-[430px] lg:col-span-6">
                <BrexpilProduct3D showPosterToggle />
              </div>
            </div>
          </div>
        )}

        {/* 2. INDICATIONS */}
        {activeProductTab === 'indications' && (
          <div className="grid gap-5 lg:grid-cols-3">
            {USFDA_INDICATIONS.map((ind) => {
              const saved = isBookmarked(`ind-${ind.id}`);
              return (
                <div
                  key={ind.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-clinical text-xs font-bold text-[var(--accent-primary)]">
                        {ind.number}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          toggleBookmark({
                            id: `ind-${ind.id}`,
                            title: ind.title,
                            type: 'Indication',
                            href: '#product-info',
                            meta: ind.target,
                          })
                        }
                        className={`cursor-pointer rounded-full p-1.5 ${
                          saved ? 'text-[var(--accent-champagne)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                        aria-label={`Bookmark ${ind.title}`}
                      >
                        <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {ind.highlight && (
                      <span className="mt-2 inline-block rounded-full bg-[var(--bg-champagne-soft)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-champagne)]">
                        {ind.highlight}
                      </span>
                    )}

                    <h3 className="font-display mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {ind.title}
                    </h3>
                    <p className="text-xs font-medium text-[var(--accent-primary)]">
                      {ind.population}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ind.summary}
                    </p>

                    <div className="mt-4 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]/60 p-3">
                      <p className="font-clinical text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Titration Schedule
                      </p>
                      {ind.titration.map((row) => (
                        <div key={row.step} className="font-clinical flex justify-between text-xs">
                          <span className="text-[var(--text-secondary)]">{row.step}</span>
                          <span className="font-semibold text-[var(--text-primary)]">{row.dose}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                    <p>
                      <strong className="text-[var(--text-primary)]">Target:</strong> {ind.target} ·{' '}
                      <strong className="text-[var(--text-primary)]">Max:</strong> {ind.maxDose}
                    </p>
                    <p className="font-clinical mt-1">Citation: {ind.citation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 3. PRESCRIBING & TABLET STRENGTHS */}
        {activeProductTab === 'prescribing' && (
          <div className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead>
                  <tr className="font-clinical border-b border-[var(--border-subtle)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <th className="py-3 pr-4">Strength</th>
                    <th className="py-3 pr-4">Color Identifier</th>
                    <th className="py-3 pr-4">Clinical Role</th>
                    <th className="py-3 pr-4">Pack</th>
                    <th className="py-3">Prescribing Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {TABLET_STRENGTHS.map((t) => (
                    <tr key={t.dose} className="transition hover:bg-[var(--bg-surface-hover)]/40">
                      <td className="font-clinical whitespace-nowrap py-4 pr-4 font-bold text-[var(--text-primary)]">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/20"
                            style={{ backgroundColor: t.colorHex }}
                          />
                          {t.dose}
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-[var(--text-secondary)]">{t.colorName}</td>
                      <td className="py-4 pr-4 font-medium text-[var(--text-primary)]">{t.role}</td>
                      <td className="font-clinical whitespace-nowrap py-4 pr-4 text-[var(--text-secondary)]">
                        {t.pack}
                      </td>
                      <td className="max-w-xs py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {t.clinicalNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-[var(--text-muted)]">
              Always consult full locally approved prescribing information for hepatic, renal,
              CYP2D6/CYP3A4 drug-interaction dose adjustments.
            </p>
          </div>
        )}

        {/* 4. SAFETY & WARNINGS */}
        {activeProductTab === 'safety' && (
          <div className="grid gap-4 md:grid-cols-2">
            {SAFETY_ITEMS.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border p-5 ${
                  item.severity === 'critical'
                    ? 'border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)]'
                    : item.severity === 'warning'
                    ? 'border-amber-400/35 bg-amber-400/10'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      item.severity === 'critical'
                        ? 'text-[var(--accent-champagne)]'
                        : 'text-[var(--accent-primary)]'
                    }`}
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. EVIDENCE & RECHARTS VISUALIZATION */}
        {activeProductTab === 'evidence' && (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Cost Comparison Chart (2 mg) */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="font-clinical text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                Pharmacoeconomic Reference · 2 mg Strength
              </p>
              <h3 className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
                Per-Tablet Cost Reference (INR)
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                As stated in brand monograph literature: ₹11.45/tab (Brexpil™ 2 mg) vs. ₹15–25
                reference range (up to 54% lower cost).
              </p>
              <div className="mt-4 h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={COST_COMPARISON_2MG} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                    <XAxis dataKey="label" tick={{ fill: chartTick, fontSize: 11 }} />
                    <YAxis tick={{ fill: chartTick, fontSize: 11 }} unit="₹" />
                    <Tooltip
                      contentStyle={{
                        background: chartTooltipBg,
                        border: `1px solid ${chartTooltipBorder}`,
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: chartTooltipText,
                      }}
                    />
                    <Bar dataKey="price" name="INR per 2 mg tablet" radius={[8, 8, 0, 0]}>
                      {[chartPrimary, chartSecondary, chartTertiary].map((fillColor, idx) => (
                        <Cell key={idx} fill={fillColor} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Qualitative M1 / H1 Blockade Illustration */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <p className="font-clinical text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-champagne)]">
                Qualitative Profile Illustration · Not Clinical Trial Incidence
              </p>
              <h3 className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
                Relative M1 & H1 Receptor Blockade Index
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Visualizes the low/moderate/high qualitative tiers referenced in Brexpil SSS
                literature (J Clin Psychopharmacol 2017;37(1)).
              </p>
              <div className="mt-4 h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={QUALITATIVE_RECEPTOR_PROFILE}
                    margin={{ top: 10, right: 16, left: 0, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                    <XAxis dataKey="agent" tick={{ fill: chartTick, fontSize: 10 }} />
                    <YAxis
                      tick={{ fill: chartTick, fontSize: 10 }}
                      domain={[0, 100]}
                      ticks={[16, 45, 78, 92]}
                      tickFormatter={(v) =>
                        v <= 20 ? 'Low' : v <= 55 ? 'Mod' : v <= 82 ? 'High' : 'V.High'
                      }
                    />
                    <Tooltip
                      formatter={(_value, name, props) => {
                        const row = props?.payload;
                        if (!row) return ['', name];
                        return [
                          name === 'Muscarinic (M1) Tier' ? row.m1Label : row.h1Label,
                          name,
                        ];
                      }}
                      contentStyle={{
                        background: chartTooltipBg,
                        border: `1px solid ${chartTooltipBorder}`,
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: chartTooltipText,
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="m1Index" name="Muscarinic (M1) Tier" fill={chartPrimary} radius={[6, 6, 0, 0]} />
                    <Bar dataKey="h1Index" name="Histamine (H1) Tier" fill={chartSecondary} radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* 6. AUTHENTIC FLIPBOOKS & REFERENCES */}
        {activeProductTab === 'references' && (
          <div className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cms.content.map((book) => {
                const cover = book.localCover || book.img;
                return (
                  <TiltCard key={book.id} maxTilt={5} className="flex flex-col overflow-hidden p-0">
                    <button
                      type="button"
                      onClick={() => openFlipbook(book)}
                      className="flex h-full cursor-pointer flex-col text-left"
                    >
                      <div className="aspect-[1556/2000] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-stage)]">
                        {cover && (
                          <img
                            src={cover}
                            alt={book.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                          />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <p className="font-clinical text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                          {book.kind === 'va' ? 'Product Overview' : book.meta || 'Reference'}
                        </p>
                        <h3 className="font-display mt-1 text-sm font-bold text-[var(--text-primary)]">
                          {book.title}
                        </h3>
                        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-[var(--accent-primary)]">
                          Open Flipbook <ExternalLink className="h-3 w-3" />
                        </span>
                      </div>
                    </button>
                  </TiltCard>
                );
              })}
            </div>
            <p className="font-clinical text-[11px] text-[var(--text-muted)]">
              References: 1. Neuropsychopharmacol Rep 2021 · 2. J Clin Psychopharmacol 2017;37(1) · 3.
              Expert Rev Neurother 2025;25(1):5–13 · Doc Ref: {BRAND.docReference}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
