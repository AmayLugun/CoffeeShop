import { StyleSheet } from 'react-native';
import { spacing, ThemeColors } from '../../../../theme';

export function createSocialAuthButtonsStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrapper: {
      gap: spacing.md,
    },
    dividerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    line: {
      flex: 1,
      height: 1,
      backgroundColor: colors.outlineVariant,
    },
    buttonsRow: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    buttonItem: {
      flex: 1,
      justifyContent: 'center',
    },
  });
}
