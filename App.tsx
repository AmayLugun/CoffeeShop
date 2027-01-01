/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  Animated,
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OnboardingScreen } from './src/features/auth/screens/Onboarding/OnboardingScreen';
import { motion, ThemeProvider } from './src/theme';
import { useEffect, useRef, useState } from 'react';
import { SignInScreen } from './src/features/auth/screens/SignIn/SignInScreen';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { SignUpScreen } from './src/features/auth/screens/SignUp/SignUpScreen';
import { OtpVerificationScreen } from './src/features/auth/screens/OtpVerificaiton/OtpVerificaitonScreen';
import { ForgotPasswordScreen } from './src/features/auth/screens/ForgotPassword/ForgotPasswordScreen';
import { ResetPasswordScreen } from './src/features/auth/screens/ResetPassword/ResetPasswordScreen';
import { NavigationContainer } from '@react-navigation/native';
import { CustomerTabs } from './src/navigation/CustomerTabs';

function FadeInView({ children }: { children: React.ReactNode }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: motion.surfaceEnterMs,
        easing: motion.surfaceEasing,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: motion.surfaceEnterMs,
        easing: motion.surfaceEasing,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY]);

  return (
    <Animated.View
      style={[styles.container, { opacity, transform: [{ translateY }] }]}
    >
      {children}
    </Animated.View>
  );
}

function AppContent() {
  const { user, signOut } = useAuth();
  const [screen, setScreen] = useState<
    | 'onboarding'
    | 'sign-in'
    | 'sign-up'
    | 'otp'
    | 'forgot-password'
    | 'new-password'
  >('onboarding');
  const [otpData, setOtpData] = useState<{
    maskedPhone: string;
    fullPhone: string;
  } | null>(null);

  const [resetSuccess, setResetSuccess] = useState(false);

  if (user) {
    return (
      <FadeInView>
        <NavigationContainer>
          <CustomerTabs
            onSignOut={() => {
              setScreen('sign-in');
              signOut();
            }}
          />
        </NavigationContainer>
      </FadeInView>
    );
  }

  if (screen === 'sign-in') {
    return (
      <SignInScreen
        resetSuccess={resetSuccess}
        onBack={() => setScreen('onboarding')}
        onForgotPassword={() => {
          setResetSuccess(false);
          setScreen('forgot-password');
        }}
        onSignUp={() => setScreen('sign-up')}
        onOtpRequested={({ countryCode, phoneNumber, maskedPhone }) => {
          setOtpData({
            maskedPhone,
            fullPhone: `${countryCode.dialCode} ${phoneNumber}`,
          });
          setScreen('otp');
        }}
      />
    );
  }

  if (screen === 'sign-up') {
    return (
      <SignUpScreen
        onBack={() => setScreen('sign-in')}
        onSignIn={() => setScreen('sign-in')}
      />
    );
  }

  if (screen === 'otp' && otpData) {
    return (
      <OtpVerificationScreen
        maskedPhone={otpData.maskedPhone}
        fullPhone={otpData.fullPhone}
        onBack={() => setScreen('sign-in')}
        onChangePhone={() => setScreen('sign-in')}
      />
    );
  }

  if (screen === 'forgot-password') {
    return (
      <ForgotPasswordScreen
        onBack={() => setScreen('sign-in')}
        onSignIn={() => setScreen('sign-in')}
        onContinueToReset={() => setScreen('new-password')}
      />
    );
  }
  if (screen === 'new-password') {
    return (
      <ResetPasswordScreen
        onBack={() => setScreen('forgot-password')}
        onBackToSignIn={() => setScreen('sign-in')}
        onResetComplete={() => {
          setResetSuccess(true);
          setScreen('sign-in');
        }}
      />
    );
  }
  return (
    <View style={styles.container}>
      <OnboardingScreen
        onGetStarted={() => setScreen('sign-in')}
        onSignIn={() => setScreen('sign-in')}
      />
    </View>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
