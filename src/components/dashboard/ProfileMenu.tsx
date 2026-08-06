import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { type LucideIcon, User, Building2, Settings, CreditCard, HelpCircle, LogOut, ChevronDown } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { DEMO_ORGANIZATIONS } from '@/lib/demo-data';
import { useAuth } from '@/auth/AuthContext';

interface ProfileMenuProps {
  open: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { label: 'Profile', icon: User, path: '/app/settings' },
  { label: 'Workspace', icon: Building2, path: '/app/organizations' },
  { label: 'Settings', icon: Settings, path: '/app/settings' },
  { label: 'Billing', icon: CreditCard, path: '/app/settings' },
  { label: 'Help', icon: HelpCircle, path: '/app/help' },
];

export function ProfileMenu({ open, onClose }: ProfileMenuProps) {
  const reduced = usePrefersReducedMotion();
  const navigate = useNavigate();
  const { profile, signOut } = useAuth();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 top-16 z-50 w-64 rounded-2xl border shadow-card"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          >
            {/* User info */}
            <div className="border-b p-4" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl font-display text-sm font-bold" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))', color: 'var(--accent-bright)' }}>
                  {profile?.initials ?? '--'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{profile?.name ?? 'User'}</p>
                  <p className="truncate text-xs text-subtle">{profile?.email ?? ''}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full px-2 py-0.5 text-2xs font-semibold" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-bright)' }}>
                  {profile?.role ?? 'Owner'}
                </span>
                <span className="text-2xs text-subtle">{DEMO_ORGANIZATIONS[0]?.name ?? ''}</span>
              </div>
            </div>

            {/* Menu items */}
            <div className="p-2">
              {MENU_ITEMS.map((item) => {
                const Icon = item.icon as LucideIcon;
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text)]"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Logout */}
            <div className="border-t p-2" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={async () => { onClose(); await signOut(); navigate('/auth/login'); }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-[var(--error)]"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                Logout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function ProfileMenuTrigger({ onClick, open }: { onClick: () => void; open: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-label="Open profile menu"
      className="flex items-center gap-2 rounded-full border py-1 pl-1 pr-2 transition-colors hover:border-strong"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex h-7 w-7 items-center justify-center rounded-full font-display text-xs font-bold" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(34,211,238,0.2))', color: 'var(--accent-bright)' }}>
        {profile?.initials ?? '--'}
      </div>
      <ChevronDown className={`h-3.5 w-3.5 text-subtle transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
  );
}
