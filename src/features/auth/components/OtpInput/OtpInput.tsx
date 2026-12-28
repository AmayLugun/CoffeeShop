import React, { useMemo } from 'react';
import { Animated, TextInput, View } from 'react-native';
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
    digits,
    inputRefs,
    shakeAnim,
    focusedIndex,
    setFocusedIndex,
    handleChangeText,
    handleKeyPress,
  } = useOtpInput(length, value, onChange, error, shakeTrigger);

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[styles.row, { transform: [{ translateX: shakeAnim }] }]}
        accessibilityLabel={`${length}-digit verification code`}
      >
        {digits.map((digit, index) => {
          const isFocused = focusedIndex === index;
          const isFilled = Boolean(digit);

          return (
            <View
              key={index}
              style={[
                styles.box,
                isFilled && styles.boxFilled,
                isFocused && styles.boxFocused,
                Boolean(error) && styles.boxError,
              ]}
            >
              <TextInput
                ref={ref => {
                  inputRefs.current[index] = ref;
                }}
                testID={testID ? `${testID}-${index}` : undefined}
                value={digit}
                onChangeText={text => handleChangeText(text, index)}
                onKeyPress={event => handleKeyPress(event, index)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(null)}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                autoComplete="sms-otp"
                placeholder="•"
                placeholderTextColor={colors.onSurfaceVariant}
                maxLength={length}
                accessibilityLabel={`Digit ${index + 1}`}
                style={styles.input}
              />
            </View>
          );
        })}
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
