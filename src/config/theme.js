/**
 * Centralized Theme & Motion Configuration
 * Derived directly from the SecureStack brand logo palette:
 * - Deep Navy (#0B2C53)
 * - Sky Blue (#58A7E6)
 * - Lime Green (#80C327)
 */
export const THEME_COLORS = {
  navy: '#0B2C53',
  navyDark: '#071E3A',
  navyLight: '#1B5FA3',
  sky: '#58A7E6',
  skySoft: '#EBF5FD',
  lime: '#80C327',
  limeDark: '#6EB01B',
  limeSoft: '#F2FAE8',
  canvas: '#F7FAFE',
  card: '#FFFFFF',
  border: '#DCE7F3',
  textPrimary: '#0B2C53',
  textBody: '#334155',
  textMuted: '#64748B',
};

export const MOTION_TIMING = {
  cardHover: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  reveal: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  pageFade: { duration: 0.28, ease: 'easeOut' },
};
