import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Menu, Bell, Search, ChevronRight, Settings } from 'lucide-react';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';
import { useTheme } from '@/hooks/useTheme';
import { DASHBOARD_NAV_ITEMS } from '@/lib/dashboard-nav';
import { useNotifications, useOrganizations } from '@/hooks/useDatabase';
import { useAuth } from '@/auth/AuthContext';
import { NotificationCenter } from './NotificationCenter';
import { ProfileMenu, ProfileMenuTrigger } from './ProfileMenu';

interface TopNavProps {
  onOpenMobileSidebar: () => void;
  onOpenSearch: () => void;
}

export function TopNav({ onOpenMobileSidebar, onOpenSearch }: TopNavProps) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const { profile } = useAuth();
  const { notifications, markAllRead } = useNotifications();
  const { orgs } = useOrganizations();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const currentItem = DASHBOARD_NAV_ITEMS.find((item) => item.path === location.pathname);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    setNotifOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const orgName = orgs.length > 0 ? orgs[0].name : (profile?.name ?? 'Personal');

  return (
    <>
      <header
        className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 md:px-6"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--glass)',
          backdropFilter: 'blur(20px) saturate(160%)',
          WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        }}
      >
        <button
          onClick={onOpenMobileSidebar}
          aria-label="Open sidebar"
          className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:border-strong lg:hidden"
          style={{ borderColor: 'var(--border)' }}
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <nav className="hidden items-center gap-1.5 text-sm sm:flex" aria-label="Breadcrumb">
          <Link to="/app/dashboard" className="text-subtle transition-colors hover:text-[var(--text)]">
            {orgName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-subtle" />
          <span className="font-semibold" style={{ color: 'var(--text)' }}>
            {currentItem?.label ?? 'Dashboard'}
          </span>
        </nav>

        <div className="flex-1" />

        <button
          onClick={onOpenSearch}
          aria-label="Open search"
          className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:border-strong"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="h-4 w-4" />
        </button>

        <div className="hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:flex" style={{ borderColor: 'var(--border)' }}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full opacity-75" style={{ background: 'var(--accent-bright)' }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent-bright)' }} />
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Online</span>
        </div>

        {orgs.length > 0 && (
          <div className="hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold md:flex" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent-bright)' }} />
            {orgName}
          </div>
        )}

        <ThemeSwitcher theme={theme} onToggle={toggleTheme} />

        <Link
          to="/app/settings"
          aria-label="Settings"
          className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:border-strong"
          style={{ borderColor: 'var(--border)' }}
        >
          <Settings className="h-4 w-4" />
        </Link>

        <button
          onClick={() => { setNotifOpen((v) => !v); setProfileOpen(false); }}
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:border-strong"
          style={{ borderColor: 'var(--border)' }}
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-2xs font-bold" style={{ background: 'var(--error)', color: '#fff' }}>
              {unreadCount}
            </span>
          )}
        </button>

        <div className="relative">
          <button
            onClick={() => { setProfileOpen((v) => !v); setNotifOpen(false); }}
            aria-label="Profile menu"
          >
            <ProfileMenuTrigger onClick={() => {}} open={profileOpen} />
          </button>
        </div>
      </header>

      <NotificationCenter
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        notifications={notifications}
        onMarkAllRead={markAllRead}
      />
      <ProfileMenu
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </>
  );
}
