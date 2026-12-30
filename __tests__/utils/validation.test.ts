import {
  formatMaskedPhone,
  getPasswordRules,
  resolveDevRoleFromEmail,
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validateNewPassword,
  validateOtp,
  validatePhone,
  validateSignInPassword,
} from '../../src/utils/validation';

describe('validation helpers', () => {
  it('validates full name and rejects whitespace-only input', () => {
    expect(validateFullName('   ').valid).toBe(false);
    expect(validateFullName('A').valid).toBe(false);
    expect(validateFullName('Claire Bennett').valid).toBe(true);
  });

  it('trims and validates email addresses', () => {
    expect(validateEmail('  Claire@Example.com ').valid).toBe(true);
    expect(validateEmail('bad-email').valid).toBe(false);
    expect(validateEmail('').valid).toBe(false);
  });

  it('validates phone numbers by digit count', () => {
    expect(validatePhone('(555) 234-5678').valid).toBe(true);
    expect(validatePhone('12345').valid).toBe(false);
    expect(validatePhone('').valid).toBe(false);
  });

  it('rejects whitespace-only sign-in password', () => {
    expect(validateSignInPassword('   ').valid).toBe(false);
    expect(validateSignInPassword('x').valid).toBe(true);
  });

  it('evaluates password strength rules independently', () => {
    expect(getPasswordRules('abcdefgh').map(r => r.passed)).toEqual([
      true,
      false,
    ]);
    expect(getPasswordRules('abc1234').map(r => r.passed)).toEqual([
      false,
      true,
    ]);
    expect(getPasswordRules('coffee!9').map(r => r.passed)).toEqual([
      true,
      true,
    ]);
    expect(validateNewPassword('coffee!9').valid).toBe(true);
    expect(validateNewPassword('abcdefgh').valid).toBe(false);
  });

  it('checks confirm password matches', () => {
    expect(validateConfirmPassword('coffee!9', 'coffee!8').valid).toBe(false);
    expect(validateConfirmPassword('coffee!9', 'coffee!9').valid).toBe(true);
  });

  it('validates 4-digit OTP codes', () => {
    expect(validateOtp('12').valid).toBe(false);
    expect(validateOtp('1234').valid).toBe(true);
  });

  it('masks phone numbers safely without duplicating dial codes', () => {
    expect(formatMaskedPhone('+1', '(555) 234-5678')).toBe(
      '+1 (555) •••-5678',
    );
    expect(formatMaskedPhone('+1', '5551234')).toBe('+1 •••-1234');
    expect(formatMaskedPhone('+44', '+44 7700 900123')).toBe(
      '+44 (770) •••-0123',
    );
  });

  it('resolves dev roles from normalized email', () => {
    expect(resolveDevRoleFromEmail('  ADMIN@JavaGem.app ')).toBe('admin');
    expect(resolveDevRoleFromEmail('barista@javagem.app')).toBe('barista');
    expect(resolveDevRoleFromEmail('claire@example.com')).toBe('customer');
  });
});
