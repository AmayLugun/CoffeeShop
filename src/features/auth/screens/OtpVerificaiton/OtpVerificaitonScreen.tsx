import { useMemo } from 'react';
import { brandColors, useTheme } from '../../../../theme';
import { createOtpVerificationStyles } from './OtpVerificationScreen.styles';
import { useOtpVerificationScreen } from './useOtpVerificaitonScreen';
import { AuthHeader, OtpInput } from '../../components';
import { ShieldCheck } from 'lucide-react-native';
import { AppText, Button } from '../../../../components';
import { Pressable, View } from 'react-native';

export interface OtpVerificationScreenProps {
  maskedPhone: string;
  fullPhone: string;
  onBack: () => void;
  onChangePhone: () => void;
}

export function OtpVerificationScreen({
  maskedPhone,
  fullPhone,
  onBack,
  onChangePhone,
}: OtpVerificationScreenProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createOtpVerificationStyles(colors), [colors]);
  const form = useOtpVerificationScreen(fullPhone);
  return (
    <AuthHeader
      title="Verify Your Number"
      subtitle={`Enter the 4-digit code we sent to ${maskedPhone}`}
      badgeIcon={<ShieldCheck size={14} color={brandColors.cream} />}
      badgeLabel="Verification"
      showBackButton
      onBackPress={onBack}
    >
      {form.resendNotice && (
        <View style={styles.noticeBanner}>
          <AppText variant="bodySm" color="onSecondaryContainer">
            A new demo verification code has been sent.
          </AppText>
        </View>
      )}
      <View style={styles.formCard}>
        <OtpInput
          length={4}
          value={form.code}
          onChange={form.handleCodeChange}
          error={form.error}
          shakeTrigger={form.shakeTrigger}
          testID="otp-input"
        />

        <View style={styles.resendBox}>
          <AppText variant="bodySm" color="onSurfaceVariant">
            Didn&apos;t receive the code?
          </AppText>
          <Pressable
            disabled={!form.canResend}
            onPress={form.handleResend}
            hitSlop={8}
            testID="otp-resend"
          >
            <AppText
              variant="bodySm"
              color={form.canResend ? 'primary' : 'outline'}
            >
              {form.canResend
                ? 'Resend code'
                : `Resend code in ${form.formattedCountdown}`}
            </AppText>
          </Pressable>
        </View>

        <Button
          label="Verify & Continue"
          onPress={form.handleVerify}
          testID="otp-verify"
        />
      </View>
      <Pressable onPress={onChangePhone} hitSlop={8} style={styles.footerLink}>
        <AppText variant="labelMd" color="primary">
          Change Phone Number
        </AppText>
      </Pressable>
    </AuthHeader>
  );
}
