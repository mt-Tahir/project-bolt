import { motion } from 'framer-motion';
import { Lock, KeyRound, ShieldCheck, Fingerprint, Eye, Smartphone, Monitor, Tablet, AlertTriangle, Check } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { useSecuritySettings } from '@/hooks/useDatabase';

const DEVICES = [
  { id: 'd1', name: 'MacBook Pro 16"', location: 'San Francisco, CA', lastActive: 'Current session', current: true, icon: Monitor },
  { id: 'd2', name: 'iPhone 15 Pro', location: 'San Francisco, CA', lastActive: '2 hours ago', current: false, icon: Smartphone },
  { id: 'd3', name: 'iPad Air', location: 'New York, NY', lastActive: '3 days ago', current: false, icon: Tablet },
];

const SECURITY_LOG = [
  { id: 's1', action: 'Sign-in from MacBook Pro', time: '2 hours ago', status: 'success' },
  { id: 's2', action: 'Recovery phrase verified', time: '1 day ago', status: 'success' },
  { id: 's3', action: 'Failed sign-in attempt', time: '3 days ago', status: 'warning' },
  { id: 's4', action: 'API key rotated', time: '5 days ago', status: 'success' },
  { id: 's5', action: 'Hardware key added', time: '1 week ago', status: 'success' },
];

export function SecurityCenterPage() {
  const reduced = usePrefersReducedMotion();
  const { settings, loading, toggle } = useSecuritySettings();

  if (loading || !settings) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 rounded-full animate-pulse" style={{ background: 'var(--bg-muted)' }} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
          ))}
        </div>
      </div>
    );
  }

  const checks = [
    { key: 'recovery_phrase_backed_up', label: 'Recovery Phrase', desc: 'Backed up and verified', icon: KeyRound, enabled: settings.recovery_phrase_backed_up },
    { key: 'two_factor_enabled', label: 'Two-Factor Auth', desc: 'Extra layer of security', icon: Lock, enabled: settings.two_factor_enabled },
    { key: 'hardware_key_connected', label: 'Hardware Key', desc: 'FIDO2 security key', icon: ShieldCheck, enabled: settings.hardware_key_connected },
    { key: 'biometric_unlock', label: 'Biometric Unlock', desc: 'Face ID or fingerprint', icon: Fingerprint, enabled: settings.biometric_unlock },
    { key: 'encrypted_backup', label: 'Encrypted Backup', desc: 'End-to-end encrypted', icon: Eye, enabled: settings.encrypted_backup },
  ];

  const scoreColor = settings.security_score >= 80 ? 'var(--accent-bright)' : settings.security_score >= 60 ? 'var(--warning)' : 'var(--error)';
  const scoreLabel = settings.security_score >= 80 ? 'Strong' : settings.security_score >= 60 ? 'Fair' : 'Weak';

  const stats = [
    { label: 'Security Score', value: String(settings.security_score), change: scoreLabel, trend: 'up' as const, icon: ShieldCheck },
    { label: 'Active Devices', value: String(DEVICES.length), change: '0', trend: 'up' as const, icon: Smartphone },
    { label: 'Protections On', value: String(checks.filter((c) => c.enabled).length), change: '0', trend: 'up' as const, icon: Check },
    { label: 'Security Events', value: String(SECURITY_LOG.length), change: '0', trend: 'up' as const, icon: AlertTriangle },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Security Center</h1>
        <p className="mt-1 text-sm text-muted">Manage your account security, devices, and activity.</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <WidgetCard delay={0.1} title="Security Score">
          <div className="mb-5 flex items-center gap-4">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--bg-muted)" strokeWidth="6" />
                <motion.circle
                  cx="40" cy="40" r="34" fill="none" stroke={scoreColor} strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={213.6}
                  initial={reduced ? undefined : { strokeDashoffset: 213.6 }}
                  animate={{ strokeDashoffset: 213.6 - (213.6 * settings.security_score) / 100 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <span className="absolute font-display text-xl font-bold" style={{ color: scoreColor }}>{settings.security_score}</span>
            </div>
            <div>
              <p className="font-display text-base font-bold" style={{ color: scoreColor }}>{scoreLabel}</p>
              <p className="text-xs text-subtle">{checks.filter((c) => c.enabled).length} of {checks.length} protections active</p>
            </div>
          </div>
          <div className="space-y-2.5">
            {checks.map((check) => {
              const Icon = check.icon;
              return (
                <div key={check.key} className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: check.enabled ? 'rgba(16,185,129,0.1)' : 'rgba(100,116,139,0.1)' }}>
                      <Icon className="h-3.5 w-3.5" style={{ color: check.enabled ? 'var(--accent-bright)' : 'var(--text-subtle)' }} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{check.label}</p>
                      <p className="truncate text-xs text-subtle">{check.desc}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggle(check.key, !check.enabled)}
                    className="relative h-6 w-11 shrink-0 rounded-full transition-colors"
                    style={{ background: check.enabled ? 'var(--accent-bright)' : 'var(--bg-muted)' }}
                  >
                    <span
                      className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform"
                      style={{ transform: check.enabled ? 'translateX(22px)' : 'translateX(2px)' }}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </WidgetCard>

        <div className="lg:col-span-2">
          <WidgetCard delay={0.15} title="Connected Devices">
            <div className="space-y-2.5">
              {DEVICES.map((device) => {
                const Icon = device.icon;
                return (
                  <div key={device.id} className="flex items-center gap-3 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                      <Icon className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium">{device.name}</p>
                        {device.current && (
                          <span className="rounded-full px-2 py-0.5 text-2xs font-semibold" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' }}>
                            Current
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-subtle">{device.location} · {device.lastActive}</p>
                    </div>
                    {!device.current && (
                      <button className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)' }}>
                        Revoke
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </WidgetCard>
        </div>
      </div>

      <WidgetCard title="Security Activity Log" delay={0.2}>
        <div className="space-y-2.5">
          {SECURITY_LOG.map((log) => (
            <div key={log.id} className="flex items-center gap-3 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: log.status === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)' }}>
                {log.status === 'success' ? <Check className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} /> : <AlertTriangle className="h-4 w-4" style={{ color: 'var(--warning)' }} />}
              </div>
              <p className="flex-1 text-sm font-medium">{log.action}</p>
              <span className="text-2xs text-subtle">{log.time}</span>
            </div>
          ))}
        </div>
      </WidgetCard>
    </div>
  );
}
