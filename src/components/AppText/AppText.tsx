import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { ThemeColors, TypographyVariant, useTheme } from '../../theme';
import { createAppTextStyle } from './AppText.styles';

export interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: keyof ThemeColors;
  align?: TextStyle['textAlign'];
}

export function AppText({
  variant = 'bodyMd',
  color = 'onSurface',
  align,
  style,
  children,
  ...rest
}: AppTextProps) {
  const { colors } = useTheme();
  const styles = createAppTextStyle(colors, variant, color, align);

  return (
    <Text style={[styles.text, style]} {...rest}>
      {children}
    </Text>
  );
}
