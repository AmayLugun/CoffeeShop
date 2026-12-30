import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../../theme';

export function createAuthCommonStyles(colors: ThemeColors) {
  return StyleSheet.create({
    formCard: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radii.lg,
      padding: spacing.md,
      gap: spacing.md,
    },
    noticeBanner: {
      backgroundColor: colors.secondaryContainer,
      borderRadius: radii.lg,
      padding: spacing.md,
      gap: spacing.sm + 4,
    },
    footerRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: spacing.xs,
      marginTop: 'auto',
      paddingTop: spacing.md,
    },
    footerLink: {
      alignSelf: 'center',
      marginTop: 'auto',
      paddingTop: spacing.md,
    },
    linkUnderline: {
      textDecorationLine: 'underline',
    },
  });
}
