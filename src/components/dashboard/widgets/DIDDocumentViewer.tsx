import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ChevronDown, FileJson, Download } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from './WidgetCard';
import type { DemoDIDDocument } from '@/lib/demo-data';

interface DIDDocumentViewerProps {
  document: DemoDIDDocument;
  delay?: number;
}

function CopyableField({ label, value }: { label: string; value: string }) {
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

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between p-3">
        <span className="text-sm font-semibold">{title}</span>
        <motion.span animate={{ rotate: open ? 0 : -90 }} transition={reduced ? undefined : { duration: 0.15 }}>
          <ChevronDown className="h-4 w-4 text-subtle" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduced ? undefined : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-2 p-3 pt-0">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DIDDocumentViewer({ document, delay = 0 }: DIDDocumentViewerProps) {
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(document, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement('a');
    link.href = url;
    link.download = `${document.id.replace(/:/g, '_')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <WidgetCard
      delay={delay}
      title="DID Document"
      action={
        <button onClick={handleDownload} className="flex items-center gap-1 text-xs font-semibold transition-colors hover:text-[var(--accent-bright)]" style={{ color: 'var(--accent-bright)' }}>
          <Download className="h-3 w-3" />
          Export
        </button>
      }
    >
      <div className="space-y-3">
        {/* Core fields */}
        <div className="space-y-2">
          <CopyableField label="DID" value={document.id} />
          <CopyableField label="Created" value={document.created} />
          <CopyableField label="Updated" value={document.updated} />
        </div>

        {/* Context */}
        <Section title="@context">
          {document['@context'].map((ctx, i) => (
            <CopyableField key={i} label={`Context ${i + 1}`} value={ctx} />
          ))}
        </Section>

        {/* Also Known As */}
        {document.alsoKnownAs.length > 0 && (
          <Section title="Also Known As">
            {document.alsoKnownAs.map((aka, i) => (
              <CopyableField key={i} label={`Alias ${i + 1}`} value={aka} />
            ))}
          </Section>
        )}

        {/* Verification Methods */}
        <Section title={`Verification Methods (${document.verificationMethod.length})`}>
          {document.verificationMethod.map((vm) => (
            <div key={vm.id} className="rounded-lg border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <div className="flex items-center gap-2">
                <FileJson className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-bright)' }} />
                <p className="truncate font-mono text-xs font-semibold">{vm.id}</p>
              </div>
              <div className="mt-2 space-y-1">
                <p className="text-xs text-subtle"><span className="font-semibold">Type:</span> {vm.type}</p>
                <p className="truncate text-xs text-subtle"><span className="font-semibold">Controller:</span> {vm.controller}</p>
                <p className="truncate font-mono text-2xs text-subtle"><span className="font-semibold">Public Key:</span> {vm.publicKey}</p>
              </div>
            </div>
          ))}
        </Section>

        {/* Authentication */}
        {document.authentication.length > 0 && (
          <Section title={`Authentication (${document.authentication.length})`}>
            {document.authentication.map((auth, i) => (
              <CopyableField key={i} label={`Method ${i + 1}`} value={auth} />
            ))}
          </Section>
        )}

        {/* Assertion Method */}
        {document.assertionMethod.length > 0 && (
          <Section title={`Assertion Method (${document.assertionMethod.length})`}>
            {document.assertionMethod.map((am, i) => (
              <CopyableField key={i} label={`Method ${i + 1}`} value={am} />
            ))}
          </Section>
        )}

        {/* Key Agreement */}
        {document.keyAgreement.length > 0 && (
          <Section title={`Key Agreement (${document.keyAgreement.length})`}>
            {document.keyAgreement.map((ka, i) => (
              <CopyableField key={i} label={`Method ${i + 1}`} value={ka} />
            ))}
          </Section>
        )}

        {/* Services */}
        {document.service.length > 0 && (
          <Section title={`Service Endpoints (${document.service.length})`}>
            {document.service.map((svc) => (
              <div key={svc.id} className="rounded-lg border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <p className="truncate font-mono text-xs font-semibold">{svc.id}</p>
                <p className="mt-1 text-xs text-subtle"><span className="font-semibold">Type:</span> {svc.type}</p>
                <p className="mt-0.5 truncate text-xs text-subtle"><span className="font-semibold">Endpoint:</span> {svc.serviceEndpoint}</p>
              </div>
            ))}
          </Section>
        )}
      </div>
    </WidgetCard>
  );
}
