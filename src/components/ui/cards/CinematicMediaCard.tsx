'use client';

import React from 'react';
import { Play } from 'lucide-react';
import { clsx } from 'clsx';

interface CinematicMediaCardProps {
  badge: string;
  title: string;
  subtitle: string;
  poster: string;
  playable?: boolean;
  active?: boolean;
  style?: React.CSSProperties;
  onClick: () => void;
}

export function CinematicMediaCard({
  badge,
  title,
  subtitle,
  poster,
  playable = false,
  active = false,
  style,
  onClick,
}: CinematicMediaCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      className={clsx(
        'group absolute h-[256px] w-[84%] max-w-[470px] cursor-pointer overflow-hidden rounded-[24px] border bg-[var(--bg-surface)] text-left shadow-[var(--shadow-glass)] transition-all duration-300 ease-out sm:h-[296px]',
        active ? 'border-[var(--border-strong)]' : 'border-[var(--border-subtle)]'
      )}
    >
      <img
        src={poster}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1F352A]/88 via-[#1F352A]/22 to-transparent" />

      {playable && active && (
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/95 text-[#285346] shadow-lg transition-transform duration-200 group-hover:scale-105">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>
      )}

      <div className="absolute bottom-5 left-5 right-5">
        <span className="font-clinical inline-block rounded bg-white/18 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5F7F4] backdrop-blur-sm">
          {badge}
        </span>
        <p className="font-editorial mt-2 text-xl font-semibold leading-tight text-white">
          {title}
        </p>
        <p className="mt-1 text-xs text-[#DCE5DE]">{subtitle}</p>
      </div>
    </button>
  );
}
