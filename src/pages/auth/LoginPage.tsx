import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { FormWrapper } from '@/components/auth/FormWrapper';
import { FormInput } from '@/components/auth/FormInput';
import { PasswordField } from '@/components/auth/PasswordField';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { RememberMeCheckbox } from '@/components/auth/RememberMeCheckbox';
import { SocialLoginButtons } from '@/components/auth/SocialLoginButtons';
import { DividerWithText, AuthLinkBar } from '@/components/auth/AuthBits';
import { isValidEmail } from '@/auth/validation';
import { useAuth } from '@/auth/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) next.email = 'Email is required';
    else if (!isValidEmail(email)) next.email = 'Enter a valid email address';
    if (!password) next.password = 'Password is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      setErrors({ form: error });
      return;
    }

    navigate('/app/dashboard');
  };

  return (
    <AuthLayout>
      <FormWrapper
        title="Welcome back"
        subtitle="Sign in to your DID Wallet account to continue."
        footer={<AuthLinkBar text="Don't have an account?" linkText="Sign up" to="/auth/register" />}
      >
        {errors.form && (
          <div className="mb-4 rounded-xl border p-3 text-sm" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.08)', color: 'var(--error)' }}>
            {errors.form}
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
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
            value={password}
            onChange={(v) => {
              setPassword(v);
              if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
            }}
            error={errors.password}
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between">
            <RememberMeCheckbox checked={remember} onChange={setRemember} />
            <Link
              to="/auth/forgot-password"
              className="text-sm font-medium transition-colors hover:text-[var(--accent-bright)]"
              style={{ color: 'var(--accent-bright)' }}
            >
              Forgot password?
            </Link>
          </div>

          <LoadingButton type="submit" loading={loading} fullWidth>
            Sign in
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>
        </form>

        <DividerWithText>or continue with</DividerWithText>
        <SocialLoginButtons />
      </FormWrapper>
    </AuthLayout>
  );
}
