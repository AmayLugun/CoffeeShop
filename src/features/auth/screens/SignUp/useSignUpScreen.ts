import { useAuth } from '../../../../context/AuthContext';
import { useState } from 'react';
import {
  validateEmail,
  validateFullName,
  validateNewPassword,
  validatePhone,
} from '../../../../utils/validation';
import { Alert } from 'react-native';

export function useSignUpScreen() {
  const { signUp } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agreedToTerms, setAgreeToTerms] = useState(false);

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
    password?: string;
    terms?: string;
  }>({});

  const clearError = (field: keyof typeof errors) => {
    setErrors(prev => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const handleCreateAccount = () => {
    const nameResult = validateFullName(fullName);
    const emailResult = validateEmail(email);
    const phoneResult = validatePhone(phone);
    const passwordResult = validateNewPassword(password);
    const termsError = agreedToTerms
      ? undefined
      : 'Please agree to the Terms of Service and Privacy Policy';

    setErrors({
      fullName: nameResult.error,
      email: emailResult.error,
      phone: phoneResult.error,
      password: passwordResult.error,
      terms: termsError,
    });

    if (
      !nameResult.valid ||
      !emailResult.valid ||
      !phoneResult.valid ||
      !passwordResult.valid ||
      !termsError
    ) {
      return;
    }

    signUp({ fullName, email, phone });
  };

  const handleSocialPress = (provider: 'Google' | 'Apple') => {
    Alert.alert(
      `${provider} Sign-Up`,
      'Social authentication will be wired once a backend API is connected.',
    );
  };

  return {
    fullName,
    setFullName: (value: string) => {
      setFullName(value);
      clearError('fullName');
    },
    email,
    setEmail: (value: string) => {
      setEmail(value);
      clearError('email');
    },
    phone,
    setPhone: (value: string) => {
      setPhone(value);
      clearError('phone');
    },
    password,
    setPassword: (value: string) => {
      setPassword(value);
      clearError('password');
    },
    agreedToTerms,
    toggleTerms: () => {
      setAgreeToTerms(prev => !prev);
      clearError('terms');
    },
    errors,
    handleCreateAccount,
    handleSocialPress,
  };
}
