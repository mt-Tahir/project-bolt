import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center" style={{ background: 'var(--bg)' }}>
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}>
        <ShieldCheck className="h-10 w-10" style={{ color: 'var(--accent-bright)' }} strokeWidth={1.5} />
      </div>
      <h1 className="mt-6 font-display text-6xl font-bold tracking-tight">404</h1>
      <p className="mt-2 font-display text-xl font-bold">Page not found</p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn-primary mt-6">
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  );
}
