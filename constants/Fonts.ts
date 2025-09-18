import { Platform, TextStyle } from 'react-native';

// Font families for different platforms
export const Fonts = {
  // Fascinate Inline for headers/titles (non-italic by default)
  fascinate: Platform.select({
    web: 'Fascinate Inline, cursive',
    default: 'System', // Fallback for mobile
  }),
  
  // Fascinate Inline italic variant
  fascinateItalic: Platform.select({
    web: 'Fascinate Inline, cursive',
    default: 'System', // Fallback for mobile
  }),
  
  // Chocolate Classical Sans for base text
  chocolate: Platform.select({
    web: 'Chocolate Classical Sans, sans-serif',
    default: 'System', // Fallback for mobile
  }),
  
  // Fallback fonts
  fallback: Platform.select({
    web: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
    default: 'System',
  }),
};

// Font weights for Chocolate Classical Sans (using proper React Native types)
export const FontWeights = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// Reusable font styles with proper TypeScript types
export const FontStyles: Record<string, TextStyle> = {
  fascinateHeader: {
    fontFamily: Fonts.fascinate,
    fontWeight: FontWeights.regular,
    fontStyle: 'normal', // Ensure non-italic
  },
  
  chocolateBase: {
    fontFamily: Fonts.chocolate,
    fontWeight: FontWeights.regular,
  },
  
  chocolateMedium: {
    fontFamily: Fonts.chocolate,
    fontWeight: FontWeights.medium,
  },
  
  chocolateSemibold: {
    fontFamily: Fonts.chocolate,
    fontWeight: FontWeights.semibold,
  },
  
  chocolateBold: {
    fontFamily: Fonts.chocolate,
    fontWeight: FontWeights.bold,
  },
};
