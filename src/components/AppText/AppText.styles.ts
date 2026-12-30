import { StyleSheet, TextStyle } from 'react-native';
import { ThemeColors, typography, TypographyVariant } from '../../theme';

export function createAppTextStyle(
  colors: ThemeColors,
  variant: TypographyVariant,
  colorkey: keyof ThemeColors,
  align?: TextStyle['textAlign'],
) {
  return StyleSheet.create({
    text: {
      ...typography[variant],
      color: colors[colorkey],
      ...(align ? { textAlign: align } : null),
    },
  });
}
