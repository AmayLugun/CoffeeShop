import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../../../theme';

export function createSignInStyles(colors: ThemeColors) {
  return StyleSheet.create({
    banner: {
      backgroundColor: colors.secondaryContainer,
      borderRadius: radii.md,
      padding: spacing.sm,
    },
    formCard: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radii.lg,
      padding: spacing.md,
      gap: spacing.md,
    },
    forgotLink: {
      alignSelf: 'flex-end',
    },
    phoneRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.sm,
    },
    phoneInput: {
      flex: 1,
    },
    smsLink: {
      alignSelf: 'center',
    },
    footerRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: spacing.xs,
      marginTop: 'auto',
      paddingTop: 'spacing.md',
    },
    linkUnderline: {
      textDecorationColor: 'underline',
    },
  });
}
