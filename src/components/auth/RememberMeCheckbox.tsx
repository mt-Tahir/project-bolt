import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface RememberMeCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function RememberMeCheckbox({
  checked,
  onChange,
  label = 'Remember me on this device',
}: RememberMeCheckboxProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <label className="flex cursor-pointer select-none items-center gap-2.5">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className="relative flex h-5 w-5 items-center justify-center rounded-md border transition-colors"
        style={{
          background: checked ? 'var(--accent-bright)' : 'transparent',
          borderColor: checked ? 'var(--accent-bright)' : 'var(--border-strong)',
        }}
      >
        <motion.svg
          initial={reduced ? false : { scale: 0, opacity: 0 }}
          animate={checked ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="h-3 w-3"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path d="M2.5 6.5L5 9L9.5 3.5" stroke="#04130d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>
      <span className="text-sm text-muted">{label}</span>
    </label>
  );
}
