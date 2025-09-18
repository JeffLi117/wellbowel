/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    cardBackground: '#FFFFFF',
    // Friendly landing page colors
    primary: '#4F7CAC',
    secondary: '#91C499',
    accent: '#FFD23F',
    warm: '#F4A261',
    lightGreen: '#E8F5E8',
    lightBlue: '#E3F2FD',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    // Friendly landing page colors for dark mode - matching the image
    primary: '#60A5FA', // Light blue for buttons and accents
    secondary: '#34D399', // Green for secondary elements
    accent: '#FBBF24', // Yellow for highlights
    warm: '#F59E0B', // Orange for warm elements
    lightGreen: '#1F2937', // Dark green for feature cards
    lightBlue: '#1E3A8A', // Dark blue for hero image background
  },
  // New warm theme inspired by Wesley Pets
  warm: {
    text: '#1F2937', // Dark gray for text
    background: '#FEF7ED', // Soft light yellow-orange background
    primary: '#F59E0B', // Warm orange for primary elements
    secondary: '#F97316', // Bright orange for secondary elements
    accent: '#FCD34D', // Soft yellow for highlights
    warm: '#F4A261', // Muted orange
    lightGreen: '#F0FDF4', // Very light green
    lightBlue: '#FEF3C7', // Very light yellow
    cardBackground: '#FFFFFF', // White for feature cards
    border: '#F3E8FF', // Light purple border
    buttonText: '#FFFFFF', // White text for buttons
  },
};
