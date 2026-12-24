import type {
  FlipbookResource,
  IndicationItem,
  NewsArticle,
  RtmEvent,
  TabletStrength,
  UpcomingEvent,
} from '@/lib/types';

export const TABLET_STRENGTHS: TabletStrength[] = [
  {
    dose: '0.25 mg',
    numericMg: 0.25,
    colorHex: '#DDD1EE',
    borderHex: '#B69ED4',
    colorName: 'Soft Lavender',
    shapeLabel: 'Film-Coated Tablet',
    role: 'Micro-Titration · Sensitive / Geriatric',
    indications: 'Gentle initiation & hepatic/renal dose adjustments',
    clinicalNote:
      'Once-daily oral dosing with or without food. Provides the lowest entry step for sensitive, elderly, or CYP2D6 poor-metabolizer patients.',
    pack: '10 × 10 Blister',
  },
  {
    dose: '0.5 mg',
    numericMg: 0.5,
    colorHex: '#F7D2B0',
    borderHex: '#DCAA7E',
    colorName: 'Light Peach',
    shapeLabel: 'Film-Coated Tablet',
    role: 'Initiation · MDD Adjunct & AD Agitation',
    indications: 'MDD Adjunct (Days 1–7) · Alzheimer’s Dementia Agitation (Days 1–7)',
    clinicalNote:
      'Recommended starting strength for adjunctive MDD and agitation associated with dementia due to Alzheimer’s disease.',
    pack: '10 × 10 Blister',
  },
  {
    dose: '1 mg',
    numericMg: 1,
    colorHex: '#F6E8A6',
    borderHex: '#D6C36B',
    colorName: 'Pale Yellow',
    shapeLabel: 'Film-Coated Tablet',
    role: 'Initiation · Schizophrenia (Days 1–4)',
    indications: 'Schizophrenia initiation · MDD & AD Agitation titration (Days 8–14)',
    clinicalNote:
      'Standard step-up dose supporting smooth dopaminergic & serotonergic receptor equilibrium with minimal activation.',
    pack: '10 × 10 Blister',
  },
  {
    dose: '2 mg',
    numericMg: 2,
    colorHex: '#BFE4CA',
    borderHex: '#84BE96',
    colorName: 'Mint Green',
    shapeLabel: 'Film-Coated Tablet',
    role: 'Target Maintenance · MDD & AD Agitation',
    indications: 'Target dose for MDD Adjunct & AD Agitation · Schizophrenia (Days 5–7)',
    clinicalNote:
      'Benchmark maintenance strength listed in product literature at ₹11.45/tablet — delivering up to 54% lower therapy cost vs. comparable 2 mg brands.',
    pack: '10 × 10 Blister',
  },
  {
    dose: '3 mg',
    numericMg: 3,
    colorHex: '#F1C2D4',
    borderHex: '#D193AC',
    colorName: 'Rose Pink',
    shapeLabel: 'Film-Coated Tablet',
    role: 'Max MDD / AD Agitation · Schiz. Range',
    indications: 'Maximum MDD Adjunct & AD Agitation · Schizophrenia maintenance',
    clinicalNote:
      'Maximum recommended daily dose for adjunctive MDD and AD agitation; mid-range maintenance strength for schizophrenia.',
    pack: '10 × 10 Blister',
  },
  {
    dose: '4 mg',
    numericMg: 4,
    colorHex: '#EEF2F3',
    borderHex: '#C2CFD2',
    colorName: 'Clinical White',
    shapeLabel: 'Film-Coated Tablet',
    role: 'Target Maintenance · Schizophrenia',
    indications: 'Schizophrenia maintenance (2–4 mg once daily, Day 8+)',
    clinicalNote:
      'Upper target maintenance strength tailored for optimal positive, negative, and relapse-prevention control in schizophrenia.',
    pack: '10 × 10 Blister',
  },
];

export const USFDA_INDICATIONS: IndicationItem[] = [
  {
    id: 'schizophrenia',
    number: '01',
    title: 'Schizophrenia',
    population: 'Adults & Adolescents (>13 years)',
    summary:
      'Balanced D2/5-HT1A partial agonism with potent 5-HT2A antagonism for acute and maintenance control across positive, negative, and cognitive symptoms while minimizing EPS and prolactin elevation.',
    titration: [
      { step: 'Days 1–4', dose: '1 mg / day' },
      { step: 'Days 5–7', dose: '2 mg / day' },
      { step: 'Day 8+', dose: '2–4 mg / day' },
    ],
    target: '2–4 mg once daily',
    maxDose: '4 mg / day',
    citation: 'Neuropsychopharmacol Rep 2021',
  },
  {
    id: 'mdd',
    number: '02',
    title: 'Adjunct to Major Depressive Disorder',
    population: 'Adults with inadequate response to antidepressants',
    summary:
      'Targeted serotonergic and dopaminergic modulation addresses residual depressive, mood, and anxiety symptoms with low sedation and favorable cardiometabolic tolerability.',
    titration: [
      { step: 'Days 1–7', dose: '0.5 or 1 mg / day' },
      { step: 'Week 2', dose: '1 mg / day' },
      { step: 'Maintenance', dose: '2 mg / day' },
    ],
    target: '2 mg once daily',
    maxDose: '3 mg / day',
    citation: 'J Clin Psychopharmacol 2017;37(1)',
  },
  {
    id: 'ad-agitation',
    number: '03',
    title: 'Agitation Associated with Alzheimer’s Dementia',
    population: 'Geriatric neuropsychiatry · First-in-class approval',
    highlight: '1st & Only USFDA-Approved Therapy',
    summary:
      'First and only product approved specifically for the treatment of agitation associated with dementia due to Alzheimer’s disease. Not indicated as PRN therapy.',
    titration: [
      { step: 'Days 1–7', dose: '0.5 mg / day' },
      { step: 'Days 8–14', dose: '1 mg / day' },
      { step: 'Day 15+', dose: '2 mg / day' },
    ],
    target: '2 mg once daily',
    maxDose: '3 mg / day',
    citation: 'Expert Rev Neurother 2025;25(1):5–13',
  },
];

export const DSS_PATHWAYS = [
  {
    id: 'mesolimbic',
    pathway: 'Mesolimbic Pathway',
    action: 'Functional D2 blockade',
    outcome: 'Positive Symptom Control',
    clinicalEffect:
      'Attenuates hyperactivity linked to hallucinations, delusions, and acute psychotic agitation.',
    badge: 'Antagonist-like Tone',
  },
  {
    id: 'mesocortical',
    pathway: 'Mesocortical Pathway',
    action: 'Intrinsic D2 partial agonism',
    outcome: 'Negative & Cognitive Support',
    clinicalEffect:
      'Supports physiological prefrontal dopamine transmission to improve affect, motivation, and cognition.',
    badge: 'Agonist-like Tone',
  },
  {
    id: 'nigrostriatal',
    pathway: 'Nigrostriatal Pathway',
    action: 'Lower intrinsic D2 activity vs. aripiprazole',
    outcome: 'Reduced EPS & Akathisia',
    clinicalEffect:
      'Spares motor tracts to lower rates of parkinsonism, dystonia, activation, and restlessness.',
    badge: 'Motor Sparing',
  },
  {
    id: 'tuberoinfundibular',
    pathway: 'Tuberoinfundibular Pathway',
    action: 'Preserved dopamine tone',
    outcome: 'Prolactin-Sparing Profile',
    clinicalEffect:
      'Minimizes prolactin-related endocrine adverse events during long-term maintenance care.',
    badge: 'Endocrine Safe',
  },
];

export const QUALITATIVE_RECEPTOR_PROFILE = [
  {
    agent: 'Brexpil™ (Brexpiprazole)',
    highlight: true,
    weightGain: 'Low',
    sedation: 'Minimal',
    m1Label: 'Low',
    h1Label: 'Low',
    m1Index: 16,
    h1Index: 24,
    note: 'Source: Reference 2 (SSS literature) — qualitative visual scale for illustration.',
  },
  {
    agent: 'Cariprazine',
    highlight: false,
    weightGain: 'Low–Moderate',
    sedation: 'Moderate',
    m1Label: 'Moderate',
    h1Label: 'Moderate',
    m1Index: 44,
    h1Index: 48,
    note: 'Comparative qualitative illustration from brand literature.',
  },
  {
    agent: 'Quetiapine',
    highlight: false,
    weightGain: 'High',
    sedation: 'High',
    m1Label: 'High',
    h1Label: 'High',
    m1Index: 78,
    h1Index: 88,
    note: 'Comparative qualitative illustration from brand literature.',
  },
  {
    agent: 'Olanzapine',
    highlight: false,
    weightGain: 'Very High',
    sedation: 'High',
    m1Label: 'Very High',
    h1Label: 'High',
    m1Index: 84,
    h1Index: 86,
    note: 'Comparative qualitative illustration from brand literature.',
  },
];

export const COST_COMPARISON_2MG = [
  { label: 'Brexpil™ 2 mg', price: 11.45, color: '#174C43' },
  { label: 'Brand A (Ref. range low)', price: 15.0, color: '#86A99A' },
  { label: 'Brand B (Ref. range high)', price: 25.0, color: '#C2CFC6' },
];

export const SNAPSHOT_FLIPBOOKS: FlipbookResource[] = [
  {
    id: 'va-main',
    kind: 'va',
    title: 'Brexpil product guide',
    status: 'live',
    date: '',
    meta: 'Product overview · Full detailing aid',
    order: 1,
    url: 'https://online.fliphtml5.com/myvtl/ohmv/',
    img: 'https://online.fliphtml5.com/myvtl/ohmv/files/large/a1ae223f90704e7d130e23bdad48d92f.webp',
    localCover: '/assets/va-main-768.webp',
    docCode: '20261214brexpil VAV0.9 1',
    summary:
      'Complete scientific detailing aid covering dual SDAM pharmacology, USFDA-approved indications, titration range, and prescribing guidance.',
  },
  {
    id: 'lbl-1',
    kind: 'lbl',
    title: 'Dopamine System Stabilizer (DSS)',
    status: 'live',
    date: '',
    meta: 'Reference 1',
    order: 2,
    url: 'https://online.fliphtml5.com/pszvt/LBL1/',
    img: 'https://online.fliphtml5.com/pszvt/LBL1/files/large/749530a967ccdbb36777c57553125698.webp',
    localCover: '/assets/lbl-1-768.webp',
    docCode: 'REF-01-DSS',
    summary:
      'Intrinsic D2 partial agonism across mesolimbic, mesocortical, nigrostriatal, and tuberoinfundibular pathways.',
  },
  {
    id: 'lbl-2',
    kind: 'lbl',
    title: 'Serotonin System Stabilizer (SSS)',
    status: 'live',
    date: '',
    meta: 'Reference 2',
    order: 3,
    url: 'https://online.fliphtml5.com/pszvt/LBL2/',
    img: 'https://online.fliphtml5.com/pszvt/LBL2/files/large/118440adb62f57b9e635d171afaa7106.webp',
    localCover: '/assets/lbl-2-768.webp',
    docCode: 'REF-02-SSS',
    summary:
      'Dual 5-HT2A antagonism and 5-HT1A partial agonism with low M1 and H1 receptor blockade profile.',
  },
  {
    id: 'lbl-3',
    kind: 'lbl',
    title: 'Wide range of indications (USFDA approved)',
    status: 'live',
    date: '',
    meta: 'Reference 3',
    order: 4,
    url: 'https://online.fliphtml5.com/pszvt/LBL3/',
    img: 'https://online.fliphtml5.com/pszvt/LBL3/files/large/26b09d27aee73951bcce0edc769435df.webp',
    localCover: '/assets/lbl-3-768.webp',
    docCode: 'REF-03-USFDA',
    summary:
      'Overview of Schizophrenia, MDD Adjunct, and first-in-class Alzheimer’s Dementia agitation approval.',
  },
];

export const FILM_CHAPTERS = [
  {
    time: 0,
    label: '0:00',
    title: 'Balancing Efficacy & Safety',
    desc: 'While managing psychotic symptoms, the challenge has always been balancing efficacy and safety.',
  },
  {
    time: 12,
    label: '0:12',
    title: 'Introducing Brexpil™',
    desc: 'A unique serotonin dopamine activity modulator across positive, negative, and mood symptoms.',
  },
  {
    time: 28,
    label: '0:28',
    title: 'Three USFDA Indications',
    desc: 'Schizophrenia, Major Depressive Disorder adjunct, and agitation in Alzheimer’s dementia.',
  },
  {
    time: 44,
    label: '0:44',
    title: 'Bringing Stability That Stays',
    desc: 'Up to 54% lower than other brands — do not compromise on safety and efficacy.',
  },
];

// Round Table Meeting recordings sync from the live CMS as published.
// The promotional launch teaser film lives exclusively in Launch Film & Teasers (#films).
export const RTM_EVENTS: RtmEvent[] = [];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'who-atlas-2025',
    headline: 'Mental health care shifts slowly into the community',
    date: '2 Sep 2025',
    isoDate: '2025-09-02',
    source: 'WHO · Mental Health Atlas 2024',
    sourceUrl:
      'https://www.who.int/news/item/02-09-2025-over-a-billion-people-living-with-mental-health-conditions-services-require-urgent-scale-up/',
    category: 'Global Policy',
    readingTime: '1 min read',
    body:
      'WHO’s Mental Health Atlas 2024 found that fewer than one in ten countries had completed the shift to community-based mental health care.\n\nThe report also tracks how mental health services fit into primary care. Seventy-one percent of countries met at least three of WHO’s five criteria for integration.',
    takeaways: [
      'Fewer than 1 in 10 countries had completed the shift to community-based mental health care (WHO Mental Health Atlas 2024).',
      '71% of countries met at least three of WHO’s five criteria for integrating mental health services into primary care.',
    ],
  },
  {
    id: 'who-connection-2025',
    headline: 'Loneliness affects one in six people worldwide',
    date: '30 Jun 2025',
    isoDate: '2025-06-30',
    source: 'WHO · Commission on Social Connection',
    sourceUrl:
      'https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death',
    category: 'Epidemiology',
    readingTime: '1 min read',
    body:
      'Someone who sees other people every day can still feel lonely. WHO distinguishes loneliness, the gap between the relationships someone wants and those they have, from social isolation, which describes a lack of contact.\n\nThe WHO Commission on Social Connection estimates that one in six people worldwide experiences loneliness. Its report explores ways to build stronger connections in communities.',
    takeaways: [
      'The WHO Commission on Social Connection estimates 1 in 6 people worldwide experiences loneliness.',
      'WHO distinguishes loneliness (gap between desired and actual relationships) from social isolation (lack of contact).',
    ],
  },
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'cap-w1',
    weekLabel: 'Week 1',
    date: 'TBD',
    displayDate: 'Schedule TBD',
    time: 'Release pending',
    title: 'Dual Neuro-Stabilization Deep Dive',
    type: 'Brand Capsule',
    summary:
      'Planned January brand capsule covering D2 partial agonism and 5-HT1A/2A receptor balance.',
    status: 'Pending Approval',
  },
  {
    id: 'cap-w2',
    weekLabel: 'Week 2',
    date: 'TBD',
    displayDate: 'Schedule TBD',
    time: 'Release pending',
    title: 'Precision Titration Across 0.25–4 mg',
    type: 'Brand Capsule',
    summary:
      'Planned initiation and target-dose overview for MDD adjunct and adult/adolescent Schizophrenia.',
    status: 'Pending Approval',
  },
  {
    id: 'cap-w3',
    weekLabel: 'Week 3',
    date: 'TBD',
    displayDate: 'Schedule TBD',
    time: 'Release pending',
    title: 'Cardiometabolic & Prolactin Tolerability',
    type: 'CME Series',
    summary:
      'Planned comparison of M1 & H1 receptor selectivity profiles against standard antipsychotic agents.',
    status: 'Pending Approval',
  },
  {
    id: 'cap-w4',
    weekLabel: 'Week 4',
    date: 'TBD',
    displayDate: 'Schedule TBD',
    time: 'Release pending',
    title: 'Managing Agitation in Alzheimer’s Dementia',
    type: 'Symposium',
    summary:
      'Planned overview of agitation associated with dementia due to Alzheimer’s disease.',
    status: 'Pending Approval',
  },
];

export const SAFETY_ITEMS = [
  {
    title: 'Schedule H Prescription Drug — Caution',
    body: 'To be sold by retail on the prescription of a Neurologist and Psychiatrist only.',
    severity: 'critical' as const,
  },
  {
    title: 'Storage Requirements',
    body: 'Store at a temperature not exceeding 30°C. Protect from light and moisture. Keep out of reach of children.',
    severity: 'standard' as const,
  },
  {
    title: 'Not Indicated as PRN Therapy',
    body: 'In agitation associated with dementia due to Alzheimer’s disease, brexpiprazole is not indicated as an as-needed (PRN) treatment.',
    severity: 'warning' as const,
  },
  {
    title: 'Medical & Regulatory Review Notice',
    body: 'Prescribing decisions should always rely on the full, locally approved prescribing information. Content marked "Pending Approval" or "Development Preview" requires Alteus medical-regulatory sign-off prior to clinical distribution.',
    severity: 'standard' as const,
  },
];
