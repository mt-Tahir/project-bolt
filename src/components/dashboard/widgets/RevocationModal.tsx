import { useState, type FormEvent } from 'react';
import { AlertTriangle, XCircle } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { LoadingButton } from '@/components/auth/LoadingButton';
import type { DemoCredential } from '@/lib/demo-data';

interface RevocationModalProps {
  open: boolean;
  onClose: () => void;
  credential: DemoCredential | null;
}

export function RevocationModal({ open, onClose, credential }: RevocationModalProps) {
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setReason('');
    setLoading(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClose();
    }, 1200);
  };

  if (!credential) return null;

  return (
    <Modal open={open} onClose={handleClose} title="Revoke Credential" description={`You are about to revoke "${credential.name}" issued by ${credential.issuer}.`} size="md">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="flex items-start gap-3 rounded-xl border p-3" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.06)' }}>
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--error)' }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--error)' }}>This action cannot be undone</p>
            <p className="mt-1 text-xs text-muted">Revoking this credential will invalidate it permanently. The credential holder will no longer be able to use it for verification.</p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold" htmlFor="revocation-reason">Reason for revocation</label>
          <textarea
            id="revocation-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Credential was issued in error, information has changed..."
            rows={3}
            className="w-full rounded-xl border bg-transparent p-3 text-sm outline-none transition-colors focus:border-strong"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text)', resize: 'none' }}
          />
        </div>

        <div className="flex gap-2">
          <button type="button" onClick={handleClose} className="btn-secondary flex-1 justify-center !py-2.5 text-sm">
            Cancel
          </button>
          <LoadingButton type="submit" loading={loading} className="flex-1" style={{ background: 'rgba(239,68,68,0.9)' }}>
            <XCircle className="h-4 w-4" />
            Revoke credential
          </LoadingButton>
        </div>
      </form>
    </Modal>
  );
}
