import { type ReactNode } from 'react';
import { type LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  variant?: 'dashboard' | 'table' | 'search' | 'notification';
}

export function EmptyState({ icon: Icon, title, description, action, variant = 'dashboard' }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${variant === 'table' ? 'py-12' : 'py-16'}`}>
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}
      >
        <Icon className="h-8 w-8" style={{ color: 'var(--accent-bright)' }} strokeWidth={1.5} />
      </div>
      <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
