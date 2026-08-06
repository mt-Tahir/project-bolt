import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, Plus, Mail, Check, X, Crown, Shield } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';
import { EmptyState } from '@/components/dashboard/states/EmptyState';
import { useOrganizations } from '@/hooks/useDatabase';
import { useAuth } from '@/auth/AuthContext';

const roleConfig: Record<string, { bg: string; color: string; icon: typeof Crown }> = {
  Owner: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)', icon: Crown },
  Admin: { bg: 'rgba(34,211,238,0.12)', color: '#22d3ee', icon: Shield },
  Member: { bg: 'rgba(100,116,139,0.1)', color: 'var(--text-subtle)', icon: Users },
};

const statusConfig: Record<string, { bg: string; color: string }> = {
  active: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' },
  invited: { bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)' },
  suspended: { bg: 'rgba(239,68,68,0.12)', color: 'var(--error)' },
};

export function OrganizationsPage() {
  const reduced = usePrefersReducedMotion();
  const { profile } = useAuth();
  const { orgs, members, loading, createOrg, inviteMember, removeMember, updateMemberStatus, loadMembers } = useOrganizations();
  const [selectedOrg, setSelectedOrg] = useState<{ id: string; name: string; plan: string } | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Member');

  useEffect(() => {
    if (orgs.length > 0 && !selectedOrg) setSelectedOrg(orgs[0]);
  }, [orgs, selectedOrg]);

  useEffect(() => {
    if (selectedOrg) loadMembers(selectedOrg.id);
  }, [selectedOrg, loadMembers]);

  const handleCreateOrg = async () => {
    if (!profile) return;
    const org = await createOrg(`${profile.name}'s Workspace`);
    if (org) setSelectedOrg(org);
  };

  const handleInvite = async () => {
    if (!selectedOrg || !inviteEmail.trim()) return;
    await inviteMember(selectedOrg.id, inviteEmail, inviteRole);
    setInviteOpen(false);
    setInviteEmail('');
    setInviteRole('Member');
  };

  const activeCount = members.filter((m) => m.status === 'active').length;
  const invitedCount = members.filter((m) => m.status === 'invited').length;

  const stats = [
    { label: 'Organizations', value: String(orgs.length), change: '0', trend: 'up' as const, icon: Building2 },
    { label: 'Total Members', value: String(members.length), change: '0', trend: 'up' as const, icon: Users },
    { label: 'Active', value: String(activeCount), change: '0', trend: 'up' as const, icon: Check },
    { label: 'Pending Invites', value: String(invitedCount), change: '0', trend: 'up' as const, icon: Mail },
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
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Organizations & Teams</h1>
          <p className="mt-1 text-sm text-muted">Manage your organization memberships, team members, and permissions.</p>
        </div>
        <button onClick={() => setInviteOpen(true)} className="btn-primary !px-4 !py-2.5 text-sm" disabled={!selectedOrg}>
          <Plus className="h-4 w-4" />
          Invite Member
        </button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl animate-pulse" style={{ background: 'var(--bg-muted)' }} />
          ))}
        </div>
      ) : orgs.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No organizations yet"
          description="Create your first organization to start managing team members and credentials."
          action={
            <button onClick={handleCreateOrg} className="btn-primary text-sm">
              <Plus className="h-4 w-4" />
              Create Organization
            </button>
          }
        />
      ) : (
        <>
          <WidgetCard title="Your Organizations" delay={0.1}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {orgs.map((org) => (
                <button
                  key={org.id}
                  onClick={() => setSelectedOrg(org)}
                  className="group flex flex-col rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-strong"
                  style={{
                    borderColor: selectedOrg?.id === org.id ? 'var(--accent-bright)' : 'var(--border)',
                    background: selectedOrg?.id === org.id ? 'rgba(16,185,129,0.04)' : 'var(--bg)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.1)' }}>
                      <Building2 className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{org.name}</p>
                      <p className="text-xs text-subtle">{org.plan} Plan</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </WidgetCard>

          {selectedOrg && (
            <>
              <WidgetCard title={`Team Members - ${selectedOrg.name}`} delay={0.15}>
                {members.length === 0 ? (
                  <EmptyState
                    variant="table"
                    icon={Users}
                    title="No members yet"
                    description="Invite team members to collaborate in this organization."
                    action={
                      <button onClick={() => setInviteOpen(true)} className="btn-primary text-sm">
                        <Plus className="h-4 w-4" />
                        Invite Member
                      </button>
                    }
                  />
                ) : (
                  <div className="space-y-2.5">
                    {members.map((m) => {
                      const rc = roleConfig[m.role] ?? roleConfig.Member;
                      const sc = statusConfig[m.status] ?? statusConfig.active;
                      const RoleIcon = rc.icon;
                      return (
                        <div
                          key={m.id}
                          className="flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-strong"
                          style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(34,211,238,0.1))', color: 'var(--accent-bright)' }}>
                            {m.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">{m.name}</p>
                            <p className="truncate text-xs text-subtle">{m.email}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 rounded-full px-2.5 py-0.5 text-2xs font-semibold" style={{ background: rc.bg, color: rc.color }}>
                              <RoleIcon className="h-3 w-3" />
                              {m.role}
                            </span>
                            <span className="rounded-full px-2.5 py-0.5 text-2xs font-semibold capitalize" style={{ background: sc.bg, color: sc.color }}>
                              {m.status}
                            </span>
                            <span className="text-2xs text-subtle">{m.last_active}</span>
                            {m.role !== 'Owner' && (
                              <button
                                onClick={() => removeMember(m.id)}
                                className="rounded-lg p-1 text-subtle transition-colors hover:text-[var(--error)]"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </WidgetCard>

              <WidgetCard title="Organization Settings" delay={0.2}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                    <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Plan</p>
                    <p className="mt-1 font-display text-lg font-bold">{selectedOrg.plan}</p>
                  </div>
                  <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                    <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Members</p>
                    <p className="mt-1 font-display text-lg font-bold">{members.length}</p>
                  </div>
                  <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                    <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Credential Quota</p>
                    <p className="mt-1 font-display text-lg font-bold">{members.length * 50} / month</p>
                  </div>
                </div>
              </WidgetCard>
            </>
          )}
        </>
      )}

      {inviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.6)' }} onClick={() => setInviteOpen(false)}>
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl border p-6"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold">Invite Team Member</h3>
            <p className="mt-1 text-sm text-muted">Send an invitation to join this organization.</p>
            <div className="mt-4 space-y-3">
              <div>
                <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Email Address</label>
                <input
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                />
              </div>
              <div>
                <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Role</label>
                <div className="mt-1.5 flex gap-2">
                  {['Member', 'Admin'].map((r) => (
                    <button
                      key={r}
                      onClick={() => setInviteRole(r)}
                      className="rounded-lg px-3 py-2 text-xs font-medium transition-colors"
                      style={{
                        background: inviteRole === r ? 'rgba(16,185,129,0.1)' : 'transparent',
                        color: inviteRole === r ? 'var(--accent-bright)' : 'var(--text-muted)',
                        border: `1px solid ${inviteRole === r ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button onClick={() => setInviteOpen(false)} className="btn-secondary flex-1 text-sm">Cancel</button>
              <button onClick={handleInvite} className="btn-primary flex-1 text-sm">
                <Mail className="h-4 w-4" />
                Send Invite
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
