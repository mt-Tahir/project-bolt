import { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Search, Mail, Calendar, Book, Shield, KeyRound, Code2, AlertTriangle, CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';

const KB_ARTICLES = [
  { title: 'Getting Started', desc: 'Set up your first wallet and identity', icon: Book, category: 'Basics' },
  { title: 'Creating Credentials', desc: 'Issue and manage verifiable credentials', icon: KeyRound, category: 'Credentials' },
  { title: 'Security Best Practices', desc: 'Protect your account with 2FA and hardware keys', icon: Shield, category: 'Security' },
  { title: 'API Integration', desc: 'Connect your app with our SDKs', icon: Code2, category: 'Developers' },
  { title: 'Troubleshooting', desc: 'Common issues and how to resolve them', icon: AlertTriangle, category: 'Support' },
  { title: 'Identity Standards', desc: 'Understanding W3C DID and VC specs', icon: Book, category: 'Basics' },
];

const SYSTEM_STATUS = [
  { name: 'API Gateway', status: 'operational', uptime: '99.99%' },
  { name: 'Credential Service', status: 'operational', uptime: '99.98%' },
  { name: 'Identity Resolver', status: 'operational', uptime: '100%' },
  { name: 'Webhook Delivery', status: 'degraded', uptime: '99.2%' },
];

const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  operational: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)', label: 'Operational' },
  degraded: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)', label: 'Degraded' },
  down: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)', label: 'Down' },
};

export function HelpPage() {
  const reduced = usePrefersReducedMotion();
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState('normal');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const filtered = KB_ARTICLES.filter((a) => !search.trim() || a.title.toLowerCase().includes(search.toLowerCase()) || a.desc.toLowerCase().includes(search.toLowerCase()));

  const send = () => {
    if (!subject.trim() || !message.trim()) return;
    setSent(true);
    setSubject('');
    setPriority('normal');
    setMessage('');
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Help & Support</h1>
        <p className="mt-1 text-sm text-muted">Find answers, contact support, and check system status.</p>
      </motion.div>

      <WidgetCard title="Search Knowledge Base" delay={0.1}>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for help articles..."
            className="w-full rounded-xl border bg-transparent py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-strong"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
          />
        </div>
      </WidgetCard>

      <WidgetCard title="Knowledge Base" delay={0.15}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => {
            const Icon = article.icon;
            return (
              <a
                key={article.title}
                href="#"
                className="group flex flex-col rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-strong"
                style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                  <Icon className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <p className="mt-3 text-sm font-bold">{article.title}</p>
                <p className="mt-1 text-xs text-subtle">{article.desc}</p>
                <div className="mt-3 flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--accent-bright)' }}>
                  Read more
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </WidgetCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <WidgetCard title="Contact Support" delay={0.2}>
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: 'rgba(16,185,129,0.1)' }}>
                <CheckCircle2 className="h-6 w-6" style={{ color: 'var(--accent-bright)' }} />
              </div>
              <p className="text-sm font-bold">Message sent!</p>
              <p className="text-xs text-subtle">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Subject</label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief description of your issue"
                  className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                />
              </div>
              <div>
                <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Priority</label>
                <div className="mt-1.5 flex gap-2">
                  {['low', 'normal', 'high', 'urgent'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className="rounded-lg px-3 py-2 text-xs font-medium capitalize transition-colors"
                      style={{
                        background: priority === p ? 'rgba(16,185,129,0.1)' : 'transparent',
                        color: priority === p ? 'var(--accent-bright)' : 'var(--text-muted)',
                        border: `1px solid ${priority === p ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your issue in detail..."
                  rows={4}
                  className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text)', resize: 'vertical' }}
                />
              </div>
              <button onClick={send} className="btn-primary text-sm" disabled={!subject.trim() || !message.trim()}>
                <Mail className="h-4 w-4" />
                Send Message
              </button>
            </div>
          )}
        </WidgetCard>

        <div className="space-y-4">
          <WidgetCard title="System Status" delay={0.25}>
            <div className="space-y-2.5">
              {SYSTEM_STATUS.map((sys) => {
                const ss = statusStyles[sys.status] ?? statusStyles.operational;
                return (
                  <div key={sys.name} className="flex items-center justify-between rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: ss.color }} />
                      <span className="text-sm font-medium">{sys.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xs text-subtle">{sys.uptime}</span>
                      <span className="rounded-full px-2.5 py-0.5 text-2xs font-semibold" style={{ background: ss.bg, color: ss.color }}>{ss.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </WidgetCard>

          <WidgetCard title="Schedule a Call" delay={0.3}>
            <p className="text-sm text-muted">Need one-on-one help? Book a call with our support team.</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['Mon 10am', 'Tue 2pm', 'Wed 11am', 'Thu 3pm', 'Fri 10am', 'Fri 4pm'].map((slot) => (
                <button
                  key={slot}
                  className="rounded-lg border px-2 py-2 text-xs font-medium transition-colors hover:border-strong"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                >
                  {slot}
                </button>
              ))}
            </div>
            <button className="btn-secondary mt-3 w-full text-sm">
              <Calendar className="h-4 w-4" />
              Book a Slot
            </button>
          </WidgetCard>

          <WidgetCard delay={0.35}>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                <MessageSquare className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Community Forum</p>
                <p className="text-xs text-subtle">Join the discussion with other developers.</p>
              </div>
              <ArrowRight className="h-4 w-4 text-subtle" />
            </div>
          </WidgetCard>
        </div>
      </div>
    </div>
  );
}
