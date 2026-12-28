import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../theme';
import { AppText } from '../AppText/AppText';
import { createSegementedTabStyles } from './SegmentedTabs.styles';
import { useSegmentedTabs } from './useSegmentedTabs';
import { Animated } from 'react-native';

export interface TabOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentedTabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  testID?: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  testID,
}: SegmentedTabsProps<T>) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSegementedTabStyles(colors), [colors]);
  const optionsValues = useMemo(() => options.map(opt => opt.value), [options]);
  const { tabWidth, translateX, handleRowLayout } = useSegmentedTabs(
    value,
    optionsValues,
  );

  return (
    <View style={styles.container} accessibilityRole="tablist" testID={testID}>
      <View style={styles.track} onLayout={handleRowLayout}>
        {tabWidth > 0 && (
          <Animated.View
            style={[
              styles.pill,
              {
                width: tabWidth,
                transform: [{ translateX }],
              },
            ]}
          />
        )}

        {options.map(option => {
          const isActive = option.value === value;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              testID={testID ? `${testID}-${option.value}` : undefined}
              onPress={() => onChange(option.value)}
              style={[styles.tab, isActive && styles.tab]}
            >
              {option.icon}
              <AppText
                variant="labelMd"
                color={isActive ? 'onPrimary' : 'onSurface'}
              >
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
