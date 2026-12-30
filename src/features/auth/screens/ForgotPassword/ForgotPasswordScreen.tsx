import { useMemo } from 'react';
import { brandColors, useTheme } from '../../../../theme';
import { createForgotPasswordStyles } from './ForgotPasswordScreen.styles';
import { useForgotPasswordScreen } from './useForgotPasswordScreen';
import { AuthHeader } from '../../components';
import { KeyRound, Mail } from 'lucide-react-native';
import { AppText, Button, InputField } from '../../../../components';
import { Pressable, View } from 'react-native';

export interface ForgotPasswordScreenProps {
  onBack: () => void;
  onSignIn: () => void;
  onContinueToReset: (email: string) => void;
}
export function ForgotPasswordScreen({
  onBack,
  onSignIn,
  onContinueToReset,
}: ForgotPasswordScreenProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createForgotPasswordStyles(colors), [colors]);
  const form = useForgotPasswordScreen();

  return (
    <AuthHeader
      title="Forgot password"
      subtitle="Enter the email address linked to your Coffee cafe account and we will send a reset link."
      badgeIcon={<KeyRound size={14} color={brandColors.cream} />}
      badgeLabel="Coffee Cafe"
      showBackButton
      onBackPress={onBack}
    >
      <View style={styles.formCard}>
        <InputField
          label="Email Address"
          value={form.email}
          onChangeText={form.setEmail}
          placeholder="Enter your email"
          leftIcon={<Mail size={18} color={colors.onSurfaceVariant} />}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          error={form.error}
          testID="forgot-email"
        />
        <Button
          label="Send Reset Link"
          onPress={form.handleSendResetLink}
          testID="forgot-submit"
        />
      </View>

      {form.sentToEmail && (
        <View style={styles.noticeBanner}>
          <AppText variant="bodySm" color="onSecondaryContainer">
            Reset link prepared for {form.sentToEmail}. Since no backend API is
            connected yet, continue below to test resetting your password.
          </AppText>
          <Button
            variant="secondary"
            label="Continue to Reset Password"
            onPress={() => onContinueToReset(form.sentToEmail!)}
            testID="forgot-continue-reset"
          />
        </View>
      )}

      <View style={styles.footerRow}>
        <AppText variant="bodySm" color="onSurfaceVariant">
          Remembered your password?
        </AppText>
        <Pressable onPress={onSignIn} hitSlop={8}>
          <AppText
            variant="labelSm"
            color="primary"
            style={styles.linkUnderline}
          >
            Sign In
          </AppText>
        </Pressable>
      </View>
    </AuthHeader>
  );
}
