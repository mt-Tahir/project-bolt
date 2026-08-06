import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Bell, Building2, CreditCard, Check, Globe, Moon, Sun, Save, Trash2, AlertTriangle } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { useAppSettings } from '@/hooks/useDatabase';
import { useAuth } from '@/auth/AuthContext';
import { supabase } from '@/lib/supabase';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'workspace', label: 'Workspace', icon: Building2 },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

export function SettingsPage() {
  const reduced = usePrefersReducedMotion();
  const { profile } = useAuth();
  const { settings, loading, update } = useAppSettings();
  const [activeTab, setActiveTab] = useState('profile');
  const [name, setName] = useState(profile?.name ?? '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) setName(profile.name);
  }, [profile]);

  const saveProfile = async () => {
    if (!profile) return;
    setSaving(true);
    const initials = name.trim().split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
    await supabase.from('profiles').update({ name, initials }).eq('id', profile.id);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className="relative h-6 w-11 shrink-0 rounded-full transition-colors"
      style={{ background: checked ? 'var(--accent-bright)' : 'var(--bg-muted)' }}
    >
      <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform" style={{ transform: checked ? 'translateX(22px)' : 'translateX(2px)' }} />
    </button>
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-muted">Manage your account preferences and configuration.</p>
      </motion.div>

      <div className="flex gap-1.5 overflow-x-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
              style={{
                background: activeTab === tab.id ? 'rgba(16,185,129,0.08)' : 'transparent',
                color: activeTab === tab.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                border: `1px solid ${activeTab === tab.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
              }}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'profile' && (
        <WidgetCard title="Profile Information" delay={0.1}>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl font-display text-lg font-bold" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))', color: 'var(--accent-bright)' }}>
                {profile?.initials ?? '--'}
              </div>
              <div>
                <p className="text-sm font-bold">{profile?.name ?? 'User'}</p>
                <p className="text-xs text-subtle">{profile?.email}</p>
              </div>
            </div>
            <div>
              <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
              />
            </div>
            <div>
              <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Email</label>
              <input
                value={profile?.email ?? ''}
                disabled
                className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none"
                style={{ borderColor: 'var(--border)', color: 'var(--text-subtle)' }}
              />
            </div>
            {settings && (
              <>
                <div>
                  <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Theme</label>
                  <div className="mt-1.5 flex gap-2">
                    {[
                      { id: 'dark', label: 'Dark', icon: Moon },
                      { id: 'light', label: 'Light', icon: Sun },
                    ].map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          onClick={() => update('theme', t.id)}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors"
                          style={{
                            background: settings.theme === t.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                            color: settings.theme === t.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                            border: `1px solid ${settings.theme === t.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                          }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Language</label>
                  <select
                    value={settings.language}
                    onChange={(e) => update('language', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                  >
                    {['English', 'Spanish', 'French', 'German', 'Japanese', 'Chinese'].map((lang) => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>
              </>
            )}
            <button onClick={saveProfile} className="btn-primary text-sm" disabled={saving}>
              {saved ? <><Check className="h-4 w-4" /> Saved</> : <><Save className="h-4 w-4" /> Save Changes</>}
            </button>
          </div>
        </WidgetCard>
      )}

      {activeTab === 'security' && (
        <WidgetCard title="Security Settings" delay={0.1}>
          <div className="space-y-4">
            <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <p className="text-sm font-bold">Change Password</p>
              <p className="mt-1 text-xs text-subtle">Update your account password.</p>
              <div className="mt-3 space-y-2">
                <input type="password" placeholder="Current password" className="w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong" style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }} />
                <input type="password" placeholder="New password" className="w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong" style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }} />
                <input type="password" placeholder="Confirm new password" className="w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong" style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }} />
              </div>
              <button className="btn-primary mt-3 text-sm">Update Password</button>
            </div>
            <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">Two-Factor Authentication</p>
                  <p className="mt-1 text-xs text-subtle">Add an extra layer of security to your account.</p>
                </div>
                <Toggle checked={true} onChange={() => {}} />
              </div>
            </div>
            <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <p className="text-sm font-bold">Active Sessions</p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-subtle" />
                    <span className="text-xs">San Francisco, CA · MacBook Pro</span>
                  </div>
                  <span className="rounded-full px-2 py-0.5 text-2xs font-semibold" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' }}>Current</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-subtle" />
                    <span className="text-xs">New York, NY · iPhone 15 Pro</span>
                  </div>
                  <button className="text-xs font-semibold" style={{ color: 'var(--error)' }}>Revoke</button>
                </div>
              </div>
            </div>
          </div>
        </WidgetCard>
      )}

      {activeTab === 'notifications' && settings && (
        <WidgetCard title="Notification Preferences" delay={0.1}>
          <div className="space-y-3">
            {[
              { label: 'Email Notifications', desc: 'Receive notifications via email', key: 'email_notifications' as const },
              { label: 'Push Notifications', desc: 'Browser and mobile push', key: 'push_notifications' as const },
              { label: 'In-App Notifications', desc: 'Show notifications in the app', key: 'in_app_notifications' as const },
            ].map((pref) => (
              <div key={pref.key} className="flex items-center justify-between rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <div>
                  <p className="text-sm font-bold">{pref.label}</p>
                  <p className="mt-0.5 text-xs text-subtle">{pref.desc}</p>
                </div>
                <Toggle checked={settings[pref.key]} onChange={() => update(pref.key, !settings[pref.key])} />
              </div>
            ))}
            <div className="pt-2">
              <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Categories</p>
              <div className="mt-2 space-y-2">
                {[
                  { label: 'Credential Events', desc: 'Issued, verified, revoked', key: 'notif_credentials' as const },
                  { label: 'Security Events', desc: 'Login attempts, key rotations', key: 'notif_security' as const },
                  { label: 'System Events', desc: 'Updates, maintenance, alerts', key: 'notif_system' as const },
                ].map((cat) => (
                  <div key={cat.key} className="flex items-center justify-between rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                    <div>
                      <p className="text-sm font-bold">{cat.label}</p>
                      <p className="mt-0.5 text-xs text-subtle">{cat.desc}</p>
                    </div>
                    <Toggle checked={settings[cat.key]} onChange={() => update(cat.key, !settings[cat.key])} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </WidgetCard>
      )}

      {activeTab === 'workspace' && (
        <WidgetCard title="Workspace Settings" delay={0.1}>
          <div className="space-y-4">
            <div>
              <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Workspace Name</label>
              <input defaultValue={`${profile?.name ?? 'My'}'s Workspace`} className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong" style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }} />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Plan</p>
                <p className="mt-1 font-display text-lg font-bold">Starter</p>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Members</p>
                <p className="mt-1 font-display text-lg font-bold">1</p>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Quota</p>
                <p className="mt-1 font-display text-lg font-bold">50 / month</p>
              </div>
            </div>
            <div className="rounded-xl border p-4" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.04)' }}>
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: 'var(--error)' }} />
                <div>
                  <p className="text-sm font-bold" style={{ color: 'var(--error)' }}>Danger Zone</p>
                  <p className="mt-1 text-xs text-subtle">Deleting your workspace will permanently remove all data. This cannot be undone.</p>
                  <button className="mt-3 rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)' }}>
                    <Trash2 className="h-3.5 w-3.5 inline mr-1" />
                    Delete Workspace
                  </button>
                </div>
              </div>
            </div>
          </div>
        </WidgetCard>
      )}

      {activeTab === 'billing' && (
        <WidgetCard title="Billing & Plan" delay={0.1}>
          <div className="space-y-4">
            <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold">Current Plan</p>
                  <p className="mt-1 text-xs text-subtle">Starter - Free</p>
                </div>
                <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' }}>Active</span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Credentials Used</p>
                <p className="mt-1 font-display text-lg font-bold">8 / 50</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: 'var(--bg-muted)' }}>
                  <div className="h-full rounded-full" style={{ width: '16%', background: 'var(--accent-bright)' }} />
                </div>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">API Calls</p>
                <p className="mt-1 font-display text-lg font-bold">12.4k / 50k</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full" style={{ background: 'var(--bg-muted)' }}>
                  <div className="h-full rounded-full" style={{ width: '25%', background: 'var(--accent-bright)' }} />
                </div>
              </div>
            </div>
            <div>
              <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Payment Method</p>
              <div className="mt-2 flex items-center gap-3 rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <CreditCard className="h-5 w-5 text-subtle" />
                <span className="text-sm">No payment method on file</span>
              </div>
            </div>
            <div>
              <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Invoice History</p>
              <p className="mt-2 text-sm text-subtle">No invoices yet. Invoices will appear here once you upgrade to a paid plan.</p>
            </div>
          </div>
        </WidgetCard>
      )}
    </div>
  );
}
