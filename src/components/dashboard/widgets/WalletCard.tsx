import { motion } from 'framer-motion';
import { type LucideIcon, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import type { DemoWallet } from '@/lib/demo-data';

interface WalletCardProps {
  wallet: DemoWallet;
  active: boolean;
  onSelect: () => void;
  delay?: number;
}

const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  active: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)', label: 'Active' },
  backup: { bg: 'rgba(34,211,238,0.12)', color: '#22d3ee', label: 'Backup' },
  archived: { bg: 'rgba(100,116,139,0.1)', color: 'var(--text-subtle)', label: 'Archived' },
};

export function WalletCard({ wallet, active, onSelect, delay = 0 }: WalletCardProps) {
  const reduced = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const Icon = wallet.icon as LucideIcon;
  const ss = statusStyles[wallet.status];

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(wallet.address).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
        <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.1)' }}>
          <Icon className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
        </div>
        <span className="rounded-full px-2.5 py-0.5 text-2xs font-semibold" style={{ background: ss.bg, color: ss.color }}>
          {ss.label}
        </span>
      </div>

      <p className="mt-4 font-display text-base font-bold">{wallet.name}</p>
      <div className="mt-1 flex items-center gap-1.5">
        <span className="truncate font-mono text-xs text-subtle">{wallet.address}</span>
        <button onClick={handleCopy} aria-label="Copy address" className="shrink-0 text-subtle transition-colors hover:text-[var(--accent-bright)]">
          {copied ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="font-display text-lg font-bold">{wallet.balance}</p>
          <p className="text-2xs text-subtle">{wallet.network}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1">
            <div className="h-1.5 w-16 overflow-hidden rounded-full" style={{ background: 'var(--bg-muted)' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${wallet.securityScore}%`,
                  background: wallet.securityScore >= 80 ? 'var(--accent-bright)' : wallet.securityScore >= 60 ? 'var(--warning)' : 'var(--error)',
                }}
              />
            </div>
            <span className="text-2xs font-semibold" style={{ color: wallet.securityScore >= 80 ? 'var(--accent-bright)' : wallet.securityScore >= 60 ? 'var(--warning)' : 'var(--error)' }}>
              {wallet.securityScore}
            </span>
          </div>
          <p className="mt-0.5 text-2xs text-subtle">Security score</p>
        </div>
      </div>
    </motion.button>
  );
}
