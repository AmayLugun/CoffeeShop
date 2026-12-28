import { StyleSheet } from 'react-native';
import { fontFamilies, radii, spacing, ThemeColors } from '../../../../theme';

export function createOtpInputStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrapper: {
      gap: spacing.sm,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    box: {
      flex: 1,
      height: 64,
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    boxFilled: {
      borderWidth: 2,
      borderColor: colors.primaryContainer,
      backgroundColor: colors.surfaceContainer,
    },
    boxFocused: {
      borderWidth: 2,
      borderColor: colors.primaryContainer,
      backgroundColor: colors.surfaceContainer,
      transform: [{ scale: 1.03 }],
    },
    boxError: {
      borderWidth: 2,
      borderColor: colors.error,
      backgroundColor: colors.surface,
    },
    input: {
      width: '100%',
      height: '100%',
      textAlign: 'center',
      fontFamily: fontFamilies.semiBold,
      fontSize: 24,
      color: colors.onSurface,
    },
  });
}
