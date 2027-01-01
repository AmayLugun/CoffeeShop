import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../theme';

export function createProductCardStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radii.lg,
      padding: spacing.sm,
      gap: spacing.sm,
    },
    imageWrap: {
      position: 'relative',
      borderRadius: radii.md,
      overflow: 'hidden',
      aspectRatio: 1.05,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    ratingOverlay: {
      position: 'absolute',
      top: spacing.sm,
      right: spacing.sm,
    },
    info: {
      gap: 2,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 2,
    },
    price: {
      fontVariant: ['tabular-nums'],
    },
    addButton: {
      width: 34,
      height: 34,
      borderRadius: radii.sm + 2,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
}
