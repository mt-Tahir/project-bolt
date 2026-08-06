import { Star, Quote } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const FEATURED: Testimonial = {
  quote:
    'DID Wallet replaced three legacy identity systems and cut our verification costs by 73%. The zero-knowledge proof feature alone transformed how we handle age verification for millions of users — without ever touching their raw data.',
  author: 'Sarah Mitchell',
  role: 'VP of Identity Engineering',
  company: 'FinTech Global',
};

const MARQUEE_TOP: Testimonial[] = [
  { quote: 'The fastest credential verification we have ever benchmarked.', author: 'James Park', role: 'CTO', company: 'Verida' },
  { quote: 'Compliance audit passed on the first try. Unprecedented.', author: 'Lena Ortiz', role: 'Security Lead', company: 'Helix Bank' },
  { quote: 'Onboarding dropped from 3 days to 4 minutes for our KYC flow.', author: 'David Chen', role: 'Head of Product', company: 'TrustLayer' },
  { quote: 'Our users finally feel in control of their own data.', author: 'Maya Patel', role: 'Privacy Officer', company: 'Civic Labs' },
];

const MARQUEE_BOTTOM: Testimonial[] = [
  { quote: 'Cross-chain identity that actually works. Game changer.', author: 'Tom Wright', role: 'Lead Architect', company: 'ChainBridge' },
  { quote: 'The SDK integration took one afternoon. One.', author: 'Aisha Khan', role: 'Staff Engineer', company: 'OrbitID' },
  { quote: 'We issue 2M credentials a month with zero downtime.', author: 'Ravi Menon', role: 'Platform Director', company: 'CredFlow' },
  { quote: 'Best developer experience in the identity space, period.', author: 'Claire Dubois', role: 'Engineering Manager', company: 'NovaPass' },
];

const ENTERPRISE = [
  'FinTech Global',
  'Helix Bank',
  'Verida',
  'TrustLayer',
  'Civic Labs',
  'ChainBridge',
  'OrbitID',
  'CredFlow',
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative overflow-hidden">
      <div className="container-pad">
        <SectionHeading
          eyebrow="Customers"
          title="Trusted by identity-first teams"
          description="From fintech to government, organizations rely on DID Wallet to issue and verify credentials at scale."
        />

        {/* Featured testimonial */}
        <Reveal className="mt-14">
          <div className="relative mx-auto max-w-4xl rounded-2xl border border-default p-8 md:p-12"
            style={{ borderColor: 'var(--border-strong)', background: 'var(--bg-elevated)' }}
          >
            <Quote className="absolute -top-5 left-8 h-10 w-10 rounded-xl p-2" style={{ background: 'var(--bg)', color: 'var(--accent-bright)', border: '1px solid var(--border)' }} />
            <div className="flex gap-1" style={{ color: '#f59e0b' }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-5 font-display text-xl font-medium leading-relaxed tracking-tight md:text-2xl">
              "{FEATURED.quote}"
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-bold" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))', color: 'var(--accent-bright)' }}>
                SM
              </div>
              <div>
                <p className="font-semibold">{FEATURED.author}</p>
                <p className="text-sm text-subtle">{FEATURED.role}, {FEATURED.company}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Marquee — full width */}
      <div className="mt-14 flex flex-col gap-4">
        <Marquee testimonials={MARQUEE_TOP} direction="normal" />
        <Marquee testimonials={MARQUEE_BOTTOM} direction="reverse" />
      </div>

      {/* Enterprise logos */}
      <div className="container-pad mt-14">
        <Reveal>
          <p className="text-center text-sm font-medium text-subtle">Powering identity for 340+ organizations</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-12">
            {ENTERPRISE.map((company) => (
              <span key={company} className="font-display text-lg font-bold tracking-tight text-subtle transition-colors hover:text-[var(--text)]">
                {company}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Marquee({ testimonials, direction }: { testimonials: Testimonial[]; direction: 'normal' | 'reverse' }) {
  const reduced = usePrefersReducedMotion();
  const doubled = [...testimonials, ...testimonials];
  const animClass = direction === 'normal' ? 'animate-marquee' : 'animate-marquee-reverse';

  return (
    <div className="mask-fade-x overflow-hidden">
      <div
        className={`flex w-max gap-4 ${reduced ? '' : animClass}`}
        style={reduced ? { flexWrap: 'wrap', justifyContent: 'center' } : undefined}
      >
        {doubled.map((t, i) => (
          <div
            key={`${t.author}-${i}`}
            className="flex w-80 shrink-0 flex-col gap-3 rounded-xl border border-default p-5"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          >
            <p className="text-sm leading-relaxed text-muted">"{t.quote}"</p>
            <div className="mt-auto">
              <p className="text-sm font-semibold">{t.author}</p>
              <p className="text-xs text-subtle">{t.role}, {t.company}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
