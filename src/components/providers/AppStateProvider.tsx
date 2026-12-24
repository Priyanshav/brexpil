'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { STORAGE_KEYS } from '@/lib/constants';
import type { CmsPayload, FlipbookResource, ThemeMode } from '@/lib/types';
import { SNAPSHOT_FLIPBOOKS } from '@/data/brexpil';

export type BookmarkEntry = {
  id: string;
  title: string;
  type: 'Flipbook' | 'Article' | 'Event' | 'Indication';
  href: string;
  meta?: string;
};

export type RecentEntry = BookmarkEntry & { viewedAt: number };

type NeuroTab = 'brain' | 'synapse' | 'molecule' | 'product';
type ProductTab = 'overview' | 'indications' | 'prescribing' | 'safety' | 'evidence' | 'references';

interface AppStateContextValue {
  ready: boolean;
  verified: boolean;
  verifyDoctor: () => void;
  exitSite: () => void;

  theme: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;

  bookmarks: BookmarkEntry[];
  toggleBookmark: (entry: BookmarkEntry) => void;
  isBookmarked: (id: string) => boolean;

  recent: RecentEntry[];
  recordRecent: (entry: BookmarkEntry) => void;

  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  savedOpen: boolean;
  setSavedOpen: (open: boolean) => void;

  activeFlipbook: FlipbookResource | null;
  openFlipbook: (book: FlipbookResource) => void;
  closeFlipbook: () => void;

  activeNeuroTab: NeuroTab;
  setActiveNeuroTab: (tab: NeuroTab) => void;
  activeProductTab: ProductTab;
  setActiveProductTab: (tab: ProductTab) => void;

  cms: CmsPayload;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [verified, setVerified] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('clinical-white');
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>([]);
  const [recent, setRecent] = useState<RecentEntry[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [activeFlipbook, setActiveFlipbook] = useState<FlipbookResource | null>(null);
  const [activeNeuroTab, setActiveNeuroTab] = useState<NeuroTab>('brain');
  const [activeProductTab, setActiveProductTab] = useState<ProductTab>('overview');
  const [toast, setToast] = useState<string | null>(null);
  const [cms, setCms] = useState<CmsPayload>({
    content: SNAPSHOT_FLIPBOOKS,
    settings: { strengths: '0.25 mg, 0.5 mg, 1 mg, 2 mg, 3 mg, 4 mg' },
    source: 'snapshot',
  });

  useEffect(() => {
    try {
      const savedVerified = sessionStorage.getItem(STORAGE_KEYS.verified) === '1';
      setVerified(savedVerified);

      const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
      const nextTheme: ThemeMode =
        savedTheme === 'eucalyptus-green' ? 'eucalyptus-green' : 'clinical-white';
      setTheme(nextTheme);
      document.documentElement.setAttribute('data-theme', nextTheme);

      const bRaw = localStorage.getItem(STORAGE_KEYS.bookmarks);
      if (bRaw) setBookmarks(JSON.parse(bRaw));

      const rRaw = localStorage.getItem(STORAGE_KEYS.recent);
      if (rRaw) setRecent(JSON.parse(rRaw));
    } catch {
      // Storage unavailable
    } finally {
      setReady(true);
    }
  }, []);

  // Fetch live CMS resources once verified
  useEffect(() => {
    if (!verified) return;
    let active = true;
    fetch('/api/resources')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: CmsPayload | null) => {
        if (active && data && Array.isArray(data.content) && data.content.length > 0) {
          setCms(data);
        }
      })
      .catch(() => {
        // Keep snapshot gracefully
      });
    return () => {
      active = false;
    };
  }, [verified]);

  // Global keyboard shortcuts: Cmd/Ctrl + K for search, Escape closes modals
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (!verified) return;
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setSavedOpen(false);
        setActiveFlipbook(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [verified]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    const id = setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
    return () => clearTimeout(id);
  }, []);

  const verifyDoctor = useCallback(() => {
    setVerified(true);
    try {
      sessionStorage.setItem(STORAGE_KEYS.verified, '1');
    } catch {}
    window.scrollTo({ top: 0 });
  }, []);

  const exitSite = useCallback(() => {
    setVerified(false);
    setSearchOpen(false);
    setSavedOpen(false);
    setActiveFlipbook(null);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.verified);
    } catch {}
    window.scrollTo({ top: 0 });
  }, []);

  const setThemeMode = useCallback(
    (next: ThemeMode) => {
      setTheme(next);
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {}
      showToast(
        next === 'clinical-white' ? 'Clinical White theme active' : 'Eucalyptus Green theme active'
      );
    },
    [showToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'clinical-white' ? 'eucalyptus-green' : 'clinical-white';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {}
      showToast(
        next === 'clinical-white' ? 'Clinical White theme active' : 'Eucalyptus Green theme active'
      );
      return next;
    });
  }, [showToast]);

  const toggleBookmark = useCallback(
    (entry: BookmarkEntry) => {
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.id === entry.id);
        const next = exists ? prev.filter((b) => b.id !== entry.id) : [entry, ...prev];
        try {
          localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(next));
        } catch {}
        showToast(exists ? `Removed "${entry.title}" from saved` : `Saved "${entry.title}"`);
        return next;
      });
    },
    [showToast]
  );

  const isBookmarked = useCallback((id: string) => bookmarks.some((b) => b.id === id), [bookmarks]);

  const recordRecent = useCallback((entry: BookmarkEntry) => {
    setRecent((prev) => {
      const filtered = prev.filter((r) => r.id !== entry.id);
      const next = [{ ...entry, viewedAt: Date.now() }, ...filtered].slice(0, 8);
      try {
        localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const openFlipbook = useCallback(
    (book: FlipbookResource) => {
      setActiveFlipbook(book);
      recordRecent({
        id: `book-${book.id}`,
        title: book.title,
        type: 'Flipbook',
        href: '#product-info',
        meta: book.meta,
      });
    },
    [recordRecent]
  );

  const closeFlipbook = useCallback(() => setActiveFlipbook(null), []);

  return (
    <AppStateContext.Provider
      value={{
        ready,
        verified,
        verifyDoctor,
        exitSite,
        theme,
        setThemeMode,
        toggleTheme,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        recent,
        recordRecent,
        searchOpen,
        setSearchOpen,
        savedOpen,
        setSavedOpen,
        activeFlipbook,
        openFlipbook,
        closeFlipbook,
        activeNeuroTab,
        setActiveNeuroTab,
        activeProductTab,
        setActiveProductTab,
        cms,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-strong)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] shadow-2xl backdrop-blur-xl"
        >
          {toast}
        </div>
      )}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
