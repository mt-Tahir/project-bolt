import { type LucideIcon, ArrowRight } from 'lucide-react';
import { WidgetCard } from './WidgetCard';

interface RecentItem {
  id: string;
  title: string;
  subtitle: string;
  status?: string;
  statusTone?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  icon: LucideIcon;
}

interface RecentItemsCardProps {
  title: string;
  items: RecentItem[];
  viewAllLabel?: string;
  delay?: number;
}

const statusToneStyles: Record<string, { bg: string; color: string }> = {
  success: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' },
  warning: { bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)' },
  error: { bg: 'rgba(239,68,68,0.12)', color: 'var(--error)' },
  info: { bg: 'rgba(34,211,238,0.12)', color: '#22d3ee' },
  neutral: { bg: 'rgba(100,116,139,0.1)', color: 'var(--text-subtle)' },
};

export function RecentItemsCard({ title, items, viewAllLabel = 'View all', delay = 0 }: RecentItemsCardProps) {
  return (
    <WidgetCard
      delay={delay}
      title={title}
      action={
        <button className="flex items-center gap-1 text-xs font-semibold transition-colors hover:text-[var(--accent-bright)]" style={{ color: 'var(--accent-bright)' }}>
          {viewAllLabel}
          <ArrowRight className="h-3 w-3" />
        </button>
      }
    >
      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const statusStyle = item.status ? statusToneStyles[item.statusTone ?? 'neutral'] : null;
          return (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-strong"
              style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                <Icon className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.title}</p>
                <p className="truncate text-xs text-subtle">{item.subtitle}</p>
              </div>
              {statusStyle && (
                <span className="shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-semibold" style={{ background: statusStyle.bg, color: statusStyle.color }}>
                  {item.status}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </WidgetCard>
  );
}
