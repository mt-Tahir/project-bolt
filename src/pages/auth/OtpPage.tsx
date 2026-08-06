import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { VerificationCard } from '@/components/auth/VerificationCard';
import { OtpInput } from '@/components/auth/OtpInput';
import { LoadingButton } from '@/components/auth/LoadingButton';

export function OtpPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleComplete = (value: string) => {
    if (value.length === 6) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/auth/two-factor');
      }, 1200);
    }
  };

  const handleSubmit = () => {
    if (otp.join('').length < 6) {
      setError('Please enter all 6 digits');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/auth/two-factor');
    }, 1200);
  };

  return (
    <AuthLayout showIllustration={false}>
      <VerificationCard
        icon={ShieldCheck}
        title="Enter verification code"
        description="We sent a 6-digit code to your registered authenticator app. Enter it below to continue."
      >
        <div className="flex flex-col gap-6">
          <OtpInput value={otp} onChange={setOtp} onComplete={handleComplete} />

          {error && <p className="text-center text-sm" style={{ color: 'var(--error)' }}>{error}</p>}

          <LoadingButton onClick={handleSubmit} loading={loading} fullWidth>
            Verify code
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>

          <button
            className="text-center text-sm font-medium text-muted transition-colors hover:text-[var(--accent-bright)]"
          >
            Didn't receive a code? Resend
          </button>
        </div>
      </VerificationCard>
    </AuthLayout>
  );
}
