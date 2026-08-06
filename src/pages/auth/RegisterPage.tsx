import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { FormWrapper } from '@/components/auth/FormWrapper';
import { FormInput } from '@/components/auth/FormInput';
import { PasswordField } from '@/components/auth/PasswordField';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { SocialLoginButtons } from '@/components/auth/SocialLoginButtons';
import { DividerWithText, AuthLinkBar } from '@/components/auth/AuthBits';
import { isValidEmail } from '@/auth/validation';
import { useAuth } from '@/auth/AuthContext';

export function RegisterPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; email?: string; password?: string } = {};
    if (!name.trim()) next.name = 'Full name is required';
    if (!email.trim()) next.email = 'Email is required';
    else if (!isValidEmail(email)) next.email = 'Enter a valid email address';
    if (!password) next.password = 'Password is required';
    else if (password.length < 8) next.password = 'Password must be at least 8 characters';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    const { error } = await signUp(email, password, name);
    setLoading(false);

    if (error) {
      setErrors({ form: error });
      return;
    }

    setSuccess(true);
    setTimeout(() => navigate('/app/dashboard'), 2000);
  };

  if (success) {
    return (
      <AuthLayout>
        <FormWrapper title="Account created" subtitle="Welcome to DID Wallet. Redirecting you to your dashboard...">
          <div className="flex flex-col items-center gap-4 py-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: 'rgba(16,185,129,0.1)' }}>
              <CheckCircle2 className="h-8 w-8" style={{ color: 'var(--accent-bright)' }} />
            </div>
          </div>
        </FormWrapper>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <FormWrapper
        title="Create your account"
        subtitle="Start building with self-sovereign identity in minutes."
        footer={<AuthLinkBar text="Already have an account?" linkText="Sign in" to="/auth/login" />}
      >
        {errors.form && (
          <div className="mb-4 rounded-xl border p-3 text-sm" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.08)', color: 'var(--error)' }}>
            {errors.form}
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <FormInput
            label="Full name"
            icon={User}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            error={errors.name}
            success={name.length > 0 && !errors.name}
            autoComplete="name"
          />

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

          <PasswordField
            label="Create password"
            value={password}
            onChange={(v) => {
              setPassword(v);
              if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
            }}
            error={errors.password}
            showStrength
            autoComplete="new-password"
          />

          <p className="text-xs leading-relaxed text-subtle">
            By creating an account, you agree to our{' '}
            <Link to="/" className="font-medium underline" style={{ color: 'var(--accent-bright)' }}>Terms</Link> and{' '}
            <Link to="/" className="font-medium underline" style={{ color: 'var(--accent-bright)' }}>Privacy Policy</Link>.
          </p>

          <LoadingButton type="submit" loading={loading} fullWidth>
            Create account
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>
        </form>

        <DividerWithText>or sign up with</DividerWithText>
        <SocialLoginButtons />
      </FormWrapper>
    </AuthLayout>
  );
}
