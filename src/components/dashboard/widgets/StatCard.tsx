import { type LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { WidgetCard } from './WidgetCard';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: LucideIcon;
  delay?: number;
}

export function StatCard({ label, value, change, trend, icon: Icon, delay = 0 }: StatCardProps) {
  return (
    <WidgetCard delay={delay}>
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.1)' }}>
          <Icon className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
        </div>
        <div
          className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
          style={{
            background: trend === 'up' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
            color: trend === 'up' ? 'var(--accent-bright)' : 'var(--error)',
          }}
        >
          {trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {change}
        </div>
      </div>
      <p className="mt-4 font-display text-3xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </WidgetCard>
  );
}
