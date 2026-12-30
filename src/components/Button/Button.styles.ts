import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../theme';

export function createButtonStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: {
      minHeight: 56,
      borderRadius: radii.lg,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      justifyContent: 'center',
      gap: spacing.sm,
    },
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
    },
    withIcon: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
    },
    icon: {
      width: 44,
      height: 44,
      minHeight: 44,
      paddingHorizontal: 0,
      borderRadius: radii.md,
      backgroundColor: colors.surfaceContainerLowest,
    },
    disabled: {
      opacity: 0.5,
    },
    pressed: {
      opacity: 0.9,
    },
    wrapperFull: {
      width: '100%',
    },
  });
}
