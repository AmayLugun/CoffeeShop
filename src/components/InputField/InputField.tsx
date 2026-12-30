import React, { useMemo } from 'react';
import {
  Animated,
  Pressable,
  StyleProp,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { AppText } from '../AppText/AppText';
import { createInputFieldStyles } from './InputField.styles';
import { useInputField } from './useInputField';

export interface InputFieldProps
  extends Omit<
    TextInputProps,
    'value' | 'onChangeText' | 'placeholder' | 'secureTextEntry' | 'style'
  > {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPassword?: boolean;
  error?: string;
  helperText?: string;
  containerStyle?: StyleProp<ViewStyle>;
  testID?: string;
}

export function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  leftIcon,
  rightIcon,
  isPassword = false,
  error,
  helperText,
  containerStyle,
  testID,
  onFocus,
  onBlur,
  ...rest
}: InputFieldProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createInputFieldStyles(colors), [colors]);
  const {
    isFocused,
    setIsFocused,
    secureTextEntry,
    isPasswordVisible,
    togglePasswordVisibility,
    errorOpacity,
  } = useInputField(isPassword, error);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <AppText variant="labelMd" color="onSurface">
          {label}
        </AppText>
      ) : null}

      <View
        style={[
          styles.container,
          isFocused && styles.containerFocused,
          Boolean(error) && styles.containerError,
        ]}
      >
        {leftIcon}
        <TextInput
          testID={testID}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.outline}
          secureTextEntry={secureTextEntry}
          style={styles.input}
          onFocus={e => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />

        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? 'Hide password' : 'Show password'
            }
            hitSlop={8}
            onPress={togglePasswordVisibility}
            style={styles.iconButton}
            testID={testID ? `${testID}-toggle` : undefined}
          >
            {isPasswordVisible ? (
              <EyeOff size={20} color={colors.onSurfaceVariant} />
            ) : (
              <Eye size={20} color={colors.onSurfaceVariant} />
            )}
          </Pressable>
        ) : (
          rightIcon
        )}
      </View>

      {error ? (
        <Animated.View style={{ opacity: errorOpacity }}>
          <AppText
            variant="bodySm"
            color="error"
            style={styles.helperText}
            accessibilityLiveRegion="polite"
          >
            {error}
          </AppText>
        </Animated.View>
      ) : helperText ? (
        <AppText
          variant="bodySm"
          color="onSurfaceVariant"
          style={styles.helperText}
        >
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}
