import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Upload, Search, Filter, Fingerprint, KeyRound, ShieldCheck, Activity, ChevronDown } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { IdentityCard } from '@/components/dashboard/widgets/IdentityCard';
import { DIDDocumentViewer } from '@/components/dashboard/widgets/DIDDocumentViewer';
import { QRCodeCard } from '@/components/dashboard/widgets/QRCodeCard';
import { ResolverCard } from '@/components/dashboard/widgets/ResolverCard';
import { IdentityHistoryCard } from '@/components/dashboard/widgets/IdentityHistoryCard';
import { CreateIdentityModal } from '@/components/dashboard/widgets/CreateIdentityModal';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { useIdentities, useActivities, type MappedIdentity } from '@/hooks/useDatabase';
import { DEMO_RESOLVER_HISTORY, DEMO_IDENTITY_HISTORY, DEMO_DID_DOCUMENTS } from '@/lib/demo-data';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'inactive', label: 'Inactive' },
];

const METHOD_OPTIONS = [
  { id: 'all', label: 'All Methods' },
  { id: 'did:web', label: 'did:web' },
  { id: 'did:ethr', label: 'did:ethr' },
  { id: 'did:key', label: 'did:key' },
  { id: 'did:cosmos', label: 'did:cosmos' },
];

export function IdentityPage() {
  const reduced = usePrefersReducedMotion();
  const { identities, loading } = useIdentities();
  const { activities } = useActivities();
  const [selectedIdentity, setSelectedIdentity] = useState<MappedIdentity | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const currentIdentity = selectedIdentity ?? identities[0] ?? null;

  const filteredIdentities = useMemo(() => {
    return identities.filter((id) => {
      const matchesSearch = !search.trim() ||
        id.did.toLowerCase().includes(search.toLowerCase()) ||
        id.name.toLowerCase().includes(search.toLowerCase()) ||
        id.method.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || id.status === statusFilter;
      const matchesMethod = methodFilter === 'all' || id.method === methodFilter;
      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [identities, search, statusFilter, methodFilter]);

  const selectedDocument = currentIdentity
    ? (DEMO_DID_DOCUMENTS[currentIdentity.id] ?? {
        '@context': ['https://www.w3.org/ns/did/v1'],
        id: currentIdentity.did,
        alsoKnownAs: [],
        verificationMethod: [{ id: `${currentIdentity.did}#key-1`, type: 'Ed25519VerificationKey2020', controller: currentIdentity.did, publicKey: 'z6Mk...generated' }],
        authentication: [`${currentIdentity.did}#key-1`],
        assertionMethod: [`${currentIdentity.did}#key-1`],
        keyAgreement: [],
        service: [],
        created: currentIdentity.created,
        updated: currentIdentity.updated,
      })
    : DEMO_DID_DOCUMENTS['i1'];

  const identityStats = [
    { label: 'Total Identities', value: String(identities.length), change: '+1', trend: 'up' as const, icon: Fingerprint },
    { label: 'Active DIDs', value: String(identities.filter((i) => i.status === 'active').length), change: '0', trend: 'up' as const, icon: KeyRound },
    { label: 'Verification Keys', value: String(identities.reduce((sum, i) => sum + i.keyCount, 0)), change: '+2', trend: 'up' as const, icon: ShieldCheck },
    { label: 'Resolutions (30d)', value: '847', change: '+15%', trend: 'up' as const, icon: Activity },
  ];

  const hasActiveFilters = statusFilter !== 'all' || methodFilter !== 'all';

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Identity Management</h1>
          <p className="mt-1 text-sm text-muted">Create, import, and manage your decentralized identifiers across multiple networks.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setImportOpen(true)} className="btn-secondary !px-4 !py-2.5 text-sm">
            <Upload className="h-4 w-4" />
            Import
          </button>
          <button onClick={() => setCreateOpen(true)} className="btn-primary !px-4 !py-2.5 text-sm">
            <Plus className="h-4 w-4" />
            Create Identity
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {identityStats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <WidgetCard title="My Identities" delay={0.1}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by DID, name, or method..."
              className="w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            />
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                onClick={() => { setStatusFilter('all'); setMethodFilter('all'); }}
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
              <div className="flex gap-1.5">
                {FILTER_OPTIONS.map((opt) => (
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
              <span className="text-2xs font-semibold uppercase tracking-wider text-subtle">Method</span>
              <div className="flex flex-wrap gap-1.5">
                {METHOD_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setMethodFilter(opt.id)}
                    className="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors"
                    style={{
                      background: methodFilter === opt.id ? 'rgba(16,185,129,0.1)' : 'transparent',
                      color: methodFilter === opt.id ? 'var(--accent-bright)' : 'var(--text-muted)',
                      border: `1px solid ${methodFilter === opt.id ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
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
        ) : filteredIdentities.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredIdentities.map((identity, i) => (
              <IdentityCard
                key={identity.id}
                identity={identity}
                active={currentIdentity?.id === identity.id}
                onSelect={() => setSelectedIdentity(identity)}
                delay={i * 0.05}
              />
            ))}
            <button
              onClick={() => setCreateOpen(true)}
              className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-5 text-center transition-colors hover:border-strong"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                <Plus className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
              </div>
              <p className="text-sm font-semibold">Add Identity</p>
              <p className="text-xs text-subtle">Create or import a new DID</p>
            </button>
          </div>
        ) : (
          <EmptyState
            icon={Fingerprint}
            title="No identities found"
            description="Create your first decentralized identifier to get started."
            action={
              <button onClick={() => setCreateOpen(true)} className="btn-primary text-sm">
                <Plus className="h-4 w-4" />
                Create Identity
              </button>
            }
          />
        )}
      </WidgetCard>

      {currentIdentity && (
        <>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <DIDDocumentViewer document={selectedDocument} delay={0.1} />
            </div>
            <QRCodeCard did={currentIdentity.did} delay={0.15} />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ResolverCard history={DEMO_RESOLVER_HISTORY} delay={0.1} />
            </div>
            <IdentityHistoryCard history={DEMO_IDENTITY_HISTORY} delay={0.15} />
          </div>
        </>
      )}

      <CreateIdentityModal open={createOpen} onClose={() => setCreateOpen(false)} mode="create" />
      <CreateIdentityModal open={importOpen} onClose={() => setImportOpen(false)} mode="import" />
    </div>
  );
}
