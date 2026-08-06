import { motion } from 'framer-motion';
import { type LucideIcon, Calendar, ShieldCheck, AlertTriangle, Clock, XCircle } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { DemoCredential } from '@/lib/demo-data';

interface CredentialCardProps {
  credential: DemoCredential;
  active: boolean;
  onSelect: () => void;
  delay?: number;
}

const statusConfig: Record<string, { bg: string; color: string; label: string; icon: LucideIcon }> = {
  verified: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)', label: 'Verified', icon: ShieldCheck },
  pending: { bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)', label: 'Pending', icon: Clock },
  expired: { bg: 'rgba(100,116,139,0.1)', color: 'var(--text-subtle)', label: 'Expired', icon: AlertTriangle },
  revoked: { bg: 'rgba(239,68,68,0.12)', color: 'var(--error)', label: 'Revoked', icon: XCircle },
};

export function CredentialCard({ credential, active, onSelect, delay = 0 }: CredentialCardProps) {
  const reduced = usePrefersReducedMotion();
  const Icon = credential.icon as LucideIcon;
  const sc = statusConfig[credential.status];
  const StatusIcon = sc.icon;

  return (
    <motion.button
      onClick={onSelect}
      initial={reduced ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200"
      style={{
        borderColor: active ? 'var(--accent-bright)' : 'var(--border)',
        background: active ? 'rgba(16,185,129,0.04)' : 'var(--bg-elevated)',
        boxShadow: active ? '0 0 0 1px var(--accent-bright)' : 'none',
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: sc.bg }}>
          <Icon className="h-5 w-5" style={{ color: sc.color }} />
        </div>
        <span className="flex items-center gap-1 rounded-full px-2.5 py-0.5 text-2xs font-semibold" style={{ background: sc.bg, color: sc.color }}>
          <StatusIcon className="h-3 w-3" />
          {sc.label}
        </span>
      </div>

      <p className="mt-4 font-display text-base font-bold leading-snug">{credential.name}</p>
      <p className="mt-1 text-xs text-subtle">{credential.issuer}</p>

      <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-subtle" />
          <span className="text-2xs text-subtle">Issued {credential.issued}</span>
        </div>
        <span className="text-2xs font-semibold" style={{ color: 'var(--text-muted)' }}>{credential.type}</span>
      </div>
    </motion.button>
  );
}
