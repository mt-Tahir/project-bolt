import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Copy, Check, Download, ArrowRight } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { VerificationCard } from '@/components/auth/VerificationCard';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { AuthBanner } from '@/components/auth/AuthBanner';

const BACKUP_CODES = [
  'DW7K-A9F2-Q4M8',
  'X3RT-B6LP-W8NC',
  'H2JK-F9PD-T5YZ',
  'V4MN-C7QB-R3KA',
  'E8WX-G5SL-U2DH',
  'P6YB-N3TK-J9FE',
  'L1QC-M8ZS-A4RV',
  'T9GD-P2WK-X7HN',
];

export function BackupCodesPage() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(BACKUP_CODES.join('\n')).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 1200);
  };

  return (
    <AuthLayout showIllustration={false}>
      <VerificationCard
        icon={KeyRound}
        title="Save your backup codes"
        description="These one-time codes let you access your account if you lose your authenticator. Store them somewhere safe."
      >
        <div className="flex flex-col gap-5">
          <AuthBanner
            icon={KeyRound}
            tone="warning"
            title="You won't be able to see these again"
            description="Copy or download them now. Each code can only be used once."
          />

          <div className="rounded-xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
            <div className="grid grid-cols-2 gap-2">
              {BACKUP_CODES.map((code) => (
                <div
                  key={code}
                  className="rounded-lg border px-3 py-2 text-center font-mono text-sm font-medium"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
                >
                  {code}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleCopy}
              className="btn-secondary justify-center"
            >
              {copied ? <Check className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy all'}
            </button>
            <button className="btn-secondary justify-center">
              <Download className="h-4 w-4" />
              Download
            </button>
          </div>

          <LoadingButton onClick={handleContinue} loading={loading} fullWidth>
            I've saved my codes
            <ArrowRight className="h-4 w-4" />
          </LoadingButton>
        </div>
      </VerificationCard>
    </AuthLayout>
  );
}
