import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, type LucideIcon } from 'lucide-react';

interface AuthLinkBarProps {
  text: string;
  linkText: string;
  to: string;
}

export function AuthLinkBar({ text, linkText, to }: AuthLinkBarProps) {
  return (
    <p className="text-center text-sm text-muted">
      {text}{' '}
      <Link to={to} className="font-semibold transition-colors hover:text-[var(--accent-bright)]" style={{ color: 'var(--accent-bright)' }}>
        {linkText}
      </Link>
    </p>
  );
}

export function BackLink({ to = '/auth/welcome', label = 'Back' }: { to?: string; label?: string }) {
  return (
    <Link
      to={to}
      className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-[var(--text)]"
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </Link>
  );
}

export function DividerWithText({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
      <span className="text-xs font-medium text-subtle">{children}</span>
      <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
    </div>
  );
}

export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-xl"
      style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
    >
      <Icon className="h-6 w-6" style={{ color: 'var(--accent-bright)' }} strokeWidth={2} />
    </div>
  );
}
