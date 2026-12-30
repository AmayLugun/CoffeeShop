import { useState } from 'react';
import { validateEmail } from '../../../../utils/validation';

export function useForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);

  const handleSendResetLink = () => {
    const result = validateEmail(email);
    setError(result.error);

    if (!result.valid) {
      return;
    }
    setSentToEmail(email.trim().toLowerCase());
  };
  return {
    email,
    setEmail: (value: string) => {
      setEmail(value);
      if (error) {
        setError(undefined);
      }
    },
    error,
    sentToEmail,
    handleSendResetLink,
  };
}
