import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { AppText } from '../AppText/AppText';
import { createCheckboxStyles } from './Checkbox.styles';

export interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  label: React.ReactNode;
  error?: string;
  testID?: string;
}

export function Checkbox({
  checked,
  onToggle,
  label,
  error,
  testID,
}: CheckboxProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createCheckboxStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Pressable
        testID={testID}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        onPress={onToggle}
        style={styles.row}
      >
        <View
          style={[
            styles.box,
            checked && styles.boxChecked,
            Boolean(error) && !checked && styles.boxError,
          ]}
        >
          {checked && (
            <Check size={14} color={colors.onPrimary} strokeWidth={3} />
          )}
        </View>
        <View style={styles.labelWrapper}>{label}</View>
      </Pressable>
      {error && (
        <AppText variant="bodySm" color="error">
          {error}
        </AppText>
      )}
    </View>
  );
}
