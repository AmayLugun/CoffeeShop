import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { motion } from '../../../../theme';

export function useOnboardingScreen() {
  const headerAnimated = useRef(new Animated.Value(0)).current;
  const copyAnimated = useRef(new Animated.Value(0)).current;
  const ctaAnimated = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(90, [
      Animated.timing(headerAnimated, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
        easing: motion.surfaceEasing,
      }),
      Animated.timing(copyAnimated, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
        easing: motion.surfaceEasing,
      }),
      Animated.timing(ctaAnimated, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
        easing: motion.surfaceEasing,
      }),
    ]).start();
  }, [copyAnimated, ctaAnimated, headerAnimated]);

  return {
    headerAnimated,
    copyAnimated,
    ctaAnimated,
  };
}
