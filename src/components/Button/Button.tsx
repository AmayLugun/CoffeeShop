import React, { useMemo } from 'react';
import {
  Animated,
  Pressable,
  StyleProp,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { ThemeColors, useTheme } from '../../theme';
import { AppText } from '../AppText/AppText';
import { createButtonStyles } from './Button.styles';
import { useButton } from './useButton';

export type ButtonVariant = 'primary' | 'secondary' | 'icon' | 'withIcon';

export interface ButtonProps {
  variant?: ButtonVariant;
  label?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export function Button({
  variant = 'primary',
  label,
  leftIcon,
  rightIcon,
  disabled = false,
  loading = false,
  onPress,
  accessibilityLabel,
  style,
  testID,
}: ButtonProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createButtonStyles(colors), [colors]);
  const { scale, isBlocked, handlePressIn, handlePressOut } = useButton(
    disabled,
    loading,
  );

  const labelColor: keyof ThemeColors =
    variant === 'primary' ? 'onPrimary' : 'onSurface';
  const spinnerColor =
    variant === 'primary' ? colors.onPrimary : colors.onSurface;

  return (
    <Animated.View
      style={[
        variant !== 'icon' && styles.wrapperFull,
        { transform: [{ scale }] },
      ]}
    >
      <Pressable
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: isBlocked, busy: loading }}
        disabled={isBlocked}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }) => [
          styles.base,
          styles[variant],
          isBlocked && styles.disabled,
          pressed && !isBlocked && styles.pressed,
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={spinnerColor} size="small" />
        ) : (
          <>
            {leftIcon}
            {label ? (
              <AppText variant="labelLg" color={labelColor}>
                {label}
              </AppText>
            ) : null}{' '}
            {rightIcon}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}
