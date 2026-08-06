import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { FormWrapper } from '@/components/auth/FormWrapper';
import { PasswordField } from '@/components/auth/PasswordField';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { AuthBanner } from '@/components/auth/AuthBanner';
import { Mail } from 'lucide-react';

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { password?: string; confirm?: string } = {};
    if (!password) next.password = 'Password is required';
    else if (password.length < 8) next.password = 'Password must be at least 8 characters';
    if (!confirm) next.confirm = 'Please confirm your password';
    else if (password !== confirm) next.confirm = 'Passwords do not match';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/auth/password-changed');
    }, 1500);
  };

  return (
    <AuthLayout showIllustration={false}>
      <FormWrapper
        title="Set a new password"
        subtitle="Choose a strong password for your DID Wallet account."
      >
        <AuthBanner
          icon={Mail}
          tone="info"
          title="Reset link verified"
          description="Your identity has been confirmed. You can now set a new password."
        />

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
          <PasswordField
            label="New password"
            value={password}
            onChange={(v) => {
              setPassword(v);
              if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
            }}
            error={errors.password}
            showStrength
            autoComplete="new-password"
          />

          <PasswordField
            label="Confirm new password"
            value={confirm}
            onChange={(v) => {
              setConfirm(v);
              if (errors.confirm) setErrors((p) => ({ ...p, confirm: undefined }));
            }}
            error={errors.confirm}
            autoComplete="new-password"
          />

          <LoadingButton type="submit" loading={loading} fullWidth>
            Reset password
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>
        </form>
      </FormWrapper>
    </AuthLayout>
  );
}
