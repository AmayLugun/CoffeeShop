import { useMemo } from "react";
import { brandColors, useTheme } from "../../../../theme"
import { createSignUpStyles } from "./SignUpScreen.styles";
import { useSignUpScreen } from "./useSignUpScreen";
import { AuthHeader, SocialAuthButtons } from "../../components";
import { Coffee, Lock, Mail, Phone, User } from "lucide-react-native";
import { AppText, Button, Checkbox, InputField } from "../../../../components";
import { Pressable, View } from "react-native";

export interface SignUpScreenProps {
    onBack: () => void;
    onSignIn: () => void;
}

export function SignUpScreen({ onBack, onSignIn }: SignUpScreenProps) {
    const { colors } = useTheme();
    const styles = useMemo(() => createSignUpStyles(colors), [colors]);
    const form = useSignUpScreen();

    return (
        <AuthHeader
            title="Create Account"
            subtitle="Join Coffee Cafe for faster pickup orders and member perks."
            badgeIcon={<Coffee size={14} color={brandColors.cream} />}
            badgeLabel="Coffee Cafe"
            showBackButton
            onBackPress={onBack}
        >
            <View style={styles.formCard}>
                <InputField
                    label="Full Name"
                    value={form.fullName}
                    onChangeText={form.setFullName}
                    placeholder="Claire Bennett"
                    leftIcon={<User size={18} color={colors.onSurfaceVariant} />}
                    autoCapitalize="none"
                    error={form.errors.fullName}
                    testID="signup-name"
                />
                <InputField
                    label="Email Address"
                    value={form.email}
                    onChangeText={form.setEmail}
                    placeholder="claire.bennett@example.com"
                    leftIcon={<Mail size={18} color={colors.onSurfaceVariant} />}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    error={form.errors.email}
                    testID="signup-email"
                />
                <InputField
                    label="Phone Number"
                    value={form.phone}
                    onChangeText={form.setPhone}
                    placeholder="123-456-7890"
                    leftIcon={<Phone size={18} color={colors.onSurfaceVariant} />}
                    keyboardType="phone-pad"
                    autoCapitalize="none"
                    error={form.errors.phone}
                    testID="signup-phone"
                />
                <InputField
                    label="Password"
                    value={form.password}
                    onChangeText={form.setPassword}
                    placeholder="Create a Password"
                    leftIcon={<Lock size={18} color={colors.onSurfaceVariant} />}
                    isPassword
                    error={form.errors.password}
                    testID="signup-password"
                />
                <Checkbox
                    checked={form.agreedToTerms}
                    onToggle={form.toggleTerms}
                    error={form.errors.terms}
                    testID="signup-terms"
                    label={
                        <AppText
                            variant="bodySm"
                            color="onSurfaceVariant"
                        style={styles.termsText}>
                            I agree to the{' '}
                            <AppText variant="labelSm" color="primary">
                                Terms of Service
                            </AppText>{' '}
                            and{' '}
                        <AppText variant="labelSm" color="onSurfaceVariant">
                            Privacy Policy
                            </AppText>
                            .
                            </AppText>
                    }
                />

                <Button
                    label="Create Account"
                    onPress={form.handleCreateAccount}
                    testID="signup-submit"
                /> 
            </View>

            <SocialAuthButtons
                dividerLabel="Or sign up with"
                onGooglePress={() => form.handleSocialPress('Google')}
                onApplePress={() => form.handleSocialPress('Apple')} />
            <View style={styles.footerRow}>
                <AppText variant="bodySm" color="onSurfaceVariant">
                    Already have an account?{' '}
                </AppText>
                <Pressable onPress={onSignIn} hitSlop={8}
                >
                    <AppText variant="labelSm" color="primary" style={styles.linkUnderline} >
                        Sign In
                    </AppText>
                    </Pressable>
            </View>
            
</AuthHeader>
    )
}