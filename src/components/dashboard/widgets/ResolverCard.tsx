import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Zap, CheckCircle2, XCircle, Loader, Clock } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from './WidgetCard';
import type { DemoResolverResult } from '@/lib/demo-data';

interface ResolverCardProps {
  history: DemoResolverResult[];
  delay?: number;
}

const statusConfig: Record<string, { icon: typeof CheckCircle2; color: string; bg: string; label: string }> = {
  resolved: { icon: CheckCircle2, color: 'var(--accent-bright)', bg: 'rgba(16,185,129,0.1)', label: 'Resolved' },
  failed: { icon: XCircle, color: 'var(--error)', bg: 'rgba(239,68,68,0.1)', label: 'Failed' },
  pending: { icon: Loader, color: 'var(--warning)', bg: 'rgba(245,158,11,0.1)', label: 'Pending' },
};

export function ResolverCard({ history, delay = 0 }: ResolverCardProps) {
  const reduced = usePrefersReducedMotion();
  const [query, setQuery] = useState('');
  const [resolving, setResolving] = useState(false);
  const [result, setResult] = useState<{ status: 'resolved' | 'failed'; did: string } | null>(null);

  const handleResolve = () => {
    if (!query.trim()) return;
    setResolving(true);
    setResult(null);
    setTimeout(() => {
      setResolving(false);
      setResult({ status: 'resolved', did: query.trim() });
    }, 1500);
  };

  return (
    <WidgetCard delay={delay} title="DID Resolver">
      <div className="space-y-4">
        {/* Resolver input */}
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleResolve()}
              placeholder="Enter a DID to resolve (e.g. did:web:...)"
              className="w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-3 font-mono text-sm outline-none transition-colors focus:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            />
          </div>
          <button
            onClick={handleResolve}
            disabled={!query.trim() || resolving}
            className="btn-primary w-full !py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {resolving ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Resolving...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                Resolve DID
              </>
            )}
          </button>
        </div>

        {/* Resolution result */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              className="flex items-center gap-3 rounded-xl border p-3"
              style={{
                borderColor: result.status === 'resolved' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)',
                background: result.status === 'resolved' ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
              }}
            >
              {result.status === 'resolved' ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-bright)' }} />
              ) : (
                <XCircle className="h-5 w-5 shrink-0" style={{ color: 'var(--error)' }} />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold" style={{ color: result.status === 'resolved' ? 'var(--accent-bright)' : 'var(--error)' }}>
                  {result.status === 'resolved' ? 'DID resolved successfully' : 'Resolution failed'}
                </p>
                <p className="mt-0.5 truncate font-mono text-xs text-subtle">{result.did}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Resolver history */}
        <div>
          <p className="mb-2 text-2xs font-semibold uppercase tracking-wider text-subtle">Resolution History</p>
          <div className="space-y-2">
            {history.map((item) => {
              const sc = statusConfig[item.status];
              const Icon = sc.icon;
              return (
                <div key={item.id} className="flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-strong" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: sc.bg }}>
                    <Icon className="h-4 w-4" style={{ color: sc.color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-xs font-semibold">{item.did}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-2xs text-subtle">
                      <Clock className="h-3 w-3" />
                      {item.timestamp} · {item.duration} · {item.resolver}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-semibold" style={{ background: sc.bg, color: sc.color }}>
                    {sc.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </WidgetCard>
  );
}
