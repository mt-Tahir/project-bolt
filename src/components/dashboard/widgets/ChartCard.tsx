import { WidgetCard } from './WidgetCard';
import type { DemoChartDataPoint } from '@/lib/demo-data';

interface ChartCardProps {
  title: string;
  data: DemoChartDataPoint[];
  delay?: number;
}

export function ChartCard({ title, data, delay = 0 }: ChartCardProps) {
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const range = max - min || 1;

  return (
    <WidgetCard delay={delay} title={title}>
      <div className="flex h-48 items-end justify-between gap-2">
        {data.map((point, i) => {
          const heightPct = ((point.value - min) / range) * 70 + 25;
          return (
            <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative flex w-full flex-1 items-end justify-center">
                <div
                  className="w-full max-w-[2rem] rounded-t-lg transition-all duration-500"
                  style={{
                    height: `${heightPct}%`,
                    background: i === data.length - 1
                      ? 'linear-gradient(180deg, #34d399, #10b981)'
                      : 'linear-gradient(180deg, rgba(16,185,129,0.25), rgba(16,185,129,0.08))',
                  }}
                />
                {i === data.length - 1 && (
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
  );
}
