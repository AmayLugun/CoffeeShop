import { StyleSheet } from 'react-native';
import { spacing, ThemeColors } from '../../../../theme';
import { createAuthCommonStyles } from '../../styles/auth.styles';

export function createSignInStyles(colors: ThemeColors) {
  const common = createAuthCommonStyles(colors);

  return {
    ...common,
    banner: common.noticeBanner,
    ...StyleSheet.create({
      forgotLink: {
        alignSelf: 'flex-end',
      },
      phoneRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing.sm,
      },
      phoneInput: {
        flex: 1,
      },
      smsLink: {
        alignSelf: 'center',
      },
    }),
  };
}
