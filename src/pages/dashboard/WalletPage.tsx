import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Download, ArrowDownLeft as ArrowDown, KeyRound, ShieldCheck, Activity, Wallet as WalletIcon, Copy as CopyIcon, Check as CheckIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { WalletCard } from '@/components/dashboard/widgets/WalletCard';
import { WalletSettingsCard } from '@/components/dashboard/widgets/WalletSettingsCard';
import { CreateWalletModal } from '@/components/dashboard/widgets/CreateWalletModal';
import { ImportWalletModal } from '@/components/dashboard/widgets/ImportWalletModal';
import { ExportWalletModal } from '@/components/dashboard/widgets/ExportWalletModal';
import { RecoveryPhraseModal } from '@/components/dashboard/widgets/RecoveryPhraseModal';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { WidgetSkeleton } from '@/components/dashboard/states/Skeletons';
import { useWallets, useActivities, type MappedWallet } from '@/hooks/useDatabase';
import { DEMO_WALLET_SETTINGS } from '@/lib/demo-data';

export function WalletPage() {
  const reduced = usePrefersReducedMotion();
  const { wallets, loading, createWallet } = useWallets();
  const { activities } = useActivities();
  const [selectedWallet, setSelectedWallet] = useState<MappedWallet | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentWallet = selectedWallet ?? wallets[0] ?? null;

  const handleCopyAddress = () => {
    if (!currentWallet) return;
    navigator.clipboard?.writeText(currentWallet.address).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const walletStats = [
    { label: 'Total Wallets', value: String(wallets.length), change: '+1', trend: 'up' as const, icon: WalletIcon },
    { label: 'Total Balance', value: wallets.reduce((sum, w) => sum + parseInt(w.balance) || 0, 0) + ' DID', change: '+12%', trend: 'up' as const, icon: KeyRound },
    { label: 'Active Wallets', value: String(wallets.filter((w) => w.status === 'active').length), change: '0', trend: 'up' as const, icon: ShieldCheck },
    { label: 'Transactions (30d)', value: '142', change: '+8%', trend: 'up' as const, icon: Activity },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Wallet Management</h1>
          <p className="mt-1 text-sm text-muted">Create, import, and manage your decentralized identity wallets.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setImportOpen(true)} className="btn-secondary !px-4 !py-2.5 text-sm">
            <ArrowDown className="h-4 w-4" />
            Import
          </button>
          <button onClick={() => setCreateOpen(true)} className="btn-primary !px-4 !py-2.5 text-sm">
            <Plus className="h-4 w-4" />
            Create Wallet
          </button>
        </div>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <WidgetSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {walletStats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} delay={i * 0.06} />
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WidgetCard title="My Wallets" delay={0.1}>
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
                ))}
              </div>
            ) : wallets.length === 0 ? (
              <EmptyState
                icon={WalletIcon}
                title="No wallets yet"
                description="Create your first wallet to start managing your decentralized identity."
                action={
                  <button onClick={() => setCreateOpen(true)} className="btn-primary text-sm">
                    <Plus className="h-4 w-4" />
                    Create Wallet
                  </button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {wallets.map((wallet, i) => (
                  <WalletCard
                    key={wallet.id}
                    wallet={wallet}
                    active={currentWallet?.id === wallet.id}
                    onSelect={() => setSelectedWallet(wallet)}
                    delay={i * 0.05}
                  />
                ))}
                <button
                  onClick={() => setCreateOpen(true)}
                  className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-5 text-center transition-colors hover:border-strong"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                    <Plus className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
                  </div>
                  <p className="text-sm font-semibold">Add Wallet</p>
                  <p className="text-xs text-subtle">Create or import a new wallet</p>
                </button>
              </div>
            )}
          </WidgetCard>
        </div>

        <WidgetCard delay={0.15} title="Wallet Details">
          {currentWallet ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(34,211,238,0.1))' }}>
                  <currentWallet.icon className="h-6 w-6" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <div>
                  <p className="font-display text-base font-bold">{currentWallet.name}</p>
                  <p className="text-xs text-subtle">{currentWallet.network}</p>
                </div>
              </div>

              <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Wallet Address</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <code className="flex-1 truncate font-mono text-xs">{currentWallet.address}</code>
                  <button onClick={handleCopyAddress} aria-label="Copy address" className="shrink-0 text-subtle transition-colors hover:text-[var(--accent-bright)]">
                    {copied ? <CheckIcon className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} /> : <CopyIcon className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                  <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Balance</p>
                  <p className="mt-1 font-display text-lg font-bold">{currentWallet.balance}</p>
                </div>
                <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                  <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Type</p>
                  <p className="mt-1 font-display text-lg font-bold capitalize">{currentWallet.type}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setExportOpen(true)} className="btn-secondary !py-2 justify-center text-sm">
                  <Download className="h-4 w-4" />
                  Export
                </button>
                <button onClick={() => setRecoveryOpen(true)} className="btn-secondary !py-2 justify-center text-sm">
                  <KeyRound className="h-4 w-4" />
                  Recovery
                </button>
              </div>
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-subtle">Select a wallet to view details</p>
          )}
        </WidgetCard>
      </div>

      <WidgetCard title="Wallet Activity" delay={0.1}>
        {activities.length === 0 ? (
          <p className="py-8 text-center text-sm text-subtle">No recent activity</p>
        ) : (
          <div className="space-y-1">
            {activities.slice(0, 6).map((activity, i) => {
              const styles = { success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' }, info: { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee' }, warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)' }, error: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)' } }[activity.tone];
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="relative flex gap-3 pb-4 last:pb-0">
                  {i < activities.length - 1 && (
                    <div className="absolute left-[18px] top-9 h-full w-px" style={{ background: 'var(--border)' }} />
                  )}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: styles.bg }}>
                    <Icon className="h-4 w-4" style={{ color: styles.color }} />
                  </div>
                  <div className="flex-1 pt-0.5">
                    <p className="text-sm font-semibold">{activity.action}</p>
                    <p className="mt-0.5 text-xs text-subtle">{activity.detail}</p>
                    <p className="mt-1 text-2xs text-subtle">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </WidgetCard>

      <WalletSettingsCard settings={DEMO_WALLET_SETTINGS} delay={0.1} />

      <CreateWalletModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <ImportWalletModal open={importOpen} onClose={() => setImportOpen(false)} />
      <ExportWalletModal open={exportOpen} onClose={() => setExportOpen(false)} walletName={currentWallet?.name ?? 'Wallet'} />
      <RecoveryPhraseModal open={recoveryOpen} onClose={() => setRecoveryOpen(false)} />
    </div>
  );
}
