import {
  ShieldCheck,
  KeyRound,
  Eye,
  Repeat2,
  Database,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  span: string;
  accent: string;
}

const FEATURES: Feature[] = [
  {
    icon: ShieldCheck,
    title: 'Decentralized Identity',
    description:
      'Create and manage W3C DID identifiers that you fully control. No central authority, no single point of failure — your identity lives with you.',
    span: 'md:col-span-2 md:row-span-2',
    accent: 'rgba(16,185,129,0.18)',
  },
  {
    icon: KeyRound,
    title: 'Verifiable Credentials',
    description:
      'Issue, hold, and present cryptographically signed credentials that any verifier can trust without contacting the issuer.',
    span: 'md:col-span-2',
    accent: 'rgba(34,211,238,0.18)',
  },
  {
    icon: Eye,
    title: 'Zero-Knowledge Proofs',
    description: 'Prove attributes about yourself without revealing the underlying data. Selective disclosure, by design.',
    span: '',
    accent: 'rgba(16,185,129,0.18)',
  },
  {
    icon: Repeat2,
    title: 'Cross-Chain Interop',
    description: 'Move identity across Ethereum, Polygon, and Cosmos with standardized DID methods and resolution.',
    span: '',
    accent: 'rgba(34,211,238,0.18)',
  },
  {
    icon: Database,
    title: 'Self-Sovereign Storage',
    description:
      'Encrypted credential vault with IPFS-backed replication. Your data, your keys, your rules — recoverable, portable, private.',
    span: 'md:col-span-2',
    accent: 'rgba(16,185,129,0.18)',
  },
  {
    icon: Zap,
    title: 'Instant Verification',
    description: 'Verify any credential in under 200ms with cached revocation status and signature pre-checks.',
    span: '',
    accent: 'rgba(34,211,238,0.18)',
  },
];

export function Features() {
  return (
    <section id="features" className="section-pad relative">
      <div className="container-pad">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to build with identity"
          description="A complete toolkit for decentralized identity — from issuance to verification, built on open standards."
        />

        <div className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 md:grid-cols-4 md:gap-5">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 80} className={feature.span}>
              <BentoCard feature={feature} large={feature.span.includes('row-span-2')} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoCard({ feature, large }: { feature: Feature; large: boolean }) {
  const Icon = feature.icon;
  return (
    <div className="gradient-border group relative flex h-full flex-col overflow-hidden rounded-2xl border border-default p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: feature.accent }}
      />

      <div className="relative flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{ background: feature.accent }}
        >
          <Icon className="h-5.5 w-5.5" style={{ color: 'var(--accent-bright)' }} />
        </div>
      </div>

      <h3 className={`relative mt-5 font-display font-bold tracking-tight ${large ? 'text-2xl' : 'text-lg'}`}>
        {feature.title}
      </h3>
      <p className={`relative mt-2 text-muted leading-relaxed ${large ? 'text-base' : 'text-sm'}`}>
        {feature.description}
      </p>

      {large && (
        <div className="relative mt-auto pt-6">
          <div className="flex flex-wrap gap-2">
            {['W3C DID', 'VC Data Model', 'DID Resolution', 'JSON-LD'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-default px-3 py-1 text-xs font-medium text-subtle"
                style={{ borderColor: 'var(--border)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
