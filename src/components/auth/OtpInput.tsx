import { useRef, useState, type KeyboardEvent, type ClipboardEvent } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface OtpInputProps {
  length?: number;
  value: string[];
  onChange: (value: string[]) => void;
  onComplete?: (value: string) => void;
}

export function OtpInput({ length = 6, value, onChange, onComplete }: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const handleChange = (index: number, char: string) => {
    const digit = char.replace(/\D/g, '').slice(-1);
    const next = [...value];
    next[index] = digit;
    onChange(next);

    if (digit && index < length - 1) {
      refs.current[index + 1]?.focus();
    }

    if (digit && index === length - 1) {
      const complete = next.every((c) => c.length === 1);
      if (complete) onComplete?.(next.join(''));
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    const next = Array.from({ length }, (_, i) => pasted[i] ?? '');
    onChange(next);
    const lastFilled = Math.min(pasted.length, length) - 1;
    refs.current[Math.min(lastFilled + 1, length - 1)]?.focus();
    if (pasted.length >= length) onComplete?.(pasted);
  };

  return (
    <div className="flex justify-between gap-2 sm:gap-3" role="group" aria-label="One-time password input">
      {Array.from({ length }).map((_, i) => {
        const isActive = focusedIndex === i;
        const isFilled = value[i]?.length === 1;

        return (
          <motion.input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[i] ?? ''}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={() => setFocusedIndex(i)}
            onBlur={() => setFocusedIndex(null)}
            aria-label={`Digit ${i + 1}`}
            className="h-14 w-full rounded-xl border bg-transparent text-center font-mono text-xl font-semibold outline-none transition-all duration-200"
            style={{
              borderColor: isActive ? 'var(--accent-bright)' : isFilled ? 'var(--border-strong)' : 'var(--border)',
              color: 'var(--text)',
              background: 'var(--bg-elevated)',
              boxShadow: isActive ? '0 0 0 3px rgba(16,185,129,0.12)' : 'none',
            }}
            animate={reduced ? undefined : isFilled ? { scale: [1, 1.08, 1] } : undefined}
            transition={{ duration: 0.25 }}
          />
        );
      })}
    </div>
  );
}
