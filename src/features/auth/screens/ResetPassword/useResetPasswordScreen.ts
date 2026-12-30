import { useState } from 'react';
import {
  getPasswordRules,
  validateConfirmPassword,
  validateNewPassword,
} from '../../../../utils/validation';

export function useResetPasswordScreen(onResetComplete: () => void) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newPasswordError, setNewPasswordError] = useState<
    string | undefined
  >();
  const [confirmError, setConfirmError] = useState<string | undefined>();

  const rules = getPasswordRules(newPassword);

  const handleReset = () => {
    const newResult = validateNewPassword(newPassword);
    const confirmResult = validateConfirmPassword(newPassword, confirmPassword);

    setNewPasswordError(newResult.error);
    setConfirmError(confirmResult.error);

    if (!newResult.valid || !confirmResult.valid) {
      return;
    }

    onResetComplete();
  };

  return {
    newPassword,
    setNewPassword: (value: string) => {
      setNewPassword(value);
      if (newPasswordError) {
        setNewPasswordError(undefined);
      }
    },
    confirmPassword,
    setConfirmPassword: (value: string) => {
      setConfirmPassword(value);
      if (confirmError) {
        setConfirmError(undefined);
      }
    },
    newPasswordError,
    confirmError,
    rules,
    handleReset,
  };
}
