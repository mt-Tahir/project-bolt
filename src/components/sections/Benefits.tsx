import {
  Users,
  ShieldCheck,
  Zap,
  Globe2,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useCountUp } from '@/hooks/useCountUp';

interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
  visual: 'wallet' | 'verify' | 'privacy';
}

const BENEFITS: Benefit[] = [
  {
    icon: Users,
    title: 'Put users in control of their data',
    description:
      'Individuals hold their own credentials in an encrypted wallet on their device. No phone-home, no data harvesting — identity that respects privacy by default.',
    visual: 'wallet',
  },
  {
    icon: Zap,
    title: 'Verify in milliseconds, not days',
    description:
      'Verifiers check credential authenticity and revocation status instantly with a single API call. Eliminate manual review and reduce onboarding friction by 90%.',
    visual: 'verify',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-preserving by design',
    description:
      'Zero-knowledge proofs let users prove age, eligibility, or attributes without exposing raw data. Meet GDPR and eIDAS requirements without compromising security.',
    visual: 'privacy',
  },
];

interface Stat {
  end: number;
  suffix: string;
  label: string;
  decimals?: number;
}

const STATS: Stat[] = [
  { end: 12, suffix: 'M+', label: 'Credentials issued' },
  { end: 340, suffix: '+', label: 'Enterprise customers' },
  { end: 99.99, suffix: '%', label: 'Platform uptime', decimals: 2 },
  { end: 42, suffix: '', label: 'Countries served' },
];

export function Benefits() {
  return (
    <section id="benefits" className="section-pad relative">
      <div className="container-pad">
        <SectionHeading
          eyebrow="Benefits"
          title="Why teams choose DID Wallet"
          description="From privacy-first architecture to instant verification, DID Wallet delivers identity infrastructure that scales with you."
        />

        {/* Alternating rows */}
        <div className="mt-16 flex flex-col gap-16 md:gap-24">
          {BENEFITS.map((benefit, i) => (
            <BenefitRow key={benefit.title} benefit={benefit} index={i} />
          ))}
        </div>

        {/* Stats band */}
        <Reveal className="mt-20">
          <div className="grid grid-cols-2 gap-6 rounded-2xl border border-default p-8 md:grid-cols-4 md:p-10"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          >
            {STATS.map((stat) => (
              <StatItem key={stat.label} stat={stat} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BenefitRow({ benefit, index }: { benefit: Benefit; index: number }) {
  const Icon = benefit.icon;
  const reversed = index % 2 === 1;

  return (
    <div className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${reversed ? 'md:[direction:rtl]' : ''}`}>
      <Reveal className="[direction:ltr]">
        <div className="flex flex-col items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.12)' }}>
            <Icon className="h-6 w-6" style={{ color: 'var(--accent-bright)' }} />
          </div>
          <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{benefit.title}</h3>
          <p className="text-base leading-relaxed text-muted md:text-lg">{benefit.description}</p>
        </div>
      </Reveal>

      <Reveal delay={120} className="[direction:ltr]">
        <BenefitVisual visual={benefit.visual} />
      </Reveal>
    </div>
  );
}

function BenefitVisual({ visual }: { visual: Benefit['visual'] }) {
  if (visual === 'wallet') {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-default p-6"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}
      >
        <div className="flex h-full flex-col justify-center gap-3">
          {['Identity Card', 'Diploma', 'License', 'Passport'].map((item, i) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-default p-3 animate-fade-up"
              style={{
                borderColor: 'var(--border)',
                background: 'var(--bg-elevated)',
                animationDelay: `${i * 0.1}s`,
                opacity: 0,
                animationFillMode: 'forwards',
              }}
            >
              <div className="h-8 w-8 rounded-lg" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))' }} />
              <span className="text-sm font-medium">{item}</span>
              <ShieldCheck className="ml-auto h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual === 'verify') {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-default p-6"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}
      >
        <div className="flex h-full flex-col items-center justify-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-dashed animate-spin-slow" style={{ borderColor: 'rgba(16,185,129,0.3)' }} />
            <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ background: 'rgba(16,185,129,0.15)' }}>
              <ShieldCheck className="h-7 w-7" style={{ color: 'var(--accent-bright)' }} />
            </div>
          </div>
          <p className="font-mono text-sm font-medium" style={{ color: 'var(--accent-bright)' }}>Verified in 187ms</p>
          <div className="w-full max-w-xs space-y-1.5">
            {['Signature valid', 'Not revoked', 'Issuer trusted'].map((check) => (
              <div key={check} className="flex items-center gap-2 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent-bright)' }} />
                {check}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-default p-6"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}
    >
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <div className="relative">
          <div className="flex h-20 w-20 items-center justify-center rounded-full" style={{ background: 'rgba(16,185,129,0.1)' }}>
            <Globe2 className="h-9 w-9" style={{ color: 'var(--accent-bright)' }} />
          </div>
          <div className="absolute -inset-2 animate-pulse-ring rounded-full border" style={{ borderColor: 'rgba(16,185,129,0.3)' }} />
        </div>
        <div className="text-center">
          <p className="font-mono text-sm font-medium">Age: 25+</p>
          <p className="mt-1 text-xs text-subtle">No birthdate revealed</p>
        </div>
        <div className="flex gap-2">
          {['Name', 'DOB', 'Address'].map((field) => (
            <span key={field} className="rounded-full px-3 py-1 text-xs font-medium text-subtle line-through" style={{ background: 'var(--bg-elevated)' }}>
              {field}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatItem({ stat }: { stat: Stat }) {
  const { ref, formatted } = useCountUp({ end: stat.end, suffix: stat.suffix, decimals: stat.decimals ?? 0 });
  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
      <span ref={ref} className="font-display text-3xl font-bold tracking-tight md:text-4xl" style={{ color: 'var(--accent-bright)' }}>
        {formatted}
      </span>
      <span className="mt-1.5 text-sm text-muted">{stat.label}</span>
    </div>
  );
}
