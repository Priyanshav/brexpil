'use client';

import React, { useRef, useState } from 'react';
import { clsx } from 'clsx';
import { usePrefersReducedMotion } from './WebGLGuard';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  glare?: boolean;
}

export function TiltCard({
  children,
  className,
  maxTilt = 6,
  glare = true,
  ...rest
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;
    setStyle({
      transform: `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`,
      transition: 'transform 120ms ease-out',
    });
    setGlarePos({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setGlarePos((p) => ({ ...p, active: false }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={style}
      className={clsx(
        'relative overflow-hidden rounded-[var(--radius-card)] glass-panel transition-shadow duration-300 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-glow)]',
        className
      )}
      {...rest}
    >
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: glarePos.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${glarePos.x}% ${glarePos.y}%, rgba(134, 169, 154, 0.14), transparent 65%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
