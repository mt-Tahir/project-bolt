import { type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface StatusCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
  tone?: 'success' | 'error' | 'warning' | 'info';
}

export function StatusCard({ icon: Icon, title, description, children, tone = 'info' }: StatusCardProps) {
  const reduced = usePrefersReducedMotion();

  const toneStyles = {
    success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)', ring: 'rgba(16,185,129,0.25)' },
    error: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)', ring: 'rgba(239,68,68,0.25)' },
    warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)', ring: 'rgba(245,158,11,0.25)' },
    info: { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee', ring: 'rgba(34,211,238,0.25)' },
  };

  const styles = toneStyles[tone];

  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={reduced ? false : { scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-16 w-16 items-center justify-center"
      >
        <span
          className="absolute inset-0 rounded-2xl"
          style={{ background: styles.bg, border: `1px solid ${styles.ring}` }}
        />
        <Icon className="relative h-8 w-8" style={{ color: styles.color }} strokeWidth={2} />
      </motion.div>

      <motion.h1
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-6 font-display text-2xl font-bold tracking-tight md:text-3xl"
      >
        {title}
      </motion.h1>

      <motion.p
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-3 max-w-sm text-sm leading-relaxed text-muted"
      >
        {description}
      </motion.p>

      <AnimatePresence>
        {children && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-8 w-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
