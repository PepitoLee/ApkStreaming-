// Theme constants for consistent styling across the app
// Best Practice: Centralize colors and spacing values

export const COLORS = {
  // Primary
  primary: '#FFD700',
  primaryDark: '#B8860B',

  // Secondary
  secondary: '#E50914',

  // Backgrounds
  background: '#121212',
  card: '#1E1E1E',
  cardLight: '#2C2C2C',

  // Text
  text: '#FFFFFF',
  textSecondary: '#D1D5DB',
  textMuted: '#6B7280',
  textDisabled: '#4B5563',

  // Borders
  border: 'rgba(255,255,255,0.05)',
  borderLight: 'rgba(255,255,255,0.1)',
  borderMedium: 'rgba(255,255,255,0.2)',

  // Overlays
  overlay: 'rgba(0,0,0,0.4)',
  overlayLight: 'rgba(0,0,0,0.3)',
  overlayDark: 'rgba(0,0,0,0.6)',

  // Status
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Transparent
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

export const FONT_SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  xxxl: 32,
} as const;

export const FONT_WEIGHTS = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  black: '900' as const,
};
