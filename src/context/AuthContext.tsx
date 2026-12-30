import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { UserProfile, UserRole } from '../types/auth';
import { resolveDevRoleFromEmail } from '../utils/validation';

interface SignUpInput {
  fullName: string;
  email: string;
  phone: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  signInWithEmail: (email: string) => void;
  signUp: (input: SignUpInput) => void;
  signInWithOtp: (phone: string) => void;
  switchRole: (role: UserRole) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserProfile | null>(null);

  const signInWithEmail = useCallback((email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const role = resolveDevRoleFromEmail(cleanEmail);
    const displayName = cleanEmail.split('@')[0] || 'Coffee Lover';

    setUser({
      id: 'dev-user-email',
      fullName: displayName,
      email: cleanEmail,
      role,
      authMethod: 'email',
    });
  }, []);

  const signUp = useCallback((input: SignUpInput) => {
    setUser({
      id: 'dev-user-signup',
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
      role: 'customer',
      authMethod: 'email',
    });
  }, []);

  const signInWithOtp = useCallback((phone: string) => {
    setUser({
      id: 'dev-user-otp',
      fullName: 'Coffee Lover',
      phone: phone.trim(),
      role: 'customer',
      authMethod: 'phone',
    });
  }, []);

  /** Dev-only helper to test Customer / Barista / Admin stacks without an API. */
  const switchRole = useCallback((role: UserRole) => {
    setUser(prev => (prev ? { ...prev, role } : null));
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      signInWithEmail,
      signUp,
      signInWithOtp,
      switchRole,
      signOut,
    }),
    [user, signInWithEmail, signUp, signInWithOtp, switchRole, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
