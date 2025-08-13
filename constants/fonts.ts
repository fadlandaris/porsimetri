export const FONTS = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
} as const;

// Font weight mapping for convenience
export const FONT_WEIGHTS = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const;

// Type definitions for TypeScript
export type FontFamily = typeof FONTS[keyof typeof FONTS];
export type FontWeight = typeof FONT_WEIGHTS[keyof typeof FONT_WEIGHTS];