import { type LucideIcon } from 'lucide-react';
import { WidgetCard } from './WidgetCard';
import type { DemoNotification } from '@/lib/demo-data';

interface NotificationCardProps {
  notifications: DemoNotification[];
  delay?: number;
}

const toneStyles: Record<DemoNotification['tone'], { bg: string; color: string }> = {
  success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' },
  info: { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee' },
  warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)' },
  error: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)' },
};

export function NotificationCard({ notifications, delay = 0 }: NotificationCardProps) {
  return (
    <WidgetCard delay={delay} title="Recent Notifications">
      <div className="space-y-3">
        {notifications.slice(0, 4).map((n) => {
          const styles = toneStyles[n.tone];
          const Icon = n.icon as LucideIcon;
          return (
            <div key={n.id} className="flex items-start gap-3">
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
        })}
      </div>
    </WidgetCard>
  );
}
