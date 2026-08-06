import { type LucideIcon } from 'lucide-react';
import { WidgetCard } from './WidgetCard';
import type { DemoQuickAction } from '@/lib/demo-data';

interface QuickActionCardProps {
  actions: DemoQuickAction[];
  delay?: number;
}

const toneStyles: Record<DemoQuickAction['tone'], { bg: string; color: string }> = {
  primary: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' },
  info: { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee' },
  success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' },
  warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)' },
};

export function QuickActionCard({ actions, delay = 0 }: QuickActionCardProps) {
  return (
    <WidgetCard delay={delay} title="Quick Actions">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {actions.map((action) => {
          const styles = toneStyles[action.tone];
          const Icon = action.icon as LucideIcon;
          return (
            <button
              key={action.id}
              className="group flex flex-col items-center gap-2 rounded-xl border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-strong"
              style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg transition-transform group-hover:scale-110" style={{ background: styles.bg }}>
                <Icon className="h-5 w-5" style={{ color: styles.color }} />
              </div>
              <span className="text-2xs font-medium text-muted">{action.label}</span>
            </button>
          );
        })}
      </div>
    </WidgetCard>
  );
}
