/* ==========================================================================
   01. DESIGN & MOTION TOKENS
   ========================================================================== */
export const NTHFOLD_TOKENS = {
  colors: {
    paper: '#F4F2ED',
    paperDeep: '#E8E3D7',
    ink: '#0B0B0C',
    inkMuted: '#4A4945',
    yellow: '#FFD21F',
    red: '#E5322D',
    blue: '#2F4BFF',
    grey: '#9AA0A6'
  },
  motion: {
    maxDpr: 1.75,
    // Native-feeling damped spring physics
    springFold: { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 },
    springSnap: { type: 'spring', stiffness: 420, damping: 32, mass: 0.7 },
    springTactile: { type: 'spring', stiffness: 340, damping: 26 },
    easeFold: [0.22, 1, 0.36, 1]
  }
};
