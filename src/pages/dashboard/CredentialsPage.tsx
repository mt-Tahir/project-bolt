import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Upload, Search, Filter, FileBadge, ShieldCheck, Clock, XCircle, ChevronDown } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { CredentialCard } from '@/components/dashboard/widgets/CredentialCard';
import { CredentialDetailCard } from '@/components/dashboard/widgets/CredentialDetailCard';
import { CredentialTemplatesCard } from '@/components/dashboard/widgets/CredentialTemplatesCard';
import { CredentialVerificationCard } from '@/components/dashboard/widgets/CredentialVerificationCard';
import { IssueCredentialModal } from '@/components/dashboard/widgets/IssueCredentialModal';
import { ReceiveCredentialModal } from '@/components/dashboard/widgets/ReceiveCredentialModal';
import { RevocationModal } from '@/components/dashboard/widgets/RevocationModal';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { useCredentials, type MappedCredential } from '@/hooks/useDatabase';

const STATUS_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'verified', label: 'Verified' },
  { id: 'pending', label: 'Pending' },
  { id: 'expired', label: 'Expired' },
  { id: 'revoked', label: 'Revoked' },
];

const TYPE_OPTIONS = [
  { id: 'all', label: 'All Types' },
  { id: 'Education', label: 'Education' },
  { id: 'Professional', label: 'Professional' },
  { id: 'Identity', label: 'Identity' },
  { id: 'Access', label: 'Access' },
  { id: 'Compliance', label: 'Compliance' },
];

export function CredentialsPage() {
  const reduced = usePrefersReducedMotion();
  const { credentials, loading, revokeCredential } = useCredentials();
  const [selectedCredential, setSelectedCredential] = useState<MappedCredential | null>(null);
  const [issueOpen, setIssueOpen] = useState(false);
  const [receiveOpen, setReceiveOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const currentCredential = selectedCredential ?? credentials[0] ?? null;

  const filteredCredentials = useMemo(() => {
    return credentials.filter((c) => {
      const matchesSearch = !search.trim() ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.issuer.toLowerCase().includes(search.toLowerCase()) ||
        c.type.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
      const matchesType = typeFilter === 'all' || c.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [credentials, search, statusFilter, typeFilter]);

  const credentialStats = [
    { label: 'Total Credentials', value: String(credentials.length), change: '+2', trend: 'up' as const, icon: FileBadge },
    { label: 'Verified', value: String(credentials.filter((c) => c.status === 'verified').length), change: '+1', trend: 'up' as const, icon: ShieldCheck },
    { label: 'Pending', value: String(credentials.filter((c) => c.status === 'pending').length), change: '0', trend: 'up' as const, icon: Clock },
    { label: 'Expired / Revoked', value: String(credentials.filter((c) => c.status === 'expired' || c.status === 'revoked').length), change: '+1', trend: 'down' as const, icon: XCircle },
  ];

  const hasActiveFilters = statusFilter !== 'all' || typeFilter !== 'all';

  const handleRevoke = async (reason: string) => {
    if (!currentCredential) return;
    await revokeCredential(currentCredential.id, reason);
    setRevokeOpen(false);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Verifiable Credentials</h1>
          <p className="mt-1 text-sm text-muted">Issue, receive, verify, and manage W3C verifiable credentials with cryptographic proofs.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setReceiveOpen(true)} className="btn-secondary !px-4 !py-2.5 text-sm">
            <Upload className="h-4 w-4" />
            Receive
          </button>
          <button onClick={() => setIssueOpen(true)} className="btn-primary !px-4 !py-2.5 text-sm">
            <Plus className="h-4 w-4" />
            Issue Credential
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {credentialStats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <WidgetCard title="My Credentials" delay={0.1}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, issuer, or type..."
              className="w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            />
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={() => { setStatusFilter('all'); setTypeFilter('all'); }}
                className="text-xs font-semibold transition-colors hover:text-[var(--accent-bright)]"
                style={{ color: 'var(--accent-bright)' }}
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setShowFilters((v) => !v)}
              className="flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors hover:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
            >
              <Filter className="h-4 w-4" />
              Filters
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {showFilters && (
          <motion.div
            initial={reduced ? undefined : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-4 flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:gap-6"
            style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
          >
            <div className="flex items-center gap-2">
              <span className="text-2xs font-semibold uppercase tracking-wider text-subtle">Status</span>
              <div className="flex flex-wrap gap-1.5">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setStatusFilter(opt.id)}
                    className="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
                    style={{
                      background: statusFilter === opt.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                      color: statusFilter === opt.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                      border: `1px solid ${statusFilter === opt.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xs font-semibold uppercase tracking-wider text-subtle">Type</span>
              <div className="flex flex-wrap gap-1.5">
                {TYPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setTypeFilter(opt.id)}
                    className="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
                    style={{
                      background: typeFilter === opt.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                      color: typeFilter === opt.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                      border: `1px solid ${typeFilter === opt.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
            ))}
          </div>
        ) : filteredCredentials.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCredentials.map((credential, i) => (
              <CredentialCard
                key={credential.id}
                credential={credential}
                active={currentCredential?.id === credential.id}
                onSelect={() => setSelectedCredential(credential)}
                delay={i * 0.05}
              />
            ))}
            <button
              onClick={() => setIssueOpen(true)}
              className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-5 text-center transition-colors hover:border-strong"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                <Plus className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
              </div>
              <p className="text-sm font-semibold">Issue Credential</p>
              <p className="text-xs text-subtle">Create a new verifiable credential</p>
            </button>
          </div>
        ) : (
          <EmptyState
            icon={FileBadge}
            title="No credentials found"
            description="Issue your first credential or receive one from an issuer."
            action={
              <button onClick={() => setIssueOpen(true)} className="btn-primary text-sm">
                <Plus className="h-4 w-4" />
                Issue Credential
              </button>
            }
          />
        )}
      </WidgetCard>

      {currentCredential && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CredentialDetailCard
              credential={currentCredential}
              onRevoke={() => setRevokeOpen(true)}
              delay={0.1}
            />
          </div>
          <CredentialVerificationCard credentials={credentials} delay={0.15} />
        </div>
      )}

      <CredentialTemplatesCard delay={0.1} />

      <IssueCredentialModal open={issueOpen} onClose={() => setIssueOpen(false)} />
      <ReceiveCredentialModal open={receiveOpen} onClose={() => setReceiveOpen(false)} />
      <RevocationModal open={revokeOpen} onClose={() => setRevokeOpen(false)} credential={currentCredential} />
    </div>
  );
}
