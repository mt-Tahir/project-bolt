import { useMemo, useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Getting Started',
    question: 'What is a decentralized identifier (DID)?',
    answer:
      'A DID is a globally unique identifier that you create and control yourself, without relying on a central registry. DIDs are resolved to DID documents containing cryptographic keys and service endpoints, enabling secure, peer-to-peer verification.',
  },
  {
    category: 'Getting Started',
    question: 'How long does it take to integrate DID Wallet?',
    answer:
      'Most teams issue their first credential within an afternoon using our SDKs. The quickstart guide walks through creating a DID, issuing a verifiable credential, and verifying it in under 50 lines of code.',
  },
  {
    category: 'Security',
    question: 'Where are cryptographic keys stored?',
    answer:
      'Keys are stored in an encrypted vault on the user device, backed by hardware security modules (HSMs) at FIPS 140-2 Level 3 for server-side operations. Private keys never leave the user control without explicit consent.',
  },
  {
    category: 'Security',
    question: 'Do you support zero-knowledge proofs?',
    answer:
      'Yes. DID Wallet supports BBS+ signatures for selective disclosure and zero-knowledge proof generation. Users can prove attributes like age or eligibility without revealing the underlying data.',
  },
  {
    category: 'Compliance',
    question: 'Is DID Wallet GDPR compliant?',
    answer:
      'Yes. The self-sovereign architecture means users hold their own data, which aligns with GDPR data minimization and portability principles. We offer EU data residency and full DPA support for enterprise customers.',
  },
  {
    category: 'Compliance',
    question: 'Which compliance certifications do you hold?',
    answer:
      'DID Wallet is SOC 2 Type II audited, ISO 27001 certified, and supports eIDAS qualified electronic signatures. Compliance reports are available under NDA for enterprise customers.',
  },
  {
    category: 'Integration',
    question: 'Can I replace my existing OAuth / OIDC login?',
    answer:
      'Yes. DID Wallet supports OIDC and SIOP v2, so you can use it as a drop-in replacement for traditional authentication. Existing user accounts can be migrated to DIDs without losing history.',
  },
  {
    category: 'Integration',
    question: 'Which blockchains are supported?',
    answer:
      'DID Wallet supports did:web, did:key, did:ethr (Ethereum, Polygon, Arbitrum, Base), and did:cosmos. Custom DID methods can be added through our resolver plugin system.',
  },
  {
    category: 'Pricing',
    question: 'What happens if I exceed my credential limit?',
    answer:
      'You will receive a notification at 80% and 100% of your limit. Credentials above the limit are queued and released when you upgrade or at the start of the next billing cycle — no service interruption.',
  },
  {
    category: 'Pricing',
    question: 'Do you offer a non-profit or open-source discount?',
    answer:
      'Yes. Registered non-profits, open-source projects, and educational institutions get 50% off the Professional plan. Contact our team with your details and we will set it up.',
  },
];

const CATEGORIES = ['All', ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];

export function Faq() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const q = query.toLowerCase().trim();
      const matchesQuery =
        q === '' ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <section id="faq" className="section-pad relative">
      <div className="container-pad">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know about DID Wallet. Cannot find what you are looking for? Reach out to our team."
        />

        {/* Search */}
        <Reveal className="mt-10 flex flex-col items-center gap-4">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full rounded-full border border-default bg-elevated py-3 pl-12 pr-4 text-sm outline-none transition-colors focus:border-strong"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)', color: 'var(--text)' }}
            />
          </div>

          {/* Category chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors"
                style={{
                  background: activeCategory === cat ? 'rgba(16,185,129,0.12)' : 'transparent',
                  color: activeCategory === cat ? 'var(--accent-bright)' : 'var(--text-muted)',
                  border: `1px solid ${activeCategory === cat ? 'rgba(16,185,129,0.3)' : 'var(--border)'}`,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Accordion — two column on desktop */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {filtered.map((item, i) => (
            <Reveal key={`${item.question}-${i}`} delay={i * 50}>
              <AccordionItem
                item={item}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted">No results for "{query}". Try a different search.</p>
        )}
      </div>
    </section>
  );
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="rounded-xl border border-default transition-colors"
      style={{ borderColor: isOpen ? 'var(--border-strong)' : 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
        aria-expanded={isOpen}
      >
        <div className="flex flex-col gap-1">
          <span className="text-2xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-bright)' }}>
            {item.category}
          </span>
          <span className="text-sm font-semibold md:text-base">{item.question}</span>
        </div>
        <div
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-default transition-transform duration-300"
          style={{ borderColor: 'var(--border-strong)', transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          <Plus className="h-4 w-4" />
        </div>
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}
