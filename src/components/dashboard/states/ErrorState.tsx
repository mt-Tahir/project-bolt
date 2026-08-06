import { type ReactNode } from 'react';
import { type LucideIcon, WifiOff, Lock, AlertTriangle } from 'lucide-react';

interface ErrorStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  variant?: 'dashboard' | 'network' | 'permission';
}

export function ErrorState({ icon, title, description, action, variant = 'dashboard' }: ErrorStateProps) {
  const defaultIcon = variant === 'network' ? WifiOff : variant === 'permission' ? Lock : AlertTriangle;
  const Icon = icon ?? defaultIcon;
  const color = variant === 'permission' ? 'var(--warning)' : 'var(--error)';

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{ background: `${variant === 'permission' ? 'rgba(245,158,11,0.08)' : 'rgba(239,68,68,0.08)'}`, border: `1px solid ${variant === 'permission' ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)'}` }}
      >
        <Icon className="h-8 w-8" style={{ color }} strokeWidth={1.5} />
      </div>
      <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
