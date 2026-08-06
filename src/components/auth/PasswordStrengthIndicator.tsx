import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { type PasswordStrength } from '@/auth/validation';

interface PasswordStrengthIndicatorProps {
  strength: PasswordStrength;
}

export function PasswordStrengthIndicator({ strength }: PasswordStrengthIndicatorProps) {
  const reduced = usePrefersReducedMotion();
  const segments = [0, 1, 2, 3];

  return (
    <div className="flex flex-col gap-2">
      {/* Strength bar */}
      <div className="flex items-center gap-1.5">
        {segments.map((seg) => {
          const active = strength.score > seg;
          return (
            <motion.div
              key={seg}
              className="h-1.5 flex-1 overflow-hidden rounded-full"
              style={{ background: 'var(--bg-muted)' }}
              initial={false}
              animate={reduced ? undefined : { scaleX: active ? 1 : 0.3 }}
              transition={{ duration: 0.3, delay: seg * 0.05 }}
            >
              <div
                className="h-full rounded-full transition-colors"
                style={{
                  background: active ? strength.color : 'transparent',
                  width: '100%',
                }}
              />
            </motion.div>
          );
        })}
        <span className="ml-1 text-xs font-medium" style={{ color: strength.color }}>
          {strength.label}
        </span>
      </div>

      {/* Requirements checklist */}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
        {strength.checks.map((check) => (
          <li key={check.label} className="flex items-center gap-1.5 text-xs">
            {check.passed ? (
              <Check className="h-3 w-3 shrink-0" style={{ color: 'var(--accent-bright)' }} />
            ) : (
              <X className="h-3 w-3 shrink-0 text-subtle" />
            )}
            <span style={{ color: check.passed ? 'var(--text-muted)' : 'var(--text-subtle)' }}>
              {check.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
