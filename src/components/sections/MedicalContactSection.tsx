'use client';

import React from 'react';
import { ExternalLink, FileWarning, Mail, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/lib/constants';

export function MedicalContactSection() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="glass-panel rounded-3xl p-6">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-pill)] text-[var(--accent-primary)]">
            <Mail className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            Medical Information Desk
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            For approved scientific literature, prescribing queries, or clinical inquiries regarding
            Brexpil™, contact your Alteus – Cilapam Division medical representative.
          </p>
          <p className="font-clinical mt-3 text-[11px] text-[var(--text-muted)]">
            Official contact address: Pending verification from Alteus Medical Affairs
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-champagne-soft)] text-[var(--accent-champagne)]">
            <FileWarning className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            Adverse-Event Reporting
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Healthcare professionals should report any suspected adverse drug reactions via the
            Pharmacovigilance Programme of India (PvPI) national channel.
          </p>
          <a
            href="https://www.ipc.gov.in/PvPI/pv_home.html"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-champagne)] hover:underline"
          >
            IPC / PvPI Portal <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="glass-panel rounded-3xl p-6">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-pill)] text-[var(--accent-primary)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            Regulatory & Content Integrity
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            This platform uses noindex/nofollow headers and session-based HCP self-attestation.
            Server-side doctor authentication is recommended prior to public launch.
          </p>
          <p className="font-clinical mt-3 text-[11px] text-[var(--text-muted)]">
            Ref: {BRAND.docReference}
          </p>
        </div>
      </div>
    </section>
  );
}
