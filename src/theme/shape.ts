export const radius = {
  card: 22,
  pill: 999,
  sheetTop: 28,
} as const;

export const shadow = {
  card: {
    shadowColor: '#23201A',
    shadowOpacity: 0.055,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  primaryCta: {
    shadowColor: '#E07A28',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
} as const;
