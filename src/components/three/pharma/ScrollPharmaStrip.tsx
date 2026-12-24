'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/components/ui/WebGLGuard';

export function ScrollPharmaStrip({
  label,
  flip = false,
}: {
  label?: string;
  flip?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !containerRef.current || !trackRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { x: flip ? 50 : -50, rotateZ: flip ? 1.5 : -1.5 },
        {
          x: flip ? -50 : 50,
          rotateZ: flip ? -1.5 : 1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reduced, flip]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative mx-auto flex h-14 max-w-[1320px] items-center justify-center overflow-hidden px-6"
    >
      <div className="h-[1px] w-full bg-[var(--border-subtle)]" />

      <div
        ref={trackRef}
        className="pointer-events-none absolute flex items-center gap-10"
        style={{ perspective: '700px' }}
      >
        <span
          className="h-4 w-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] shadow-sm"
          style={{ transform: 'rotateX(52deg) rotateZ(18deg)' }}
        />

        <svg
          viewBox="0 0 60 28"
          className="h-5 w-12 text-[var(--accent-secondary)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <polygon points="10,14 18,4 30,4 38,14 30,24 18,24" />
          <line x1="38" y1="14" x2="52" y2="14" />
          <circle cx="54" cy="14" r="2.8" fill="currentColor" stroke="none" opacity="0.7" />
          <circle cx="10" cy="14" r="2.2" fill="currentColor" stroke="none" />
        </svg>

        {label && (
          <span className="font-clinical hidden whitespace-nowrap rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)] sm:inline">
            {label}
          </span>
        )}

        <span
          className="h-4 w-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-deep)] shadow-sm"
          style={{ transform: 'rotateX(58deg) rotateZ(-22deg)' }}
        />

        <span
          className="h-3.5 w-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)]"
          style={{ transform: 'rotateZ(-14deg)' }}
        />
      </div>
    </div>
  );
}
