'use client';

import React, { useRef, useState } from 'react';
import { ArrowUpRight, Bookmark, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';
import { usePrefersReducedMotion } from '@/components/ui/WebGLGuard';

interface Product3DCardProps {
  index: number;
  eyebrow: string;
  title: string;
  summary?: string;
  cover?: string;
  url: string;
  featured?: boolean;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  onPreview: () => void;
}

export function Product3DCard({
  index,
  eyebrow,
  title,
  summary,
  cover,
  url,
  featured = false,
  bookmarked,
  onToggleBookmark,
  onPreview,
}: Product3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [tilt, setTilt] = useState<React.CSSProperties>({});
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    // Restrained premium <= 3° 3D tilt + 4px lift
    const rotY = (px - 0.5) * 6;
    const rotX = (0.5 - py) * 6;
    setTilt({
      transform: `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`,
      transition: 'transform 140ms ease-out',
    });
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setTilt({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <article
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={tilt}
      className={clsx(
        'group relative flex h-full flex-col overflow-hidden rounded-[22px] border bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-shadow duration-250 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card-hover)]',
        featured ? 'border-[var(--border-strong)]' : 'border-[var(--border-subtle)]'
      )}
    >
      {/* Subtle interactive spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-250"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.22), transparent 65%)`,
        }}
      />

      {/* Layered Cover Frame */}
      <div className="relative aspect-[1556/2080] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-deep)] p-2.5">
        <div className="relative h-full w-full overflow-hidden rounded-[14px] shadow-[0_10px_24px_-12px_rgba(38,56,47,0.28)]">
          {cover && (
            <img
              src={cover}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.035]"
            />
          )}
        </div>

        <span className="font-clinical absolute left-4 top-4 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[var(--accent-primary)] shadow-sm">
          0{index + 1}
        </span>

        <button
          type="button"
          onClick={onToggleBookmark}
          aria-label={bookmarked ? `Remove bookmark for ${title}` : `Bookmark ${title}`}
          aria-pressed={bookmarked}
          className={clsx(
            'absolute right-4 top-4 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border shadow-sm transition-colors duration-200',
            bookmarked
              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
              : 'border-[var(--border-subtle)] bg-white/95 text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'
          )}
        >
          <Bookmark className={clsx('h-3.5 w-3.5', bookmarked && 'fill-current')} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-clinical text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
          {eyebrow}
        </p>
        <h3 className="font-display mt-1.5 text-[16px] font-bold leading-snug text-[var(--text-primary)]">
          {title}
        </h3>
        {summary && (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            {summary}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={onPreview}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-on-primary)] transition-colors duration-200 hover:bg-[var(--accent-primary-hover)]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Preview Reader
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
            aria-label={`Open ${title} in new tab`}
          >
            Open
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
