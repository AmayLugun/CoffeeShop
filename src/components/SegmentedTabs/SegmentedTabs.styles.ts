import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../theme';

export function createSegementedTabStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: {
      backgroundColor: colors.surfaceContainer,
      borderRadius: radii.lg,
      padding: spacing.xs,
    },
    track: {
      flexDirection: 'row',
      position: 'relative',
    },
    pill: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      borderRadius: radii.md,
      backgroundColor: colors.primary,
    },
    tab: {
      flex: 1,
      minHeight: 42,
      borderRadius: radii.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs + 2,
    },
  });
}
