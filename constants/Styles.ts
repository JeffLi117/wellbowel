import { StyleSheet, Dimensions, Platform } from 'react-native';
import { Colors } from './Colors';

const { width, height } = Dimensions.get('window');

// Spacing system (like Tailwind's spacing scale)
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

// Typography system
export const typography = {
  xs: { fontSize: 12, lineHeight: 16 },
  sm: { fontSize: 14, lineHeight: 20 },
  base: { fontSize: 16, lineHeight: 24 },
  lg: { fontSize: 18, lineHeight: 28 },
  xl: { fontSize: 20, lineHeight: 28 },
  '2xl': { fontSize: 24, lineHeight: 32 },
  '3xl': { fontSize: 30, lineHeight: 36 },
  '4xl': { fontSize: 36, lineHeight: 40 },
  '5xl': { fontSize: 48, lineHeight: 56 },
  '6xl': { fontSize: 56, lineHeight: 64 },
};

// Common styles that work across web and mobile
export const commonStyles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: Colors.warm.background,
  },
  
  // Default font family
  defaultFont: Platform.select({
    web: { fontFamily: 'Chocolate Classical Sans, sans-serif' },
    default: {},
  }),
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  alignCenter: {
    alignItems: 'center',
  },
  alignStart: {
    alignItems: 'flex-start',
  },
  justifyStart: {
    justifyContent: 'flex-start',
  },
  
  // Spacing
  p1: { padding: spacing.xs },
  p2: { padding: spacing.sm },
  p3: { padding: spacing.md },
  p4: { padding: spacing.lg },
  p5: { padding: spacing.xl },
  
  px1: { paddingHorizontal: spacing.xs },
  px2: { paddingHorizontal: spacing.sm },
  px3: { paddingHorizontal: spacing.md },
  px4: { paddingHorizontal: spacing.lg },
  px5: { paddingHorizontal: spacing.xl },
  px6: { paddingHorizontal: spacing['2xl'] },
  
  py1: { paddingVertical: spacing.xs },
  py2: { paddingVertical: spacing.sm },
  py3: { paddingVertical: spacing.md },
  py4: { paddingVertical: spacing.lg },
  py5: { paddingVertical: spacing.xl },
  py6: { paddingVertical: spacing['2xl'] },
  
  m1: { margin: spacing.xs },
  m2: { margin: spacing.sm },
  m3: { margin: spacing.md },
  m4: { margin: spacing.lg },
  m5: { margin: spacing.xl },
  
  mx1: { marginHorizontal: spacing.xs },
  mx2: { marginHorizontal: spacing.sm },
  mx3: { marginHorizontal: spacing.md },
  mx4: { marginHorizontal: spacing.lg },
  mx5: { marginHorizontal: spacing.xl },
  
  my1: { marginVertical: spacing.xs },
  my2: { marginVertical: spacing.sm },
  my3: { marginVertical: spacing.md },
  my4: { marginVertical: spacing.lg },
  my5: { marginVertical: spacing.xl },
  
  // Warm theme backgrounds
  bgWarmBackground: { backgroundColor: Colors.warm.background },
  bgWarmPrimary: { backgroundColor: Colors.warm.primary },
  bgWarmSecondary: { backgroundColor: Colors.warm.secondary },
  bgWarmCardBackground: { backgroundColor: Colors.warm.cardBackground },
  bgWarmLightGreen: { backgroundColor: Colors.warm.lightGreen },
  bgWarmLightBlue: { backgroundColor: Colors.warm.lightBlue },

  // Contrast backgrounds
  bgWarmContrastBackground: { backgroundColor: Colors.light.background },
  bgWarmContrastPrimary: { backgroundColor: Colors.light.primary },
  bgWarmContrastSecondary: { backgroundColor: Colors.light.secondary },
  bgWarmContrastCardBackground: { backgroundColor: Colors.light.cardBackground },
  bgWarmContrastLightGreen: { backgroundColor: Colors.light.lightGreen },
  bgWarmContrastLightBlue: { backgroundColor: Colors.light.lightBlue },
  
  // Text colors
  textWarmText: { color: Colors.warm.text },
  textWarmPrimary: { color: Colors.warm.primary },
  textWarmSecondary: { color: Colors.warm.secondary },
  textWarmButtonText: { color: Colors.warm.buttonText },
  
  // Typography
  textXs: typography.xs,
  textSm: typography.sm,
  textBase: typography.base,
  textLg: typography.lg,
  textXl: typography.xl,
  text2xl: typography['2xl'],
  text3xl: typography['3xl'],
  text4xl: typography['4xl'],
  text5xl: typography['5xl'],
  text6xl: typography['6xl'],
  
  textCenter: { textAlign: 'center' },
  textLeft: { textAlign: 'left' },
  textRight: { textAlign: 'right' },
  
  fontBold: { fontWeight: 'bold' },
  fontSemibold: { fontWeight: '600' },
  fontMedium: { fontWeight: '500' },
  fontNormal: { fontWeight: 'normal' },
  
  fontItalic: { fontStyle: 'italic' },

  // Borders and shadows
  rounded: { borderRadius: 8 },
  roundedLg: { borderRadius: 12 },
  roundedXl: { borderRadius: 16 },
  rounded2xl: { borderRadius: 20 },
  rounded3xl: { borderRadius: 24 },
  roundedFull: { borderRadius: 9999 },
  
  border: { 
    borderWidth: 1, 
    borderColor: Colors.warm.border 
  },
  border2: { 
    borderWidth: 2, 
    borderColor: Colors.warm.border 
  },
  
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shadowLg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  
  // Common component styles
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: {
    backgroundColor: Colors.warm.primary,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.warm.primary,
  },
  
  card: {
    backgroundColor: Colors.warm.cardBackground,
    borderRadius: 20,
    padding: spacing.xl,
    margin: spacing.md,
    borderWidth: 1,
    borderColor: Colors.warm.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  
  input: {
    borderWidth: 1,
    borderColor: Colors.warm.border,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: Colors.warm.cardBackground,
    fontSize: 16,
    color: Colors.warm.text,
  },
  
  // Responsive helpers
  fullWidth: { width: '100%' },
  fullHeight: { height: '100%' },
  flex1: { flex: 1 },
  flex2: { flex: 2 },
  flex3: { flex: 3 },
  
  // Web-specific helpers (safe to use on mobile too)
  maxW96: { maxWidth: 384 },
  maxW2xl: { maxWidth: 672 },
  maxW4xl: { maxWidth: 896 },
  
  // Position
  absolute: { position: 'absolute' },
  relative: { position: 'relative' },
  
  // Opacity
  opacity50: { opacity: 0.5 },
  opacity75: { opacity: 0.75 },
  opacity90: { opacity: 0.9 },
});

// Helper function to combine styles (like clsx for Tailwind)
export const combineStyles = (...styles: any[]) => {
  return StyleSheet.flatten(styles);
};

// Helper to create responsive styles
export const responsive = {
  isSmallScreen: width < 768,
  isMediumScreen: width >= 768 && width < 1024,
  isLargeScreen: width >= 1024,
};

// Helper to apply default font to any style
export const withDefaultFont = (style: any) => {
  return Platform.select({
    web: { ...style, fontFamily: 'Chocolate Classical Sans, sans-serif' },
    default: style,
  });
};
