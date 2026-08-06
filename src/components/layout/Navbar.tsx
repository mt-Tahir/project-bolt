import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { useScrolled } from '@/hooks/useScrolled';
import { useActiveSection } from '@/hooks/useActiveSection';
import { NAV_ITEMS, SECTION_IDS } from '@/lib/navigation';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const scrolled = useScrolled(24);
  const active = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'var(--glass)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <nav className="container-pad flex h-16 items-center justify-between md:h-18">
          <button onClick={() => handleNavClick('hero')} className="shrink-0">
            <Logo />
          </button>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className="relative rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:text-[var(--text)]"
                  style={{ color: active === item.id ? 'var(--text)' : undefined }}
                >
                  {item.label}
                  {active === item.id && (
                    <span
                      className="absolute inset-x-3 -bottom-px h-px"
                      style={{ background: 'var(--accent-bright)' }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher theme={theme} onToggle={onToggleTheme} />
            <Link to="/auth/login" className="hidden text-sm font-semibold text-muted transition-colors hover:text-[var(--text)] sm:block">
              Sign in
            </Link>
            <Link
              to="/auth/welcome"
              className="btn-primary hidden sm:inline-flex !px-5 !py-2.5 text-sm"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-default lg:hidden"
              style={{ borderColor: 'var(--border)' }}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: 'rgba(0,0,0,0.6)' }}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className="absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col p-6 transition-transform duration-300"
          style={{
            background: 'var(--bg-elevated)',
            borderLeft: '1px solid var(--border)',
            transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-default"
              style={{ borderColor: 'var(--border)' }}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="mt-8 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors"
                  style={{
                    color: active === item.id ? 'var(--accent-bright)' : 'var(--text)',
                    background: active === item.id ? 'rgba(16,185,129,0.08)' : 'transparent',
                  }}
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 opacity-40" />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-3 pt-6">
            <Link to="/auth/login" className="btn-secondary w-full justify-center">Sign in</Link>
            <Link
              to="/auth/welcome"
              className="btn-primary w-full justify-center"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
