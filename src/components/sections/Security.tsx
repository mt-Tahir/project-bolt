import {
  Lock,
  ShieldCheck,
  FileCheck,
  Fingerprint,
  Server,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Compliance {
  name: string;
  description: string;
  icon: LucideIcon;
}

const COMPLIANCE: Compliance[] = [
  { name: 'SOC 2 Type II', description: 'Annual third-party audited security controls.', icon: ShieldCheck },
  { name: 'GDPR', description: 'Full data subject rights and data residency controls.', icon: FileCheck },
  { name: 'ISO 27001', description: 'Certified information security management system.', icon: Lock },
  { name: 'eIDAS', description: 'Qualified electronic signature compliance (EU).', icon: Fingerprint },
];

interface Metric {
  label: string;
  value: number;
  suffix: string;
}

const METRICS: Metric[] = [
  { label: 'Encryption strength', value: 100, suffix: '%' },
  { label: 'Audit coverage', value: 98, suffix: '%' },
  { label: 'Key rotation rate', value: 95, suffix: '%' },
  { label: 'Threat detection', value: 99, suffix: '%' },
];

export function Security() {
  return (
    <section id="security" className="section-pad relative overflow-hidden">
      {/* Dark premium tint */}
      <div
        className="absolute inset-0 -z-[1]"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(6,11,20,0.6), transparent)' }}
      />

      <div className="container-pad">
        <SectionHeading
          eyebrow="Security"
          title="Enterprise-grade security, built in"
          description="From hardware-backed key management to continuous compliance monitoring, security is the foundation — not an afterthought."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Visualization */}
          <Reveal>
            <SecurityVisualization />
          </Reveal>

          {/* Compliance + metrics */}
          <div className="flex flex-col gap-6">
            <Reveal delay={100}>
              <div className="grid grid-cols-2 gap-4">
                {COMPLIANCE.map((item) => (
                  <ComplianceCard key={item.name} item={item} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="rounded-2xl border border-default p-6" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
                <h4 className="mb-5 font-display text-lg font-bold">Security posture</h4>
                <div className="space-y-5">
                  {METRICS.map((metric) => (
                    <ProgressMetric key={metric.label} metric={metric} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecurityVisualization() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-default"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      {/* Concentric rings */}
      <div className="relative flex h-full w-full items-center justify-center">
        {[1, 2, 3, 4].map((ring) => (
          <div
            key={ring}
            className="absolute rounded-full border"
            style={{
              width: `${ring * 22}%`,
              height: `${ring * 22}%`,
              borderColor: 'rgba(16,185,129,0.15)',
              animation: reduced ? undefined : `spin-slow ${20 + ring * 8}s linear infinite`,
              animationDirection: ring % 2 === 0 ? 'reverse' : 'normal',
            }}
          />
        ))}

        {/* Orbiting dots */}
        {[0, 120, 240].map((angle, i) => (
          <div
            key={angle}
            className="absolute"
            style={{
              width: '60%',
              height: '60%',
              animation: reduced ? undefined : `spin-slow ${15 + i * 3}s linear infinite`,
            }}
          >
            <div
              className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full"
              style={{
                background: i === 0 ? '#34d399' : i === 1 ? '#22d3ee' : '#10b981',
                boxShadow: `0 0 12px ${i === 0 ? 'rgba(52,211,153,0.6)' : i === 1 ? 'rgba(34,211,238,0.6)' : 'rgba(16,185,129,0.6)'}`,
              }}
            />
          </div>
        ))}

        {/* Center shield */}
        <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(34,211,238,0.15))' }}>
          <div className="absolute inset-0 animate-pulse-ring rounded-full border" style={{ borderColor: 'rgba(16,185,129,0.4)' }} />
          <ShieldCheck className="h-9 w-9" style={{ color: 'var(--accent-bright)' }} />
        </div>
      </div>

      {/* Corner labels */}
      <div className="absolute left-4 top-4 flex items-center gap-1.5 text-xs text-subtle">
        <Server className="h-3.5 w-3.5" />
        <span className="font-mono">HSM-backed</span>
      </div>
      <div className="absolute bottom-4 right-4 flex items-center gap-1.5 text-xs text-subtle">
        <Lock className="h-3.5 w-3.5" />
        <span className="font-mono">AES-256-GCM</span>
      </div>
    </div>
  );
}

function ComplianceCard({ item }: { item: Compliance }) {
  const Icon = item.icon;
  return (
    <div className="group flex flex-col gap-2 rounded-xl border border-default p-4 transition-colors hover:border-strong"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.1)' }}>
          <Icon className="h-4.5 w-4.5" style={{ color: 'var(--accent-bright)' }} />
        </div>
        <span className="text-sm font-semibold">{item.name}</span>
      </div>
      <p className="text-xs leading-relaxed text-subtle">{item.description}</p>
    </div>
  );
}

function ProgressMetric({ metric }: { metric: Metric }) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true });
  const reduced = usePrefersReducedMotion();
  const width = inView || reduced ? `${metric.value}%` : '0%';

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-muted">{metric.label}</span>
        <span className="font-mono font-semibold" style={{ color: 'var(--accent-bright)' }}>
          {metric.value}{metric.suffix}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full" style={{ background: 'var(--bg-muted)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width,
            background: 'linear-gradient(90deg, #10b981, #22d3ee)',
          }}
        />
      </div>
    </div>
  );
}
