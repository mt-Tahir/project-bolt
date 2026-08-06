import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Check, Trash2, ShieldCheck, FileBadge, Settings as SettingsIcon, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { useNotifications, useActivities, TONE_STYLES } from '@/hooks/useDatabase';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'security', label: 'Security' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'system', label: 'System' },
];

const toneIcons: Record<string, typeof Bell> = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  error: AlertTriangle,
};

export function NotificationsPage() {
  const reduced = usePrefersReducedMotion();
  const { notifications, loading, markAsRead, markAllRead, deleteNotification } = useNotifications();
  const { activities } = useActivities();
  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter((n) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !n.read;
    return n.category === filter;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;
  const securityCount = notifications.filter((n) => n.category === 'security').length;
  const credCount = notifications.filter((n) => n.category === 'credentials').length;

  const stats = [
    { label: 'Total', value: String(notifications.length), change: '0', trend: 'up' as const, icon: Bell },
    { label: 'Unread', value: String(unreadCount), change: '0', trend: 'up' as const, icon: Info },
    { label: 'Security', value: String(securityCount), change: '0', trend: 'up' as const, icon: ShieldCheck },
    { label: 'Credentials', value: String(credCount), change: '0', trend: 'up' as const, icon: FileBadge },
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
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Notifications & Activity</h1>
          <p className="mt-1 text-sm text-muted">View and manage your notifications and account activity.</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary !px-4 !py-2.5 text-sm">
            <Check className="h-4 w-4" />
            Mark all read
          </button>
        )}
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WidgetCard title="Notifications" delay={0.1}>
            <div className="mb-4 flex gap-1.5 overflow-x-auto">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className="shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-colors"
                  style={{
                    background: filter === tab.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                    color: filter === tab.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                    border: `1px solid ${filter === tab.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-16 rounded-xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState
                variant="notification"
                icon={Bell}
                title="No notifications"
                description="You're all caught up. New notifications will appear here."
              />
            ) : (
              <div className="space-y-2">
                {filtered.map((n) => {
                  const ts = TONE_STYLES[n.tone] ?? TONE_STYLES.info;
                  const Icon = toneIcons[n.tone] ?? Info;
                  return (
                    <div
                      key={n.id}
                      className="flex items-start gap-3 rounded-xl border p-3 transition-colors hover:border-strong"
                      style={{ borderColor: 'var(--border)', background: 'var(--bg)', opacity: n.read ? 0.6 : 1 }}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: ts.bg }}>
                        <Icon className="h-4 w-4" style={{ color: ts.color }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold">{n.title}</p>
                          {!n.read && <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: 'var(--accent-bright)' }} />}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-subtle">{n.detail}</p>
                        <p className="mt-1 text-2xs text-subtle">{n.time}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        {!n.read && (
                          <button onClick={() => markAsRead(n.id)} className="rounded-lg p-1.5 text-subtle transition-colors hover:text-[var(--accent-bright)]" aria-label="Mark as read">
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button onClick={() => deleteNotification(n.id)} className="rounded-lg p-1.5 text-subtle transition-colors hover:text-[var(--error)]" aria-label="Delete">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </WidgetCard>
        </div>

        <WidgetCard title="Activity Feed" delay={0.15}>
          {activities.length === 0 ? (
            <p className="text-sm text-subtle">No recent activity.</p>
          ) : (
            <div className="space-y-3">
              {activities.map((a, i) => {
                const ts = TONE_STYLES[a.tone] ?? TONE_STYLES.info;
                const Icon = a.icon;
                return (
                  <div key={a.id} className="relative flex gap-3 pb-4 last:pb-0">
                    {i < activities.length - 1 && (
                      <div className="absolute left-[16px] top-8 h-full w-px" style={{ background: 'var(--border)' }} />
                    )}
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: ts.bg }}>
                      <Icon className="h-4 w-4" style={{ color: ts.color }} />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm font-semibold">{a.action}</p>
                      <p className="mt-0.5 text-xs text-subtle">{a.detail}</p>
                      <p className="mt-1 text-2xs text-subtle">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </WidgetCard>
      </div>

      <WidgetCard title="Notification Preferences" delay={0.2}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Email Notifications', icon: Bell },
            { label: 'Push Notifications', icon: Bell },
            { label: 'In-App Notifications', icon: SettingsIcon },
          ].map((pref) => {
            const Icon = pref.icon;
            return (
              <div key={pref.label} className="flex items-center justify-between rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-subtle" />
                  <span className="text-sm font-medium">{pref.label}</span>
                </div>
                <button className="relative h-6 w-11 rounded-full transition-colors" style={{ background: 'var(--accent-bright)' }}>
                  <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform" style={{ transform: 'translateX(22px)' }} />
                </button>
              </div>
            );
          })}
        </div>
      </WidgetCard>
    </div>
  );
}
