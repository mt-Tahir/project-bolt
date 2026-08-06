import { useEffect, useState, useCallback } from 'react';
import {
  type LucideIcon,
  FileBadge, Fingerprint, ShieldCheck, KeyRound, Building2, Globe2,
  Wallet, Shield, Globe, ArrowDownLeft, ArrowUpRight, RefreshCw, Download,
  Upload, Trash2, AlertTriangle, Check, Lock, Eye, Settings as SettingsIcon,
  Activity, Server, Database, Smartphone, Laptop, Tablet, Cpu, Bell,
  UserPlus, Send, Plus, Clock, Info, CheckCircle2, XCircle,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/auth/AuthContext';

// ─── Icon mapping ──────────────────────────────────────────────
export const WALLET_ICONS: Record<string, LucideIcon> = {
  wallet: Wallet,
  key: KeyRound,
  shield: Shield,
  globe: Globe2,
};

export const CREDENTIAL_ICONS: Record<string, LucideIcon> = {
  FileBadge, Fingerprint, ShieldCheck, KeyRound, Building2,
};

export const IDENTITY_ICONS: Record<string, LucideIcon> = {
  web: Globe2,
  ethr: Fingerprint,
  key: KeyRound,
  cosmos: Globe2,
  ion: Globe,
};

export const ACTIVITY_ICONS: Record<string, LucideIcon> = {
  credential_issued: FileBadge,
  credential_received: ArrowDownLeft,
  credential_revoked: Trash2,
  credential_expired: AlertTriangle,
  verification_sent: ArrowUpRight,
  verification_request: ShieldCheck,
  identity_created: Fingerprint,
  key_rotated: RefreshCw,
  backup_created: Download,
  device_authorized: Laptop,
  api_key_rotated: KeyRound,
  wallet_imported: ArrowDownLeft,
  default: Activity,
};

export const NOTIFICATION_ICONS: Record<string, LucideIcon> = {
  security: ShieldCheck,
  credentials: FileBadge,
  system: SettingsIcon,
  default: Bell,
};

export const TONE_STYLES: Record<string, { bg: string; color: string }> = {
  success: { bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-bright)' },
  info: { bg: 'rgba(34,211,238,0.1)', color: '#22d3ee' },
  warning: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning)' },
  error: { bg: 'rgba(239,68,68,0.1)', color: 'var(--error)' },
};

// ─── Mapped types ──────────────────────────────────────────────
export interface MappedWallet {
  id: string;
  name: string;
  address: string;
  type: string;
  network: string;
  balance: string;
  status: string;
  createdAt: string;
  securityScore: number;
  icon: LucideIcon;
}

export interface MappedIdentity {
  id: string;
  did: string;
  method: string;
  network: string;
  status: string;
  created: string;
  updated: string;
  icon: LucideIcon;
  name: string;
  keyCount: number;
  serviceCount: number;
  verificationCount: number;
}

export interface MappedCredential {
  id: string;
  name: string;
  issuer: string;
  issuerDid: string;
  type: string;
  status: string;
  issued: string;
  expiry: string;
  icon: LucideIcon;
  subject: string;
  subjectDid: string;
  description: string;
  claims: { label: string; value: string }[];
  proofType: string;
  proofValue: string;
  revoked: boolean;
  revocationDate: string | null;
  revocationReason: string | null;
}

export interface MappedNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  icon: LucideIcon;
  tone: 'success' | 'info' | 'warning' | 'error';
  category: string;
  created_at: string;
}

export interface MappedActivity {
  id: string;
  action: string;
  detail: string;
  time: string;
  icon: LucideIcon;
  tone: 'success' | 'info' | 'warning' | 'error';
}

// ─── Helper ────────────────────────────────────────────────────
function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHr < 24) return `${diffHr} hour${diffHr > 1 ? 's' : ''} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
  return date.toLocaleDateString();
}

// ─── Hooks ─────────────────────────────────────────────────────
export function useWallets() {
  const { user } = useAuth();
  const [wallets, setWallets] = useState<MappedWallet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase.from('wallets').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    if (error) { setError(error.message); setLoading(false); return; }
    setWallets((data ?? []).map((w) => ({
      id: w.id, name: w.name, address: w.address, type: w.type,
      network: w.network, balance: w.balance, status: w.status,
      createdAt: w.created_at, securityScore: w.security_score,
      icon: WALLET_ICONS[w.icon_type] ?? Wallet,
    })));
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const createWallet = async (name: string, type: string, password: string) => {
    if (!user) return;
    const address = `did:${type === 'hardware' ? 'key' : 'web'}:${user.email?.split('@')[0] ?? 'user'}${Math.random().toString(36).slice(2, 8)}`;
    const iconType = type === 'hd' ? 'wallet' : type === 'single' ? 'key' : 'shield';
    const { data, error } = await supabase.from('wallets').insert({
      user_id: user.id, name, address, type, network: type === 'hardware' ? 'Local' : 'Web',
      balance: '0 DID', status: 'active', security_score: 80, icon_type: iconType,
    }).select().single();
    if (error) { setError(error.message); return null; }
    await load();
    return data;
  };

  const deleteWallet = async (id: string) => {
    await supabase.from('wallets').delete().eq('id', id);
    await load();
  };

  return { wallets, loading, error, createWallet, deleteWallet, reload: load };
}

export function useIdentities() {
  const { user } = useAuth();
  const [identities, setIdentities] = useState<MappedIdentity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase.from('identities').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    if (error) { setError(error.message); setLoading(false); return; }
    setIdentities((data ?? []).map((i) => ({
      id: i.id, did: i.did, method: i.method, network: i.network,
      status: i.status, created: i.created_at, updated: i.updated_at,
      icon: IDENTITY_ICONS[i.method.replace('did:', '')] ?? Globe2,
      name: i.name || i.label, keyCount: i.key_count,
      serviceCount: i.service_count, verificationCount: i.verification_count,
    })));
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const createIdentity = async (method: string, name: string, identifier: string) => {
    if (!user) return;
    const did = method === 'did:web' ? `did:web:${identifier}` : `${method}:${identifier}`;
    const network = method === 'did:web' ? 'Web' : method === 'did:ethr' ? 'Ethereum' : method === 'did:key' ? 'Local' : method === 'did:cosmos' ? 'Cosmos' : 'Web';
    const { data, error } = await supabase.from('identities').insert({
      user_id: user.id, did, method, label: name, name,
      network, status: 'active', key_count: 1, service_count: 0, verification_count: 0,
      document: { '@context': ['https://www.w3.org/ns/did/v1'], id: did },
    }).select().single();
    if (error) { setError(error.message); return null; }
    await load();
    return data;
  };

  return { identities, loading, error, createIdentity, reload: load };
}

export function useCredentials() {
  const { user } = useAuth();
  const [credentials, setCredentials] = useState<MappedCredential[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase.from('credentials').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    if (error) { setError(error.message); setLoading(false); return; }
    setCredentials((data ?? []).map((c) => {
      const iconKey = Object.keys(CREDENTIAL_ICONS).find((k) => c.type.toLowerCase().includes(k.toLowerCase())) ?? 'FileBadge';
      return {
        id: c.id, name: c.title, issuer: c.issuer, issuerDid: c.issuer_did,
        type: c.type, status: c.status, issued: c.issued_date, expiry: c.expiry_date ?? '',
        icon: CREDENTIAL_ICONS[iconKey] ?? FileBadge,
        subject: c.subject, subjectDid: c.subject_did, description: c.description,
        claims: c.claims ?? [], proofType: c.proof_type, proofValue: c.proof_value,
        revoked: c.revoked, revocationDate: c.revocation_date, revocationReason: c.revocation_reason,
      };
    }));
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const issueCredential = async (templateName: string, templateCategory: string, recipientName: string, recipientDid: string) => {
    if (!user) return;
    const { data, error } = await supabase.from('credentials').insert({
      user_id: user.id, title: templateName, issuer: user.email ?? 'You',
      issuer_did: `did:web:${user.email?.split('@')[0] ?? 'user'}`,
      type: templateCategory, status: 'verified',
      issued_date: new Date().toISOString().split('T')[0],
      expiry_date: null, description: `${templateCategory} credential`,
      subject: recipientName, subject_did: recipientDid,
      claims: [], proof_type: 'Ed25519Signature2020',
      proof_value: `z6Mk${Math.random().toString(36).slice(2, 14)}`,
    }).select().single();
    if (error) { setError(error.message); return null; }
    await load();
    return data;
  };

  const revokeCredential = async (id: string, reason: string) => {
    await supabase.from('credentials').update({
      status: 'revoked', revoked: true,
      revocation_date: new Date().toISOString().split('T')[0],
      revocation_reason: reason,
    }).eq('id', id);
    await load();
  };

  return { credentials, loading, error, issueCredential, revokeCredential, reload: load };
}

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<MappedNotification[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    setNotifications((data ?? []).map((n) => ({
      id: n.id, title: n.title, detail: n.detail,
      time: timeAgo(n.created_at), read: n.read,
      icon: NOTIFICATION_ICONS[n.category] ?? Bell,
      tone: (n.tone as 'success' | 'info' | 'warning' | 'error') ?? 'info',
      category: n.category, created_at: n.created_at,
    })));
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const markAsRead = async (id: string) => {
    await supabase.from('notifications').update({ read: true }).eq('id', id);
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = async () => {
    if (!user) return;
    await supabase.from('notifications').update({ read: true }).eq('user_id', user.id).eq('read', false);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = async (id: string) => {
    await supabase.from('notifications').delete().eq('id', id);
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return { notifications, loading, markAsRead, markAllRead, deleteNotification, reload: load };
}

export function useActivities() {
  const { user } = useAuth();
  const [activities, setActivities] = useState<MappedActivity[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('activities').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(20);
    setActivities((data ?? []).map((a) => ({
      id: a.id, action: a.action, detail: a.detail,
      time: timeAgo(a.created_at),
      icon: ACTIVITY_ICONS[a.action.toLowerCase().replace(/\s+/g, '_')] ?? Activity,
      tone: (a.tone as 'success' | 'info' | 'warning' | 'error') ?? 'info',
    })));
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  return { activities, loading, reload: load };
}

export function useVerificationRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<{ id: string; requester: string; credential: string; status: string; direction: string; created_at: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('verification_requests').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    setRequests(data ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('verification_requests').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
  };

  const createRequest = async (requester: string, credential: string) => {
    if (!user) return;
    const { data } = await supabase.from('verification_requests').insert({
      user_id: user.id, requester, credential, direction: 'outgoing', status: 'pending',
    }).select().single();
    if (data) setRequests((prev) => [data, ...prev]);
  };

  return { requests, loading, updateStatus, createRequest, reload: load };
}

export function useApiKeys() {
  const { user } = useAuth();
  const [keys, setKeys] = useState<{ id: string; name: string; environment: string; key_prefix: string; scopes: string; status: string; calls_this_month: number; rate_limit: string; last_used: string; created_at: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('api_keys').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    setKeys(data ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const createKey = async (name: string, environment: string, scopes: string) => {
    if (!user) return null;
    const fullKey = `dw_live_${Math.random().toString(36).slice(2, 34)}`;
    const { data } = await supabase.from('api_keys').insert({
      user_id: user.id, name, environment, key_prefix: fullKey.slice(0, 12) + '...',
      scopes, status: 'active',
    }).select().single();
    if (data) { setKeys((prev) => [data, ...prev]); return fullKey; }
    return null;
  };

  const rotateKey = async (id: string) => {
    const newPrefix = `dw_live_${Math.random().toString(36).slice(2, 12)}...`;
    await supabase.from('api_keys').update({ key_prefix: newPrefix }).eq('id', id);
    setKeys((prev) => prev.map((k) => k.id === id ? { ...k, key_prefix: newPrefix } : k));
  };

  const revokeKey = async (id: string) => {
    await supabase.from('api_keys').update({ status: 'revoked' }).eq('id', id);
    setKeys((prev) => prev.map((k) => k.id === id ? { ...k, status: 'revoked' } : k));
  };

  const deleteKey = async (id: string) => {
    await supabase.from('api_keys').delete().eq('id', id);
    setKeys((prev) => prev.filter((k) => k.id !== id));
  };

  return { keys, loading, createKey, rotateKey, revokeKey, deleteKey, reload: load };
}

export function useAuditLogs() {
  const { user } = useAuth();
  const [logs, setLogs] = useState<{ id: string; actor: string; action: string; resource: string; ip_address: string; status: string; created_at: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('audit_logs').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(100);
    setLogs(data ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  return { logs, loading, reload: load };
}

export function useSecuritySettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<{
    id: string; recovery_phrase_backed_up: boolean; two_factor_enabled: boolean;
    hardware_key_connected: boolean; biometric_unlock: boolean; auto_lock_timer: string;
    encrypted_backup: boolean; security_score: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('security_settings').select('*').eq('user_id', user.id).maybeSingle();
    if (data) {
      setSettings(data);
    } else {
      const { data: newSettings } = await supabase.from('security_settings').insert({ user_id: user.id }).select().single();
      if (newSettings) setSettings(newSettings);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const toggle = async (key: string, value: boolean) => {
    if (!settings) return;
    const checks = ['recovery_phrase_backed_up', 'two_factor_enabled', 'hardware_key_connected', 'biometric_unlock', 'encrypted_backup'];
    const enabledCount = checks.filter((c) => c === key ? value : (settings as Record<string, unknown>)[c]).length;
    const newScore = Math.round((enabledCount / 5) * 100);
    await supabase.from('security_settings').update({ [key]: value, security_score: newScore, updated_at: new Date().toISOString() }).eq('id', settings.id);
    setSettings({ ...settings, [key]: value, security_score: newScore });
  };

  return { settings, loading, toggle, reload: load };
}

export function useAppSettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<{
    id: string; theme: string; language: string; email_notifications: boolean;
    push_notifications: boolean; in_app_notifications: boolean;
    notif_credentials: boolean; notif_security: boolean; notif_system: boolean;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('app_settings').select('*').eq('user_id', user.id).maybeSingle();
    if (data) {
      setSettings(data);
    } else {
      const { data: newSettings } = await supabase.from('app_settings').insert({ user_id: user.id }).select().single();
      if (newSettings) setSettings(newSettings);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const update = async (key: string, value: string | boolean) => {
    if (!settings) return;
    await supabase.from('app_settings').update({ [key]: value, updated_at: new Date().toISOString() }).eq('id', settings.id);
    setSettings({ ...settings, [key]: value } as typeof settings);
  };

  return { settings, loading, update, reload: load };
}

export function useOrganizations() {
  const { user } = useAuth();
  const [orgs, setOrgs] = useState<{ id: string; name: string; plan: string; created_by: string | null }[]>([]);
  const [members, setMembers] = useState<{ id: string; org_id: string; user_id: string | null; email: string; name: string; role: string; status: string; last_active: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    const { data: orgData } = await supabase.from('organizations').select('*').or(`created_by.eq.${user.id}`).order('created_at', { ascending: false });
    setOrgs(orgData ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const loadMembers = useCallback(async (orgId: string) => {
    const { data } = await supabase.from('org_members').select('*').eq('org_id', orgId).order('created_at', { ascending: false });
    setMembers(data ?? []);
  }, []);

  const createOrg = async (name: string) => {
    if (!user) return null;
    const { data } = await supabase.from('organizations').insert({ name, plan: 'Starter', created_by: user.id }).select().single();
    if (data) {
      await supabase.from('org_members').insert({
        org_id: data.id, user_id: user.id, email: user.email ?? '', name: 'You', role: 'Owner', status: 'active', last_active: 'Now',
      });
      setOrgs((prev) => [data, ...prev]);
    }
    return data;
  };

  const inviteMember = async (orgId: string, email: string, role: string) => {
    const { data } = await supabase.from('org_members').insert({
      org_id: orgId, email, name: email.split('@')[0], role, status: 'invited', last_active: 'Never',
    }).select().single();
    if (data) setMembers((prev) => [data, ...prev]);
  };

  const removeMember = async (id: string) => {
    await supabase.from('org_members').delete().eq('id', id);
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const updateMemberStatus = async (id: string, status: string) => {
    await supabase.from('org_members').update({ status }).eq('id', id);
    setMembers((prev) => prev.map((m) => m.id === id ? { ...m, status } : m));
  };

  return { orgs, members, loading, createOrg, inviteMember, removeMember, updateMemberStatus, loadMembers, reload: load };
}
