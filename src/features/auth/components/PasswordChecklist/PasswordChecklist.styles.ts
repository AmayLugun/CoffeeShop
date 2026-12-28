import { StyleSheet } from 'react-native';
import { spacing } from '../../../../theme';

export function createPasswordChecklistStyles() {
  return StyleSheet.create({
    list: {
      gap: spacing.sm,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
  });
}
