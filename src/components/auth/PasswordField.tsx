import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { FormInput } from './FormInput';
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator';
import { getPasswordStrength } from '@/auth/validation';

interface PasswordFieldProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  showStrength?: boolean;
  placeholder?: string;
  autoComplete?: string;
}

export function PasswordField({
  label = 'Password',
  value,
  onChange,
  error,
  showStrength = false,
  placeholder,
  autoComplete,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const strength = showStrength ? getPasswordStrength(value) : null;

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <FormInput
          label={label}
          type={visible ? 'text' : 'password'}
          icon={Lock}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          error={error}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-subtle transition-colors hover:text-[var(--text)]"
          style={{ color: 'var(--text-subtle)' }}
          tabIndex={-1}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {showStrength && strength && value.length > 0 && (
        <PasswordStrengthIndicator strength={strength} />
      )}
    </div>
  );
}
