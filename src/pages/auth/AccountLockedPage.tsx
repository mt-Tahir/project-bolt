import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, Clock } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { StatusCard } from '@/components/auth/StatusCard';
import { LoadingButton } from '@/components/auth/LoadingButton';

export function AccountLockedPage() {
  const navigate = useNavigate();

  return (
    <AuthLayout showIllustration={false}>
      <StatusCard
        icon={Lock}
        tone="error"
        title="Account temporarily locked"
        description="For your security, your account has been locked after too many failed sign-in attempts. Try again in 30 minutes or recover your account now."
      >
        <div className="flex flex-col gap-3">
          <LoadingButton onClick={() => navigate('/auth/account-recovery')} fullWidth>
            Recover account
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>
          <button
            onClick={() => navigate('/auth/welcome')}
            className="flex items-center justify-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-[var(--text)]"
          >
            <Clock className="h-4 w-4" />
            Wait and try again later
          </button>
        </div>
      </StatusCard>
    </AuthLayout>
  );
}
