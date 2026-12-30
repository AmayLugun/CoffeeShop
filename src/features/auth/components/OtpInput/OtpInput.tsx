import React, { useMemo } from 'react';
import { Animated, Pressable, TextInput, View } from 'react-native';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme';
import { createOtpInputStyles } from './OtpInput.styles';
import { useOtpInput } from './useOtpInput';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (code: string) => void;
  error?: string;
  shakeTrigger?: number;
  testID?: string;
}

export function OtpInput({
  length = 4,
  value,
  onChange,
  error,
  shakeTrigger,
  testID,
}: OtpInputProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createOtpInputStyles(colors), [colors]);
  const {
    inputRef,
    shakeAnim,
    isFocused,
    setIsFocused,
    handleChangeText,
    focusInput,
  } = useOtpInput(length, onChange, shakeTrigger);

  const activeIndex = Math.min(value.length, length - 1);

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[styles.rowWrapper, { transform: [{ translateX: shakeAnim }] }]}
      >
        <Pressable
          onPress={focusInput}
          accessibilityLabel={`${length}-digit verification code`}
          style={styles.row}
        >
          {Array.from({ length }, (_, index) => {
            const digit = value[index] ?? '';
            const isFilled = Boolean(digit);
            const isActive = isFocused && index === activeIndex;

            return (
              <View
                key={index}
                style={[
                  styles.box,
                  isFilled && styles.boxFilled,
                  isActive && styles.boxFocused,
                  Boolean(error) && styles.boxError,
                ]}
              >
                {digit ? (
                  <AppText variant="headlineMd" color="onSurface">
                    {digit}
                  </AppText>
                ) : (
                  <View style={styles.placeholderDot} />
                )}
              </View>
            );
          })}
        </Pressable>

        <TextInput
          ref={inputRef}
          testID={testID}
          value={value}
          onChangeText={handleChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          keyboardType="number-pad"
          autoComplete="sms-otp"
          textContentType="oneTimeCode"
          maxLength={length}
          caretHidden
          style={styles.hiddenInput}
          accessibilityLabel={`${length}-digit verification code input`}
        />
      </Animated.View>

      {Boolean(error) && (
        <AppText
          variant="bodySm"
          color="error"
          accessibilityLiveRegion="polite"
        >
          {error}
        </AppText>
      )}
    </View>
  );
}
