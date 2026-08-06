import { motion } from 'framer-motion';
import { ShieldCheck, KeyRound, Fingerprint, FileBadge } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function AuthIllustration() {
  const reduced = usePrefersReducedMotion();

  const features = [
    { icon: ShieldCheck, title: 'Self-sovereign', description: 'You own your identity' },
    { icon: KeyRound, title: 'Cryptographic', description: 'Keys never leave your control' },
    { icon: Fingerprint, title: 'Private by design', description: 'Zero-knowledge by default' },
    { icon: FileBadge, title: 'Standards-based', description: 'W3C DID & VC compliant' },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Hero visual */}
      <div className="relative flex items-center justify-center py-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Orbit rings */}
          {[1, 2, 3].map((ring) => (
            <div
              key={ring}
              className="absolute rounded-full border"
              style={{
                width: `${ring * 90}px`,
                height: `${ring * 90}px`,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                borderColor: 'rgba(16,185,129,0.12)',
                animation: reduced ? undefined : `spin-slow ${20 + ring * 6}s linear infinite`,
              }}
            />
          ))}

          {/* Center shield */}
          <div
            className="relative flex h-24 w-24 items-center justify-center rounded-3xl"
            style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(34,211,238,0.15))', border: '1px solid rgba(16,185,129,0.25)' }}
          >
            <ShieldCheck className="h-11 w-11" style={{ color: 'var(--accent-bright)' }} strokeWidth={1.8} />
            <div
              className="absolute inset-0 rounded-3xl"
              style={{ animation: reduced ? undefined : 'pulse-ring 3s ease-out infinite', border: '1px solid rgba(16,185,129,0.3)' }}
            />
          </div>
        </motion.div>
      </div>

      {/* Feature list */}
      <div className="grid grid-cols-2 gap-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            className="flex items-start gap-3 rounded-xl border p-4"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          >
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
              style={{ background: 'rgba(16,185,129,0.1)' }}
            >
              <feature.icon className="h-4.5 w-4.5" style={{ color: 'var(--accent-bright)' }} />
            </div>
            <div>
              <p className="text-sm font-semibold">{feature.title}</p>
              <p className="mt-0.5 text-xs text-subtle">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
