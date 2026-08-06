import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Check, X, Clock, ArrowUpRight, ArrowDownLeft, Plus, Search } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { useVerificationRequests } from '@/hooks/useDatabase';

const statusConfig: Record<string, { bg: string; color: string; label: string; icon: typeof Check }> = {
  pending: { bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)', label: 'Pending', icon: Clock },
  approved: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)', label: 'Approved', icon: Check },
  denied: { bg: 'rgba(239,68,68,0.12)', color: 'var(--error)', label: 'Denied', icon: X },
};

export function VerificationPage() {
  const reduced = usePrefersReducedMotion();
  const { requests, loading, updateStatus, createRequest } = useVerificationRequests();
  const [filter, setFilter] = useState<'all' | 'incoming' | 'outgoing'>('all');
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [newRequester, setNewRequester] = useState('');
  const [newCredential, setNewCredential] = useState('');

  const handleCreate = async () => {
    if (!newRequester.trim() || !newCredential.trim()) return;
    await createRequest(newRequester, newCredential);
    setCreateOpen(false);
    setNewRequester('');
    setNewCredential('');
  };

  const filtered = requests.filter((r) => {
    const matchesFilter = filter === 'all' || r.direction === filter;
    const matchesSearch = !search.trim() || r.requester.toLowerCase().includes(search.toLowerCase()) || r.credential.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const approvedCount = requests.filter((r) => r.status === 'approved').length;
  const deniedCount = requests.filter((r) => r.status === 'denied').length;

  const stats = [
    { label: 'Pending', value: String(pendingCount), change: '0', trend: 'up' as const, icon: Clock },
    { label: 'Approved', value: String(approvedCount), change: '0', trend: 'up' as const, icon: Check },
    { label: 'Denied', value: String(deniedCount), change: '0', trend: 'down' as const, icon: X },
    { label: 'Total', value: String(requests.length), change: '0', trend: 'up' as const, icon: ShieldCheck },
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
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Verification Center</h1>
          <p className="mt-1 text-sm text-muted">Manage incoming and outgoing credential verification requests.</p>
        </div>
        <button onClick={() => setCreateOpen(true)} className="btn-primary !px-4 !py-2.5 text-sm">
          <Plus className="h-4 w-4" />
          New Request
        </button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <WidgetCard title="Verification Requests" delay={0.1}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by requester or credential..."
              className="w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            />
          </div>
          <div className="flex gap-1.5">
            {(['all', 'incoming', 'outgoing'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="rounded-lg px-3 py-2 text-xs font-medium capitalize transition-colors"
                style={{
                  background: filter === f ? 'rgba(16,185,129,0.1)' : 'transparent',
                  color: filter === f ? 'var(--accent-bright)' : 'var(--text-muted)',
                  border: `1px solid ${filter === f ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-20 rounded-xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={ShieldCheck}
            title="No verification requests"
            description="When third parties request verification of your credentials, or you request verification from others, they'll appear here."
            action={
              <button onClick={() => setCreateOpen(true)} className="btn-primary text-sm">
                <Plus className="h-4 w-4" />
                Create Request
              </button>
            }
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((req) => {
              const sc = statusConfig[req.status] ?? statusConfig.pending;
              const StatusIcon = sc.icon;
              const DirIcon = req.direction === 'incoming' ? ArrowDownLeft : ArrowUpRight;
              return (
                <div
                  key={req.id}
                  className="flex items-center gap-3 rounded-xl border p-4 transition-colors hover:border-strong"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                    <DirIcon className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{req.requester}</p>
                    <p className="text-xs text-subtle">{req.credential} · {new Date(req.created_at).toLocaleDateString()}</p>
                  </div>
                  <span className="shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-semibold" style={{ background: sc.bg, color: sc.color }}>
                    <span className="flex items-center gap-1">
                      <StatusIcon className="h-3 w-3" />
                      {sc.label}
                    </span>
                  </span>
                  {req.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateStatus(req.id, 'approved')}
                        className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                        style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(req.id, 'denied')}
                        className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                        style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)' }}
                      >
                        Deny
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </WidgetCard>

      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.6)' }} onClick={() => setCreateOpen(false)}>
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl border p-6"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold">New Verification Request</h3>
            <p className="mt-1 text-sm text-muted">Request verification of a credential from a third party.</p>
            <div className="mt-4 space-y-3">
              <div>
                <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Requester Name</label>
                <input
                  value={newRequester}
                  onChange={(e) => setNewRequester(e.target.value)}
                  placeholder="e.g. Acme Corp"
                  className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                />
              </div>
              <div>
                <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Credential</label>
                <input
                  value={newCredential}
                  onChange={(e) => setNewCredential(e.target.value)}
                  placeholder="e.g. Bachelor's Degree"
                  className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                />
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button onClick={() => setCreateOpen(false)} className="btn-secondary flex-1 text-sm">Cancel</button>
              <button onClick={handleCreate} className="btn-primary flex-1 text-sm">Send Request</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
