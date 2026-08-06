import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { StatusCard } from '@/components/auth/StatusCard';
import { LoadingButton } from '@/components/auth/LoadingButton';

export function PasswordChangedPage() {
  const navigate = useNavigate();

  return (
    <AuthLayout showIllustration={false}>
      <StatusCard
        icon={CheckCircle2}
        tone="success"
        title="Password successfully changed"
        description="Your password has been updated. You can now sign in with your new password."
      >
        <LoadingButton onClick={() => navigate('/auth/login')} fullWidth>
          Continue to sign in
          <ArrowRight className="h-4 w-4" />
        </LoadingButton>
      </StatusCard>
    </AuthLayout>
  );
}
