import { useRef } from 'react';
import { Animated } from 'react-native';

export function useButton(disabled: boolean, loading: boolean) {
  const scale = useRef(new Animated.Value(1)).current;
  const isBlocked = disabled || loading;

  const handlePressIn = () => {
    if (isBlocked) {
      return;
    }
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();
  };

  return {
    scale,
    isBlocked,
    handlePressIn,
    handlePressOut,
  };
}
