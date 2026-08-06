import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { VerificationCard } from '@/components/auth/VerificationCard';
import { OtpInput } from '@/components/auth/OtpInput';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { AuthBanner } from '@/components/auth/AuthBanner';

export function DeviceVerificationPage() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleComplete = (value: string) => {
    if (value.length === 6) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/');
      }, 1200);
    }
  };

  const handleSubmit = () => {
    if (otp.join('').length < 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 1200);
  };

  return (
    <AuthLayout showIllustration={false}>
      <VerificationCard
        icon={Smartphone}
        title="Verify your device"
        description="We noticed a sign-in from a new device. Enter the code we sent to your registered phone number."
      >
        <div className="flex flex-col gap-6">
          <AuthBanner
            icon={Smartphone}
            tone="info"
            title="Code sent"
            description="A 6-digit verification code was sent to •••• ••• 4892."
          />

          <OtpInput value={otp} onChange={setOtp} onComplete={handleComplete} />

          <LoadingButton onClick={handleSubmit} loading={loading} fullWidth>
            Verify device
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>

          <button className="text-center text-sm font-medium text-muted transition-colors hover:text-[var(--accent-bright)]">
            Didn't receive a code? Resend
          </button>
        </div>
      </VerificationCard>
    </AuthLayout>
  );
}
