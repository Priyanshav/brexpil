export type ThemeMode = 'clinical-white' | 'eucalyptus-green';

export type TabletStrength = {
  dose: string;
  numericMg: number;
  colorHex: string;
  borderHex: string;
  colorName: string;
  shapeLabel: string;
  role: string;
  indications: string;
  clinicalNote: string;
  pack: string;
};

export type IndicationItem = {
  id: string;
  number: string;
  title: string;
  population: string;
  highlight?: string;
  summary: string;
  titration: { step: string; dose: string }[];
  target: string;
  maxDose: string;
  citation: string;
};

export type FlipbookResource = {
  id: string;
  kind: 'va' | 'lbl' | 'capsule' | 'av' | 'teaser' | 'rtm' | 'news';
  title: string;
  status: string;
  date: string;
  meta: string;
  order: number;
  url: string;
  img?: string;
  localCover?: string;
  docCode?: string;
  summary?: string;
};

export type NewsArticle = {
  id: string;
  headline: string;
  body: string;
  date: string;
  isoDate: string;
  source: string;
  sourceUrl: string;
  category: 'Global Policy' | 'Epidemiology' | 'Clinical Update' | 'Psychiatry';
  takeaways: string[];
  readingTime: string;
  isLive?: boolean;
};

export type RtmEvent = {
  id: string;
  title: string;
  date: string;
  isoDate: string;
  location: string;
  format: 'Launch Film' | 'Round Table' | 'Teaser';
  duration: string;
  summary: string;
  videoUrl?: string;
  poster?: string;
  hasCaptions?: boolean;
  isSample?: boolean;
};

export type UpcomingEvent = {
  id: string;
  weekLabel: string;
  date: string; // YYYY-MM-DD
  displayDate: string;
  time: string;
  title: string;
  type: 'Brand Capsule' | 'Webinar' | 'Symposium' | 'CME Series';
  summary: string;
  status: 'Active' | 'Upcoming' | 'Pending Approval';
  registrationUrl?: string;
};

export type ChemistRecord = {
  id: string;
  name: string;
  mobile: string;
  shopAddress: string;
  geoAddress: string;
  displayAddress: string;
  pin: string;
  locality: string;
  lat: number | null;
  lng: number | null;
  verifiedDate?: string;
};

export type MoleculeAtom = {
  id: number;
  element: string;
  x: number;
  y: number;
  z: number;
};

export type MoleculeBond = {
  from: number;
  to: number;
  order: number;
};

export type MoleculeData = {
  source: string;
  formula: string;
  molecularWeight: number;
  iupac: string;
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
};

export type CmsPayload = {
  content: FlipbookResource[];
  settings: {
    hero?: string;
    strengths?: string;
    foot?: string;
    chemUrl?: string;
  };
  source: 'live-cms' | 'snapshot';
};
