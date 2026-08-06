import { motion } from 'framer-motion';
import { type LucideIcon, Lock, Check, AlertTriangle } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from './WidgetCard';
import type { DemoSecurityCheck } from '@/lib/demo-data';

interface SecurityScoreCardProps {
  checks: DemoSecurityCheck[];
  score: number;
  delay?: number;
}

const statusStyles: Record<string, { bg: string; color: string; icon: LucideIcon }> = {
  enabled: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)', icon: Check },
  disabled: { bg: 'rgba(100,116,139,0.1)', color: 'var(--text-subtle)', icon: Lock },
  warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)', icon: AlertTriangle },
};

export function SecurityScoreCard({ checks, score, delay = 0 }: SecurityScoreCardProps) {
  const reduced = usePrefersReducedMotion();
  const scoreColor = score >= 80 ? 'var(--accent-bright)' : score >= 60 ? 'var(--warning)' : 'var(--error)';
  const scoreLabel = score >= 80 ? 'Strong' : score >= 60 ? 'Fair' : 'Weak';

  return (
    <WidgetCard delay={delay} title="Security Score">
      {/* Score gauge */}
      <div className="mb-5 flex items-center gap-4">
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="none" stroke="var(--bg-muted)" strokeWidth="6" />
            <motion.circle
              cx="32" cy="32" r="28" fill="none" stroke={scoreColor} strokeWidth="6" strokeLinecap="round"
              strokeDasharray={176}
              initial={reduced ? undefined : { strokeDashoffset: 176 }}
              animate={{ strokeDashoffset: 176 - (176 * score) / 100 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <span className="absolute font-display text-lg font-bold" style={{ color: scoreColor }}>{score}</span>
        </div>
        <div>
          <p className="font-display text-base font-bold" style={{ color: scoreColor }}>{scoreLabel}</p>
          <p className="text-xs text-subtle">{checks.filter((c) => c.status === 'enabled').length} of {checks.length} protections active</p>
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-2.5">
        {checks.map((check) => {
          const ss = statusStyles[check.status];
          const Icon = ss.icon;
          return (
            <div key={check.id} className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: ss.bg }}>
                  <Icon className="h-3.5 w-3.5" style={{ color: ss.color }} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{check.label}</p>
                  <p className="truncate text-xs text-subtle">{check.description}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-semibold capitalize" style={{ background: ss.bg, color: ss.color }}>
                {check.status}
              </span>
            </div>
          );
        })}
      </div>
    </WidgetCard>
  );
}
