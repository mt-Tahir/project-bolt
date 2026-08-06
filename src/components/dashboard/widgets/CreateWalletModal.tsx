import { useState, type FormEvent } from 'react';
import { Wallet, KeyRound, Shield, Sparkles } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { FormInput } from '@/components/auth/FormInput';
import { PasswordField } from '@/components/auth/PasswordField';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { RecoveryPhraseModal } from './RecoveryPhraseModal';

interface CreateWalletModalProps {
  open: boolean;
  onClose: () => void;
}

const WALLET_TYPES = [
  { id: 'hd', label: 'HD Wallet', description: 'Hierarchical deterministic wallet with multiple keys', icon: Wallet },
  { id: 'single', label: 'Single Key', description: 'Simple wallet with one cryptographic key pair', icon: KeyRound },
  { id: 'hardware', label: 'Hardware', description: 'Wallet backed by a hardware security key', icon: Shield },
];

export function CreateWalletModal({ open, onClose }: CreateWalletModalProps) {
  const [step, setStep] = useState<'type' | 'details' | 'recovery'>('type');
  const [walletType, setWalletType] = useState('hd');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ name?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setStep('type');
    setName('');
    setPassword('');
    setErrors({});
    onClose();
  };

  const handleDetailsSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; password?: string } = {};
    if (!name.trim()) next.name = 'Wallet name is required';
    if (!password) next.password = 'Password is required';
    else if (password.length < 8) next.password = 'Password must be at least 8 characters';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('recovery');
    }, 1200);
  };

  return (
    <>
      <Modal open={open && step !== 'recovery'} onClose={handleClose} title="Create New Wallet" description="Set up a new decentralized identity wallet." size="md">
        {step === 'type' && (
          <div className="space-y-3">
            {WALLET_TYPES.map((type) => {
              const Icon = type.icon;
              const selected = walletType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setWalletType(type.id)}
                  className="flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200"
                  style={{
                    borderColor: selected ? 'var(--accent-bright)' : 'var(--border)',
                    background: selected ? 'rgba(16,185,129,0.04)' : 'var(--bg)',
                    boxShadow: selected ? '0 0 0 1px var(--accent-bright)' : 'none',
                  }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ background: selected ? 'rgba(16,185,129,0.1)' : 'var(--bg-muted)' }}>
                    <Icon className="h-5 w-5" style={{ color: selected ? 'var(--accent-bright)' : 'var(--text-subtle)' }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{type.label}</p>
                    <p className="mt-0.5 text-xs text-subtle">{type.description}</p>
                  </div>
                  <div className="h-4 w-4 rounded-full border-2 transition-colors" style={{ borderColor: selected ? 'var(--accent-bright)' : 'var(--border-strong)', background: selected ? 'var(--accent-bright)' : 'transparent' }} />
                </button>
              );
            })}
            <LoadingButton fullWidth onClick={() => setStep('details')}>
              Continue
            </LoadingButton>
          </div>
        )}

        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} className="space-y-4" noValidate>
            <FormInput
              label="Wallet name"
              icon={Wallet}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
              }}
              error={errors.name}
              success={name.length > 0 && !errors.name}
              placeholder="My Identity Wallet"
            />
            <PasswordField
              label="Encryption password"
              value={password}
              onChange={(v) => {
                setPassword(v);
                if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
              }}
              error={errors.password}
              showStrength
            />
            <div className="flex gap-2">
              <button type="button" onClick={() => setStep('type')} className="btn-secondary flex-1 justify-center !py-2.5 text-sm">
                Back
              </button>
              <LoadingButton type="submit" loading={loading} className="flex-1">
                <Sparkles className="h-4 w-4" />
                Create wallet
              </LoadingButton>
            </div>
          </form>
        )}
      </Modal>

      <RecoveryPhraseModal open={open && step === 'recovery'} onClose={handleClose} />
    </>
  );
}
