import { Animated, Easing } from 'react-native';

export const motion = {
  stateChangeMs: 120,
  surfaceEnterMs: 240,
  stateEasing: Easing.out(Easing.ease),
  surfaceEasing: Easing.bezier(0.2, 0, 0, 1),
} as const;

export function triggerShake(anim: Animated.Value): void {
  anim.setValue(0);
  Animated.sequence([
    Animated.timing(anim, {
      toValue: 10,
      duration: 50,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
    Animated.timing(anim, {
      toValue: -10,
      duration: 50,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
    Animated.timing(anim, {
      toValue: 6,
      duration: 50,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
    Animated.timing(anim, {
      toValue: -6,
      duration: 50,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
    Animated.timing(anim, {
      toValue: 0,
      duration: 50,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
  ]).start();
}
