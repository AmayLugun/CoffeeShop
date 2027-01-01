import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../theme';

export function createStarRatingStyles(colors: ThemeColors) {
  return StyleSheet.create({
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radii.full,
      backgroundColor: colors.overlay,
    },
    text: {
      color: colors.onOverlay,
    },
  });
}
