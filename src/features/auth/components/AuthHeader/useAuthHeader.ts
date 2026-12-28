import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { motion } from '../../../../theme';

export function useAuthHeader() {
  const translateY = useRef(new Animated.Value(24)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: motion.surfaceEnterMs,
        easing: motion.surfaceEasing,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: motion.surfaceEnterMs,
        easing: motion.surfaceEasing,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY]);

  return { translateY, opacity };
}
