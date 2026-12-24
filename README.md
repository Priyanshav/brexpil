# Brexpil™ — Interactive Neuroscience Platform

A redesigned healthcare professional (HCP) brand platform for **Brexpil™ (Brexpiprazole Tablets)** by **Alteus – Cilapam Division**, built for registered psychiatrists and neurologists.

> **Important Regulatory Note:** This platform is intended solely for registered medical practitioners. Schedule H Prescription Drug — Caution: to be sold by retail on the prescription of a Neurologist and Psychiatrist only. Store at a temperature not exceeding 30°C.

## Architecture & Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling & Design System:** Tailwind CSS v4 + CSS custom properties (Dark Medical Navy & Clinical Light themes)
- **3D & WebGL:** Three.js + React Three Fiber + React Three Drei (`BrainHeroScene`, `NeuralNetworkBg`, `SynapseScene`, `MoleculeViewer`, `ProductShowcase3D`)
- **Animation:** GSAP + ScrollTrigger + Framer Motion (with `prefers-reduced-motion` support)
- **Charts:** Recharts (2 mg cost reference & qualitative M1/H1 tier profile)
- **Maps:** MapLibre GL JS (CARTO Dark Matter / Positron styles)
- **Icons:** Lucide React
- **Typography:** Manrope (Headings), Inter (Body), IBM Plex Sans (Clinical data)

## Authentic Sources Preserved

- Live CMS feed proxy via `src/app/api/resources/route.ts` fetching `https://brexpil.vercel.app/api/resources` with verified static snapshot fallback (`va-main`, `lbl-1`, `lbl-2`, `lbl-3`).
- Official logos, FlipHTML5 covers, teaser film (`brexpil-film.mp4`), English captions (`brexpil-film.vtt`), and poster stored locally in `public/assets/`.
- Verified 3D molecular geometry of **Brexpiprazole** (`C25H27N3O2S`, MW 433.6 g/mol) fetched from **PubChem CID 11978813** (`public/data/brexpiprazole-3d.json` — 58 atoms, 62 bonds).
- Pharmacy directory snapshot (163 North 24 Parganas / Barrackpore records from local project archive) lazy-loaded from `public/data/chemists.json`, explicitly labeled as not live-verified.

## Getting Started

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Security & Access Control Advisory

The current Doctor Verification Gate preserves the original site's `sessionStorage` (`bx-dr`) self-attestation pattern and adds `noindex, nofollow, noarchive` + `Referrer-Policy: no-referrer` HTTP headers. **For regulated production rollout**, client-side gating should be upgraded to authenticated server-side verification (e.g., NMC/MCI registration verification or verified HCP SSO/magic-link access).

## Environment Variables

No secrets are required to run locally or deploy to Vercel. See `.env.example` for optional CMS overrides.

## Newly Introduced Dependencies

- `next`, `react`, `react-dom`
- `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`
- `gsap`, `framer-motion`
- `recharts`
- `maplibre-gl`
- `lucide-react`
- `clsx`
