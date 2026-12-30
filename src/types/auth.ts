import type { CountryOption } from '../components';

export type CountryCode = CountryOption;
export type UserRole = 'customer' | 'barista' | 'admin';
export type AuthMethod = 'email' | 'phone';
export type AuthTab = 'email' | 'phone';

export interface UserProfile {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  role: UserRole;
  authMethod: AuthMethod;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface PasswordRule {
  id: string;
  label: string;
  passed: boolean;
}
