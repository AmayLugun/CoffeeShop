export const fontFamilies = {
  regular: 'Sora-Regular',
  medium: 'Sora-Medium',
  semiBold: 'Sora-SemiBold',
  bold: 'Sora-Bold',
} as const;

export const typography = {
  displayLg: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.5,
  },
  displayLgMobile: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  headlineLg: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.25,
  },
  headlineMd: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  headlineSm: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: 0,
  },
  titleLg: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 18,
    lineHeight: 26,
    letterSpacing: 0,
  },
  titleMd: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyLg: {
    fontFamily: fontFamilies.regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyMd: {
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodySm: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  labelLg: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0,
  },
  labelMd: {
    fontFamily: fontFamilies.medium,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  labelSm: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
} as const;

export type TypographyVariant = keyof typeof typography;
