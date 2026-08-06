import { useState } from 'react';
import { motion } from 'framer-motion';
import { KeyRound, Plus, Copy, Check, Eye, EyeOff, RotateCw, Trash2, Zap, Clock } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { useApiKeys } from '@/hooks/useDatabase';

const ENV_STYLES: Record<string, { bg: string; color: string }> = {
  production: { bg: 'rgba(239,68,68,0.12)', color: 'var(--error)' },
  staging: { bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)' },
  development: { bg: 'rgba(34,211,238,0.12)', color: '#22d3ee' },
};

export function ApiKeysPage() {
  const reduced = usePrefersReducedMotion();
  const { keys, loading, createKey, rotateKey, revokeKey, deleteKey } = useApiKeys();
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEnv, setNewEnv] = useState('development');
  const [newScope, setNewScope] = useState('read');
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const [newKeyValue, setNewKeyValue] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    const fullKey = await createKey(newName, newEnv, newScope);
    if (fullKey) {
      setNewKeyValue(fullKey);
      setNewName('');
      setNewEnv('development');
      setNewScope('read');
    }
  };

  const copyKey = (key: string) => {
    navigator.clipboard?.writeText(key).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeCount = keys.filter((k) => k.status === 'active').length;
  const totalCalls = keys.reduce((sum, k) => sum + k.calls_this_month, 0);

  const stats = [
    { label: 'Total Keys', value: String(keys.length), change: '0', trend: 'up' as const, icon: KeyRound },
    { label: 'Active', value: String(activeCount), change: '0', trend: 'up' as const, icon: Zap },
    { label: 'Calls This Month', value: String(totalCalls), change: '+23%', trend: 'up' as const, icon: Clock },
    { label: 'Rate Limit', value: '1000/min', change: '0', trend: 'up' as const, icon: Zap },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">API Keys</h1>
          <p className="mt-1 text-sm text-muted">Create, manage, and rotate API keys for programmatic access.</p>
        </div>
        <button onClick={() => setCreateOpen(true)} className="btn-primary !px-4 !py-2.5 text-sm">
          <Plus className="h-4 w-4" />
          Create Key
        </button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <WidgetCard title="Your API Keys" delay={0.1}>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 rounded-xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
            ))}
          </div>
        ) : keys.length === 0 ? (
          <EmptyState
            icon={KeyRound}
            title="No API keys yet"
            description="Create an API key to start integrating DID Wallet into your applications."
            action={
              <button onClick={() => setCreateOpen(true)} className="btn-primary text-sm">
                <Plus className="h-4 w-4" />
                Create Key
              </button>
            }
          />
        ) : (
          <div className="space-y-3">
            {keys.map((key) => {
              const es = ENV_STYLES[key.environment] ?? ENV_STYLES.development;
              return (
                <div key={key.id} className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                        <KeyRound className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{key.name}</p>
                        <div className="mt-0.5 flex items-center gap-2">
                          <span className="rounded-full px-2 py-0.5 text-2xs font-semibold" style={{ background: es.bg, color: es.color }}>
                            {key.environment}
                          </span>
                          <span className="rounded-full px-2 py-0.5 text-2xs font-semibold capitalize" style={{ background: key.status === 'active' ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)', color: key.status === 'active' ? 'var(--accent-bright)' : 'var(--error)' }}>
                            {key.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {key.status === 'active' && (
                        <>
                          <button onClick={() => rotateKey(key.id)} className="rounded-lg p-1.5 text-subtle transition-colors hover:text-[var(--accent-bright)]" title="Rotate">
                            <RotateCw className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => revokeKey(key.id)} className="rounded-lg p-1.5 text-subtle transition-colors hover:text-[var(--warning)]" title="Revoke">
                            <EyeOff className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                      <button onClick={() => deleteKey(key.id)} className="rounded-lg p-1.5 text-subtle transition-colors hover:text-[var(--error)]" title="Delete">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2 rounded-lg border p-2.5" style={{ borderColor: 'var(--border)' }}>
                    <code className="flex-1 truncate font-mono text-xs">
                      {revealedKey === key.id ? key.key_prefix.replace('...', '') : key.key_prefix}
                    </code>
                    <button
                      onClick={() => setRevealedKey(revealedKey === key.id ? null : key.id)}
                      className="shrink-0 rounded p-1 text-subtle transition-colors hover:text-[var(--accent-bright)]"
                    >
                      {revealedKey === key.id ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                    <button onClick={() => copyKey(key.key_prefix)} className="shrink-0 rounded p-1 text-subtle transition-colors hover:text-[var(--accent-bright)]">
                      {copied ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Scopes</p>
                      <p className="mt-0.5 font-medium capitalize">{key.scopes}</p>
                    </div>
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Calls</p>
                      <p className="mt-0.5 font-medium">{key.calls_this_month}</p>
                    </div>
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Rate Limit</p>
                      <p className="mt-0.5 font-medium">{key.rate_limit}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </WidgetCard>

      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.6)' }} onClick={() => { setCreateOpen(false); setNewKeyValue(null); }}>
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl border p-6"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {newKeyValue ? (
              <>
                <h3 className="font-display text-lg font-bold">API Key Created</h3>
                <p className="mt-1 text-sm text-muted">Copy your key now. You won't be able to see it again.</p>
                <div className="mt-4 flex items-center gap-2 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                  <code className="flex-1 truncate font-mono text-xs">{newKeyValue}</code>
                  <button onClick={() => copyKey(newKeyValue)} className="shrink-0 rounded p-1 text-subtle transition-colors hover:text-[var(--accent-bright)]">
                    {copied ? <Check className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                <button onClick={() => { setCreateOpen(false); setNewKeyValue(null); }} className="btn-primary mt-5 w-full text-sm">Done</button>
              </>
            ) : (
              <>
                <h3 className="font-display text-lg font-bold">Create API Key</h3>
                <p className="mt-1 text-sm text-muted">Generate a new key for programmatic access.</p>
                <div className="mt-4 space-y-3">
                  <div>
                    <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Key Name</label>
                    <input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Production API"
                      className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                    />
                  </div>
                  <div>
                    <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Environment</label>
                    <div className="mt-1.5 flex gap-2">
                      {['development', 'staging', 'production'].map((env) => (
                        <button
                          key={env}
                          onClick={() => setNewEnv(env)}
                          className="rounded-lg px-3 py-2 text-xs font-medium capitalize transition-colors"
                          style={{
                            background: newEnv === env ? 'rgba(16,185,129,0.1)' : 'transparent',
                            color: newEnv === env ? 'var(--accent-bright)' : 'var(--text-muted)',
                            border: `1px solid ${newEnv === env ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                          }}
                        >
                          {env}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Scopes</label>
                    <div className="mt-1.5 flex gap-2">
                      {['read', 'write', 'admin'].map((scope) => (
                        <button
                          key={scope}
                          onClick={() => setNewScope(scope)}
                          className="rounded-lg px-3 py-2 text-xs font-medium capitalize transition-colors"
                          style={{
                            background: newScope === scope ? 'rgba(16,185,129,0.1)' : 'transparent',
                            color: newScope === scope ? 'var(--accent-bright)' : 'var(--text-muted)',
                            border: `1px solid ${newScope === scope ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                          }}
                        >
                          {scope}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex gap-2">
                  <button onClick={() => setCreateOpen(false)} className="btn-secondary flex-1 text-sm">Cancel</button>
                  <button onClick={handleCreate} className="btn-primary flex-1 text-sm" disabled={!newName.trim()}>
                    <KeyRound className="h-4 w-4" />
                    Generate Key
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
