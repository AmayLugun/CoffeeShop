import { useEffect, useRef, useState } from 'react';
import { Animated, LayoutChangeEvent } from 'react-native';

export function useSegmentedTabs<T extends string>(
  activeValue: T,
  optionValues: T[],
) {
  const [rowWidth, setRowWidth] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  const activeIndex = Math.max(0, optionValues.indexOf(activeValue));
  const tabWidth = optionValues.length > 0 ? rowWidth / optionValues.length : 0;

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: activeIndex * tabWidth,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  }, [activeIndex, tabWidth, translateX]);

  const handleRowLayout = (event: LayoutChangeEvent) => {
    setRowWidth(event.nativeEvent.layout.width);
  };
  return { tabWidth, translateX, handleRowLayout };
}
