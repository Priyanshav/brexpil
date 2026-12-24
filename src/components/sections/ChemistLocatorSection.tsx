'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  List,
  Map as MapIcon,
  MapPin,
  Navigation,
  Phone,
  Search,
} from 'lucide-react';
import type { ChemistRecord } from '@/lib/types';
import { useAppState } from '@/components/providers/AppStateProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function ChemistLocatorSection() {
  const { theme } = useAppState();
  const [records, setRecords] = useState<ChemistRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [locality, setLocality] = useState('ALL');
  const [view, setView] = useState<'map' | 'list'>('map');
  const [selected, setSelected] = useState<ChemistRecord | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<import('maplibre-gl').Map | null>(null);
  const markersRef = useRef<import('maplibre-gl').Marker[]>([]);

  useEffect(() => {
    fetch('/data/chemists.json')
      .then((r) => (r.ok ? r.json() : []))
      .then((data: ChemistRecord[]) => setRecords(Array.isArray(data) ? data : []))
      .catch(() => setRecords([]))
      .finally(() => setLoading(false));
  }, []);

  const localities = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => {
      if (r.locality) set.add(r.locality);
    });
    return ['ALL', ...Array.from(set).sort()];
  }, [records]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((r) => {
      const locOk = locality === 'ALL' || r.locality === locality;
      const qOk =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.displayAddress.toLowerCase().includes(q) ||
        r.pin.toLowerCase().includes(q) ||
        r.locality.toLowerCase().includes(q);
      return locOk && qOk;
    });
  }, [records, locality, query]);

  const geoFiltered = useMemo(
    () => filtered.filter((r) => typeof r.lat === 'number' && typeof r.lng === 'number'),
    [filtered]
  );

  // Initialize & update MapLibre GL map dynamically
  useEffect(() => {
    if (view !== 'map' || !mapContainerRef.current) return;
    let cancelled = false;

    import('maplibre-gl').then((maplibregl) => {
      if (cancelled || !mapContainerRef.current) return;

      const styleUrl = 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';

      if (!mapInstanceRef.current) {
        const map = new maplibregl.default.Map({
          container: mapContainerRef.current,
          style: styleUrl,
          center: [88.382, 22.742],
          zoom: 11.4,
        });
        map.addControl(new maplibregl.default.NavigationControl(), 'top-right');
        mapInstanceRef.current = map;
      }

      const map = mapInstanceRef.current;

      // Clear previous markers
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      geoFiltered.slice(0, 120).forEach((c) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.setAttribute('aria-label', c.name);
        el.style.width = '14px';
        el.style.height = '14px';
        el.style.borderRadius = '9999px';
        const markerColor = theme === 'eucalyptus-green' ? '#416B55' : '#285346';
        const markerSelected = theme === 'eucalyptus-green' ? '#A3BFA0' : '#7C9D8E';
        el.style.background = selected?.id === c.id ? markerSelected : markerColor;
        el.style.border = '2px solid #FFFFFF';
        el.style.boxShadow = '0 2px 6px rgba(38, 56, 47, 0.35)';
        el.style.cursor = 'pointer';

        el.addEventListener('click', () => {
          setSelected(c);
          map.flyTo({ center: [c.lng!, c.lat!], zoom: 14.5, duration: 700 });
        });

        const marker = new maplibregl.default.Marker({ element: el })
          .setLngLat([c.lng!, c.lat!])
          .addTo(map);
        markersRef.current.push(marker);
      });

      if (geoFiltered.length > 0 && locality !== 'ALL') {
        const first = geoFiltered[0];
        map.flyTo({ center: [first.lng!, first.lat!], zoom: 13.2, duration: 600 });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [view, geoFiltered, theme, locality, selected?.id]);

  // Cleanup map on unmount
  useEffect(() => {
    return () => {
      markersRef.current.forEach((m) => m.remove());
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <section id="chemist" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Regional Availability Locator"
        title="Find a Chemist"
        description="Interactive MapLibre GL pharmacy directory imported from the local Brexpil project archive. Live stock status requires confirmation from the pharmacy or an active Google Sheet feed."
        rightSlot={
          <div className="flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            <button
              type="button"
              onClick={() => setView('map')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                view === 'map'
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" /> Map
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                view === 'list'
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <List className="h-3.5 w-3.5" /> List ({filtered.length})
            </button>
          </div>
        }
      />

      {/* Transparency Banner */}
      <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[var(--border-champagne)] bg-[var(--bg-champagne-soft)] p-3.5 text-xs text-[var(--text-primary)]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-champagne)]" />
        <span>
          <strong>Last Verified Availability Date:</strong> Not live-verified. Directory reflects
          the existing project archive ({records.length} North 24 Parganas / Barrackpore belt
          records). Please confirm stock directly before prescribing.
        </span>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            id="chemist-search"
            name="chemistSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pharmacy name, city, or PIN code..."
            className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
          />
        </div>

        <select
          id="chemist-locality"
          name="chemistLocality"
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          aria-label="Filter by locality"
          className="cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
        >
          {localities.map((loc) => (
            <option key={loc} value={loc}>
              {loc === 'ALL' ? `All Localities (${records.length})` : loc}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="glass-panel flex h-[360px] items-center justify-center rounded-3xl text-sm text-[var(--text-muted)]">
          Loading pharmacy directory…
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center">
          <MapPin className="mx-auto mb-3 h-8 w-8 text-[var(--accent-primary)]" />
          <p className="font-display text-lg font-bold text-[var(--text-primary)]">
            No pharmacies match “{query}”
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Try another locality or PIN code, or switch back to All Localities.
          </p>
        </div>
      ) : view === 'map' ? (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Map Canvas */}
          <div className="glass-panel relative h-[440px] overflow-hidden rounded-3xl lg:col-span-8">
            <div ref={mapContainerRef} className="h-full w-full" />

            {/* Subtle Radar Concentric Visual Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="radar-ring absolute inset-0 rounded-full border border-[#86A99A]/45" />
              <span className="radar-ring-delay absolute inset-0 rounded-full border border-[#86A99A]/35" />
            </div>

            {selected && (
              <div className="glass-panel-strong absolute bottom-4 left-4 right-4 max-w-sm rounded-2xl p-4">
                <p className="font-clinical text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {selected.locality} {selected.pin ? `· ${selected.pin}` : ''}
                </p>
                <h3 className="font-display mt-0.5 text-base font-bold text-[var(--text-primary)]">
                  {selected.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {selected.displayAddress}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {selected.mobile && (
                    <a
                      href={`tel:${selected.mobile}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    >
                      <Phone className="h-3 w-3 text-[var(--accent-primary)]" /> {selected.mobile}
                    </a>
                  )}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      selected.lat && selected.lng
                        ? `${selected.lat},${selected.lng}`
                        : `${selected.name} ${selected.displayAddress}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-primary)] px-3 py-1 text-xs font-bold text-[var(--accent-on-primary)]"
                  >
                    <Navigation className="h-3 w-3" /> Directions
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Side Scrollable Directory */}
          <div className="glass-panel max-h-[440px] space-y-2 overflow-y-auto rounded-3xl p-3 lg:col-span-4">
            {filtered.slice(0, 60).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelected(c);
                  if (c.lat && c.lng && mapInstanceRef.current) {
                    mapInstanceRef.current.flyTo({
                      center: [c.lng, c.lat],
                      zoom: 15,
                      duration: 600,
                    });
                  }
                }}
                className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                  selected?.id === c.id
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-pill)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <p className="font-display text-sm font-bold text-[var(--text-primary)]">{c.name}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-[var(--text-muted)]">
                  {c.displayAddress}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[var(--accent-primary)]">
                  <span>{c.locality}</span>
                  {c.mobile && <span>· {c.mobile}</span>}
                </div>
              </button>
            ))}
            {filtered.length > 60 && (
              <p className="p-2 text-center text-[11px] text-[var(--text-muted)]">
                Showing first 60 of {filtered.length}. Refine search or switch to List view.
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, 90).map((c) => (
            <div key={c.id} className="glass-panel flex flex-col justify-between rounded-2xl p-5">
              <div>
                <p className="font-clinical text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {c.locality} {c.pin ? `· ${c.pin}` : ''}
                </p>
                <h3 className="font-display mt-1 text-base font-bold text-[var(--text-primary)]">
                  {c.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {c.displayAddress}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                {c.mobile ? (
                  <a
                    href={`tel:${c.mobile}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--accent-primary)]" /> {c.mobile}
                  </a>
                ) : (
                  <span className="text-[11px] text-[var(--text-muted)]">No phone listed</span>
                )}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${c.name} ${c.displayAddress}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Directions <Navigation className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
