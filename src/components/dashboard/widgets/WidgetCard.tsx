import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface WidgetCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  title?: string;
  action?: ReactNode;
}

export function WidgetCard({ children, className = '', delay = 0, title, action }: WidgetCardProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-2xl border p-5 md:p-6 ${className}`}
      style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      {(title || action) && (
        <div className="mb-5 flex items-center justify-between">
          {title && <h3 className="font-display text-sm font-bold uppercase tracking-wider text-subtle">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </motion.div>
  );
}
