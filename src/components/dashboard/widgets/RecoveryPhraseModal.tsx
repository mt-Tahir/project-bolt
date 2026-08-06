import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Copy, Check, ShieldCheck, AlertTriangle } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Modal } from '@/components/dashboard/Modal';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { DEMO_RECOVERY_PHRASE } from '@/lib/demo-data';

interface RecoveryPhraseModalProps {
  open: boolean;
  onClose: () => void;
}

export function RecoveryPhraseModal({ open, onClose }: RecoveryPhraseModalProps) {
  const reduced = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(DEMO_RECOVERY_PHRASE.join(' ')).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClose = () => {
    setRevealed(false);
    setConfirmed(false);
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Recovery Phrase" description="Your 12-word recovery phrase is the master key to your wallet." size="lg">
      <div className="space-y-5">
        {/* Warning banner */}
        <div className="flex items-start gap-3 rounded-xl border p-4" style={{ borderColor: 'rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.08)' }}>
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--warning)' }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--warning)' }}>Never share your recovery phrase</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">Anyone with this phrase can access your wallet. Store it offline in a secure location.</p>
          </div>
        </div>

        {/* Phrase grid */}
        <div className="relative rounded-2xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {DEMO_RECOVERY_PHRASE.map((word, i) => (
              <motion.div
                key={i}
                initial={reduced ? undefined : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-2 rounded-lg border px-3 py-2"
                style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
              >
                <span className="text-2xs font-semibold text-subtle">{i + 1}</span>
                <span className="font-mono text-sm font-medium" style={{ filter: revealed ? 'none' : 'blur(6px)' }}>
                  {word}
                </span>
              </motion.div>
            ))}
          </div>

          {!revealed && (
            <div className="absolute inset-0 flex items-center justify-center rounded-2xl" style={{ background: 'rgba(6,11,20,0.4)' }}>
              <button
                onClick={() => setRevealed(true)}
                className="btn-secondary !py-2 text-sm"
              >
                <Eye className="h-4 w-4" />
                Reveal phrase
              </button>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setRevealed((v) => !v)} className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors hover:border-strong" style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}>
            {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {revealed ? 'Hide' : 'Reveal'}
          </button>
          <button onClick={handleCopy} disabled={!revealed} className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors hover:border-strong disabled:opacity-40" style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}>
            {copied ? <Check className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Confirmation */}
        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
          <button
            type="button"
            role="checkbox"
            aria-checked={confirmed}
            onClick={() => setConfirmed((v) => !v)}
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors"
            style={{
              background: confirmed ? 'var(--accent-bright)' : 'transparent',
              borderColor: confirmed ? 'var(--accent-bright)' : 'var(--border-strong)',
            }}
          >
            {confirmed && <Check className="h-3 w-3" style={{ color: '#04130d' }} />}
          </button>
          <span className="text-sm text-muted">I have safely stored my recovery phrase offline and understand it cannot be recovered if lost.</span>
        </label>

        <LoadingButton fullWidth disabled={!confirmed}>
          <ShieldCheck className="h-4 w-4" />
          Confirm backup
        </LoadingButton>
      </div>
    </Modal>
  );
}
