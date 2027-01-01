import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { DEFAULT_COUNTRIES } from '../../../../components';
import { useAuth } from '../../../../context/AuthContext';
import type { AuthTab, CountryCode } from '../../../../types/auth';
import {
  formatMaskedPhone,
  validateEmail,
  validatePhone,
  validateSignInPassword,
} from '../../../../utils/validation';

interface UseSignInScreenParams {
  onOtpRequested: (payload: {
    countryCode: CountryCode;
    phoneNumber: string;
    maskedPhone: string;
  }) => void;
}

export function useSignInScreen({ onOtpRequested }: UseSignInScreenParams) {
  const { signInWithEmail } = useAuth();

  const [activeTab, setActiveTab] = useState<AuthTab>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState<CountryCode>(DEFAULT_COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState('');

  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [phoneError, setPhoneError] = useState<string | undefined>();

  const [isSubmitting, setSubmitting] = useState(false);
  const submitTimeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTabChange = (nextTab: AuthTab) => {
    setActiveTab(nextTab);
    setEmailError(undefined);
    setPasswordError(undefined);
    setPhoneError(undefined);
  };
  useEffect(() => {
    return () => {
      if (submitTimeRef.current) {
        clearTimeout(submitTimeRef.current);
      }
    };
  }, []);

  const handleEmailSignIn = () => {
    if (isSubmitting) {
      return;
    }
    const emailResult = validateEmail(email);
    const passwordResult = validateSignInPassword(password);

    setEmailError(emailResult.error);
    setPasswordError(passwordResult.error);

    if (!emailResult.valid || !passwordResult.valid) {
      return;
    }
    setSubmitting(true);
    submitTimeRef.current = setTimeout(() => {
      signInWithEmail(email);
    }, 600);
  };

  const handlePhoneContinue = () => {
    const phoneResult = validatePhone(phoneNumber);
    setPhoneError(phoneResult.error);

    if (!phoneResult.valid) {
      return;
    }

    onOtpRequested({
      countryCode: country,
      phoneNumber,
      maskedPhone: formatMaskedPhone(country.dialCode, phoneNumber),
    });
  };

  const handleSocialPress = (provider: 'Google' | 'Apple') => {
    Alert.alert(
      `${provider} Sign-In`,
      'Social authentication will be wired once a backend API is connected.',
    );
  };

  return {
    activeTab,
    email,
    setEmail: (value: string) => {
      setEmail(value);
      if (emailError) {
        setEmailError(undefined);
      }
    },
    password,
    setPassword: (value: string) => {
      setPassword(value);
      if (passwordError) {
        setPasswordError(undefined);
      }
    },
    country,
    setCountry,
    phoneNumber,
    setPhoneNumber: (value: string) => {
      setPhoneNumber(value);
      if (phoneError) {
        setPhoneError(undefined);
      }
    },
    emailError,
    passwordError,
    phoneError,
    handleTabChange,
    handleEmailSignIn,
    handlePhoneContinue,
    handleSocialPress,
    isSubmitting,
  };
}
