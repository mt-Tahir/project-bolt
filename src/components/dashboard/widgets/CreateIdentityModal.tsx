import { useState, type FormEvent } from 'react';
import { Fingerprint, Sparkles, Upload } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { FormInput } from '@/components/auth/FormInput';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { DEMO_DID_METHODS } from '@/lib/demo-data';

interface CreateIdentityModalProps {
  open: boolean;
  onClose: () => void;
  mode: 'create' | 'import';
}

export function CreateIdentityModal({ open, onClose, mode }: CreateIdentityModalProps) {
  const [step, setStep] = useState<'method' | 'details'>('method');
  const [method, setMethod] = useState('did:web');
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [errors, setErrors] = useState<{ name?: string; identifier?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setStep('method');
    setMethod('did:web');
    setName('');
    setIdentifier('');
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; identifier?: string } = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!identifier.trim()) next.identifier = mode === 'create' ? 'Identifier is required' : 'DID is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClose();
    }, 1500);
  };

  const title = mode === 'create' ? 'Create New Identity' : 'Import Identity';
  const description = mode === 'create'
    ? 'Create a new decentralized identifier on your chosen network.'
    : 'Import an existing DID by providing its identifier and document.';

  return (
    <Modal open={open} onClose={handleClose} title={title} description={description} size="md">
      {step === 'method' && (
        <div className="space-y-3">
          {DEMO_DID_METHODS.map((m) => {
            const Icon = m.icon;
            const selected = method === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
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
                  <p className="font-mono text-sm font-semibold">{m.label}</p>
                  <p className="mt-0.5 text-xs text-subtle">{m.description}</p>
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
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <FormInput
            label="Identity name"
            icon={Fingerprint}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            error={errors.name}
            success={name.length > 0 && !errors.name}
            placeholder="My Identity"
          />
          <FormInput
            label={mode === 'create' ? 'Identifier (e.g. username)' : 'DID to import'}
            icon={mode === 'create' ? Sparkles : Upload}
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (errors.identifier) setErrors((p) => ({ ...p, identifier: undefined }));
            }}
            error={errors.identifier}
            success={identifier.length > 0 && !errors.identifier}
            placeholder={mode === 'create' ? 'alex.chen' : 'did:web:alex.chen'}
            hint={`Method: ${method}`}
          />
          <div className="flex gap-2">
            <button type="button" onClick={() => setStep('method')} className="btn-secondary flex-1 justify-center !py-2.5 text-sm">
              Back
            </button>
            <LoadingButton type="submit" loading={loading} className="flex-1">
              {mode === 'create' ? (
                <>
                  <Sparkles className="h-4 w-4" />
                  Create identity
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" />
                  Import identity
                </>
              )}
            </LoadingButton>
          </div>
        </form>
      )}
    </Modal>
  );
}
