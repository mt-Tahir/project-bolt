import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { StatusCard } from '@/components/auth/StatusCard';
import { LoadingButton } from '@/components/auth/LoadingButton';

export function SessionExpiredPage() {
  const navigate = useNavigate();

  return (
    <AuthLayout showIllustration={false}>
      <StatusCard
        icon={Clock}
        tone="warning"
        title="Your session has expired"
        description="For your security, you've been signed out after a period of inactivity. Please sign in again to continue."
      >
        <LoadingButton onClick={() => navigate('/auth/login')} fullWidth>
          Sign in again
          <ArrowRight className="h-4 w-4" />
        </LoadingButton>
      </StatusCard>
    </AuthLayout>
  );
}
