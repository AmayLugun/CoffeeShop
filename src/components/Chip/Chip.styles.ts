import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../theme';

export function createChipStyles(colors: ThemeColors) {
  return StyleSheet.create({
    base: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
      borderRadius: radii.full,
      backgroundColor: colors.surfaceContainer,
      alignItems: 'center',
      justifyContent: 'center',
    },
    selected: {
      backgroundColor: colors.primary,
    },
  });
}
