import { useState } from 'react';
import { type LucideIcon, ChevronDown } from 'lucide-react';
import { WidgetCard } from './WidgetCard';
import type { DemoWalletSetting } from '@/lib/demo-data';

interface WalletSettingsCardProps {
  settings: DemoWalletSetting[];
  delay?: number;
}

export function WalletSettingsCard({ settings, delay = 0 }: WalletSettingsCardProps) {
  const [localSettings, setLocalSettings] = useState(settings);

  const toggleSetting = (id: string) => {
    setLocalSettings((prev) => prev.map((s) => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const updateSelect = (id: string, value: string) => {
    setLocalSettings((prev) => prev.map((s) => s.id === id ? { ...s, value } : s));
  };

  return (
    <WidgetCard delay={delay} title="Wallet Settings">
      <div className="space-y-1">
        {localSettings.map((setting) => {
          const Icon = setting.icon as LucideIcon;
          return (
            <div
              key={setting.id}
              className="flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors hover:border-strong"
              style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: setting.danger ? 'rgba(239,68,68,0.08)' : 'rgba(16,185,129,0.08)' }}>
                  <Icon className="h-4 w-4" style={{ color: setting.danger ? 'var(--error)' : 'var(--accent-bright)' }} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium" style={{ color: setting.danger ? 'var(--error)' : 'var(--text)' }}>{setting.label}</p>
                  <p className="truncate text-xs text-subtle">{setting.description}</p>
                </div>
              </div>

              {setting.type === 'toggle' && (
                <button
                  onClick={() => toggleSetting(setting.id)}
                  role="switch"
                  aria-checked={setting.enabled}
                  aria-label={setting.label}
                  className="relative h-6 w-11 shrink-0 rounded-full transition-colors"
                  style={{ background: setting.enabled ? 'var(--accent-bright)' : 'var(--bg-muted)' }}
                >
                  <span
                    className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform"
                    style={{ transform: setting.enabled ? 'translateX(22px)' : 'translateX(2px)' }}
                  />
                </button>
              )}

              {setting.type === 'select' && (
                <div className="relative shrink-0">
                  <select
                    value={setting.value}
                    onChange={(e) => updateSelect(setting.id, e.target.value)}
                    className="appearance-none rounded-lg border bg-transparent py-1.5 pl-3 pr-8 text-xs font-medium outline-none transition-colors"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                  >
                    {setting.options?.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" />
                </div>
              )}

              {setting.type === 'action' && (
                <button
                  className="shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-strong"
                  style={{
                    borderColor: setting.danger ? 'rgba(239,68,68,0.3)' : 'var(--border-strong)',
                    color: setting.danger ? 'var(--error)' : 'var(--text-muted)',
                  }}
                >
                  {setting.danger ? 'Delete' : 'Open'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </WidgetCard>
  );
}
