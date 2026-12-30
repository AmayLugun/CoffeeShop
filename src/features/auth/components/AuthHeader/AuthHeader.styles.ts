import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../../../theme';

export function createAuthHeaderStyles(colors: ThemeColors) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.headerSurface,
    },
    scrollContent: {
      flexGrow: 1,
    },
    header: {
      paddingHorizontal: spacing.pageMargin,
      paddingBottom: spacing.xl + spacing.sm,
      gap: spacing.sm,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sm,
      justifyContent: 'space-between',
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.12)',
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs + 2,
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.sm + 4,
      paddingVertical: spacing.xs + 2,
      borderRadius: radii.full,
      backgroundColor: 'rgba(198, 124, 78, 0.22)',
    },
    subtitle: {
      opacity: 0.8,
    },
    sheet: {
      flex: 1,
      backgroundColor: colors.surface,
      borderTopLeftRadius: radii.xl,
      borderTopRightRadius: radii.xl,
      paddingHorizontal: spacing.pageMargin,
      paddingTop: spacing.lg,
      gap: spacing.md,
    },
  });
}
