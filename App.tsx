/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  Alert,
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OnboardingScreen } from './src/features/auth/screens/Onboarding/OnboardingScreen';
import { ThemeProvider } from './src/theme';
import { useState } from 'react';
import { SignInScreen } from './src/features/auth/screens/SignIn/SignInScreen';
import { AuthProvider } from './src/context/AuthContext';
import { SignUpScreen } from './src/features/auth/screens/SignUp/SignUpScreen';

function AppContent() {
  const [screen, setScreen] = useState<'onboarding' | 'sign-in' | 'sign-up'>(
    'onboarding',
  );
  const handleGetStarted = () => {};
  const handleSignIn = () => {};

  if (screen == 'sign-in') {
    return (
      <SignInScreen
        onBack={() => setScreen('onboarding')}
        onForgotPassword={() => Alert.alert('Next', 'Forgot Password screen')}
        onSignUp={() => setScreen('sign-up')}
        onOpenPhoneSignIn={() => Alert.alert('Next', 'Phone Sign In screen')}
        onOtpRequested={maskedPhone =>
          Alert.alert('Otp Sent', `Code sent to ${maskedPhone}`)
        }
      />
    );
  }

  if (screen === 'sign-up') {
    return (
      <SignUpScreen
        onBack={() => setScreen('onboarding')}
        onSignIn={() => setScreen('sign-in')}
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
