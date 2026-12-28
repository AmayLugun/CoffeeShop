import { useState } from 'react';

export interface CountryOption {
  code: string;
  dialCode: string;
  label: string;
  flag: string;
}

export const DEFAULT_COUNTRIES: CountryOption[] = [
  { code: 'US', dialCode: '+1', label: 'United States', flag: '🇺🇸' },
  { code: 'UK', dialCode: '+44', label: 'United Kingdom', flag: '🇬🇧' },
  { code: 'ID', dialCode: '+62', label: 'Indonesia', flag: '🇮🇩' },
  { code: 'AU', dialCode: '+61', label: 'Australia', flag: '🇦🇺' },
  { code: 'IN', dialCode: '+91', label: 'India', flag: '🇮🇳' },
];

export function useCountryCodePicker(
  onChange: (country: CountryOption) => void,
) {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const handleSelect = (country: CountryOption) => {
    onChange(country);
    setIsOpen(false);
  };

  return { isOpen, open, close, handleSelect };
}
