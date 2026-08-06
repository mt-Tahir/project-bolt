import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MailCheck, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { StatusCard } from '@/components/auth/StatusCard';
import { LoadingButton } from '@/components/auth/LoadingButton';

export function EmailVerificationPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const handleContinue = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/auth/otp');
    }, 1200);
  };

  const handleResend = () => {
    setResendLoading(true);
    setTimeout(() => setResendLoading(false), 1500);
  };

  return (
    <AuthLayout showIllustration={false}>
      <StatusCard
        icon={MailCheck}
        tone="success"
        title="Check your email"
        description="We sent a verification link to your email address. Click the link to verify your account and continue."
      >
        <div className="flex flex-col gap-3">
          <LoadingButton onClick={handleContinue} loading={loading} fullWidth>
            I've verified my email
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>

          <button
            onClick={handleResend}
            disabled={resendLoading}
            className="text-center text-sm font-medium text-muted transition-colors hover:text-[var(--accent-bright)] disabled:opacity-60"
          >
            {resendLoading ? 'Sending...' : "Didn't receive an email? Resend"}
          </button>
        </div>
      </StatusCard>
    </AuthLayout>
  );
}
