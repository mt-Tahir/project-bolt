import { ShieldCheck } from 'lucide-react';
import { WidgetCard } from './WidgetCard';
import { useAuth } from '@/auth/AuthContext';
import { useOrganizations } from '@/hooks/useDatabase';

interface ProfileSummaryCardProps {
  delay?: number;
}

export function ProfileSummaryCard({ delay = 0 }: ProfileSummaryCardProps) {
  const { profile } = useAuth();
  const { orgs } = useOrganizations();
  const orgName = orgs.length > 0 ? orgs[0].name : 'Personal';

  return (
    <WidgetCard delay={delay}>
      <div className="flex items-center gap-4">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl font-display text-lg font-bold"
          style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))', color: 'var(--accent-bright)' }}
        >
          {profile?.initials ?? '--'}
        </div>
        <div className="flex-1">
          <p className="font-display text-base font-bold">{profile?.name ?? 'User'}</p>
          <p className="text-sm text-subtle">{profile?.email ?? ''}</p>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-2xs font-semibold"
              style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' }}
            >
              <ShieldCheck className="h-3 w-3" />
              {profile?.role ?? 'Owner'}
            </span>
            <span className="text-2xs text-subtle">{orgName}</span>
          </div>
        </div>
      </div>
    </WidgetCard>
  );
}
