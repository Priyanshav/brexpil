'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowUp,
  ExternalLink,
  LogOut,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { BRAND, NAV_ITEMS } from '@/lib/constants';
import { useAppState } from '@/components/providers/AppStateProvider';

export function Footer() {
  const { exitSite, cms, theme, setActiveProductTab, setActiveNeuroTab } = useAppState();
  const disclaimer = cms.settings.foot?.trim() || BRAND.footerDisclaimer;
  const isEucalyptus = theme === 'eucalyptus-green';

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const jumpProduct = (
    tab: 'overview' | 'indications' | 'prescribing' | 'safety' | 'evidence' | 'references'
  ) => {
    setActiveProductTab(tab);
    jump('product-info');
  };

  const jumpNeuro = (tab: 'brain' | 'synapse' | 'molecule' | 'product') => {
    setActiveNeuroTab(tab);
    jump('neuro-lab');
  };

  return (
    <footer
      className="relative overflow-hidden border-t transition-colors duration-300"
      style={{
        backgroundColor: 'var(--footer-bg)',
        borderColor: 'var(--footer-border)',
        color: 'var(--footer-text)',
      }}
    >
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        {/* Top Multi-Column Footer Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={
                  isEucalyptus
                    ? 'inline-flex h-9 items-center rounded-full bg-white px-4 py-1.5 shadow-sm'
                    : 'inline-flex h-9 items-center'
                }
              >
                <img
                  src="/assets/brexpil-opt.webp"
                  alt="Brexpil"
                  width={126}
                  height={36}
                  className="h-6 w-auto object-contain"
                />
              </span>
              <img
                src="/assets/alteus-opt.webp"
                alt={BRAND.division}
                width={154}
                height={28}
                className="h-9 w-auto rounded-full bg-white px-3.5 py-1.5 object-contain shadow-sm"
              />
            </div>

            <p
              className="max-w-sm text-sm leading-relaxed"
              style={{ color: 'var(--footer-text-secondary)' }}
            >
              <strong style={{ color: 'var(--footer-text)' }}>{BRAND.heroLine}.</strong>{' '}
              Prescription information centre for registered medical practitioners in psychiatry and
              neurology.
            </p>

            <div
              className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-[11px] font-medium"
              style={{
                backgroundColor: 'var(--footer-box-bg)',
                borderColor: 'var(--footer-box-border)',
                color: 'var(--footer-text-secondary)',
              }}
            >
              <Stethoscope className="h-3.5 w-3.5" style={{ color: 'var(--footer-accent)' }} />
              Psychiatrists & Neurologists Only
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={exitSite}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-5 py-2 text-xs font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: 'var(--footer-box-bg)',
                  borderColor: 'var(--footer-box-border)',
                  color: 'var(--footer-text)',
                }}
              >
                <LogOut className="h-3.5 w-3.5" />
                Exit site
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium transition hover:opacity-90"
                style={{
                  borderColor: 'var(--footer-border)',
                  color: 'var(--footer-text-secondary)',
                }}
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Back to top
              </button>
            </div>
          </div>

          {/* Column 2: Platform Sections */}
          <div className="lg:col-span-2">
            <h3
              className="font-clinical mb-4 text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--footer-accent)' }}
            >
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jump(item.id)}
                    className="cursor-pointer transition hover:underline"
                    style={{ color: 'var(--footer-text-secondary)' }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Clinical & Scientific Shortcuts */}
          <div className="lg:col-span-3">
            <h3
              className="font-clinical mb-4 text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--footer-accent)' }}
            >
              Clinical Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Product Overview', onClick: () => jumpProduct('overview') },
                { label: 'USFDA Indications & Titration', onClick: () => jumpProduct('indications') },
                { label: 'Strengths & Dosing (0.25–4 mg)', onClick: () => jumpProduct('prescribing') },
                { label: 'Safety & Warnings', onClick: () => jumpProduct('safety') },
                { label: 'Official Flipbooks (VA & Refs)', onClick: () => jumpProduct('references') },
                { label: '3D Molecule (PubChem CID 11978813)', onClick: () => jumpNeuro('molecule') },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={link.onClick}
                    className="cursor-pointer transition hover:underline"
                    style={{ color: 'var(--footer-text-secondary)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Compliance & Verified Sources */}
          <div className="lg:col-span-3">
            <h3
              className="font-clinical mb-4 text-[11px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--footer-accent)' }}
            >
              Safety & Verified Sources
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://www.ipc.gov.in/PvPI/pv_home.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:underline"
                  style={{ color: 'var(--footer-text-secondary)' }}
                >
                  Report Adverse Event (PvPI)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://pubchem.ncbi.nlm.nih.gov/compound/11978813"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:underline"
                  style={{ color: 'var(--footer-text-secondary)' }}
                >
                  NCBI PubChem Record
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li
                className="pt-1 text-xs leading-relaxed"
                style={{ color: 'var(--footer-text-muted)' }}
              >
                Medical Information Desk: Contact your Alteus – Cilapam Division representative
                (official email pending verification).
              </li>
            </ul>
          </div>
        </div>

        {/* Full-Width Regulatory Schedule H Box */}
        <div
          className="mt-10 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed sm:p-5"
          style={{
            backgroundColor: 'var(--footer-box-bg)',
            borderColor: 'var(--footer-box-border)',
            color: 'var(--footer-text)',
          }}
        >
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0"
            style={{ color: 'var(--footer-accent)' }}
          />
          <div>
            <p
              className="font-display text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--footer-accent)' }}
            >
              Schedule H Prescription Drug — Caution
            </p>
            <p className="mt-1" style={{ color: 'var(--footer-text-secondary)' }}>
              {disclaimer}
            </p>
          </div>
        </div>

        {/* Bottom Legal & Source Integrity Bar */}
        <div
          className="mt-8 flex flex-col gap-3 border-t pt-6 text-[11px] sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: 'var(--footer-border)',
            color: 'var(--footer-text-muted)',
          }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="font-medium" style={{ color: 'var(--footer-text-secondary)' }}>
              © 2026 {BRAND.division} · {BRAND.name}
            </span>
            <span>·</span>
            <span className="font-clinical inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--footer-accent)' }} />
              Ref: {BRAND.docReference}
            </span>
          </div>

          <div className="font-clinical flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span>Robots: noindex, nofollow, noarchive</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  cms.source === 'live-cms' ? 'bg-emerald-500' : 'bg-amber-400'
                }`}
              />
              {cms.source === 'live-cms' ? 'Live Brexpil CMS Connected' : 'Snapshot Fallback'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
