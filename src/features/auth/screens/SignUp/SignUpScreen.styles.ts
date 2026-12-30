import { StyleSheet } from 'react-native';
import { ThemeColors } from '../../../../theme';
import { createAuthCommonStyles } from '../../styles/auth.styles';

export function createSignUpStyles(colors: ThemeColors) {
  const common = createAuthCommonStyles(colors);

  return {
    ...common,
    ...StyleSheet.create({
      termsText: {
        lineHeight: 20,
      },
    }),
  };
}
