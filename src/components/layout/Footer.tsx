import { useState, type FormEvent } from 'react';
import { Github, Twitter, Linkedin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

const FOOTER_LINKS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Security', href: '#security' },
      { label: 'Technology', href: '#technology' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Customers', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'SDKs', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'DPA', href: '#' },
      { label: 'Compliance', href: '#security' },
    ],
  },
];

const SOCIAL = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="relative border-t border-default pt-16 pb-8" style={{ borderColor: 'var(--border)' }}>
      <div className="container-pad">
        {/* Top section: mission + newsletter */}
        <div className="grid gap-10 pb-12 md:grid-cols-2 md:gap-16">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              DID Wallet is on a mission to give every person and organization control over their
              digital identity. We build open, standards-based infrastructure for a world where
              trust is peer-to-peer and privacy is the default.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-default transition-colors hover:border-strong hover:text-[var(--accent-bright)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold">Stay in the loop</h4>
            <p className="mt-2 text-sm text-muted">
              Product updates, identity standards news, and engineering deep dives. No spam, unsubscribe anytime.
            </p>
            <form onSubmit={subscribe} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@company.com"
                className="flex-1 rounded-full border border-default bg-elevated px-4 py-2.5 text-sm outline-none transition-colors focus:border-strong"
                style={{ borderColor: error ? 'var(--error)' : 'var(--border-strong)', background: 'var(--bg-elevated)', color: 'var(--text)' }}
              />
              <button type="submit" className="btn-primary justify-center whitespace-nowrap">
                {subscribed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Subscribed
                  </>
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
            {error && <p className="mt-1 text-xs" style={{ color: 'var(--error)' }}>{error}</p>}
            {subscribed && (
              <p className="mt-1 text-xs" style={{ color: 'var(--accent-bright)' }}>
                You are on the list. Welcome aboard.
              </p>
            )}
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 border-t border-default pt-12 md:grid-cols-4" style={{ borderColor: 'var(--border)' }}>
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h5 className="text-sm font-semibold">{col.title}</h5>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-subtle transition-colors hover:text-[var(--text)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-default pt-8 sm:flex-row" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm text-subtle">
            © {new Date().getFullYear()} DID Wallet, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-subtle">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full opacity-75" style={{ background: 'var(--accent-bright)' }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent-bright)' }} />
            </span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
