import { useState } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import { useCountdown } from '../../../../hooks/useCountdown';
import { validateOtp } from '../../../../utils/validation';

const RESEND_SECONDS = 45;

export function useOtpVerificationScreen(fullPhone: string) {
  const { signInWithOtp } = useAuth();
  const countdown = useCountdown(RESEND_SECONDS);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [resendNotice, setResendNotce] = useState(false);

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    if (error) {
      setError(undefined);
    }
  };

  const handleVerify = () => {
    const result = validateOtp(code, 4);
    if (!result.valid) {
      setError(result.error);
      setShakeTrigger(prev => prev + 1);
      return;
    }
    signInWithOtp(fullPhone);
  };
  const handleResend = () => {
    if (!countdown.isFinished) {
      return;
    }
    countdown.restart();
    setResendNotce(true);
    setCode('');
    setError(undefined);
  };
  return {
    code,
    error,
    shakeTrigger,
    resendNotice,
    formattedCountdown: countdown.formatted,
    canResend: countdown.isFinished,
    handleCodeChange,
    handleVerify,
    handleResend,
  };
}
