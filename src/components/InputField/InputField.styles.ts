import { StyleSheet } from 'react-native';
import { fontFamilies, radii, spacing, ThemeColors } from '../../theme';

export function createInputFieldStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrapper: {
      gap: spacing.xs + 2,
    },
    container: {
      minHeight: 54,
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      backgroundColor: colors.surfaceContainerLowest,
      paddingHorizontal: spacing.md,
      gap: spacing.sm,
    },
    containerFocused: {
      borderColor: colors.primary,
      borderWidth: 1.5,
    },
    containerError: {
      borderColor: colors.error,
      borderWidth: 1.5,
    },
    input: {
      flex: 1,
      fontFamily: fontFamilies.regular,
      fontSize: 15,
      color: colors.onSurface,
      paddingVertical: spacing.sm + 4,
    },
    iconButton: {
      padding: spacing.xs,
    },
    helperText: {
      marginTop: 2,
    },
  });
}
