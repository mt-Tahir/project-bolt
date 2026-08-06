import { Upload, Zap } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { FormInput } from '@/components/auth/FormInput';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { useState, type FormEvent } from 'react';

interface ReceiveCredentialModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReceiveCredentialModal({ open, onClose }: ReceiveCredentialModalProps) {
  const [offerUrl, setOfferUrl] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setOfferUrl('');
    setError(undefined);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!offerUrl.trim()) {
      setError('Credential offer URL is required');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClose();
    }, 1500);
  };

  return (
    <Modal open={open} onClose={handleClose} title="Receive Credential" description="Accept a credential offer from an issuer via URL or QR code." size="md">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormInput
          label="Credential offer URL"
          icon={Upload}
          value={offerUrl}
          onChange={(e) => {
            setOfferUrl(e.target.value);
            if (error) setError(undefined);
          }}
          error={error}
          success={offerUrl.length > 0 && !error}
          placeholder="https://issuer.example/offer/..."
          hint="Paste the credential offer URL shared by the issuer"
        />
        <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
            <p className="text-xs text-muted">The issuer will be asked to prove ownership before the credential is stored in your wallet.</p>
          </div>
        </div>
        <LoadingButton type="submit" loading={loading} fullWidth>
          <Upload className="h-4 w-4" />
          Accept credential
        </LoadingButton>
      </form>
    </Modal>
  );
}
