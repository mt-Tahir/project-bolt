import { type LucideIcon, Plus, ArrowRight, FileBadge, Fingerprint, ShieldCheck, Activity, Laptop, Smartphone, Tablet, Cpu, Server, Database, AlertTriangle, CheckCircle2, KeyRound, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { ChartCard } from '@/components/dashboard/widgets/ChartCard';
import { ActivityCard } from '@/components/dashboard/widgets/ActivityCard';
import { SecurityCard } from '@/components/dashboard/widgets/SecurityCard';
import { NotificationCard } from '@/components/dashboard/widgets/NotificationCard';
import { QuickActionCard } from '@/components/dashboard/widgets/QuickActionCard';
import { ProfileSummaryCard } from '@/components/dashboard/widgets/ProfileSummaryCard';
import { RecentItemsCard } from '@/components/dashboard/widgets/RecentItemsCard';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { useAuth } from '@/auth/AuthContext';
import { useWallets, useIdentities, useCredentials, useNotifications, useActivities, useVerificationRequests, TONE_STYLES } from '@/hooks/useDatabase';
import { DEMO_CHART_DATA, DEMO_QUICK_ACTIONS, DEMO_SYSTEM_HEALTH } from '@/lib/demo-data';

export function DashboardPage() {
  const reduced = usePrefersReducedMotion();
  const { profile } = useAuth();
  const { wallets } = useWallets();
  const { identities } = useIdentities();
  const { credentials } = useCredentials();
  const { notifications } = useNotifications();
  const { activities } = useActivities();
  const { requests } = useVerificationRequests();

  const pendingRequests = requests.filter((r) => r.status === 'pending');
  const activeIdentities = identities.filter((i) => i.status === 'active').length;

  const stats = [
    { id: 'stat1', label: 'Total Credentials', value: String(credentials.length), change: '+12%', trend: 'up' as const, icon: FileBadge },
    { id: 'stat2', label: 'Active Identities', value: String(activeIdentities), change: '+1', trend: 'up' as const, icon: Fingerprint },
    { id: 'stat3', label: 'Verification Requests', value: String(pendingRequests.length), change: '+2', trend: 'up' as const, icon: ShieldCheck },
    { id: 'stat4', label: 'Wallets', value: String(wallets.length), change: '0', trend: 'up' as const, icon: Activity },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl border p-6 md:p-8"
        style={{ borderColor: 'var(--border)', background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(34,211,238,0.04))' }}
      >
        <div className="relative z-10">
          <p className="text-sm font-medium text-muted">Welcome back,</p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">{profile?.name ?? 'User'}</h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
            You have {pendingRequests.length} pending verification requests. Here's what's happening in your wallet today.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button className="btn-primary !px-4 !py-2 text-sm">
              <Plus className="h-4 w-4" />
              New Credential
            </button>
            <button className="btn-secondary !px-4 !py-2 text-sm">
              View Activity
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.4), transparent 70%)' }} />
      </motion.div>

      <QuickActionCard actions={DEMO_QUICK_ACTIONS} delay={0.05} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.id} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Credentials Issued (Last 8 Months)" data={DEMO_CHART_DATA} delay={0.1} />
        </div>
        <SecurityCard delay={0.15} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecentItemsCard
          title="Recent Credentials"
          delay={0.1}
          items={credentials.slice(0, 4).map((c) => ({
            id: c.id,
            title: c.name,
            subtitle: c.issuer,
            status: c.status.charAt(0).toUpperCase() + c.status.slice(1),
            statusTone: c.status === 'verified' ? 'success' : c.status === 'pending' ? 'warning' : 'error',
            icon: c.icon,
          }))}
        />
        <RecentItemsCard
          title="Recent Identities"
          delay={0.15}
          items={identities.map((id) => ({
            id: id.id,
            title: id.did,
            subtitle: `${id.method} · ${id.network}`,
            status: id.status.charAt(0).toUpperCase() + id.status.slice(1),
            statusTone: id.status === 'active' ? 'success' : 'neutral',
            icon: id.icon,
          }))}
        />
      </div>

      {pendingRequests.length > 0 && (
        <WidgetCard delay={0.1} title="Verification Requests">
          <div className="space-y-3">
            {pendingRequests.map((req) => (
              <div key={req.id} className="flex items-center gap-3 rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                  <ShieldCheck className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{req.requester}</p>
                  <p className="text-xs text-subtle">{req.credential} · {new Date(req.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' }}>Approve</button>
                  <button className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)' }}>Deny</button>
                </div>
              </div>
            ))}
          </div>
        </WidgetCard>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityCard activities={activities} delay={0.1} />
        </div>
        <NotificationCard notifications={notifications} delay={0.15} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <WidgetCard delay={0.1} title="Connected Devices">
          <div className="space-y-2.5">
            {DEMO_DEVICES.map((device) => (
              <DeviceRow key={device.id} device={device} />
            ))}
          </div>
        </WidgetCard>

        <WidgetCard delay={0.15} title="System Health">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {DEMO_SYSTEM_HEALTH.map((sys) => (
              <SystemHealthRow key={sys.id} sys={sys} />
            ))}
          </div>
        </WidgetCard>
      </div>

      <ProfileSummaryCard delay={0.1} />
    </div>
  );
}

const DEMO_DEVICES = [
  { id: 'd1', name: 'MacBook Pro 16"', location: 'San Francisco, CA', lastActive: 'Active now', current: true, icon: Laptop },
  { id: 'd2', name: 'iPhone 15 Pro', location: 'San Francisco, CA', lastActive: '2 hours ago', current: false, icon: Smartphone },
  { id: 'd3', name: 'iPad Air', location: 'New York, NY', lastActive: '1 day ago', current: false, icon: Tablet },
  { id: 'd4', name: 'Office Desktop', location: 'Austin, TX', lastActive: '3 days ago', current: false, icon: Cpu },
];

function DeviceRow({ device }: { device: typeof DEMO_DEVICES[0] }) {
  const Icon = device.icon as LucideIcon;
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
        <Icon className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-medium">{device.name}</p>
          {device.current && (
            <span className="rounded-full px-2 py-0.5 text-2xs font-semibold" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' }}>Current</span>
          )}
        </div>
        <p className="truncate text-xs text-subtle">{device.location} · {device.lastActive}</p>
      </div>
    </div>
  );
}

function SystemHealthRow({ sys }: { sys: typeof DEMO_SYSTEM_HEALTH[0] }) {
  const Icon = sys.icon as LucideIcon;
  const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
    operational: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)', label: 'Operational' },
    degraded: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)', label: 'Degraded' },
    down: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)', label: 'Down' },
  };
  const ss = statusStyles[sys.status];
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: ss.bg }}>
        <Icon className="h-4 w-4" style={{ color: ss.color }} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{sys.name}</p>
        <p className="text-xs text-subtle">Uptime {sys.uptime}</p>
      </div>
      <span className="shrink-0 flex items-center gap-1.5 text-2xs font-semibold" style={{ color: ss.color }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: ss.color }} />
        {ss.label}
      </span>
    </div>
  );
}
