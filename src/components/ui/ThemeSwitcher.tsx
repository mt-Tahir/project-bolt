import { Moon, Sun } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface ThemeSwitcherProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export function ThemeSwitcher({ theme, onToggle }: ThemeSwitcherProps) {
  const reduced = usePrefersReducedMotion();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-default transition-colors hover:border-strong"
      style={{ borderColor: 'var(--border)' }}
    >
      <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-300"
        style={{
          opacity: isDark ? 1 : 0,
          transform: reduced ? undefined : isDark ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0)',
        }}
      >
        <Moon className="h-4.5 w-4.5 text-accent-bright" style={{ color: 'var(--accent-bright)' }} />
      </span>
      <span
        className="absolute inset-0 flex items-center justify-center transition-all duration-300"
        style={{
          opacity: isDark ? 0 : 1,
          transform: reduced ? undefined : isDark ? 'rotate(90deg) scale(0)' : 'rotate(0deg) scale(1)',
        }}
      >
        <Sun className="h-4.5 w-4.5 text-amber-500" />
      </span>
    </button>
  );
}
