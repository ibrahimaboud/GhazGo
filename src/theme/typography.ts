// Sora for brand/prices/big numbers/titles, system font for body text.
export const fonts = {
  brand: 'Sora_800ExtraBold',
  bold: 'Sora_700Bold',
  semiBold: 'Sora_600SemiBold',
  system: undefined, // falls back to platform system font (SF Pro on iOS)
} as const;

export const type = {
  brand: 38,
  screenTitle: 27,
  body: 17,
  row: 16,
  caption: 12,
  tabLabel: 11,
} as const;
