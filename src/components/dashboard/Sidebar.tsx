import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { type LucideIcon, ChevronsLeft, ChevronsRight, X, LogOut, Search } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Logo } from '@/components/ui/Logo';
import { DASHBOARD_NAV_GROUPS, type DashboardNavItem } from '@/lib/dashboard-nav';
import { useAuth } from '@/auth/AuthContext';
import { useOrganizations } from '@/hooks/useDatabase';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSearch: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile, onOpenSearch }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const reduced = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [orgOpen, setOrgOpen] = useState(false);
  const [activeOrg, setActiveOrg] = useLocalStorage('dw-org', '');
  const sidebarRef = useRef<HTMLElement | null>(null);
  const { orgs } = useOrganizations();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!isDesktop) onCloseMobile();
  }, [isDesktop, onCloseMobile]);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    await signOut();
    navigate('/auth/login');
  };

  const currentOrg = orgs.find((o) => o.id === activeOrg) ?? orgs[0] ?? null;
  const orgItems = orgs.length > 0 ? orgs.map((o) => ({ id: o.id, label: o.name, sublabel: o.plan })) : [{ id: 'personal', label: 'Personal', sublabel: 'Starter' }];
  const currentOrgItem = currentOrg ? { id: currentOrg.id, label: currentOrg.name, sublabel: currentOrg.plan } : orgItems[0];

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center justify-between px-4" style={{ borderBottom: '1px solid var(--border)' }}>
        {collapsed ? (
          <div className="flex h-9 w-9 items-center justify-center">
            <div className="relative flex h-9 w-9 items-center justify-center">
              <div className="absolute inset-0 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.25), rgba(34,211,238,0.15))' }} />
              <Logo className="!gap-0 [&_span]:hidden" />
            </div>
          </div>
        ) : (
          <Link to="/app/dashboard"><Logo /></Link>
        )}
        {!collapsed && isDesktop && (
          <button
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-subtle transition-colors hover:text-[var(--text)]"
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Organization Switcher */}
      <div className="px-3 pt-3">
        <DropdownSwitcher
          collapsed={collapsed}
          label={currentOrgItem.label}
          sublabel={currentOrgItem.sublabel}
          open={orgOpen}
          onToggle={() => setOrgOpen((v) => !v)}
          items={orgItems}
          activeId={currentOrgItem.id}
          onSelect={(id) => setActiveOrg(id)}
        />
      </div>

      {/* Search trigger */}
      <div className="px-3 pt-3">
        <button
          onClick={onOpenSearch}
          className="flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm text-subtle transition-colors hover:border-strong"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Search...</span>}
          {!collapsed && (
            <kbd className="ml-auto rounded border px-1.5 py-0.5 text-2xs font-mono" style={{ borderColor: 'var(--border-strong)', color: 'var(--text-subtle)' }}>⌘K</kbd>
          )}
        </button>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="Dashboard navigation">
        {DASHBOARD_NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-4">
            {!collapsed && (
              <p className="mb-1.5 px-3 text-2xs font-semibold uppercase tracking-wider text-subtle">{group.label}</p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.id}>
                  <NavItemLink
                    item={item}
                    active={isActive(item.path)}
                    collapsed={collapsed}
                    reduced={reduced}
                    onNavigate={onCloseMobile}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Collapse toggle (bottom) */}
      {collapsed && isDesktop && (
        <div className="px-3 pb-3">
          <button
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="flex w-full items-center justify-center rounded-lg border py-2 text-subtle transition-colors hover:text-[var(--text)]"
            style={{ borderColor: 'var(--border)' }}
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Logout */}
      <div className="shrink-0 px-3 pb-4 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-[var(--error)]"
        >
          <LogOut className="h-4.5 w-4.5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      {isDesktop && (
        <motion.aside
          ref={sidebarRef}
          animate={{ width: collapsed ? 72 : 264 }}
          transition={reduced ? { duration: 0 } : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed left-0 top-0 z-30 h-screen shrink-0 border-r"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
        >
          {sidebarContent}
        </motion.aside>
      )}

      {/* Mobile drawer */}
      <AnimatePresence>
        {!isDesktop && mobileOpen && (
          <>
            <motion.div
              initial={reduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(0,0,0,0.6)' }}
              onClick={onCloseMobile}
            />
            <motion.aside
              initial={reduced ? undefined : { x: -280 }}
              animate={{ x: 0 }}
              exit={reduced ? undefined : { x: -280 }}
              transition={reduced ? { duration: 0 } : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-0 top-0 z-50 h-screen w-[264px] border-r"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
            >
              <button
                onClick={onCloseMobile}
                className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-subtle"
                aria-label="Close sidebar"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavItemLink({
  item,
  active,
  collapsed,
  reduced,
  onNavigate,
}: {
  item: DashboardNavItem;
  active: boolean;
  collapsed: boolean;
  reduced: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon as LucideIcon;
  const link = (
    <Link
      to={item.path}
      onClick={onNavigate}
      aria-label={item.label}
      aria-current={active ? 'page' : undefined}
      className="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
      style={{
        background: active ? 'rgba(16,185,129,0.08)' : 'transparent',
        color: active ? 'var(--accent-bright)' : 'var(--text-muted)',
      }}
    >
      {active && (
        <motion.span
          layoutId="sidebar-active"
          className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full"
          style={{ background: 'var(--accent-bright)' }}
          transition={reduced ? { duration: 0 } : { duration: 0.2 }}
        />
      )}
      <Icon className="h-4.5 w-4.5 shrink-0" />
      {!collapsed && <span>{item.label}</span>}
      {!collapsed && item.badge && (
        <span
          className="ml-auto rounded-full px-1.5 py-0.5 text-2xs font-bold"
          style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent-bright)' }}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );

  if (collapsed) {
    return (
      <div className="group relative flex justify-center">
        {link}
        <span
          className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100"
          style={{ borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--text)' }}
        >
          {item.label}
          {item.badge ? ` (${item.badge})` : ''}
        </span>
      </div>
    );
  }

  return link;
}

interface DropdownSwitcherProps {
  collapsed: boolean;
  label: string;
  sublabel: string;
  open: boolean;
  onToggle: () => void;
  items: { id: string; label: string; sublabel: string }[];
  activeId: string;
  onSelect: (id: string) => void;
}

function DropdownSwitcher({ collapsed, label, sublabel, open, onToggle, items, activeId, onSelect }: DropdownSwitcherProps) {
  const reduced = usePrefersReducedMotion();

  if (collapsed) {
    return (
      <div className="group relative flex justify-center">
        <button
          onClick={onToggle}
          className="flex h-10 w-10 items-center justify-center rounded-xl border transition-colors hover:border-strong"
          style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
          aria-label={label}
        >
          <span className="font-display text-xs font-bold" style={{ color: 'var(--accent-bright)' }}>
            {label.charAt(0)}
          </span>
        </button>
        <span
          className="pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100"
          style={{ borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--text)' }}
        >
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors hover:border-strong"
        style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.1)' }}>
          <span className="font-display text-xs font-bold" style={{ color: 'var(--accent-bright)' }}>{label.charAt(0)}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{label}</p>
          <p className="truncate text-xs text-subtle">{sublabel}</p>
        </div>
        <ChevronsRight className={`h-4 w-4 shrink-0 text-subtle transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-full z-30 mt-1 rounded-xl border p-1.5 shadow-card"
            style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
          >
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item.id);
                  onToggle();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-muted)]"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: 'rgba(16,185,129,0.08)' }}>
                  <span className="font-display text-2xs font-bold" style={{ color: 'var(--accent-bright)' }}>{item.label.charAt(0)}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium" style={{ color: item.id === activeId ? 'var(--accent-bright)' : 'var(--text)' }}>{item.label}</p>
                  <p className="truncate text-xs text-subtle">{item.sublabel}</p>
                </div>
                {item.id === activeId && <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: 'var(--accent-bright)' }} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
