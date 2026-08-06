import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Zap, CheckCircle2, XCircle, Loader, ShieldCheck } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from './WidgetCard';
import type { DemoCredential } from '@/lib/demo-data';

interface CredentialVerificationCardProps {
  credentials: DemoCredential[];
  delay?: number;
}

export function CredentialVerificationCard({ credentials, delay = 0 }: CredentialVerificationCardProps) {
  const reduced = usePrefersReducedMotion();
  const [query, setQuery] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState<{ status: 'valid' | 'invalid' | 'not_found'; name?: string; issuer?: string } | null>(null);

  const handleVerify = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setVerifying(true);
    setResult(null);
    setTimeout(() => {
      setVerifying(false);
      const match = credentials.find((c) => c.id === query.trim() || c.name.toLowerCase().includes(query.trim().toLowerCase()));
      if (match) {
        setResult({
          status: match.status === 'verified' ? 'valid' : 'invalid',
          name: match.name,
          issuer: match.issuer,
        });
      } else {
        setResult({ status: 'not_found' });
      }
    }, 1200);
  };

  return (
    <WidgetCard delay={delay} title="Credential Verification">
      <div className="space-y-4">
        <form onSubmit={handleVerify} className="space-y-2">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter credential ID or name to verify..."
              className="w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            />
          </div>
          <button type="submit" disabled={!query.trim() || verifying} className="btn-primary w-full !py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60">
            {verifying ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                Verify Credential
              </>
            )}
          </button>
        </form>

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              className="flex items-center gap-3 rounded-xl border p-3"
              style={{
                borderColor: result.status === 'valid' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)',
                background: result.status === 'valid' ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
              }}
            >
              {result.status === 'valid' ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-bright)' }} />
              ) : (
                <XCircle className="h-5 w-5 shrink-0" style={{ color: 'var(--error)' }} />
              )}
              <div className="min-w-0 flex-1">
                {result.status === 'valid' ? (
                  <>
                    <p className="text-sm font-semibold" style={{ color: 'var(--accent-bright)' }}>Credential is valid</p>
                    <p className="mt-0.5 truncate text-xs text-subtle">{result.name} · {result.issuer}</p>
                  </>
                ) : result.status === 'invalid' ? (
                  <>
                    <p className="text-sm font-semibold" style={{ color: 'var(--error)' }}>Credential is not valid</p>
                    <p className="mt-0.5 truncate text-xs text-subtle">{result.name} · Status: expired or revoked</p>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-semibold" style={{ color: 'var(--error)' }}>Credential not found</p>
                    <p className="mt-0.5 text-xs text-subtle">No credential matches the given ID or name.</p>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick verify list */}
        <div>
          <p className="mb-2 text-2xs font-semibold uppercase tracking-wider text-subtle">Quick Verify</p>
          <div className="space-y-2">
            {credentials.slice(0, 4).map((c) => (
              <button
                key={c.id}
                onClick={() => { setQuery(c.id); }}
                className="flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors hover:border-strong"
                style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: c.status === 'verified' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.06)' }}>
                  <ShieldCheck className="h-4 w-4" style={{ color: c.status === 'verified' ? 'var(--accent-bright)' : 'var(--error)' }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">{c.name}</p>
                  <p className="truncate text-2xs text-subtle">{c.id} · {c.issuer}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </WidgetCard>
  );
}
