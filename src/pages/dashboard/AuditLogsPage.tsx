import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ScrollText, Search, Download, Filter, Activity } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { useAuditLogs } from '@/hooks/useDatabase';

const ACTION_FILTERS = [
  { id: 'all', label: 'All Actions' },
  { id: 'login', label: 'Login' },
  { id: 'credential', label: 'Credentials' },
  { id: 'identity', label: 'Identities' },
  { id: 'key', label: 'API Keys' },
  { id: 'wallet', label: 'Wallets' },
];

const statusStyles: Record<string, { bg: string; color: string }> = {
  success: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' },
  warning: { bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)' },
  error: { bg: 'rgba(239,68,68,0.12)', color: 'var(--error)' },
};

export function AuditLogsPage() {
  const reduced = usePrefersReducedMotion();
  const { logs, loading } = useAuditLogs();
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [page, setPage] = useState(0);
  const pageSize = 10;

  const filtered = useMemo(() => {
    return logs.filter((log) => {
      const matchesSearch = !search.trim() ||
        log.action.toLowerCase().includes(search.toLowerCase()) ||
        log.actor.toLowerCase().includes(search.toLowerCase()) ||
        log.resource.toLowerCase().includes(search.toLowerCase());
      const matchesAction = actionFilter === 'all' || log.action.toLowerCase().includes(actionFilter);
      return matchesSearch && matchesAction;
    });
  }, [logs, search, actionFilter]);

  const paginated = filtered.slice(page * pageSize, (page + 1) * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  const exportCsv = () => {
    const headers = ['Timestamp', 'Actor', 'Action', 'Resource', 'IP Address', 'Status'];
    const rows = filtered.map((l) => [l.created_at, l.actor, l.action, l.resource, l.ip_address, l.status]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'audit-logs.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const successCount = logs.filter((l) => l.status === 'success').length;
  const warningCount = logs.filter((l) => l.status === 'warning').length;
  const errorCount = logs.filter((l) => l.status === 'error').length;

  const stats = [
    { label: 'Total Events', value: String(logs.length), change: '0', trend: 'up' as const, icon: ScrollText },
    { label: 'Successful', value: String(successCount), change: '0', trend: 'up' as const, icon: Activity },
    { label: 'Warnings', value: String(warningCount), change: '0', trend: 'up' as const, icon: Filter },
    { label: 'Errors', value: String(errorCount), change: '0', trend: 'down' as const, icon: Filter },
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
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Audit Logs</h1>
          <p className="mt-1 text-sm text-muted">Immutable record of all account activity and security events.</p>
        </div>
        <button onClick={exportCsv} className="btn-secondary !px-4 !py-2.5 text-sm" disabled={filtered.length === 0}>
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <WidgetCard title="Event Log" delay={0.1}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              placeholder="Search by action, actor, or resource..."
              className="w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto">
            {ACTION_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => { setActionFilter(f.id); setPage(0); }}
                className="shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-colors"
                style={{
                  background: actionFilter === f.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                  color: actionFilter === f.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                  border: `1px solid ${actionFilter === f.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-12 rounded-lg animate-pulse" style={{ background: 'var(--bg-muted)' }} />
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <EmptyState
            variant="table"
            icon={ScrollText}
            title="No audit logs"
            description="When you perform actions like creating credentials or rotating keys, they'll be recorded here."
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
                    <th className="pb-3 pr-4 text-left text-2xs font-semibold uppercase tracking-wider text-subtle">Timestamp</th>
                    <th className="pb-3 pr-4 text-left text-2xs font-semibold uppercase tracking-wider text-subtle">Actor</th>
                    <th className="pb-3 pr-4 text-left text-2xs font-semibold uppercase tracking-wider text-subtle">Action</th>
                    <th className="pb-3 pr-4 text-left text-2xs font-semibold uppercase tracking-wider text-subtle">Resource</th>
                    <th className="pb-3 pr-4 text-left text-2xs font-semibold uppercase tracking-wider text-subtle">IP Address</th>
                    <th className="pb-3 text-left text-2xs font-semibold uppercase tracking-wider text-subtle">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((log) => {
                    const sc = statusStyles[log.status] ?? statusStyles.success;
                    return (
                      <tr key={log.id} className="border-b transition-colors hover:bg-[var(--bg-muted)]" style={{ borderColor: 'var(--border)' }}>
                        <td className="py-3 pr-4 text-xs text-subtle whitespace-nowrap">{new Date(log.created_at).toLocaleString()}</td>
                        <td className="py-3 pr-4 text-xs font-medium whitespace-nowrap">{log.actor || 'System'}</td>
                        <td className="py-3 pr-4 text-xs font-medium">{log.action}</td>
                        <td className="py-3 pr-4 text-xs text-subtle">{log.resource || '—'}</td>
                        <td className="py-3 pr-4 text-xs font-mono text-subtle">{log.ip_address || '—'}</td>
                        <td className="py-3">
                          <span className="rounded-full px-2.5 py-0.5 text-2xs font-semibold capitalize" style={{ background: sc.bg, color: sc.color }}>
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-subtle">
                  Page {page + 1} of {totalPages} · {filtered.length} events
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={page === 0}
                    className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                    disabled={page >= totalPages - 1}
                    className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50"
                    style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </WidgetCard>
    </div>
  );
}
