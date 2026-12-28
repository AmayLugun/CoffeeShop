import React, { useMemo } from 'react';
import { FlatList, Modal, Pressable, View } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { AppText } from '../AppText/AppText';
import { createCountryCodePickerStyles } from './CountryCodePicker.styles';
import {
  CountryOption,
  DEFAULT_COUNTRIES,
  useCountryCodePicker,
} from './useCountryCodePicker';

export interface CountryCodePickerProps {
  value: CountryOption;
  onChange: (country: CountryOption) => void;
  countries?: CountryOption[];
  testID?: string;
}

export function CountryCodePicker({
  value,
  onChange,
  countries = DEFAULT_COUNTRIES,
  testID,
}: CountryCodePickerProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createCountryCodePickerStyles(colors), [colors]);
  const { isOpen, open, close, handleSelect } = useCountryCodePicker(onChange);

  return (
    <>
      <Pressable
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={`Country code ${value.label} ${value.dialCode}`}
        onPress={open}
        style={styles.trigger}
      >
        <AppText variant="bodyLg">{value.flag}</AppText>
        <AppText variant="labelMd" color="onSurface">
          {value.dialCode}
        </AppText>
        <ChevronDown size={16} color={colors.onSurfaceVariant} />
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        onRequestClose={close}
      >
        <Pressable style={styles.backdrop} onPress={close}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <AppText variant="titleLg" color="onSurface">
              Select Country Code
            </AppText>

            <FlatList
              data={countries}
              keyExtractor={item => item.code}
              renderItem={({ item }) => {
                const isSelected = item.code === value.code;
                return (
                  <Pressable
                    testID={
                      testID ? `${testID}-option-${item.code}` : undefined
                    }
                    onPress={() => handleSelect(item)}
                    style={[styles.option, isSelected && styles.optionSelected]}
                  >
                    <View style={styles.optionLeft}>
                      <AppText variant="bodyLg">{item.flag}</AppText>
                      <AppText variant="bodyMd" color="onSurface">
                        {item.label}
                      </AppText>
                    </View>
                    <AppText variant="labelMd" color="primary">
                      {item.dialCode}
                    </AppText>
                  </Pressable>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
