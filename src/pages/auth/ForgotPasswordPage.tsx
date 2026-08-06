import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { FormWrapper } from '@/components/auth/FormWrapper';
import { FormInput } from '@/components/auth/FormInput';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { AuthLinkBar } from '@/components/auth/AuthBits';
import { isValidEmail } from '@/auth/validation';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/auth/reset-password');
    }, 1500);
  };

  return (
    <AuthLayout showIllustration={false}>
      <FormWrapper
        title="Forgot your password?"
        subtitle="Enter your email address and we'll send you a link to reset your password."
        footer={<AuthLinkBar text="Remember your password?" linkText="Back to sign in" to="/auth/login" />}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <FormInput
            label="Email address"
            type="email"
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            error={error}
            success={email.length > 0 && !error && isValidEmail(email)}
            autoComplete="email"
          />

          <LoadingButton type="submit" loading={loading} fullWidth>
            Send reset link
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>
        </form>

        <Link
          to="/auth/login"
          className="mt-6 flex items-center justify-center gap-1.5 text-sm text-muted transition-colors hover:text-[var(--text)]"
        >
          Back to sign in
        </Link>
      </FormWrapper>
    </AuthLayout>
  );
}
