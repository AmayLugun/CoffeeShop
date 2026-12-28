import type { PasswordRule, UserRole, ValidationResult } from '../types/auth';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NUMBER_OR_SYMBOL_REGEX = /[0-9]|[^A-Za-z0-9]/;

export function validateFullName(value: string): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'Full name is required' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'Enter at least 2 characters' };
  }
  return { valid: true };
}

export function validateEmail(value: string): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: 'Email address is required' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address' };
  }
  return { valid: true };
}

export function validatePhone(value: string): ValidationResult {
  const digits = value.replace(/[^0-9]/g, '');
  if (!digits) {
    return { valid: false, error: 'Phone number is required' };
  }
  if (digits.length < 7 || digits.length > 15) {
    return { valid: false, error: 'Enter a valid phone number' };
  }
  return { valid: true };
}

export function validateSignInPassword(value: string): ValidationResult {
  if (!value.trim()) {
    return { valid: false, error: 'Password is required' };
  }
  return { valid: true };
}

export function getPasswordRules(password: string): PasswordRule[] {
  return [
    {
      id: 'length',
      label: 'At least 8 characters',
      passed: password.length >= 8,
    },
    {
      id: 'numberOrSymbol',
      label: 'Includes a number or symbol',
      passed: NUMBER_OR_SYMBOL_REGEX.test(password),
    },
  ];
}

export function validateNewPassword(value: string): ValidationResult {
  if (!value.trim()) {
    return { valid: false, error: 'Password is required' };
  }
  const failedRule = getPasswordRules(value).find(rule => !rule.passed);
  if (failedRule) {
    return { valid: false, error: failedRule.label };
  }
  return { valid: true };
}

export function validateConfirmPassword(
  password: string,
  confirm: string,
): ValidationResult {
  if (!confirm.trim()) {
    return { valid: false, error: 'Please confirm your password' };
  }
  if (password !== confirm) {
    return { valid: false, error: 'Passwords do not match' };
  }
  return { valid: true };
}

export function validateOtp(code: string, length = 4): ValidationResult {
  const digits = code.replace(/[^0-9]/g, '');
  if (digits.length !== length) {
    return { valid: false, error: `Please enter all ${length} digits` };
  }
  return { valid: true };
}

export function formatMaskedPhone(
  dialCode: string,
  phoneNumber: string,
): string {
  const dialDigits = dialCode.replace(/[^0-9]/g, '');
  let digits = phoneNumber.replace(/[^0-9]/g, '');

  if (
    dialDigits &&
    digits.startsWith(dialDigits) &&
    digits.length > dialDigits.length + 6
  ) {
    digits = digits.slice(dialDigits.length);
  }

  const lastFour = digits.slice(-4);
  if (digits.length >= 10) {
    return `${dialCode} (${digits.slice(0, 3)}) •••-${lastFour}`;
  }
  return `${dialCode} •••-${lastFour}`;
}

/** Dev-only role helper for the no-API phase. Replace with API role claim later. */
export function resolveDevRoleFromEmail(email: string): UserRole {
  const normalized = email.trim().toLowerCase();
  if (normalized === 'barista@javagem.app') {
    return 'barista';
  }
  if (normalized === 'admin@javagem.app') {
    return 'admin';
  }
  return 'customer';
}
