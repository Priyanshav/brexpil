import { NextResponse } from 'next/server';
import { BRAND } from '@/lib/constants';
import { SNAPSHOT_FLIPBOOKS } from '@/data/brexpil';

export const revalidate = 60;

export async function GET() {
  try {
    const res = await fetch(`${BRAND.liveSiteUrl}/api/resources`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) throw new Error('Upstream unavailable');
    const json = await res.json();
    if (!Array.isArray(json?.content)) throw new Error('Invalid schema');

    // Merge local fallback covers for fast reliable rendering
    const coverMap: Record<string, string> = {
      'va-main': '/assets/va-main-768.webp',
      'lbl-1': '/assets/lbl-1-768.webp',
      'lbl-2': '/assets/lbl-2-768.webp',
      'lbl-3': '/assets/lbl-3-768.webp',
    };

    const enriched = json.content.map((item: Record<string, unknown>) => ({
      ...item,
      localCover: typeof item.id === 'string' ? coverMap[item.id] : undefined,
    }));

    return NextResponse.json({
      content: enriched,
      settings: json.settings ?? {},
      source: 'live-cms',
    });
  } catch {
    return NextResponse.json({
      content: SNAPSHOT_FLIPBOOKS,
      settings: {
        hero: '',
        strengths: '0.25 mg, 0.5 mg, 1 mg, 2 mg, 3 mg, 4 mg',
        foot: '',
        chemUrl: '',
      },
      source: 'snapshot',
    });
  }
}
