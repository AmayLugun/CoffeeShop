import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../theme';

export function createCheckboxStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: {
      gap: spacing.xs,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    box: {
      width: 22,
      height: 22,
      borderRadius: radii.sm - 2,
      borderWidth: 1.5,
      borderColor: colors.outline,
      backgroundColor: colors.surfaceContainerLowest,
      alignItems: 'center',
      justifyContent: 'center',
    },
    boxChecked: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    boxError: {
      borderColor: colors.error,
    },
    labelWrapper: {
      flex: 1,
    },
  });
}
