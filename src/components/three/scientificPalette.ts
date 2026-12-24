/**
 * Independent scientific & medical illustration color system.
 * Intentionally decoupled from the website's Clinical White / Eucalyptus theme
 * so anatomical, synaptic, and CPK molecular models remain consistent and scientifically legible.
 */

export const SCIENTIFIC_BACKGROUNDS = {
  brain:
    'radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #FAF9F6 58%, #EFECE5 100%)',
  synapse:
    'radial-gradient(ellipse at 50% 46%, #FCFBFE 0%, #F6F5FA 62%, #E9E6F2 100%)',
  molecule:
    'radial-gradient(ellipse at 50% 44%, #FAFBFB 0%, #F1F3F5 62%, #E2E6EA 100%)',
  strength:
    'radial-gradient(ellipse at 50% 48%, #FFFFFF 0%, #FAF9F6 60%, #EEECE6 100%)',
} as const;

export const SYNAPSE_COLORS = {
  presynaptic: '#9C89C9',
  presynapticStalk: '#8773B8',
  postsynaptic: '#E8A5A5',
  postsynapticBase: '#D98E8E',
  vesicle: '#BFC5EA',
  neurotransmitter: '#F0B84D',
  receptor: '#529C99',
  receptorHighlight: '#3E7F7C',
  shadow: '#4E4761',
} as const;

export const CPK_COLORS: Record<string, string> = {
  C: '#4A4A4A', // Graphite grey
  H: '#FFFFFF', // White
  N: '#3050F8', // Blue
  O: '#FF3030', // Red
  S: '#E8C547', // Yellow
};

export const CPK_BOND_COLOR = '#9CA3AF'; // Neutral grey

export const CPK_RADIUS: Record<string, number> = {
  C: 0.23,
  H: 0.135,
  N: 0.235,
  O: 0.21,
  S: 0.295,
};

export const BRAIN_ANATOMY_COLORS = {
  gyri: '#ECD0C6', // Soft warm peach-pink crowns
  cortex: '#DFB4A8', // Natural soft peach-pink tissue
  sulci: '#B47970', // Deeper anatomical crevice tone
  cerebellum: '#C79690', // Rosy-mauve cerebellum
  brainstem: '#DEC1B4', // Warm blush-ivory brainstem
  ring: '#B8A99A', // Subtle warm measurement ring
  shadow: '#5C443E',
} as const;

export const BRAIN_REGION_COLORS = {
  mesocortical: '#C7934B', // Muted ochre
  mesolimbic: '#C96E6E', // Muted coral
  nigrostriatal: '#3F8C8F', // Muted anatomical teal
  tuberoinfundibular: '#8A78B8', // Muted lavender
} as const;
