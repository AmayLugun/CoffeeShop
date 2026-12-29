import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { Coffee, Lock, Mail, Phone } from 'lucide-react-native';
import {
  AppText,
  Button,
  CountryCodePicker,
  InputField,
  SegmentedTabs,
  TabOption,
} from '../../../../components';
import { brandColors, useTheme } from '../../../../theme';
import type { AuthTab, CountryCode } from '../../../../types/auth';
import { AuthHeader, SocialAuthButtons } from '../../components';
import { createSignInStyles } from './SignInScreen.styles';
import { useSignInScreen } from './useSignInScreen';

export interface SignInScreenProps {
  resetSuccess?: boolean;
  onBack: () => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onOpenPhoneSignIn: () => void;
  onOtpRequested: (payload: {
    countryCode: CountryCode;
    phoneNumber: string;
    maskedPhone: string;
  }) => void;
}

const TAB_OPTIONS: TabOption<AuthTab>[] = [
  {
    value: 'email',
    label: 'Email',
  },
  {
    value: 'phone',
    label: 'Phone',
  },
];

export function SignInScreen({
  resetSuccess = false,
  onBack,
  onForgotPassword,
  onSignUp,
  onOpenPhoneSignIn,
  onOtpRequested,
}: SignInScreenProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createSignInStyles(colors), [colors]);
  const form = useSignInScreen({ onOtpRequested });

  return (
    <AuthHeader
      title="Welcome Back"
      subtitle="Sign in to reorder your favorite brew and earn rewards."
      badgeIcon={<Coffee size={14} color={brandColors.cream} />}
      badgeLabel="Coffee Cafe"
      showBackButton
      onBackPress={onBack}
    >
      {resetSuccess && (
        <View style={styles.banner}>
          <AppText variant="bodySm" color="onSecondaryContainer">
            Password updated! Sign in with your new password.
          </AppText>
        </View>
      )}

      <View style={styles.formCard}>
        <SegmentedTabs
          options={TAB_OPTIONS}
          value={form.activeTab}
          onChange={form.handleTabChange}
          testID="signin-tabs"
        />
        {form.activeTab === 'email' ? (
          <>
            <InputField
              label="Email"
              value={form.email}
              onChangeText={form.setEmail}
              placeholder="claire.bennett@example.com"
              leftIcon={<Mail size={18} color={colors.onSurfaceVariant} />}
              keyboardType="email-address"
              autoComplete="email"
              autoCapitalize="none"
              textContentType="none"
              error={form.emailError}
              testID="signin-email"
            />
            <InputField
              label="Password"
              value={form.password}
              onChangeText={form.setPassword}
              placeholder="Enter your password"
              leftIcon={<Lock size={18} color={colors.onSurfaceVariant} />}
              isPassword
              autoCapitalize="none"
              error={form.passwordError}
              testID="signin-password"
            />

            <Pressable
              onPress={onForgotPassword}
              hitSlop={8}
              style={styles.forgotLink}
            >
              <AppText variant="labelSm" color="primary">
                Forgot Password?
              </AppText>
            </Pressable>

            <Button
              label="Sign In"
              onPress={form.handleEmailSignIn}
              testID="signin-submit"
            />
          </>
        ) : (
          <>
            <AppText variant="labelSm" color="onSurface">
              Phone Number
            </AppText>
            <View style={styles.phoneRow}>
              <CountryCodePicker
                value={form.country}
                onChange={form.setCountry}
                testID="signin-country"
              />
              <InputField
                value={form.phoneNumber}
                onChangeText={form.setPhoneNumber}
                placeholder="(555) 234-5678"
                leftIcon={<Phone size={18} color={colors.onSurfaceVariant} />}
                keyboardType="phone-pad"
                error={form.phoneError}
                containerStyle={styles.phoneInput}
                testID="signin-phone"
              />
            </View>
            <Button
              label="Send Verification Code"
              onPress={form.handlePhoneContinue}
              testID="signin-send-otp"
            />
            <Pressable
              onPress={onOpenPhoneSignIn}
              hitSlop={8}
              style={styles.smsLink}
            >
              <AppText variant="labelSm" color="primary">
                Use dedicated SMS sign-in
              </AppText>
            </Pressable>
          </>
        )}
      </View>
      <SocialAuthButtons
        dividerLabel="Or continue with"
        onGooglePress={() => form.handleSocialPress('Google')}
        onApplePress={() => form.handleSocialPress('Apple')}
      />

      <View style={styles.footerRow}>
        <AppText variant="bodySm" color="onSurfaceVariant">
          Don&apos;t have an account?
        </AppText>
        <Pressable onPress={onSignUp} hitSlop={8}>
          <AppText
            variant="labelSm"
            color="primary"
            style={styles.linkUnderline}
          >
            Sign Up
          </AppText>
        </Pressable>
      </View>
    </AuthHeader>
  );
}
