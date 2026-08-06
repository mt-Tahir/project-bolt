import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface FormWrapperProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function FormWrapper({ title, subtitle, children, footer }: FormWrapperProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="flex flex-col">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>}
      </motion.div>

      {children}

      {footer && (
        <div className="mt-6 text-center text-sm text-muted">{footer}</div>
      )}
    </div>
  );
}
