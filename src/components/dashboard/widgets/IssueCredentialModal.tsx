import { useState, type FormEvent } from 'react';
import { FileBadge, Send } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { FormInput } from '@/components/auth/FormInput';
import { LoadingButton } from '@/components/auth/LoadingButton';
import { DEMO_CREDENTIAL_TEMPLATES } from '@/lib/demo-data';

interface IssueCredentialModalProps {
  open: boolean;
  onClose: () => void;
}

export function IssueCredentialModal({ open, onClose }: IssueCredentialModalProps) {
  const [step, setStep] = useState<'template' | 'details'>('template');
  const [templateId, setTemplateId] = useState('');
  const [recipientDid, setRecipientDid] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [errors, setErrors] = useState<{ recipientDid?: string; recipientName?: string; template?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setStep('template');
    setTemplateId('');
    setRecipientDid('');
    setRecipientName('');
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { recipientDid?: string; recipientName?: string } = {};
    if (!recipientDid.trim()) next.recipientDid = 'Recipient DID is required';
    if (!recipientName.trim()) next.recipientName = 'Recipient name is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handleClose();
    }, 1500);
  };

  const selectedTemplate = DEMO_CREDENTIAL_TEMPLATES.find((t) => t.id === templateId);

  return (
    <Modal open={open} onClose={handleClose} title="Issue Credential" description="Create and send a verifiable credential to a recipient." size="md">
      {step === 'template' && (
        <div className="space-y-3">
          {DEMO_CREDENTIAL_TEMPLATES.map((t) => {
            const Icon = t.icon;
            const selected = templateId === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTemplateId(t.id)}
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
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="mt-0.5 text-xs text-subtle">{t.description}</p>
                </div>
                <div className="h-4 w-4 rounded-full border-2 transition-colors" style={{ borderColor: selected ? 'var(--accent-bright)' : 'var(--border-strong)', background: selected ? 'var(--accent-bright)' : 'transparent' }} />
              </button>
            );
          })}
          <LoadingButton fullWidth disabled={!templateId} onClick={() => setStep('details')}>
            Continue
          </LoadingButton>
        </div>
      )}

      {step === 'details' && selectedTemplate && (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Template summary */}
          <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
            <div className="flex items-center gap-2">
              <FileBadge className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
              <p className="text-sm font-semibold">{selectedTemplate.name}</p>
            </div>
            <p className="mt-1 text-xs text-subtle">{selectedTemplate.category}</p>
          </div>

          <FormInput
            label="Recipient name"
            value={recipientName}
            onChange={(e) => {
              setRecipientName(e.target.value);
              if (errors.recipientName) setErrors((p) => ({ ...p, recipientName: undefined }));
            }}
            error={errors.recipientName}
            success={recipientName.length > 0 && !errors.recipientName}
            placeholder="Jane Doe"
          />
          <FormInput
            label="Recipient DID"
            value={recipientDid}
            onChange={(e) => {
              setRecipientDid(e.target.value);
              if (errors.recipientDid) setErrors((p) => ({ ...p, recipientDid: undefined }));
            }}
            error={errors.recipientDid}
            success={recipientDid.length > 0 && !errors.recipientDid}
            placeholder="did:web:jane.doe"
            hint="The DID of the credential holder"
          />

          {/* Fields preview */}
          <div>
            <p className="mb-2 text-2xs font-semibold uppercase tracking-wider text-subtle">Credential Fields</p>
            <div className="flex flex-wrap gap-1.5">
              {selectedTemplate.fields.map((field) => (
                <span key={field} className="rounded-lg border px-2.5 py-1 text-xs font-medium" style={{ borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--text-muted)' }}>
                  {field}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={() => setStep('template')} className="btn-secondary flex-1 justify-center !py-2.5 text-sm">
              Back
            </button>
            <LoadingButton type="submit" loading={loading} className="flex-1">
              <Send className="h-4 w-4" />
              Issue credential
            </LoadingButton>
          </div>
        </form>
      )}
    </Modal>
  );
}
