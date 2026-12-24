export const BRAND = {
  name: 'Brexpil™',
  generic: 'Brexpiprazole Tablets',
  division: 'Alteus – Cilapam Division',
  heroLine: 'The New Dimension in Antipsychotic Therapy',
  tagline: 'Bringing stability that stays.',
  docReference: '20261214brexpil VAV0.9 1',
  liveSiteUrl: 'https://brexpil.vercel.app',
  supabaseUrl: 'https://pruomuhinyhyrhrydniv.supabase.co',
  footerDisclaimer:
    'For Registered Medical Practitioners (Psychiatrists & Neurologists) only. Schedule H Prescription Drug — Caution: to be sold by retail on the prescription of a Neurologist and Psychiatrist only. Store at a temperature not exceeding 30°C. Alteus – Cilapam Division.',
  gateWarning:
    'Schedule H Prescription Drug — Caution · For registered medical practitioners only',
  gateDescription:
    'This site contains prescription product information for registered medical practitioners in psychiatry and neurology only.',
  declinedMessage:
    'This site is for registered medical practitioners only. Please speak to your doctor about any questions you have about your treatment.',
};

export const NAV_ITEMS = [
  { id: 'neuro-lab', label: '3D Lab' },
  { id: 'product-info', label: 'Product Info' },
  { id: 'films', label: 'Films' },
  { id: 'capsules', label: 'Capsules' },
  { id: 'news', label: 'News Bites' },
  { id: 'chemist', label: 'Find a Chemist' },
  { id: 'upcoming', label: 'Coming Up' },
] as const;

export const QUICK_SHORTCUTS = [
  { label: 'Prescribing Matrix', href: '#product-info', tab: 'prescribing' },
  { label: '3D Brain Atlas', href: '#neuro-lab', tab: 'brain' },
  { label: 'Molecule (PubChem)', href: '#neuro-lab', tab: 'molecule' },
  { label: 'Launch Film', href: '#films' },
  { label: 'Find a Chemist', href: '#chemist' },
] as const;

export const STORAGE_KEYS = {
  verified: 'bx-dr',
  theme: 'brexpil-theme',
  bookmarks: 'brexpil-bookmarks-v1',
  recent: 'brexpil-recent-v1',
};
