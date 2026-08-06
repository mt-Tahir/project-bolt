import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { LifeBuoy, Mail, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { FormWrapper } from '@/components/auth/FormWrapper';
import { FormInput } from '@/components/auth/FormInput';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { AuthBanner } from '@/components/auth/AuthBanner';
import { isValidEmail } from '@/auth/validation';

export function AccountRecoveryPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [errors, setErrors] = useState<{ email?: string; key?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { email?: string; key?: string } = {};
    if (!email.trim()) next.email = 'Email is required';
    else if (!isValidEmail(email)) next.email = 'Enter a valid email address';
    if (!recoveryKey.trim()) next.key = 'Recovery key is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/auth/reset-password');
    }, 1500);
  };

  return (
    <AuthLayout showIllustration={false}>
      <FormWrapper
        title="Recover your account"
        subtitle="Use your email and recovery key to restore access to your DID Wallet."
      >
        <AuthBanner
          icon={LifeBuoy}
          tone="info"
          title="Account recovery"
          description="You'll need the recovery key you saved when you first set up your wallet."
        />

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
          <FormInput
            label="Email address"
            type="email"
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            error={errors.email}
            success={email.length > 0 && !errors.email && isValidEmail(email)}
            autoComplete="email"
          />

          <FormInput
            label="Recovery key"
            icon={LifeBuoy}
            value={recoveryKey}
            onChange={(e) => {
              setRecoveryKey(e.target.value);
              if (errors.key) setErrors((p) => ({ ...p, key: undefined }));
            }}
            error={errors.key}
            hint="Found in your wallet settings or the backup file you downloaded."
            autoComplete="off"
          />

          <LoadingButton type="submit" loading={loading} fullWidth>
            Recover account
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>
        </form>
      </FormWrapper>
    </AuthLayout>
  );
}
