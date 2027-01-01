import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../theme';

export function createCommonStyles(colors: ThemeColors) {
  return StyleSheet.create({
    screenRoot: {
      flex: 1,
      backgroundColor: colors.background,
    },
    espressoHeader: {
      backgroundColor: colors.headerSurface,
      paddingHorizontal: spacing.pageMargin,
    },
    overlappingSheet: {
      flex: 1,
      marginTop: -spacing.lg,
      backgroundColor: colors.surface,
      borderTopLeftRadius: radii.xl,
      borderTopRightRadius: radii.xl,
      paddingHorizontal: spacing.pageMargin,
      paddingTop: spacing.lg,
    },
    card: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radii.lg,
      padding: spacing.md,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowBetween: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    divider: {
      height: 1,
      backgroundColor: colors.outlineVariant,
    },
    fullImage: {
      ...StyleSheet.absoluteFill,
      width: '100%',
      height: '100%',
    },
    overlayScrim: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.overlay,
    },
    badgePill: {
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: spacing.xs,
      borderRadius: radii.full,
    },
    avatar: {
      width: 44,
      height: 44,
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
    },
    chipScrollContent: {
      paddingHorizontal: spacing.pageMargin,
      paddingVertical: spacing.lg,
      gap: spacing.sm,
    },
    gridRow: {
      paddingHorizontal: spacing.pageMargin,
      gap: spacing.md,
      marginBottom: spacing.md,
    },
    listContent: {
      paddingBottom: spacing.xl,
    },
    stickyBottomBar: {
      backgroundColor: colors.surfaceContainerLowest,
      borderTopWidth: 1,
      borderTopColor: colors.outlineVariant,
      paddingHorizontal: spacing.pageMargin,
      paddingTop: spacing.md,
    },
    emptyState: {
      alignItems: 'center',
      paddingHorizontal: spacing.pageMargin,
      paddingVertical: spacing.xl,
      gap: spacing.xs,
    },
    priceText: {
      fontVariant: ['tabular-nums'],
    },
    headerBar: {
      backgroundColor: colors.headerSurface,
      paddingHorizontal: spacing.pageMargin,
      paddingVertical: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    pageContent: {
      paddingHorizontal: spacing.pageMargin,
      paddingVertical: spacing.lg,
      gap: spacing.lg,
    },
    iconBox: {
      width: 40,
      height: 40,
      borderRadius: radii.md,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconBoxTinted: {
      width: 40,
      height: 40,
      borderRadius: radii.md,
      backgroundColor: colors.surfaceContainer,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      alignItems: 'center',
      justifyContent: 'center',
    },
    softSurface: {
      backgroundColor: colors.surfaceContainer,
      borderRadius: radii.md,
      padding: spacing.md,
    },
    cardCompact: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radii.lg,
      padding: spacing.sm,
    },
    darkBadgePill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: spacing.xs,
      borderRadius: radii.full,
      backgroundColor: colors.overlay,
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.14)',
    },
    stickyTabBar: {
      backgroundColor: colors.surfaceContainerLowest,
      borderTopWidth: 1,
      borderTopColor: colors.outlineVariant,
      paddingHorizontal: spacing.pageMargin,
      paddingVertical: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
    },
    activeTabIndicator: {
      width: 12,
      height: 4,
      borderRadius: radii.full,
      backgroundColor: colors.primary,
    },
    linkUnderline: {
      textDecorationLine: 'underline',
    },
  });
}
