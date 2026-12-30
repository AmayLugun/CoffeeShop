import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../../../theme';

export function createOtpVerificationStyles(colors: ThemeColors) {
  return StyleSheet.create({
    formCard: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderRadius: radii.lg,
      borderColor: colors.outlineVariant,
      padding: spacing.md,
      gap: spacing.lg,
    },
    resendBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    noticeBanner: {
      backgroundColor: colors.secondaryContainer,
      borderRadius: radii.md,
      padding: spacing.sm + 4,
    },
    footerLink: {
      alignSelf: 'center',
      marginTop: 'auto',
      paddingTop: spacing.md,
    },
  });
}
