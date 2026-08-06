import { useState } from 'react';
import { Download, FileJson, Shield, Lock } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { PasswordField } from '@/components/auth/PasswordField';
import { LoadingButton } from '@/components/auth/LoadingButton';

interface ExportWalletModalProps {
  open: boolean;
  onClose: () => void;
  walletName?: string;
}

const EXPORT_FORMATS = [
  { id: 'encrypted', label: 'Encrypted JSON', description: 'Password-protected backup file', icon: FileJson },
  { id: 'keystore', label: 'Keystore', description: 'Standard keystore format', icon: Shield },
  { id: 'raw', label: 'Raw keys', description: 'Unencrypted — use with caution', icon: Lock },
];

export function ExportWalletModal({ open, onClose, walletName = 'wallet' }: ExportWalletModalProps) {
  const [format, setFormat] = useState('encrypted');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setFormat('encrypted');
    setPassword('');
    onClose();
  };

  const handleExport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClose();
    }, 1200);
  };

  return (
    <Modal open={open} onClose={handleClose} title="Export Wallet" description={`Create an encrypted backup of ${walletName}.`} size="md">
      <div className="space-y-4">
        <div className="space-y-2">
          {EXPORT_FORMATS.map((fmt) => {
            const Icon = fmt.icon;
            const selected = format === fmt.id;
            return (
              <button
                key={fmt.id}
                onClick={() => setFormat(fmt.id)}
                className="flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all"
                style={{
                  borderColor: selected ? 'var(--accent-bright)' : 'var(--border)',
                  background: selected ? 'rgba(16,185,129,0.04)' : 'var(--bg)',
                }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ background: selected ? 'rgba(16,185,129,0.1)' : 'var(--bg-muted)' }}>
                  <Icon className="h-5 w-5" style={{ color: selected ? 'var(--accent-bright)' : 'var(--text-subtle)' }} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{fmt.label}</p>
                  <p className="mt-0.5 text-xs text-subtle">{fmt.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {format !== 'raw' && (
          <div>
            <PasswordField
              label="Backup password"
              value={password}
              onChange={setPassword}
            />
            <p className="mt-1.5 text-xs text-subtle">This password will be required to restore your wallet.</p>
          </div>
        )}

        {format === 'raw' && (
          <div className="flex items-start gap-3 rounded-xl border p-4" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.08)' }}>
            <Lock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--error)' }} />
            <p className="text-xs leading-relaxed text-muted">Raw export is unencrypted. Anyone with this file can access your wallet. Only use this on trusted, offline devices.</p>
          </div>
        )}

        <LoadingButton onClick={handleExport} loading={loading} fullWidth disabled={format !== 'raw' && !password}>
          <Download className="h-4 w-4" />
          Export wallet
        </LoadingButton>
      </div>
    </Modal>
  );
}
