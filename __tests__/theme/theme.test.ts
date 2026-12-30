import {
  brandColors,
  darkColors,
  fontFamilies,
  lightColors,
  motion,
  typography,
} from '../../src/theme';

describe('theme tokens', () => {
  it('defines matching semantic keys for light and dark themes', () => {
    expect(Object.keys(lightColors).sort()).toEqual(
      Object.keys(darkColors).sort(),
    );
  });

  it('matches exact Stich DESIGN.md brand and surface values', () => {
    expect(brandColors.caramel).toBe('#C67C4E');
    expect(lightColors.background).toBe('#FFF8F5');
    expect(darkColors.background).toBe('#18120F');
    expect(lightColors.headerSurface).toBe('#313131');
    expect(darkColors.headerSurface).toBe('#130D0A');
  });

  it('maps all 13 typography variants to static Sora font families', () => {
    const validFamilies = Object.values(fontFamilies);
    expect(Object.keys(typography)).toHaveLength(13);

    Object.values(typography).forEach(variant => {
      expect(validFamilies).toContain(variant.fontFamily);
    });
  });

  it('uses Stitch motion durations', () => {
    expect(motion.stateChangeMs).toBe(120);
    expect(motion.surfaceEnterMs).toBe(240);
  });
});
