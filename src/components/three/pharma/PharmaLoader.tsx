'use client';

import React from 'react';

export function PharmaLoader({ label = 'Loading Brexpil™' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
      <div className="relative h-14 w-14" style={{ perspective: '420px' }}>
        <div
          className="absolute inset-0 rounded-full border border-[#DCE5DE]"
          style={{
            animation: 'spin 3s linear infinite',
            borderTopColor: '#174C43',
            borderRightColor: '#C3A579',
          }}
        />
        <div
          className="absolute inset-2.5 flex items-center justify-center rounded-full border border-[#DCE5DE] bg-gradient-to-br from-[#FFFFFF] via-[#E8EFE9] to-[#C8DAD1] shadow-sm"
          style={{
            animation: 'pharmaTilt 2.2s ease-in-out infinite',
            transformStyle: 'preserve-3d',
          }}
        >
          <span className="h-[1.5px] w-4 rounded-full bg-[#174C43]/35" />
        </div>
      </div>
      <span className="font-clinical text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
        {label}
      </span>
      <style jsx>{`
        @keyframes pharmaTilt {
          0%, 100% {
            transform: rotateY(0deg) rotateX(18deg) scale(1);
          }
          50% {
            transform: rotateY(180deg) rotateX(28deg) scale(1.04);
          }
        }
      `}</style>
    </div>
  );
}
