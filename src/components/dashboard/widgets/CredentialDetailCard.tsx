import { useState } from 'react';
import { Copy, Check, Calendar, User, Building2, FileJson, ShieldCheck, AlertTriangle, Clock, XCircle, Download, QrCode } from 'lucide-react';
import { WidgetCard } from './WidgetCard';
import { Modal } from '@/components/dashboard/Modal';
import { QRCodeSVG } from 'qrcode.react';
import type { DemoCredential } from '@/lib/demo-data';

interface CredentialDetailCardProps {
  credential: DemoCredential;
  onRevoke?: () => void;
  delay?: number;
}

const statusConfig: Record<string, { bg: string; color: string; label: string; icon: typeof ShieldCheck }> = {
  verified: { bg: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)', label: 'Verified', icon: ShieldCheck },
  pending: { bg: 'rgba(245,158,11,0.12)', color: 'var(--warning)', label: 'Pending', icon: Clock },
  expired: { bg: 'rgba(100,116,139,0.1)', color: 'var(--text-subtle)', label: 'Expired', icon: AlertTriangle },
  revoked: { bg: 'rgba(239,68,68,0.12)', color: 'var(--error)', label: 'Revoked', icon: XCircle },
};

function CopyableRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border p-2.5" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
      <div className="min-w-0">
        <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">{label}</p>
        <p className="mt-0.5 truncate font-mono text-xs">{value}</p>
      </div>
      <button onClick={handleCopy} aria-label={`Copy ${label}`} className="shrink-0 text-subtle transition-colors hover:text-[var(--accent-bright)]">
        {copied ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}

export function CredentialDetailCard({ credential, onRevoke, delay = 0 }: CredentialDetailCardProps) {
  const [showQR, setShowQR] = useState(false);
  const [showJSON, setShowJSON] = useState(false);
  const sc = statusConfig[credential.status];
  const StatusIcon = sc.icon;
  const Icon = credential.icon as typeof ShieldCheck;

  const vcJSON = {
    '@context': ['https://www.w3.org/2018/credentials/v1'],
    id: `urn:uuid:${credential.id}`,
    type: ['VerifiableCredential', credential.type],
    issuer: { id: credential.issuerDid, name: credential.issuer },
    issuanceDate: credential.issued,
    expirationDate: credential.expiry,
    credentialSubject: { id: credential.subjectDid, name: credential.subject, ...Object.fromEntries(credential.claims.map((c) => [c.label, c.value])) },
    proof: { type: credential.proofType, proofValue: credential.proofValue, verificationMethod: `${credential.issuerDid}#key-1` },
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(vcJSON, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement('a');
    link.href = url;
    link.download = `${credential.name.replace(/\s+/g, '_')}_vc.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <WidgetCard delay={delay} title="Credential Details">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: sc.bg }}>
              <Icon className="h-6 w-6" style={{ color: sc.color }} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-bold leading-snug">{credential.name}</p>
              <p className="mt-0.5 text-xs text-subtle">{credential.description}</p>
            </div>
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-2 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: sc.bg }}>
            <StatusIcon className="h-4 w-4 shrink-0" style={{ color: sc.color }} />
            <span className="text-sm font-semibold" style={{ color: sc.color }}>{sc.label}</span>
            {credential.status === 'revoked' && credential.revocationDate && (
              <span className="ml-auto text-2xs text-subtle">Revoked {credential.revocationDate}</span>
            )}
          </div>

          {/* Revocation notice */}
          {credential.revoked && credential.revocationReason && (
            <div className="rounded-xl border p-3" style={{ borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.06)' }}>
              <p className="text-xs font-semibold" style={{ color: 'var(--error)' }}>Revocation Reason</p>
              <p className="mt-1 text-xs text-muted">{credential.revocationReason}</p>
            </div>
          )}

          {/* Issuer + Subject */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-subtle" />
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Issuer</p>
              </div>
              <p className="mt-1 text-sm font-semibold">{credential.issuer}</p>
              <p className="mt-0.5 truncate font-mono text-2xs text-subtle">{credential.issuerDid}</p>
            </div>
            <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-subtle" />
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Subject</p>
              </div>
              <p className="mt-1 text-sm font-semibold">{credential.subject}</p>
              <p className="mt-0.5 truncate font-mono text-2xs text-subtle">{credential.subjectDid}</p>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-subtle" />
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Issued</p>
              </div>
              <p className="mt-1 text-sm font-semibold">{credential.issued}</p>
            </div>
            <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-subtle" />
                <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Expires</p>
              </div>
              <p className="mt-1 text-sm font-semibold">{credential.expiry}</p>
            </div>
          </div>

          {/* Claims */}
          <div>
            <p className="mb-2 text-2xs font-semibold uppercase tracking-wider text-subtle">Claims</p>
            <div className="space-y-1.5">
              {credential.claims.map((claim) => (
                <CopyableRow key={claim.label} label={claim.label} value={claim.value} />
              ))}
            </div>
          </div>

          {/* Proof */}
          <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
              <p className="text-2xs font-semibold uppercase tracking-wider text-subtle">Cryptographic Proof</p>
            </div>
            <p className="mt-1 text-xs font-semibold">{credential.proofType}</p>
            <p className="mt-0.5 truncate font-mono text-2xs text-subtle">{credential.proofValue}</p>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setShowQR(true)} className="btn-secondary !py-2 justify-center text-sm">
              <QrCode className="h-4 w-4" />
              QR Verify
            </button>
            <button onClick={() => setShowJSON(true)} className="btn-secondary !py-2 justify-center text-sm">
              <FileJson className="h-4 w-4" />
              View JSON
            </button>
            <button onClick={handleDownload} className="btn-secondary !py-2 justify-center text-sm">
              <Download className="h-4 w-4" />
              Export
            </button>
            {credential.status === 'verified' && onRevoke && (
              <button onClick={onRevoke} className="rounded-xl border py-2 text-sm font-semibold transition-colors" style={{ borderColor: 'rgba(239,68,68,0.3)', color: 'var(--error)', background: 'rgba(239,68,68,0.06)' }}>
                <XCircle className="mr-1 inline h-4 w-4" />
                Revoke
              </button>
            )}
          </div>
        </div>
      </WidgetCard>

      {/* QR Verification Modal */}
      <Modal open={showQR} onClose={() => setShowQR(false)} title="QR Verification" size="sm">
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border)', background: '#ffffff' }}>
            <QRCodeSVG value={JSON.stringify(vcJSON)} size={200} level="M" marginSize={2} fgColor="#04130d" bgColor="#ffffff" />
          </div>
          <p className="text-center text-sm text-muted">Scan this QR code to verify the credential's authenticity and cryptographic proof.</p>
          <code className="w-full truncate text-center font-mono text-2xs text-subtle">{credential.id}</code>
        </div>
      </Modal>

      {/* JSON Viewer Modal */}
      <Modal open={showJSON} onClose={() => setShowJSON(false)} title="Verifiable Credential JSON" size="lg">
        <div className="space-y-3">
          <div className="flex justify-end">
            <button onClick={handleDownload} className="btn-secondary !py-2 text-sm">
              <Download className="h-4 w-4" />
              Download
            </button>
          </div>
          <pre className="overflow-x-auto rounded-xl border p-4 font-mono text-2xs leading-relaxed" style={{ borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--text-muted)' }}>
            {JSON.stringify(vcJSON, null, 2)}
          </pre>
        </div>
      </Modal>
    </>
  );
}
