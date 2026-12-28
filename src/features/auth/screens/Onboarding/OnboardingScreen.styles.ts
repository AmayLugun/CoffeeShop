import { StyleSheet } from 'react-native';
import { brandColors, radii, spacing } from '../../../../theme';

export function createOnboardingStyles() {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: brandColors.obsidian,
      justifyContent: 'space-between',
    },
    heroImage: {
      ...StyleSheet.absoluteFill,
      width: '100%',
      height: '100%',
    },
    scrim: {
      ...StyleSheet.absoluteFill,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.pageMargin,
    },
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs + 2,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs + 2,
      borderRadius: radii.full,
      backgroundColor: 'rgba(49, 49, 49, 0.85)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.14)',
    },
    bottomSection: {
      paddingHorizontal: spacing.pageMargin,
      gap: spacing.lg,
      alignItems: 'center',
    },
    copyBlock: {
      alignItems: 'center',
      gap: spacing.sm,
      maxWidth: 340,
    },
    accentBar: {
      width: 40,
      height: 4,
      borderRadius: radii.full,
      backgroundColor: brandColors.caramel,
      marginBottom: spacing.xs,
    },
    subtitle: {
      color: brandColors.cream,
    },
    ctaBlock: {
      width: '100%',
      alignItems: 'center',
      gap: spacing.md,
    },
    ctaButton: {
      width: '100%',
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    signInLink: {
      textDecorationLine: 'underline',
    },
  });
}
