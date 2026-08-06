import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface VerificationCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
}

export function VerificationCard({ icon: Icon, title, description, children }: VerificationCardProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="flex flex-col">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center text-center"
      >
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
        >
          <Icon className="h-7 w-7" style={{ color: 'var(--accent-bright)' }} strokeWidth={2} />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      </motion.div>

      <div className="mt-8">{children}</div>
    </div>
  );
}
