export const GlassTheme = {
  // Vibrant cosmic aurora gradient colors
  backgroundGradient: ['#070514', '#130d2e', '#231349', '#14092b', '#06030e'] as const,
  gradientLocations: [0, 0.25, 0.6, 0.85, 1] as const,

  // Floating ambient orb colors for dynamic background refraction
  ambientOrbs: {
    orb1: 'rgba(168, 85, 247, 0.35)', // Purple glow
    orb2: 'rgba(56, 189, 248, 0.28)',  // Cyan glow
    orb3: 'rgba(236, 72, 153, 0.22)',  // Pink glow
  },

  // Glass tokens
  glass: {
    cardBg: 'rgba(255, 255, 255, 0.07)',
    cardBgCompleted: 'rgba(255, 255, 255, 0.03)',
    cardBorder: 'rgba(255, 255, 255, 0.14)',
    cardBorderHover: 'rgba(255, 255, 255, 0.28)',
    cardBorderActive: 'rgba(168, 85, 247, 0.6)',
    headerBg: 'rgba(255, 255, 255, 0.06)',
    headerBorder: 'rgba(255, 255, 255, 0.12)',
    inputBg: 'rgba(255, 255, 255, 0.09)',
    inputBorder: 'rgba(255, 255, 255, 0.20)',
    inputBorderFocused: 'rgba(192, 132, 252, 0.65)',
    pillBg: 'rgba(255, 255, 255, 0.06)',
    pillBorder: 'rgba(255, 255, 255, 0.12)',
    pillActiveBg: 'rgba(168, 85, 247, 0.30)',
    pillActiveBorder: 'rgba(216, 180, 254, 0.60)',
    deleteBtnBg: 'rgba(244, 63, 94, 0.15)',
    deleteBtnBorder: 'rgba(244, 63, 94, 0.35)',
  },

  // Typography & Colors
  colors: {
    white: '#FFFFFF',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.72)',
    textMuted: 'rgba(255, 255, 255, 0.42)',
    textStrikethrough: 'rgba(255, 255, 255, 0.35)',
    accent: '#C084FC',        // Light violet
    accentGlow: '#A855F7',    // Vibrant violet
    accentCyan: '#38BDF8',    // Cyan highlight
    success: '#34D399',       // Mint green
    danger: '#FB7185',        // Soft rose red
  },

  // Blur strengths
  blur: {
    header: 35,
    card: 20,
    input: 30,
    modal: 45,
  },

  // Spacing & Radius
  radius: {
    sm: 10,
    md: 16,
    lg: 22,
    xl: 28,
    pill: 9999,
  },
};
