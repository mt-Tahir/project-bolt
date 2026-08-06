import { ArrowRight, Play, ShieldCheck, KeyRound, Fingerprint, Globe2, CheckCircle2 } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const TRUST_BADGES = [
  { label: 'W3C DID 1.0', icon: ShieldCheck },
  { label: 'Verifiable Credentials', icon: CheckCircle2 },
  { label: 'DIF Interop', icon: Globe2 },
  { label: 'GDPR Ready', icon: KeyRound },
];

export function Hero() {
  const reduced = usePrefersReducedMotion();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28 pb-16 md:pt-32">
      <div className="container-pad relative z-10 flex flex-col items-center">
        {/* Announcement pill */}
        <button
          onClick={() => scrollTo('features')}
          className="group mb-8 inline-flex items-center gap-2 rounded-full border border-default bg-elevated px-4 py-1.5 text-sm transition-colors hover:border-strong"
          style={{ borderColor: 'var(--border)', background: 'var(--glass)' }}
        >
          <span className="flex h-2 w-2">
            <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full opacity-75" style={{ background: 'var(--accent-bright)' }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent-bright)' }} />
          </span>
          <span className="font-medium">Now supporting W3C DID Core 1.0</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>

        {/* Headline */}
        <h1 className="font-display text-center text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span
            className={reduced ? 'block' : 'block animate-fade-up'}
            style={{ animationDelay: '0.1s', opacity: reduced ? 1 : undefined }}
          >
            Own your identity.
          </span>
          <span
            className={`block gradient-text-animated ${reduced ? '' : 'animate-fade-up'}`}
            style={{ animationDelay: '0.25s', opacity: reduced ? 1 : undefined }}
          >
            Verify anything.
          </span>
        </h1>

        <p
          className={`mt-6 max-w-2xl text-center text-lg leading-relaxed text-muted sm:text-xl ${reduced ? '' : 'animate-fade-up'}`}
          style={{ animationDelay: '0.4s', opacity: reduced ? 1 : undefined }}
        >
          DID Wallet is a self-sovereign identity platform for issuing, holding, and verifying
          verifiable credentials. Built on W3C standards with zero-knowledge proofs and cross-chain
          interoperability.
        </p>

        {/* CTAs */}
        <div
          className={`mt-9 flex flex-col items-center gap-3 sm:flex-row ${reduced ? '' : 'animate-fade-up'}`}
          style={{ animationDelay: '0.55s', opacity: reduced ? 1 : undefined }}
        >
          <button onClick={() => scrollTo('pricing')} className="btn-primary w-full sm:w-auto">
            Get Started Free
            <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={() => scrollTo('features')} className="btn-secondary w-full sm:w-auto">
            <Play className="h-4 w-4" />
            Watch Demo
          </button>
        </div>

        {/* Trust badges */}
        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 ${reduced ? '' : 'animate-fade-in'}`}
          style={{ animationDelay: '0.7s', opacity: reduced ? 1 : undefined }}
        >
          {TRUST_BADGES.map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-sm text-subtle">
              <badge.icon className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
              <span className="font-medium">{badge.label}</span>
            </div>
          ))}
        </div>

        {/* Glass dashboard preview */}
        <HeroDashboard />
      </div>
    </section>
  );
}

function HeroDashboard() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="relative mt-16 w-full max-w-5xl">
      {/* Floating credential cards */}
      <FloatingCard
        className="absolute -left-4 top-12 z-20 hidden md:block"
        delay={reduced ? undefined : '0s'}
        animation={reduced ? undefined : 'float'}
        title="Education Diploma"
        issuer="MIT University"
        icon={ShieldCheck}
      />
      <FloatingCard
        className="absolute -right-4 top-24 z-20 hidden md:block"
        delay={reduced ? undefined : '1.5s'}
        animation={reduced ? undefined : 'float-slow'}
        title="Passport Credential"
        issuer="Gov Digital ID"
        icon={Fingerprint}
      />

      {/* Dashboard frame */}
      <div
        className={`relative overflow-hidden rounded-2xl border border-default shadow-card ${reduced ? '' : 'animate-scale-in'}`}
        style={{
          borderColor: 'var(--border-strong)',
          background: 'var(--glass)',
          backdropFilter: 'blur(24px) saturate(160%)',
          WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          animationDelay: '0.85s',
          opacity: reduced ? 1 : undefined,
        }}
      >
        {/* Top bar */}
        <div className="flex items-center gap-2 border-b border-default px-4 py-3" style={{ borderColor: 'var(--border)' }}>
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-amber-400/70" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
          <div className="ml-3 flex items-center gap-2 rounded-md bg-elevated px-3 py-1 text-xs text-subtle" style={{ background: 'var(--bg-muted)' }}>
            <Globe2 className="h-3 w-3" />
            app.didwallet.io/credentials
          </div>
        </div>

        {/* Dashboard content */}
        <div className="grid gap-4 p-5 md:grid-cols-3 md:p-6">
          {/* Identity summary */}
          <div className="md:col-span-1">
            <div className="rounded-xl border border-default p-4" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))' }}>
                  <Fingerprint className="h-6 w-6" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <div>
                  <p className="text-sm font-semibold">did:web:alex.chen</p>
                  <p className="text-xs text-subtle">Verified Identity</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Stat label="Credentials" value="8" />
                <Stat label="Shared" value="3" />
                <Stat label="Pending" value="1" />
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--accent-bright)' }}>
                <CheckCircle2 className="h-3.5 w-3.5" />
                All credentials verified
              </div>
            </div>
          </div>

          {/* Credential list */}
          <div className="md:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold">Recent Credentials</p>
              <button className="text-xs font-medium" style={{ color: 'var(--accent-bright)' }}>View all</button>
            </div>
            <div className="space-y-2.5">
              <CredentialRow icon={ShieldCheck} title="B.Sc. Computer Science" issuer="MIT University" status="Verified" />
              <CredentialRow icon={KeyRound} title="Professional License" issuer="IEEE" status="Verified" />
              <CredentialRow icon={Fingerprint} title="Age Verification" issuer="ID Check" status="Verified" />
              <CredentialRow icon={Globe2} title="Cross-Chain Membership" issuer="DIF Network" status="Pending" />
            </div>
          </div>
        </div>
      </div>

      {/* Glow under dashboard */}
      <div
        className="absolute -bottom-8 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.5), transparent 70%)' }}
      />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-subtle">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function CredentialRow({
  icon: Icon,
  title,
  issuer,
  status,
}: {
  icon: typeof ShieldCheck;
  title: string;
  issuer: string;
  status: string;
}) {
  const verified = status === 'Verified';
  return (
    <div className="flex items-center gap-3 rounded-lg border border-default p-3 transition-colors hover:border-strong" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.1)' }}>
        <Icon className="h-4.5 w-4.5" style={{ color: 'var(--accent-bright)' }} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="truncate text-xs text-subtle">{issuer}</p>
      </div>
      <span
        className="shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-semibold"
        style={
          verified
            ? { background: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' }
            : { background: 'rgba(245,158,11,0.12)', color: '#f59e0b' }
        }
      >
        {status}
      </span>
    </div>
  );
}

function FloatingCard({
  className,
  title,
  issuer,
  icon: Icon,
  delay,
  animation,
}: {
  className: string;
  title: string;
  issuer: string;
  icon: typeof ShieldCheck;
  delay?: string;
  animation?: string;
}) {
  return (
    <div
      className={`glass-strong rounded-xl border p-4 shadow-card-hover ${animation ? `animate-${animation}` : ''} ${className}`}
      style={{ borderColor: 'var(--glass-border)', animationDelay: delay }}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))' }}>
          <Icon className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
        </div>
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-subtle">{issuer}</p>
        </div>
      </div>
    </div>
  );
}
