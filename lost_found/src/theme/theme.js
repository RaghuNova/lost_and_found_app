// Theme colors following strict neon blue on dark requirement
export const colors = {
  // Dark backgrounds
  darkBg: '#0B0F14',
  darkBgAlt: '#070709',
  darkBgSecondary: '#151A21',
  
  // Neon blue accents - PRIMARY accent color
  neonBlue: '#00E5FF',
  neonBlueSecondary: '#0096C7',
  neonBlueDim: 'rgba(0, 229, 255, 0.3)',
  neonBlueGlow: 'rgba(0, 229, 255, 0.5)',
  
  // Text colors on dark
  textPrimary: '#E6F2FF',
  textSecondary: '#CFEFFE',
  textMuted: '#8BA3B8',
  
  // Light theme (when toggled)
  lightBg: '#FFFFFF',
  lightBgSecondary: '#F5F5F5',
  lightText: '#1A1A1A',
  
  // Status colors
  success: '#00E5FF', // Keep neon blue for success
  error: '#FF4444',
  warning: '#FFA726',
  
  // Utility
  border: 'rgba(0, 229, 255, 0.2)',
  shadow: 'rgba(0, 0, 0, 0.8)',
  overlay: 'rgba(11, 15, 20, 0.9)'
};

export const lightColors = {
  ...colors,
  darkBg: '#FFFFFF',
  darkBgAlt: '#F5F5F5',
  darkBgSecondary: '#EEEEEE',
  textPrimary: '#1A1A1A',
  textSecondary: '#333333',
  textMuted: '#666666',
  border: 'rgba(0, 229, 255, 0.3)',
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(255, 255, 255, 0.95)'
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.textPrimary
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary
  },
  body: {
    fontSize: 16,
    color: colors.textSecondary
  },
  caption: {
    fontSize: 14,
    color: colors.textMuted
  },
  small: {
    fontSize: 12,
    color: colors.textMuted
  }
};

export const shadows = {
  glow: {
    shadowColor: colors.neonBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5
  },
  card: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3
  }
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 999
};
