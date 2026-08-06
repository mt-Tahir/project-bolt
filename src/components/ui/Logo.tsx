import { ShieldCheck } from 'lucide-react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center">
        <div
          className="absolute inset-0 rounded-xl"
          style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.25), rgba(34,211,238,0.15))' }}
        />
        <ShieldCheck
          className="relative h-5 w-5"
          style={{ color: 'var(--accent-bright)' }}
          strokeWidth={2.2}
        />
      </div>
      <span className="font-display text-lg font-bold tracking-tight">
        DID<span style={{ color: 'var(--accent-bright)' }}>Wallet</span>
      </span>
    </div>
  );
}
