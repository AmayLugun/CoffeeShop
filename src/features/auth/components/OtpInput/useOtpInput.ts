import { ComponentRef, useEffect, useRef, useState } from 'react';
import {
  Animated,
  TextInput,
  TextInputKeyPressEvent,
} from 'react-native';
import { triggerShake } from '../../../../theme';

export function useOtpInput(
  length: number,
  value: string,
  onChange: (code: string) => void,
  error?: string,
  shakeTrigger?: number,
) {
  const inputRefs = useRef<Array<ComponentRef<typeof TextInput> | null>>([]);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const digits = Array.from({ length }, (_, idx) => value[idx] ?? '');

  useEffect(() => {
    if (error || (shakeTrigger && shakeTrigger > 0)) {
      triggerShake(shakeAnim);
    }
  }, [error, shakeTrigger, shakeAnim]);

  const handleChangeText = (rawText: string, index: number) => {
    const cleaned = rawText.replace(/[^0-9]/g, '');

    // Multi-digit paste (e.g. "4829" or "48-29")
    if (cleaned.length > 1) {
      const startIndex = cleaned.length >= length ? 0 : index;
      const nextDigits = [...digits];

      for (let i = 0; i < cleaned.length && startIndex + i < length; i++) {
        nextDigits[startIndex + i] = cleaned[i];
      }

      onChange(nextDigits.join(''));
      const lastIndex = Math.min(startIndex + cleaned.length - 1, length - 1);
      inputRefs.current[lastIndex]?.focus();
      return;
    }

    // Single digit typed or cleared
    const nextDigits = [...digits];
    nextDigits[index] = cleaned;
    onChange(nextDigits.join(''));

    if (cleaned && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (event: TextInputKeyPressEvent, index: number) => {
    if (event.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      const nextDigits = [...digits];
      nextDigits[index - 1] = '';
      onChange(nextDigits.join(''));
      inputRefs.current[index - 1]?.focus();
    }
  };

  return {
    digits,
    inputRefs,
    shakeAnim,
    focusedIndex,
    setFocusedIndex,
    handleChangeText,
    handleKeyPress,
  };
}
