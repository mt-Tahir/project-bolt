import { type LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Wallet,
  Fingerprint,
  FileBadge,
  ShieldCheck,
  Building2,
  BarChart3,
  Lock,
  Bell,
  Code2,
  KeyRound,
  ScrollText,
  Settings,
  HelpCircle,
  LogOut,
} from 'lucide-react';

export interface DashboardNavItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
  badge?: number;
}

export interface DashboardNavGroup {
  label: string;
  items: DashboardNavItem[];
}

export const DASHBOARD_NAV_GROUPS: DashboardNavGroup[] = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
      { id: 'wallet', label: 'Wallet', path: '/app/wallet', icon: Wallet },
      { id: 'identities', label: 'Identities', path: '/app/identities', icon: Fingerprint },
      { id: 'credentials', label: 'Credentials', path: '/app/credentials', icon: FileBadge },
      { id: 'verification', label: 'Verification', path: '/app/verification', icon: ShieldCheck, badge: 3 },
    ],
  },
  {
    label: 'Organization',
    items: [
      { id: 'organizations', label: 'Organizations', path: '/app/organizations', icon: Building2 },
      { id: 'analytics', label: 'Analytics', path: '/app/analytics', icon: BarChart3 },
      { id: 'security', label: 'Security', path: '/app/security', icon: Lock },
      { id: 'notifications', label: 'Notifications', path: '/app/notifications', icon: Bell, badge: 5 },
    ],
  },
  {
    label: 'Developer',
    items: [
      { id: 'developer', label: 'Developer Portal', path: '/app/developer', icon: Code2 },
      { id: 'api-keys', label: 'API Keys', path: '/app/api-keys', icon: KeyRound },
      { id: 'audit-logs', label: 'Audit Logs', path: '/app/audit-logs', icon: ScrollText },
    ],
  },
  {
    label: 'Account',
    items: [
      { id: 'settings', label: 'Settings', path: '/app/settings', icon: Settings },
      { id: 'help', label: 'Help', path: '/app/help', icon: HelpCircle },
    ],
  },
];

export const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = DASHBOARD_NAV_GROUPS.flatMap((g) => g.items);

export const LOGOUT_ITEM: DashboardNavItem = {
  id: 'logout',
  label: 'Logout',
  path: '/auth/login',
  icon: LogOut,
};
