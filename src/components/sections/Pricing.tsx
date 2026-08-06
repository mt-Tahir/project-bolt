import { useState } from 'react';
import { Check, X, ArrowRight, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

type Cycle = 'monthly' | 'yearly';

interface Plan {
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  features: string[];
  excluded: string[];
  cta: string;
  highlighted?: boolean;
  icon: LucideIcon;
}

const PLANS: Plan[] = [
  {
    name: 'Starter',
    description: 'For developers and small teams building their first identity flow.',
    monthly: 0,
    yearly: 0,
    icon: ArrowRight,
    cta: 'Start Free',
    features: [
      'Up to 1,000 credentials / month',
      'W3C DID creation & resolution',
      'Basic verifiable credential issuance',
      'Community support',
      '1 project',
    ],
    excluded: ['Zero-knowledge proofs', 'Custom branding', 'SLA guarantee'],
  },
  {
    name: 'Professional',
    description: 'For growing teams that need scale, analytics, and ZK proofs.',
    monthly: 199,
    yearly: 1990,
    icon: Check,
    highlighted: true,
    cta: 'Start 14-day Trial',
    features: [
      'Up to 100,000 credentials / month',
      'Zero-knowledge proof issuance',
      'Custom branding & domain',
      'Analytics dashboard',
      'Priority email support',
      '10 projects',
      '99.9% uptime SLA',
    ],
    excluded: ['Dedicated HSM', 'On-premise deployment'],
  },
  {
    name: 'Enterprise',
    description: 'For organizations with compliance, scale, and security requirements.',
    monthly: -1,
    yearly: -1,
    icon: Check,
    cta: 'Contact Sales',
    features: [
      'Unlimited credentials',
      'Dedicated HSM key vault',
      'On-premise / hybrid deployment',
      'SOC 2, GDPR, eIDAS compliance',
      '24/7 dedicated support',
      'Unlimited projects',
      'Custom SLA & DPA',
      'White-glove migration',
    ],
    excluded: [],
  },
];

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>('yearly');

  return (
    <section id="pricing" className="section-pad relative">
      <div className="container-pad">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          description="Start free, scale when you are ready. No hidden fees, no per-credential surprises."
        />

        {/* Toggle */}
        <Reveal className="mt-8 flex items-center justify-center">
          <div className="inline-flex items-center rounded-full border border-default p-1" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
            {(['monthly', 'yearly'] as Cycle[]).map((c) => (
              <button
                key={c}
                onClick={() => setCycle(c)}
                className="relative rounded-full px-5 py-2 text-sm font-semibold transition-colors"
                style={{
                  background: cycle === c ? 'linear-gradient(120deg, #34d399, #10b981)' : 'transparent',
                  color: cycle === c ? '#04130d' : 'var(--text-muted)',
                }}
              >
                {c === 'monthly' ? 'Monthly' : 'Yearly'}
                {c === 'yearly' && (
                  <span
                    className="ml-1.5 rounded-full px-1.5 py-0.5 text-2xs font-bold"
                    style={{
                      background: cycle === c ? 'rgba(255,255,255,0.25)' : 'rgba(16,185,129,0.15)',
                      color: cycle === c ? '#04130d' : 'var(--accent-bright)',
                    }}
                  >
                    -17%
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Plans */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <PlanCard plan={plan} cycle={cycle} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, cycle }: { plan: Plan; cycle: Cycle }) {
  const Icon = plan.icon;
  const price = cycle === 'monthly' ? plan.monthly : plan.yearly;
  const isCustom = price === -1;
  const isFree = price === 0;
  const displayPrice = isCustom ? 'Custom' : isFree ? '$0' : `$${price.toLocaleString()}`;
  const period = isCustom || isFree ? '' : cycle === 'monthly' ? '/mo' : '/yr';

  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${plan.highlighted ? 'shadow-glow' : ''}`}
      style={{
        borderColor: plan.highlighted ? 'var(--accent-bright)' : 'var(--border)',
        background: plan.highlighted ? 'var(--bg-elevated)' : 'var(--bg-elevated)',
        boxShadow: plan.highlighted ? '0 0 40px -10px rgba(16,185,129,0.25)' : undefined,
      }}
    >
      {plan.highlighted && (
        <span
          className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold"
          style={{ background: 'linear-gradient(120deg, #34d399, #10b981)', color: '#04130d' }}
        >
          MOST POPULAR
        </span>
      )}

      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.12)' }}>
          <Icon className="h-4.5 w-4.5" style={{ color: 'var(--accent-bright)' }} />
        </div>
        <h3 className="font-display text-xl font-bold">{plan.name}</h3>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted">{plan.description}</p>

      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-4xl font-bold tracking-tight">{displayPrice}</span>
        {period && <span className="text-sm text-subtle">{period}</span>}
      </div>

      <button
        className={`mt-6 w-full justify-center ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`}
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      >
        {plan.cta}
      </button>

      <div className="mt-7 border-t border-default pt-6" style={{ borderColor: 'var(--border)' }}>
        <ul className="space-y-3">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm">
              <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-bright)' }} />
              <span>{feature}</span>
            </li>
          ))}
          {plan.excluded.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-subtle">
              <X className="mt-0.5 h-4 w-4 shrink-0 opacity-50" />
              <span className="line-through">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
