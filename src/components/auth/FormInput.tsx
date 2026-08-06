import { type InputHTMLAttributes, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, type LucideIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface FormInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  icon?: LucideIcon;
  error?: string;
  success?: boolean;
  hint?: string;
}

export function FormInput({
  label,
  icon: Icon,
  error,
  success,
  hint,
  type = 'text',
  value,
  onChange,
  onFocus,
  onBlur,
  ...rest
}: FormInputProps) {
  const [focused, setFocused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const hasValue = String(value ?? '').length > 0;
  const active = focused || hasValue;

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="relative"
        style={{
          borderRadius: '0.875rem',
        }}
      >
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 transition-colors"
            style={{ color: error ? 'var(--error)' : success ? 'var(--accent-bright)' : focused ? 'var(--accent-bright)' : 'var(--text-subtle)' }}
          />
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          aria-label={label}
          aria-invalid={!!error}
          className="peer w-full rounded-xl border bg-transparent px-4 pb-2 pt-6 text-sm outline-none transition-all duration-200"
          style={{
            borderColor: error ? 'var(--error)' : success ? 'var(--accent-bright)' : focused ? 'var(--accent-bright)' : 'var(--border-strong)',
            paddingLeft: Icon ? '2.875rem' : '1rem',
            color: 'var(--text)',
            boxShadow: focused && !error ? '0 0 0 3px rgba(16,185,129,0.12)' : 'none',
          }}
          placeholder=" "
          {...rest}
        />

        <label
          className="pointer-events-none absolute top-4 origin-left transition-all duration-200"
          style={{
            left: Icon ? '2.875rem' : '1rem',
            transform: active ? 'translateY(-11px) scale(0.8)' : 'translateY(0) scale(1)',
            color: error ? 'var(--error)' : active ? 'var(--accent-bright)' : 'var(--text-subtle)',
          }}
        >
          {label}
        </label>

        {/* Status icon */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <AnimatePresence mode="wait">
            {success && (
              <motion.div
                key="success"
                initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
              >
                <Check className="h-4.5 w-4.5" style={{ color: 'var(--accent-bright)' }} />
              </motion.div>
            )}
            {error && !success && (
              <motion.div
                key="error"
                initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
              >
                <AlertCircle className="h-4.5 w-4.5" style={{ color: 'var(--error)' }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {error ? (
          <motion.p
            key="error"
            initial={reduced ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-xs"
            style={{ color: 'var(--error)' }}
          >
            {error}
          </motion.p>
        ) : hint ? (
          <motion.p
            key="hint"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-subtle"
          >
            {hint}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
