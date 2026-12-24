'use client';

import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { BRAND, NAV_ITEMS } from '@/lib/constants';
import { useAppState } from '@/components/providers/AppStateProvider';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';

export function Navbar() {
  const { setSearchOpen, setSavedOpen, bookmarks } = useAppState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', ...NAV_ITEMS.map((i) => i.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={clsx(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled ? 'px-2 pt-2 sm:px-4 sm:pt-3' : 'px-0 pt-0'
      )}
    >
      <div
        className={clsx(
          'mx-auto flex h-[70px] w-full max-w-[1380px] items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6',
          scrolled
            ? 'rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] shadow-[var(--shadow-glass)] backdrop-blur-md'
            : 'border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-sm'
        )}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="flex shrink-0 items-center gap-3"
          aria-label="Brexpil home"
        >
          <img
            src="/assets/brexpil-opt.webp"
            alt="Brexpil"
            width={118}
            height={34}
            className="logo-adaptive h-7 w-auto object-contain sm:h-8"
          />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary sections" className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-current={activeId === item.id ? 'location' : undefined}
              className={clsx(
                'cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors',
                activeId === item.id
                  ? 'bg-[var(--bg-pill)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]'
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-9 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="Open global search (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="font-clinical hidden rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] md:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setSavedOpen(true)}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label={`Saved resources (${bookmarks.length})`}
          >
            <Bookmark className="h-4 w-4" />
            {bookmarks.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--accent-champagne-raw)] px-1 text-[10px] font-bold text-[var(--accent-on-primary)]">
                {bookmarks.length}
              </span>
            )}
          </button>

          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>

          <img
            src="/assets/alteus-opt.webp"
            alt={BRAND.division}
            width={136}
            height={25}
            className="hidden h-7 w-auto rounded-full bg-white px-2.5 py-1 object-contain sm:block"
          />

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] xl:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-2 mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] p-4 shadow-2xl backdrop-blur-2xl sm:mx-4 xl:hidden"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <img
              src="/assets/alteus-opt.webp"
              alt={BRAND.division}
              className="h-7 w-auto rounded-full bg-white px-2.5 py-1 object-contain"
            />
            <ThemeSwitcher />
          </div>
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile sections">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={clsx(
                  'cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm font-medium transition',
                  activeId === item.id
                    ? 'bg-[var(--bg-pill)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
