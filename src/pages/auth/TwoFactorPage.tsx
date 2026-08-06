import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, ArrowRight, KeyRound } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { VerificationCard } from '@/components/auth/VerificationCard';
import { OtpInput } from '@/components/auth/OtpInput';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { AuthBanner } from '@/components/auth/AuthBanner';

export function TwoFactorPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleComplete = (value: string) => {
    if (value.length === 6) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/auth/backup-codes');
      }, 1200);
    }
  };

  const handleSubmit = () => {
    if (otp.join('').length < 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/auth/backup-codes');
    }, 1200);
  };

  return (
    <AuthLayout showIllustration={false}>
      <VerificationCard
        icon={Smartphone}
        title="Two-factor authentication"
        description="Enter the 6-digit code from your authenticator app to verify it's you."
      >
        <div className="flex flex-col gap-6">
          <AuthBanner
            icon={KeyRound}
            tone="info"
            title="Authenticator required"
            description="Use Google Authenticator, Authy, or any TOTP-compatible app."
          />

          <OtpInput value={otp} onChange={setOtp} onComplete={handleComplete} />

          <LoadingButton onClick={handleSubmit} loading={loading} fullWidth>
            Verify
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>

          <button className="text-center text-sm font-medium text-muted transition-colors hover:text-[var(--accent-bright)]">
            Use a backup code instead
          </button>
        </div>
      </VerificationCard>
    </AuthLayout>
  );
}
