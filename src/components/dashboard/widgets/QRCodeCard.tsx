import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, Download, Maximize2 } from 'lucide-react';
import { Modal } from '@/components/dashboard/Modal';
import { WidgetCard } from './WidgetCard';

interface QRCodeCardProps {
  did: string;
  delay?: number;
}

export function QRCodeCard({ did, delay = 0 }: QRCodeCardProps) {
  const [copied, setCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(did).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const svg = document.getElementById('did-qr-code');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${did.replace(/:/g, '_')}_qr.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <WidgetCard delay={delay} title="DID QR Code">
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border)', background: '#ffffff' }}>
            <QRCodeSVG
              id="did-qr-code"
              value={did}
              size={160}
              level="M"
              marginSize={1}
              fgColor="#04130d"
              bgColor="#ffffff"
            />
          </div>
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between gap-2 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              <code className="flex-1 truncate font-mono text-xs">{did}</code>
              <button onClick={handleCopy} aria-label="Copy DID" className="shrink-0 text-subtle transition-colors hover:text-[var(--accent-bright)]">
                {copied ? <Check className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={handleDownload} className="btn-secondary !py-2 justify-center text-sm">
                <Download className="h-4 w-4" />
                Save
              </button>
              <button onClick={() => setZoomOpen(true)} className="btn-secondary !py-2 justify-center text-sm">
                <Maximize2 className="h-4 w-4" />
                Zoom
              </button>
            </div>
          </div>
        </div>
      </WidgetCard>

      <Modal open={zoomOpen} onClose={() => setZoomOpen(false)} title="DID QR Code" size="sm">
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-2xl border p-6" style={{ borderColor: 'var(--border)', background: '#ffffff' }}>
            <QRCodeSVG value={did} size={240} level="M" marginSize={2} fgColor="#04130d" bgColor="#ffffff" />
          </div>
          <code className="w-full truncate text-center font-mono text-xs text-subtle">{did}</code>
          <button onClick={handleDownload} className="btn-secondary !py-2 w-full justify-center text-sm">
            <Download className="h-4 w-4" />
            Download SVG
          </button>
        </div>
      </Modal>
    </>
  );
}
