export const colors = {
  // Base
  background: '#0A0A0C',
  surface: '#141418',
  surfaceLight: '#1E1E24',
  surfaceElevated: '#28282F',

  // Brand
  primary: '#FF6B35', // Warm orange — sporty, energetic
  primaryDark: '#D4531E',
  accent: '#00C9A7', // Teal accent
  accentDark: '#00A388',

  // Scoring
  scoreGold: '#FFD700',
  holeIn: '#00FF88', // Green flash for 3-pointer
  onBoard: '#4A9EFF', // Blue for 1-pointer
  offBoard: '#6B7280', // Gray for miss

  // Player colors (defaults)
  playerA: '#EF4444', // Red
  playerB: '#3B82F6', // Blue

  // Text
  text: '#FFFFFF',
  textSecondary: '#A1A1AA',
  textMuted: '#71717A',

  // Status
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',

  // UI
  border: '#27272A',
  overlay: 'rgba(0,0,0,0.7)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const scoreboard = {
  fontSize: {
    score: 64,
    playerName: 20,
    throwResult: 28,
    roundInfo: 16,
  },
};

export const fonts = {
  regular: { fontSize: 16, color: colors.text },
  small: { fontSize: 14, color: colors.textSecondary },
  tiny: { fontSize: 12, color: colors.textMuted },
  large: { fontSize: 20, fontWeight: '600' as const, color: colors.text },
  title: { fontSize: 28, fontWeight: '700' as const, color: colors.text },
  score: { fontSize: 64, fontWeight: '800' as const, color: colors.text },
};
