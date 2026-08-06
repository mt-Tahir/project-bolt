import { motion, AnimatePresence } from 'framer-motion';
import { type LucideIcon, X, Check, Bell, Settings as SettingsIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import type { DemoNotification } from '@/lib/demo-data';

interface NotificationCenterProps {
  open: boolean;
  onClose: () => void;
  notifications: DemoNotification[];
  onMarkAllRead: () => void;
}

const toneStyles: Record<DemoNotification['tone'], { bg: string; color: string }> = {
  success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' },
  info: { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee' },
  warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)' },
  error: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)' },
};

export function NotificationCenter({ open, onClose, notifications, onMarkAllRead }: NotificationCenterProps) {
  const reduced = usePrefersReducedMotion();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 top-16 z-50 w-[22rem] max-w-[calc(100vw-2rem)] rounded-2xl border shadow-card"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b p-4" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
                <h3 className="font-display text-sm font-bold">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="rounded-full px-2 py-0.5 text-2xs font-bold" style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent-bright)' }}>
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button onClick={onMarkAllRead} aria-label="Mark all as read" className="flex h-7 w-7 items-center justify-center rounded-lg text-subtle transition-colors hover:text-[var(--accent-bright)]">
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button onClick={onClose} aria-label="Close" className="flex h-7 w-7 items-center justify-center rounded-lg text-subtle transition-colors hover:text-[var(--text)]">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {notifications.length === 0 ? (
                <EmptyState variant="notification" icon={Bell} title="No notifications" description="You're all caught up. New notifications will appear here." />
              ) : (
                notifications.map((n) => {
                  const styles = toneStyles[n.tone];
                  const Icon = n.icon as LucideIcon;
                  return (
                    <div
                      key={n.id}
                      className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[var(--bg-muted)]"
                      style={{ opacity: n.read ? 0.6 : 1 }}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: styles.bg }}>
                        <Icon className="h-4 w-4" style={{ color: styles.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold">{n.title}</p>
                          {!n.read && <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: 'var(--accent-bright)' }} />}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-subtle">{n.detail}</p>
                        <p className="mt-1 text-2xs text-subtle">{n.time}</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="border-t p-3" style={{ borderColor: 'var(--border)' }}>
              <button className="flex w-full items-center justify-center gap-2 rounded-xl py-2 text-xs font-medium text-muted transition-colors hover:text-[var(--text)]">
                <SettingsIcon className="h-3.5 w-3.5" />
                Notification settings
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
