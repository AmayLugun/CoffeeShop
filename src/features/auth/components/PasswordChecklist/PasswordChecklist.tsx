import React, { useMemo } from 'react';
import { View } from 'react-native';
import { CheckCircle2, Circle } from 'lucide-react-native';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme';
import { createPasswordChecklistStyles } from './PasswordChecklist.styles';

export interface PasswordRuleItem {
  id: string;
  label: string;
  passed: boolean;
}

export interface PasswordChecklistProps {
  rules: PasswordRuleItem[];
}

export function PasswordChecklist({ rules }: PasswordChecklistProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createPasswordChecklistStyles(), []);

  return (
    <View style={styles.list}>
      {rules.map(rule => (
        <View
          key={rule.id}
          style={styles.item}
          accessibilityState={{ checked: rule.passed }}
        >
          {rule.passed ? (
            <CheckCircle2 size={18} color={colors.tertiary} />
          ) : (
            <Circle size={18} color={colors.outline} />
          )}
          <AppText
            variant="bodySm"
            color={rule.passed ? 'tertiary' : 'onSurfaceVariant'}
          >
            {rule.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}
