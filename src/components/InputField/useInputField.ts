import { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { motion } from '../../theme';

export function useInputField(isPassword: boolean, error?: string) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const errorOpacity = useRef(new Animated.Value(error ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(errorOpacity, {
      toValue: error ? 1 : 0,
      duration: motion.stateChangeMs,
      easing: motion.stateEasing,
      useNativeDriver: true,
    }).start();
  }, [error, errorOpacity]);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(prev => !prev);
  };

  return {
    isFocused,
    setIsFocused,
    secureTextEntry: isPassword && !isPasswordVisible,
    isPasswordVisible,
    togglePasswordVisibility,
    errorOpacity,
  };
}
