import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Fingerprint, Zap } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { Logo } from '@/components/ui/Logo';

export function WelcomePage() {
  const navigate = useNavigate();
  const reduced = usePrefersReducedMotion();

  const features = [
    { icon: ShieldCheck, title: 'Self-sovereign identity', description: 'Own and control your DIDs' },
    { icon: Fingerprint, title: 'Zero-knowledge proofs', description: 'Verify without revealing data' },
    { icon: Zap, title: 'Instant verification', description: 'Credentials checked in milliseconds' },
  ];

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg)] px-6">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.4), transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full opacity-15 blur-[100px]"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.35), transparent 70%)' }}
        />
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex w-full max-w-md flex-col items-center text-center"
      >
        <Logo className="mb-10" />

        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          Welcome to <span className="gradient-text-animated">DID Wallet</span>
        </h1>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
          The self-sovereign identity platform for issuing, holding, and verifying credentials. Your identity, your keys, your rules.
        </p>

        <div className="mt-10 w-full space-y-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={reduced ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-3 rounded-xl border p-4 text-left"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.1)' }}>
                <feature.icon className="h-4.5 w-4.5" style={{ color: 'var(--accent-bright)' }} />
              </div>
              <div>
                <p className="text-sm font-semibold">{feature.title}</p>
                <p className="text-xs text-subtle">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex w-full flex-col gap-3">
          <button onClick={() => navigate('/auth/register')} className="btn-primary w-full justify-center">
            Create an account
            <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={() => navigate('/auth/login')} className="btn-secondary w-full justify-center">
            I already have an account
          </button>
        </div>
      </motion.div>
    </div>
  );
}
