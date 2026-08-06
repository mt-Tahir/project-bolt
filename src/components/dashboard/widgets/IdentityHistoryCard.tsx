import { type LucideIcon } from 'lucide-react';
import { WidgetCard } from './WidgetCard';
import type { DemoIdentityHistory } from '@/lib/demo-data';

interface IdentityHistoryCardProps {
  history: DemoIdentityHistory[];
  delay?: number;
}

const toneStyles: Record<DemoIdentityHistory['tone'], { bg: string; color: string }> = {
  success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' },
  info: { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee' },
  warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)' },
  error: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)' },
};

export function IdentityHistoryCard({ history, delay = 0 }: IdentityHistoryCardProps) {
  return (
    <WidgetCard delay={delay} title="Identity History">
      <div className="space-y-1">
        {history.map((item, i) => {
          const styles = toneStyles[item.tone];
          const Icon = item.icon as LucideIcon;
          return (
            <div key={item.id} className="relative flex gap-3 pb-4 last:pb-0">
              {i < history.length - 1 && (
                <div className="absolute left-[18px] top-9 h-full w-px" style={{ background: 'var(--border)' }} />
              )}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: styles.bg }}>
                <Icon className="h-4 w-4" style={{ color: styles.color }} />
              </div>
              <div className="flex-1 pt-0.5">
                <p className="text-sm font-semibold">{item.action}</p>
                <p className="mt-0.5 text-xs text-subtle">{item.detail}</p>
                <p className="mt-1 text-2xs text-subtle">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </WidgetCard>
  );
}
