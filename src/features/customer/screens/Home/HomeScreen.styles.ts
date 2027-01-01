import { StyleSheet } from 'react-native';
import { brandColors, radii, spacing, ThemeColors } from '../../../../theme';
import { createCommonStyles } from '../../../../styles/common.styles';

export function createHomeStyles(colors: ThemeColors) {
  const common = createCommonStyles(colors);

  return {
    ...common,
    ...StyleSheet.create({
      headerPadding: {
        paddingBottom: 88,
        gap: spacing.lg,
      },
      locationLabel: {
        color: brandColors.muted,
      },
      locationRow: {
        gap: spacing.xs,
      },
      searchRow: {
        gap: spacing.sm + 4,
      },
      searchBox: {
        flex: 1,
        minHeight: 52,
        gap: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: radii.md,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
      },
      searchInput: {
        flex: 1,
        color: colors.onHeaderSurface,
        fontSize: 14,
        paddingVertical: spacing.sm,
      },
      filterButton: {
        width: 52,
        height: 52,
        borderRadius: radii.md,
        backgroundColor: brandColors.caramel,
        alignItems: 'center',
        justifyContent: 'center',
      },
      promoWrapper: {
        paddingHorizontal: spacing.pageMargin,
        marginTop: -64,
      },
      promoCard: {
        height: 144,
        borderRadius: radii.lg,
        overflow: 'hidden',
        justifyContent: 'space-between',
        padding: spacing.md,
      },
      promoBadge: {
        backgroundColor: colors.error,
        borderRadius: radii.sm,
      },
      promoTitle: {
        color: colors.onOverlay,
        maxWidth: 210,
      },
      cardSpacer: {
        flex: 1,
      },
    }),
  };
}
