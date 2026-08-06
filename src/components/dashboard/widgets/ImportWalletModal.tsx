import { useState, type FormEvent } from 'react';
import { Upload, FileText } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { FormInput } from '@/components/auth/FormInput';
import { PasswordField } from '@/components/auth/PasswordField';
import { LoadingButton } from '@/components/auth/LoadingButton';

interface ImportWalletModalProps {
  open: boolean;
  onClose: () => void;
}

type ImportMethod = 'phrase' | 'file';

export function ImportWalletModal({ open, onClose }: ImportWalletModalProps) {
  const [method, setMethod] = useState<ImportMethod>('phrase');
  const [phrase, setPhrase] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ phrase?: string; name?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setMethod('phrase');
    setPhrase('');
    setName('');
    setPassword('');
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { phrase?: string; name?: string; password?: string } = {};
    if (method === 'phrase' && !phrase.trim()) next.phrase = 'Recovery phrase is required';
    if (!name.trim()) next.name = 'Wallet name is required';
    if (!password) next.password = 'Password is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClose();
    }, 1200);
  };

  return (
    <Modal open={open} onClose={handleClose} title="Import Wallet" description="Restore an existing wallet from a recovery phrase or backup file." size="md">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Method toggle */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMethod('phrase')}
            className="flex items-center gap-2 rounded-xl border p-3 text-sm font-medium transition-all"
            style={{
              borderColor: method === 'phrase' ? 'var(--accent-bright)' : 'var(--border)',
              background: method === 'phrase' ? 'rgba(16,185,129,0.04)' : 'var(--bg)',
            }}
          >
            <FileText className="h-4 w-4" style={{ color: method === 'phrase' ? 'var(--accent-bright)' : 'var(--text-subtle)' }} />
            Recovery phrase
          </button>
          <button
            type="button"
            onClick={() => setMethod('file')}
            className="flex items-center gap-2 rounded-xl border p-3 text-sm font-medium transition-all"
            style={{
              borderColor: method === 'file' ? 'var(--accent-bright)' : 'var(--border)',
              background: method === 'file' ? 'rgba(16,185,129,0.04)' : 'var(--bg)',
            }}
          >
            <Upload className="h-4 w-4" style={{ color: method === 'file' ? 'var(--accent-bright)' : 'var(--text-subtle)' }} />
            Backup file
          </button>
        </div>

        {method === 'phrase' ? (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted">Recovery phrase</label>
            <textarea
              value={phrase}
              onChange={(e) => {
                setPhrase(e.target.value);
                if (errors.phrase) setErrors((p) => ({ ...p, phrase: undefined }));
              }}
              placeholder="Enter your 12 or 24-word recovery phrase..."
              rows={3}
              className="w-full rounded-xl border bg-transparent px-4 py-3 font-mono text-sm outline-none transition-all"
              style={{
                borderColor: errors.phrase ? 'var(--error)' : 'var(--border-strong)',
                color: 'var(--text)',
                boxShadow: phrase && !errors.phrase ? '0 0 0 3px rgba(16,185,129,0.12)' : 'none',
              }}
            />
            {errors.phrase && <p className="mt-1 text-xs" style={{ color: 'var(--error)' }}>{errors.phrase}</p>}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed p-8 text-center" style={{ borderColor: 'var(--border-strong)' }}>
            <Upload className="mx-auto h-8 w-8 text-subtle" />
            <p className="mt-3 text-sm font-medium">Drop your backup file here</p>
            <p className="mt-1 text-xs text-subtle">or click to browse — .json, .bak files supported</p>
          </div>
        )}

        <FormInput
          label="Wallet name"
          icon={FileText}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
          error={errors.name}
          success={name.length > 0 && !errors.name}
          placeholder="Imported Wallet"
        />

        <PasswordField
          label="Encryption password"
          value={password}
          onChange={(v) => {
            setPassword(v);
            if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
          }}
          error={errors.password}
        />

        <LoadingButton type="submit" loading={loading} fullWidth>
          <Upload className="h-4 w-4" />
          Import wallet
        </LoadingButton>
      </form>
    </Modal>
  );
}
