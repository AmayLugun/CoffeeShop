import { ComponentRef, useEffect, useRef, useState } from 'react';
import { Animated, TextInput } from 'react-native';
import { triggerShake } from '../../../../theme';

export function useOtpInput(
  length: number,
  onChange: (code: string) => void,
  shakeTrigger?: number,
) {
  const inputRef = useRef<ComponentRef<typeof TextInput> | null>(null);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const prevShakeRef = useRef(shakeTrigger ?? 0);
  const [isFocused, setIsFocused] = useState(false);

  // Shake only when shakeTrigger increments (e.g. invalid Verify press)
  useEffect(() => {
    const next = shakeTrigger ?? 0;
    if (next > prevShakeRef.current) {
      triggerShake(shakeAnim);
    }
    prevShakeRef.current = next;
  }, [shakeTrigger, shakeAnim]);

  const handleChangeText = (rawText: string) => {
    const cleaned = rawText.replace(/[^0-9]/g, '').slice(0, length);
    onChange(cleaned);
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return {
    inputRef,
    shakeAnim,
    isFocused,
    setIsFocused,
    handleChangeText,
    focusInput,
  };
}
