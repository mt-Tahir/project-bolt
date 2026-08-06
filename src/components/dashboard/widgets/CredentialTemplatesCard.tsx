import { motion } from 'framer-motion';
import { type LucideIcon, TrendingUp } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from './WidgetCard';
import { DEMO_CREDENTIAL_TEMPLATES } from '@/lib/demo-data';

export function CredentialTemplatesCard({ delay = 0 }: { delay?: number }) {
  const reduced = usePrefersReducedMotion();

  return (
    <WidgetCard delay={delay} title="Credential Templates">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DEMO_CREDENTIAL_TEMPLATES.map((template, i) => {
          const Icon = template.icon as LucideIcon;
          return (
            <motion.div
              key={template.id}
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="rounded-xl border p-4 transition-colors hover:border-strong"
              style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                  <Icon className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <span className="flex items-center gap-1 text-2xs font-semibold" style={{ color: 'var(--text-subtle)' }}>
                  <TrendingUp className="h-3 w-3" />
                  {template.popularity}%
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold">{template.name}</p>
              <p className="mt-0.5 text-xs text-subtle">{template.description}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {template.fields.slice(0, 3).map((field) => (
                  <span key={field} className="rounded-md border px-1.5 py-0.5 text-2xs font-medium" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                    {field}
                  </span>
                ))}
                {template.fields.length > 3 && (
                  <span className="text-2xs text-subtle">+{template.fields.length - 3} more</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </WidgetCard>
  );
}
