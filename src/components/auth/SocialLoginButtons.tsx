import { Github, Chrome } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function SocialLoginButtons() {
  const reduced = usePrefersReducedMotion();

  const providers = [
    { name: 'GitHub', icon: Github },
    { name: 'Google', icon: Chrome },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {providers.map((provider) => (
        <motion.button
          key={provider.name}
          type="button"
          whileTap={reduced ? undefined : { scale: 0.97 }}
          className="flex items-center justify-center gap-2.5 rounded-xl border bg-transparent py-3 text-sm font-medium transition-all duration-200 hover:border-strong"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
        >
          <provider.icon className="h-4.5 w-4.5" />
          {provider.name}
        </motion.button>
      ))}
    </div>
  );
}
