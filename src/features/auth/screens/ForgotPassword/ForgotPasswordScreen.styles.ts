import { StyleSheet } from 'react-native';
import { ThemeColors } from '../../../../theme';
import { createAuthCommonStyles } from '../../styles/auth.styles';

export function createForgotPasswordStyles(colors: ThemeColors) {
  const common = createAuthCommonStyles(colors);
  return {
    ...common,
    ...StyleSheet.create({
      //Specific changes overrides go here
    }),
  };
}
