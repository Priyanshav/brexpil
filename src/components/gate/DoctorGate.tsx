'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ArrowLeft, CheckCircle2, ShieldCheck, Stethoscope } from 'lucide-react';
import { BRAND } from '@/lib/constants';
import { useAppState } from '@/components/providers/AppStateProvider';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';

const NeuralNetworkBg = dynamic(
  () => import('@/components/three/NeuralNetworkBg').then((m) => m.NeuralNetworkBg),
  { ssr: false }
);

const PharmaFloatingAmbient = dynamic(
  () =>
    import('@/components/three/pharma/PharmaFloatingAmbient').then(
      (m) => m.PharmaFloatingAmbient
    ),
  { ssr: false }
);

export function DoctorGate() {
  const { verifyDoctor, theme } = useAppState();
  const [declined, setDeclined] = useState(false);

  return (
    <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[var(--bg-page)]">
      {/* 3D Animated Neural Network Backdrop */}
      <NeuralNetworkBg lightMode={theme === 'clinical-white'} />

      {/* Subtle flanking floating tablets & decorative glass capsules */}
      <PharmaFloatingAmbient variant="gate" className="opacity-55" />

      {/* Theme-matched radial focus wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme === 'eucalyptus-green'
              ? 'radial-gradient(50rem 42rem at 50% 48%, rgba(246, 249, 243, 0.78), rgba(229, 238, 231, 0.42) 76%)'
              : 'radial-gradient(50rem 42rem at 50% 48%, rgba(255, 255, 255, 0.78), rgba(245, 247, 244, 0.38) 76%)',
        }}
      />

      {/* Top Brand Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5">
        <img
          src="/assets/brexpil-opt.webp"
          alt="Brexpil"
          width={144}
          height={42}
          className="logo-adaptive h-8 w-auto object-contain sm:h-9"
        />
        <div className="flex items-center gap-3">
          <ThemeSwitcher />
          <img
            src="/assets/alteus-opt.webp"
            alt={BRAND.division}
            width={168}
            height={30}
            className="hidden h-8 w-auto rounded-full bg-white px-3 py-1 object-contain shadow-sm sm:block sm:h-9"
          />
        </div>
      </header>

      {/* Center Frosted Glass Verification Panel */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-4">
        <AnimatePresence mode="wait">
          {!declined ? (
            <motion.section
              key="ask"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              aria-labelledby="gate-question"
              className="glass-panel-strong w-full max-w-[540px] rounded-[2rem] p-6 text-center sm:p-9"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-pill)] text-[var(--accent-primary)] shadow-[var(--shadow-glow)]">
                <Stethoscope className="h-8 w-8" aria-hidden="true" />
              </div>

              <p className="font-clinical mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                Healthcare Professional Gate
              </p>

              <h1
                id="gate-question"
                className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Are you a doctor?
              </h1>

              <p className="mx-auto mt-4 max-w-[44ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {BRAND.gateDescription}
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <MagneticButton
                  id="gate-yes"
                  variant="primary"
                  onClick={verifyDoctor}
                  className="min-h-[48px] px-7"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Yes, I am a doctor
                </MagneticButton>
                <MagneticButton
                  id="gate-no"
                  variant="secondary"
                  onClick={() => setDeclined(true)}
                  className="min-h-[48px] min-w-[120px]"
                >
                  No
                </MagneticButton>
              </div>

              <div className="mt-7 flex items-center justify-center gap-2 border-t border-[var(--border-subtle)] pt-5 text-[11px] text-[var(--text-muted)]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                <span>
                  Self-attestation session gate · Server-side NMC/MCI verification recommended for
                  production access control.
                </span>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="declined"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              aria-labelledby="gate-declined"
              className="glass-panel-strong w-full max-w-[540px] rounded-[2rem] p-8 text-center sm:p-11"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)] text-[var(--accent-champagne)]">
                <AlertTriangle className="h-8 w-8" aria-hidden="true" />
              </div>

              <h1
                id="gate-declined"
                className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                Thank you for visiting
              </h1>

              <p className="mx-auto mt-4 max-w-[44ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {BRAND.declinedMessage}
              </p>

              <div className="mt-7">
                <MagneticButton variant="secondary" onClick={() => setDeclined(false)}>
                  <ArrowLeft className="h-4 w-4" />
                  Go back
                </MagneticButton>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Prescription Warning Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-6 text-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border-champagne)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-secondary)] backdrop-blur-md">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[var(--accent-champagne)]" />
          <span>{BRAND.gateWarning}</span>
        </div>
      </footer>
    </div>
  );
}
