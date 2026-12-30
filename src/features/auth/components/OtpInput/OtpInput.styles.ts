import { StyleSheet } from 'react-native';
import { radii, spacing, ThemeColors } from '../../../../theme';

export function createOtpInputStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrapper: {
      gap: spacing.sm,
    },
    rowWrapper: {
      position: 'relative',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    box: {
      flex: 1,
      height: 64,
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    boxFilled: {
      borderWidth: 2,
      borderColor: colors.primaryContainer,
      backgroundColor: colors.surfaceContainer,
    },
    boxFocused: {
      borderWidth: 2,
      borderColor: colors.primaryContainer,
      backgroundColor: colors.surfaceContainer,
      transform: [{ scale: 1.03 }],
    },
    boxError: {
      borderWidth: 2,
      borderColor: colors.error,
      backgroundColor: colors.surface,
    },
    placeholderDot: {
      width: 8,
      height: 8,
      borderRadius: radii.full,
      backgroundColor: colors.outlineVariant,
    },
    hiddenInput: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.01,
      color: 'transparent',
      fontSize: 24,
      zIndex: 1,
    },
  });
}
