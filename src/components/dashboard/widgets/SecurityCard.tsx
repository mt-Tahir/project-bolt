import { ShieldCheck, Lock, KeyRound, Eye } from 'lucide-react';
import { WidgetCard } from './WidgetCard';

interface SecurityCardProps {
  delay?: number;
}

const SECURITY_ITEMS = [
  { label: 'Two-factor authentication', status: 'Enabled', icon: Lock, enabled: true },
  { label: 'Hardware key (FIDO2)', status: 'Enabled', icon: KeyRound, enabled: true },
  { label: 'Zero-knowledge proofs', status: 'Active', icon: Eye, enabled: true },
  { label: 'Biometric unlock', status: 'Disabled', icon: ShieldCheck, enabled: false },
];

export function SecurityCard({ delay = 0 }: SecurityCardProps) {
  return (
    <WidgetCard delay={delay} title="Security Status">
      <div className="mb-4 flex items-center gap-3 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.1)' }}>
          <ShieldCheck className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
        </div>
        <div>
          <p className="text-sm font-semibold">Security score: Strong</p>
          <p className="text-xs text-subtle">3 of 4 protections enabled</p>
        </div>
      </div>
      <div className="space-y-2.5">
        {SECURITY_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 text-subtle" />
                <span className="text-sm text-muted">{item.label}</span>
              </div>
              <span
                className="rounded-full px-2.5 py-0.5 text-2xs font-semibold"
                style={{
                  background: item.enabled ? 'rgba(16,185,129,0.12)' : 'rgba(100,116,139,0.1)',
                  color: item.enabled ? 'var(--accent-bright)' : 'var(--text-subtle)',
                }}
              >
                {item.status}
              </span>
            </div>
          );
        })}
      </div>
    </WidgetCard>
  );
}
