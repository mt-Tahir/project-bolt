import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileBadge, ShieldCheck, Fingerprint, Activity, Calendar, Download } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { useCredentials, useActivities, TONE_STYLES } from '@/hooks/useDatabase';
import { DEMO_CHART_DATA } from '@/lib/demo-data';

const RANGES = [
  { id: '7d', label: '7 Days' },
  { id: '30d', label: '30 Days' },
  { id: '90d', label: '90 Days' },
  { id: 'all', label: 'All Time' },
];

export function AnalyticsPage() {
  const reduced = usePrefersReducedMotion();
  const { credentials } = useCredentials();
  const { activities } = useActivities();
  const [range, setRange] = useState('30d');

  const byType = credentials.reduce<Record<string, number>>((acc, c) => {
    acc[c.type] = (acc[c.type] ?? 0) + 1;
    return acc;
  }, {});
  const byStatus = credentials.reduce<Record<string, number>>((acc, c) => {
    acc[c.status] = (acc[c.status] ?? 0) + 1;
    return acc;
  }, {});

  const max = Math.max(...DEMO_CHART_DATA.map((d) => d.value));
  const min = Math.min(...DEMO_CHART_DATA.map((d) => d.value));
  const chartRange = max - min || 1;

  const stats = [
    { label: 'Credentials Issued', value: String(credentials.length), change: '+12%', trend: 'up' as const, icon: FileBadge },
    { label: 'Verifications', value: '47', change: '+8%', trend: 'up' as const, icon: ShieldCheck },
    { label: 'Active Identities', value: '5', change: '+1', trend: 'up' as const, icon: Fingerprint },
    { label: 'API Calls (30d)', value: '12.4k', change: '+23%', trend: 'up' as const, icon: Activity },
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
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Analytics & Reports</h1>
          <p className="mt-1 text-sm text-muted">Track credential issuance, verification activity, and usage metrics.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            {RANGES.map((r) => (
              <button
                key={r.id}
                onClick={() => setRange(r.id)}
                className="rounded-lg px-3 py-2 text-xs font-medium transition-colors"
                style={{
                  background: range === r.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                  color: range === r.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                  border: `1px solid ${range === r.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
          <button className="btn-secondary !px-3 !py-2 text-sm">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WidgetCard title="Credential Issuance Trend" delay={0.1} action={<Calendar className="h-4 w-4 text-subtle" />}>
            <div className="flex h-48 items-end justify-between gap-2">
              {DEMO_CHART_DATA.map((point, i) => {
                const heightPct = ((point.value - min) / chartRange) * 70 + 25;
                return (
                  <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
                    <div className="relative flex w-full flex-1 items-end justify-center">
                      <div
                        className="w-full max-w-[2rem] rounded-t-lg transition-all duration-500"
                        style={{
                          height: `${heightPct}%`,
                          background: i === DEMO_CHART_DATA.length - 1
                            ? 'linear-gradient(180deg, #34d399, #10b981)'
                            : 'linear-gradient(180deg, rgba(16,185,129,0.25), rgba(16,185,129,0.08))',
                        }}
                      />
                      {i === DEMO_CHART_DATA.length - 1 && (
                        <span className="absolute -top-6 rounded-md px-1.5 py-0.5 font-mono text-2xs font-bold" style={{ background: 'var(--bg)', border: '1px solid var(--border-strong)', color: 'var(--accent-bright)' }}>
                          {point.value}
                        </span>
                      )}
                    </div>
                    <span className="text-2xs font-medium text-subtle">{point.label}</span>
                  </div>
                );
              })}
            </div>
          </WidgetCard>
        </div>
        <WidgetCard title="By Type" delay={0.15}>
          <div className="space-y-3">
            {Object.entries(byType).length === 0 ? (
              <p className="text-sm text-subtle">No credentials yet.</p>
            ) : (
              Object.entries(byType).map(([type, count]) => {
                const pct = credentials.length > 0 ? (count / credentials.length) * 100 : 0;
                return (
                  <div key={type}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{type}</span>
                      <span className="text-subtle">{count}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full" style={{ background: 'var(--bg-muted)' }}>
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: 'var(--accent-bright)' }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </WidgetCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <WidgetCard title="By Status" delay={0.1}>
          <div className="space-y-3">
            {Object.entries(byStatus).length === 0 ? (
              <p className="text-sm text-subtle">No credentials yet.</p>
            ) : (
              Object.entries(byStatus).map(([status, count]) => {
                const pct = credentials.length > 0 ? (count / credentials.length) * 100 : 0;
                const color = status === 'verified' || status === 'active' ? 'var(--accent-bright)' : status === 'pending' ? 'var(--warning)' : 'var(--text-subtle)';
                return (
                  <div key={status}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium capitalize">{status}</span>
                      <span className="text-subtle">{count}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full" style={{ background: 'var(--bg-muted)' }}>
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </WidgetCard>
        <WidgetCard title="Recent Activity" delay={0.15}>
          {activities.length === 0 ? (
            <p className="text-sm text-subtle">No recent activity.</p>
          ) : (
            <div className="space-y-2.5">
              {activities.slice(0, 6).map((a) => {
                const ts = TONE_STYLES[a.tone] ?? TONE_STYLES.info;
                const Icon = a.icon;
                return (
                  <div key={a.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: ts.bg }}>
                      <Icon className="h-4 w-4" style={{ color: ts.color }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{a.action}</p>
                      <p className="truncate text-xs text-subtle">{a.detail}</p>
                    </div>
                    <span className="text-2xs text-subtle">{a.time}</span>
                  </div>
                );
              })}
            </div>
          )}
        </WidgetCard>
      </div>
    </div>
  );
}
