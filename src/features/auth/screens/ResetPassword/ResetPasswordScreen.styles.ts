import { StyleSheet } from 'react-native';
import { ThemeColors } from '../../../../theme';
import { createAuthCommonStyles } from '../../styles/auth.styles';

export function createResetPasswordStyles(colors: ThemeColors) {
  const common = createAuthCommonStyles(colors);
  return {
    ...common,
    ...StyleSheet.create({
      // custom changes go here
    }),
  };
}
