import { StyleSheet } from 'react-native';
import { spacing, ThemeColors } from '../../../../theme';
import { createAuthCommonStyles } from '../../styles/auth.styles';

export function createOtpVerificationStyles(colors: ThemeColors) {
  const common = createAuthCommonStyles(colors);

  return {
    ...common,
    formCard: [common.formCard, { gap: spacing.lg }],
    ...StyleSheet.create({
      resendBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      },
    }),
  };
}
