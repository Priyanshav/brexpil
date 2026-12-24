'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, Play, Subtitles, X } from 'lucide-react';
import { FILM_CHAPTERS } from '@/data/brexpil';
import { SectionHeader } from '@/components/ui/SectionHeader';

const CAROUSEL_ITEMS = [
  {
    id: 'launch-film',
    badge: 'Featured Launch Film',
    title: 'Brexpil™ Teaser Film',
    subtitle: 'Bringing stability that stays · 1:03 · English Captions',
    poster: '/assets/brexpil-film-poster.jpg',
    playable: true,
  },
  {
    id: 'hero-banner',
    badge: 'Key Visual Asset',
    title: 'Introducing Brexpil™',
    subtitle: 'Official Alteus – Cilapam Division campaign graphic',
    poster: '/assets/brexpil-hero-banner.png',
    playable: false,
  },
  {
    id: 'va-cover',
    badge: 'Detailing Aid Preview',
    title: 'Brexpil Product Guide',
    subtitle: 'Interactive FlipHTML5 scientific monograph',
    poster: '/assets/va-main-768.webp',
    playable: false,
    external: 'https://online.fliphtml5.com/myvtl/ohmv/',
  },
];

export function MediaGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const jumpToTime = (sec: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = sec;
    v.play().catch(() => {});
  };

  const prev = () => setActiveIndex((i) => (i - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
  const next = () => setActiveIndex((i) => (i + 1) % CAROUSEL_ITEMS.length);

  return (
    <section id="films" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Cinematic Media Gallery"
        title="Launch Film & Teasers"
        description="Watch the authentic Brexpil™ launch film with WebVTT English captions and chapter navigation, or browse official visual assets in the perspective carousel."
      />

      {/* Featured Interactive Video Player + Chapter Scrubber */}
      <div className="glass-panel mb-12 grid gap-6 overflow-hidden rounded-[2rem] p-4 sm:p-6 lg:grid-cols-12">
        <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-[var(--bg-deep)] lg:col-span-7">
          {/* Ambient blurred backdrop so the vertical 9:16 teaser film has no harsh black bars */}
          <img
            src="/assets/brexpil-film-poster.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
          />
          {!videoError ? (
            <video
              ref={videoRef}
              src="/assets/brexpil-film.mp4"
              poster="/assets/brexpil-film-poster.jpg"
              controls
              playsInline
              preload="metadata"
              onError={() => setVideoError(true)}
              className="relative z-10 aspect-[9/16] max-h-[500px] w-auto object-contain shadow-2xl"
              aria-label="Brexpil launch teaser film"
            >
              <track
                kind="captions"
                label="English"
                srcLang="en"
                src="/assets/brexpil-film.vtt"
                default
              />
            </video>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-3 p-6 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                The film couldn’t load in this browser preview.
              </p>
              <a
                href="/assets/brexpil-film.mp4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-[var(--accent-on-primary)]"
              >
                Open original MP4 <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="absolute right-3 top-3 z-20 flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[#FFFFFF]/92 px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] shadow-sm hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)]"
            aria-label="Open fullscreen film player"
          >
            <Maximize2 className="h-3.5 w-3.5" /> Fullscreen
          </button>
        </div>

        {/* Chapters List */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs text-[var(--accent-primary)]">
              <Subtitles className="h-4 w-4" />
              <span className="font-clinical font-semibold uppercase tracking-wider">
                Chapters · WebVTT Captions Included
              </span>
            </div>

            <div className="space-y-2.5">
              {FILM_CHAPTERS.map((ch) => (
                <button
                  key={ch.time}
                  type="button"
                  onClick={() => jumpToTime(ch.time)}
                  className="group flex w-full cursor-pointer items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-left transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
                >
                  <span className="font-clinical mt-0.5 rounded-lg bg-[var(--bg-pill)] px-2 py-1 text-[11px] font-bold text-[var(--accent-primary)]">
                    {ch.label}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {ch.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ch.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <a
            href="/assets/brexpil-film.mp4"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            Direct MP4 fallback link <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Perspective Cover-Flow Carousel */}
      <div className="relative overflow-hidden py-4">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous media item"
            className="z-20 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-strong)] text-[var(--text-primary)] shadow-xl transition hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative flex h-[280px] w-full max-w-4xl items-center justify-center sm:h-[320px]"
            style={{ perspective: '1200px' }}
          >
            {CAROUSEL_ITEMS.map((item, idx) => {
              let offset = idx - activeIndex;
              if (offset > 1) offset -= CAROUSEL_ITEMS.length;
              if (offset < -1) offset += CAROUSEL_ITEMS.length;
              const isCenter = offset === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                    else if (item.playable) setFullscreen(true);
                    else if (item.external) window.open(item.external, '_blank', 'noopener,noreferrer');
                  }}
                  style={{
                    transform: `translateX(${offset * 46}%) scale(${isCenter ? 1 : 0.8}) rotateY(${
                      offset * -18
                    }deg)`,
                    zIndex: isCenter ? 10 : 1,
                    opacity: isCenter ? 1 : 0.52,
                  }}
                  className="glass-panel absolute h-[250px] w-[82%] max-w-[460px] cursor-pointer overflow-hidden rounded-3xl transition-all duration-500 sm:h-[290px]"
                >
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#174C43]/88 via-[#174C43]/22 to-transparent" />
                  {item.playable && isCenter && (
                    <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-2xl">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  )}
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <span className="font-clinical text-[10px] font-semibold uppercase tracking-widest text-[#E8EFE9]">
                      {item.badge}
                    </span>
                    <p className="font-display text-lg font-bold text-white">{item.title}</p>
                    <p className="text-xs text-[#DCE5DE]">{item.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next media item"
            className="z-20 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-strong)] text-[var(--text-primary)] shadow-xl transition hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Fullscreen Modal Player */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Brexpil launch film fullscreen player"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setFullscreen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)]"
            aria-label="Close fullscreen player"
          >
            <X className="h-5 w-5" />
          </button>
          <video
            src="/assets/brexpil-film.mp4"
            poster="/assets/brexpil-film-poster.jpg"
            controls
            autoPlay
            playsInline
            className="max-h-[86vh] w-full max-w-5xl rounded-2xl"
          >
            <track
              kind="captions"
              label="English"
              srcLang="en"
              src="/assets/brexpil-film.vtt"
              default
            />
          </video>
        </div>
      )}
    </section>
  );
}
