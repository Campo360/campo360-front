export const fonts = {
  manrope: {
    bold: 'Manrope_700Bold',
    extraBold: 'Manrope_800ExtraBold',
  },
  workSans: {
    regular: 'WorkSans_400Regular',
    medium: 'WorkSans_500Medium',
    semiBold: 'WorkSans_600SemiBold',
    bold: 'WorkSans_700Bold',
  },
} as const;

export type Fonts = typeof fonts;
