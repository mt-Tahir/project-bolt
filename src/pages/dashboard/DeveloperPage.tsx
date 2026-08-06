import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Copy, Check, Terminal, Book, Webhook, Zap, Package, ArrowRight, KeyRound } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { WidgetCard } from '@/components/dashboard/widgets/WidgetCard';
import { StatCard } from '@/components/dashboard/widgets/StatCard';

const SDKS = [
  { name: 'JavaScript', icon: Terminal, install: 'npm install @didwallet/sdk', command: "import { DIDWallet } from '@didwallet/sdk';\n\nconst wallet = new DIDWallet();\nawait wallet.create();", color: '#f7df1e' },
  { name: 'Python', icon: Code2, install: 'pip install didwallet-sdk', command: "from didwallet import DIDWallet\n\nwallet = DIDWallet()\nawait wallet.create()", color: '#3776ab' },
  { name: 'Go', icon: Package, install: 'go get github.com/didwallet/sdk-go', command: 'import "github.com/didwallet/sdk-go"\n\nwallet := didwallet.New()\nwallet.Create()', color: '#00add8' },
];

const QUICK_START = `// 1. Initialize the SDK
const wallet = new DIDWallet({
  network: 'mainnet',
  apiKey: 'your-api-key'
});

// 2. Create a new identity
const identity = await wallet.createIdentity({
  method: 'did:web',
  label: 'My Identity'
});

// 3. Issue a credential
const credential = await wallet.issueCredential({
  type: 'EducationDegree',
  subject: identity.did,
  data: { degree: 'B.Sc. Computer Science' }
});

// 4. Verify a credential
const result = await wallet.verifyCredential(credential);
console.log(result.verified); // true`;

const RESOURCES = [
  { title: 'API Reference', desc: 'Full REST and GraphQL API documentation', icon: Book, link: '#' },
  { title: 'Integration Guides', desc: 'Step-by-step tutorials for common flows', icon: Zap, link: '#' },
  { title: 'SDK Documentation', desc: 'Language-specific guides and examples', icon: Code2, link: '#' },
  { title: 'Webhooks', desc: 'Real-time event notifications setup', icon: Webhook, link: '#' },
];

export function DeveloperPage() {
  const reduced = usePrefersReducedMotion();
  const [activeSdk, setActiveSdk] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const sdk = SDKS[activeSdk];
  const SdkIcon = sdk.icon;

  const stats = [
    { label: 'API Calls (30d)', value: '12.4k', change: '+23%', trend: 'up' as const, icon: Zap },
    { label: 'Active Keys', value: '3', change: '0', trend: 'up' as const, icon: KeyRound },
    { label: 'Webhooks', value: '2', change: '0', trend: 'up' as const, icon: Webhook },
    { label: 'SDK Version', value: '2.1.0', change: 'Latest', trend: 'up' as const, icon: Package },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Developer Portal</h1>
        <p className="mt-1 text-sm text-muted">SDKs, API references, and tools to integrate DID Wallet into your applications.</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WidgetCard title="Quick Start" delay={0.1}>
            <div className="mb-4 flex gap-1.5">
              {SDKS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.name}
                    onClick={() => setActiveSdk(i)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors"
                    style={{
                      background: activeSdk === i ? 'rgba(16,185,129,0.1)' : 'transparent',
                      color: activeSdk === i ? 'var(--accent-bright)' : 'var(--text-muted)',
                      border: `1px solid ${activeSdk === i ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {s.name}
                  </button>
                );
              })}
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <code className="flex-1 truncate font-mono text-sm">{sdk.install}</code>
                <button onClick={() => copy(sdk.install, 'install')} className="shrink-0 rounded-lg p-1.5 text-subtle transition-colors hover:text-[var(--accent-bright)]">
                  {copied === 'install' ? <Check className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border)', background: '#0d1117' }}>
              <div className="flex items-center justify-between border-b px-4 py-2.5" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4" style={{ color: '#58a6ff' }} />
                  <span className="text-xs font-medium" style={{ color: '#8b949e' }}>{sdk.name}</span>
                </div>
                <button onClick={() => copy(sdk.command, 'code')} className="rounded-lg p-1.5 transition-colors" style={{ color: '#8b949e' }}>
                  {copied === 'code' ? <Check className="h-4 w-4" style={{ color: '#3fb950' }} /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 text-sm" style={{ color: '#c9d1d9' }}>
                <code>{sdk.command}</code>
              </pre>
            </div>
          </WidgetCard>
        </div>

        <WidgetCard title="SDKs" delay={0.15}>
          <div className="space-y-3">
            {SDKS.map((s, i) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.name}
                  onClick={() => setActiveSdk(i)}
                  className="flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors hover:border-strong"
                  style={{
                    borderColor: activeSdk === i ? 'var(--accent-bright)' : 'var(--border)',
                    background: activeSdk === i ? 'rgba(16,185,129,0.04)' : 'var(--bg)',
                  }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: `${s.color}15` }}>
                    <Icon className="h-5 w-5" style={{ color: s.color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">{s.name}</p>
                    <p className="truncate text-xs text-subtle">{s.install}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-subtle" />
                </button>
              );
            })}
          </div>
        </WidgetCard>
      </div>

      <WidgetCard title="Full Example" delay={0.2}>
        <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border)', background: '#0d1117' }}>
          <div className="flex items-center justify-between border-b px-4 py-2.5" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4" style={{ color: '#58a6ff' }} />
              <span className="text-xs font-medium" style={{ color: '#8b949e' }}>quickstart.js</span>
            </div>
            <button onClick={() => copy(QUICK_START, 'full')} className="rounded-lg p-1.5 transition-colors" style={{ color: '#8b949e' }}>
              {copied === 'full' ? <Check className="h-4 w-4" style={{ color: '#3fb950' }} /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 text-sm" style={{ color: '#c9d1d9' }}>
            <code>{QUICK_START}</code>
          </pre>
        </div>
      </WidgetCard>

      <WidgetCard title="Resources" delay={0.25}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {RESOURCES.map((r) => {
            const Icon = r.icon;
            return (
              <a
                key={r.title}
                href={r.link}
                className="group flex items-start gap-3 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-strong"
                style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: 'rgba(16,185,129,0.08)' }}>
                  <Icon className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{r.title}</p>
                  <p className="mt-0.5 text-xs text-subtle">{r.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5" />
              </a>
            );
          })}
        </div>
      </WidgetCard>

      <WidgetCard title="Webhook Configuration" delay={0.3}>
        <div className="space-y-3">
          <div>
            <label className="text-2xs font-semibold uppercase tracking-wider text-subtle">Endpoint URL</label>
            <input
              placeholder="https://your-app.com/webhooks/didwallet"
              className="mt-1.5 w-full rounded-xl border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-strong"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {['credential.issued', 'credential.verified', 'credential.revoked', 'identity.created', 'verification.requested', 'verification.completed'].map((event) => (
              <label key={event} className="flex items-center gap-2.5 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="font-mono text-xs">{event}</span>
              </label>
            ))}
          </div>
          <button className="btn-primary text-sm">
            <Webhook className="h-4 w-4" />
            Save Webhook
          </button>
        </div>
      </WidgetCard>
    </div>
  );
}
