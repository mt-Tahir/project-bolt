import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface AuthBannerProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  tone?: 'info' | 'warning' | 'error' | 'success';
  children?: ReactNode;
}

export function AuthBanner({ icon: Icon, title, description, tone = 'info', children }: AuthBannerProps) {
  const reduced = usePrefersReducedMotion();

  const toneStyles = {
    info: { bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.2)', color: '#22d3ee' },
    warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', color: 'var(--warning)' },
    error: { bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)', color: 'var(--error)' },
    success: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', color: 'var(--accent-bright)' },
  };

  const styles = toneStyles[tone];

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-start gap-3 rounded-xl p-4"
      style={{ background: styles.bg, border: `1px solid ${styles.border}` }}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: styles.color }} />
      <div className="flex-1">
        <p className="text-sm font-semibold">{title}</p>
        {description && <p className="mt-0.5 text-xs leading-relaxed text-muted">{description}</p>}
        {children}
      </div>
    </motion.div>
  );
}
