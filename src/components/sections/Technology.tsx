import { useState } from 'react';
import {
  FileBadge,
  KeyRound,
  Server,
  Plug,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface TechItem {
  name: string;
  detail: string;
}

interface TechCategory {
  icon: LucideIcon;
  title: string;
  description: string;
  items: TechItem[];
}

const CATEGORIES: TechCategory[] = [
  {
    icon: FileBadge,
    title: 'Standards',
    description: 'Built on open, interoperable identity standards.',
    items: [
      { name: 'W3C DID Core', detail: 'Decentralized identifier specification' },
      { name: 'VC Data Model', detail: 'Verifiable credentials data model 1.1' },
      { name: 'DIF Presentation Exchange', detail: 'Claim request and sharing protocol' },
      { name: 'JSON-LD', detail: 'Linked data proofs for credentials' },
    ],
  },
  {
    icon: KeyRound,
    title: 'Cryptography',
    description: 'Modern, audited cryptographic primitives.',
    items: [
      { name: 'Ed25519', detail: 'EdDSA signatures for fast verification' },
      { name: 'BBS+', detail: 'Zero-knowledge selective disclosure signatures' },
      { name: 'secp256k1', detail: 'EVM-compatible ECDSA signatures' },
      { name: 'AES-256-GCM', detail: 'Authenticated encryption for vault storage' },
    ],
  },
  {
    icon: Server,
    title: 'Infrastructure',
    description: 'Globally distributed, edge-first architecture.',
    items: [
      { name: 'Edge Network', detail: '300+ POPs with sub-50ms verification' },
      { name: 'IPFS Storage', detail: 'Content-addressed credential replication' },
      { name: 'HSM Key Vault', detail: 'FIPS 140-2 Level 3 hardware security modules' },
      { name: 'Multi-region HA', detail: '99.99% uptime with automatic failover' },
    ],
  },
  {
    icon: Plug,
    title: 'Integrations',
    description: 'Connect with the tools and chains you already use.',
    items: [
      { name: 'OAuth 2.0 / OIDC', detail: 'Drop-in replacement for traditional auth' },
      { name: 'SIOP v2', detail: 'Self-issued OpenID provider for wallets' },
      { name: 'EVM Chains', detail: 'Ethereum, Polygon, Arbitrum, Base' },
      { name: 'Cosmos SDK', detail: 'IBC-compatible identity resolution' },
    ],
  },
];

export function Technology() {
  return (
    <section id="technology" className="section-pad relative">
      <div className="container-pad">
        <SectionHeading
          eyebrow="Technology"
          title="A stack built on open standards"
          description="Every layer of DID Wallet is built on audited, interoperable standards — so your identity infrastructure works with anything."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {CATEGORIES.map((category, i) => (
            <Reveal key={category.title} delay={i * 100}>
              <TechCard category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechCard({ category }: { category: TechCategory }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = category.icon;

  return (
    <div
      className="gradient-border group rounded-2xl border border-default p-6 transition-all duration-300 hover:shadow-card-hover"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full items-start gap-4 text-left"
        aria-expanded={expanded}
      >
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
          style={{ background: 'rgba(16,185,129,0.12)' }}
        >
          <Icon className="h-6 w-6" style={{ color: 'var(--accent-bright)' }} />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-xl font-bold tracking-tight">{category.title}</h3>
          <p className="mt-1 text-sm text-muted">{category.description}</p>
        </div>
      </button>

      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: expanded ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <ul className="mt-5 space-y-2.5 border-t border-default pt-5" style={{ borderColor: 'var(--border)' }}>
            {category.items.map((item) => (
              <li key={item.name} className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium">{item.name}</span>
                <span className="text-right text-xs text-subtle">{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Always-visible summary chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item.name}
            className="rounded-full border border-default px-2.5 py-1 text-xs font-medium text-subtle"
            style={{ borderColor: 'var(--border)' }}
          >
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}
