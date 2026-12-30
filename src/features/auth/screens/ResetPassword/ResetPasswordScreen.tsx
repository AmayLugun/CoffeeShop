import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { KeyRound, Lock } from 'lucide-react-native';
import { AppText, Button, InputField } from '../../../../components';
import { brandColors, useTheme } from '../../../../theme';
import { AuthHeader, PasswordChecklist } from '../../components';
import { createResetPasswordStyles } from './ResetPasswordScreen.styles';
import { useResetPasswordScreen } from './useResetPasswordScreen';

export interface ResetPasswordScreenProps {
  onBack: () => void;
  onBackToSignIn: () => void;
  onResetComplete: () => void;
}

export function ResetPasswordScreen({
  onBack,
  onBackToSignIn,
  onResetComplete,
}: ResetPasswordScreenProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createResetPasswordStyles(colors), [colors]);
  const form = useResetPasswordScreen(onResetComplete);

  return (
    <AuthHeader
      title="Create New Password"
      subtitle="Your new password must be different from previously used passwords."
      badgeIcon={<KeyRound size={14} color={brandColors.cream} />}
      badgeLabel="New Password"
      showBackButton
      onBackPress={onBack}
    >
      <View style={styles.formCard}>
        <InputField
          label="New Password"
          value={form.newPassword}
          onChangeText={form.setNewPassword}
          placeholder="Enter new password"
          leftIcon={<Lock size={18} color={colors.onSurfaceVariant} />}
          isPassword
          autoCapitalize="none"
          error={form.newPasswordError}
          testID="reset-new-password"
        />

        <InputField
          label="Confirm Password"
          value={form.confirmPassword}
          onChangeText={form.setConfirmPassword}
          placeholder="Re-enter new password"
          leftIcon={<Lock size={18} color={colors.onSurfaceVariant} />}
          isPassword
          autoCapitalize="none"
          error={form.confirmError}
          testID="reset-confirm-password"
        />

        <PasswordChecklist rules={form.rules} />

        <Button
          label="Reset Password"
          onPress={form.handleReset}
          testID="reset-submit"
        />
      </View>

      <Pressable onPress={onBackToSignIn} hitSlop={8} style={styles.footerLink}>
        <AppText variant="labelMd" color="primary">
          Back to Sign In
        </AppText>
      </Pressable>
    </AuthHeader>
  );
}
