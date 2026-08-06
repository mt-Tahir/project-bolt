import {
  type LucideIcon,
  FileBadge,
  Fingerprint,
  ShieldCheck,
  KeyRound,
  Building2,
  Cpu,
  Globe2,
  Smartphone,
  Laptop,
  Tablet,
  AlertTriangle,
  Activity,
  Server,
  Database,
  Plus,
  Download,
  Upload,
  UserPlus,
  Send,
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Settings,
  Shield,
  Eye,
  Lock,
  Check,
  RefreshCw,
  Trash2,
  Globe,
  Zap,
} from 'lucide-react';

export interface DemoCredential {
  id: string;
  name: string;
  issuer: string;
  issuerDid: string;
  type: string;
  status: 'verified' | 'pending' | 'expired' | 'revoked';
  issued: string;
  expiry: string;
  icon: LucideIcon;
  subject: string;
  subjectDid: string;
  description: string;
  claims: { label: string; value: string }[];
  proofType: string;
  proofValue: string;
  revoked?: boolean;
  revocationDate?: string;
  revocationReason?: string;
}

export const DEMO_CREDENTIALS: DemoCredential[] = [
  {
    id: 'c1',
    name: 'B.Sc. Computer Science',
    issuer: 'MIT University',
    issuerDid: 'did:web:mit.edu',
    type: 'Education',
    status: 'verified',
    issued: '2024-03-15',
    expiry: '2029-03-15',
    icon: FileBadge,
    subject: 'Alex Chen',
    subjectDid: 'did:web:alex.chen',
    description: 'Bachelor of Science in Computer Science, magna cum laude.',
    claims: [
      { label: 'Degree', value: 'Bachelor of Science' },
      { label: 'Major', value: 'Computer Science' },
      { label: 'GPA', value: '3.87 / 4.0' },
      { label: 'Honors', value: 'Magna Cum Laude' },
      { label: 'Graduation Date', value: 'June 2024' },
    ],
    proofType: 'Ed25519Signature2020',
    proofValue: 'z6Mk...Jz9c3aBf7e2D1',
  },
  {
    id: 'c2',
    name: 'Professional Engineer License',
    issuer: 'IEEE',
    issuerDid: 'did:web:ieee.org',
    type: 'Professional',
    status: 'verified',
    issued: '2024-06-02',
    expiry: '2026-06-02',
    icon: ShieldCheck,
    subject: 'Alex Chen',
    subjectDid: 'did:web:alex.chen',
    description: 'Licensed Professional Engineer, Software Engineering.',
    claims: [
      { label: 'License Number', value: 'PE-2024-0892' },
      { label: 'Discipline', value: 'Software Engineering' },
      { label: 'Jurisdiction', value: 'Massachusetts, USA' },
      { label: 'Status', value: 'Active' },
    ],
    proofType: 'JsonWebSignature2020',
    proofValue: 'eyJhbGciOiJFZERTQS...s3K',
  },
  {
    id: 'c3',
    name: 'Age Verification',
    issuer: 'ID Check',
    issuerDid: 'did:web:idcheck.io',
    type: 'Identity',
    status: 'verified',
    issued: '2024-08-10',
    expiry: '2025-08-10',
    icon: Fingerprint,
    subject: 'Alex Chen',
    subjectDid: 'did:web:alex.chen',
    description: 'Verifies that the holder is 21 years of age or older.',
    claims: [
      { label: 'Age Range', value: '21+' },
      { label: 'Verification Method', value: 'Document + Biometric' },
      { label: 'Verified By', value: 'ID Check Service' },
    ],
    proofType: 'Ed25519Signature2020',
    proofValue: 'z6Mk...pQ3x7mN4',
  },
  {
    id: 'c4',
    name: 'Government Passport',
    issuer: 'Gov Digital ID',
    issuerDid: 'did:web:gov.id',
    type: 'Identity',
    status: 'pending',
    issued: '2024-09-01',
    expiry: '2034-09-01',
    icon: KeyRound,
    subject: 'Alex Chen',
    subjectDid: 'did:web:alex.chen',
    description: 'Digital passport credential pending issuer verification.',
    claims: [
      { label: 'Passport Number', value: 'P12345678' },
      { label: 'Nationality', value: 'United States' },
      { label: 'Date of Birth', value: '1995-04-12' },
      { label: 'Expiry', value: '2034-09-01' },
    ],
    proofType: 'JsonWebSignature2020',
    proofValue: 'pending-verification',
  },
  {
    id: 'c5',
    name: 'Enterprise Admin Access',
    issuer: 'DID Wallet Org',
    issuerDid: 'did:web:didwallet.io',
    type: 'Access',
    status: 'verified',
    issued: '2024-07-22',
    expiry: '2025-07-22',
    icon: Building2,
    subject: 'Alex Chen',
    subjectDid: 'did:web:alex.chen',
    description: 'Administrative access credential for enterprise systems.',
    claims: [
      { label: 'Role', value: 'Administrator' },
      { label: 'Access Level', value: 'Level 5' },
      { label: 'Scope', value: 'All Systems' },
      { label: 'MFA Required', value: 'Yes' },
    ],
    proofType: 'Ed25519Signature2020',
    proofValue: 'z6Mk...vR2w8kL5',
  },
  {
    id: 'c6',
    name: 'Cloud Architect Cert',
    issuer: 'AWS Academy',
    issuerDid: 'did:web:aws.amazon.com',
    type: 'Education',
    status: 'expired',
    issued: '2022-11-30',
    expiry: '2024-11-30',
    icon: FileBadge,
    subject: 'Alex Chen',
    subjectDid: 'did:web:alex.chen',
    description: 'AWS Certified Solutions Architect – Associate.',
    claims: [
      { label: 'Certification', value: 'Solutions Architect Associate' },
      { label: 'Cert ID', value: 'AWS-ASA-2022-4471' },
      { label: 'Valid Until', value: '2024-11-30' },
    ],
    proofType: 'JsonWebSignature2020',
    proofValue: 'eyJhbGciOiJFZERTQS...xK9',
  },
  {
    id: 'c7',
    name: 'KYC Verification',
    issuer: 'Chainalysis',
    issuerDid: 'did:web:chainalysis.com',
    type: 'Identity',
    status: 'revoked',
    issued: '2023-05-15',
    expiry: '2024-05-15',
    icon: ShieldCheck,
    subject: 'Alex Chen',
    subjectDid: 'did:web:alex.chen',
    description: 'Know Your Customer verification for financial compliance.',
    claims: [
      { label: 'Verification Status', value: 'Completed' },
      { label: 'Risk Score', value: 'Low' },
      { label: 'Completed', value: '2023-05-15' },
    ],
    proofType: 'Ed25519Signature2020',
    proofValue: 'z6Mk...rT9y2hJ6',
    revoked: true,
    revocationDate: '2024-06-01',
    revocationReason: 'Credential expired and superseded by renewed KYC check.',
  },
];

export interface DemoCredentialTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: LucideIcon;
  fields: string[];
  popularity: number;
}

export const DEMO_CREDENTIAL_TEMPLATES: DemoCredentialTemplate[] = [
  { id: 't1', name: 'University Degree', description: 'Academic degree credential with GPA, honors, and graduation date.', category: 'Education', icon: FileBadge, fields: ['Degree', 'Major', 'GPA', 'Honors', 'Graduation Date'], popularity: 92 },
  { id: 't2', name: 'Professional License', description: 'Professional licensing credential with jurisdiction and discipline.', category: 'Professional', icon: ShieldCheck, fields: ['License Number', 'Discipline', 'Jurisdiction', 'Status'], popularity: 78 },
  { id: 't3', name: 'Age Verification', description: 'Zero-knowledge age range proof without revealing birth date.', category: 'Identity', icon: Fingerprint, fields: ['Age Range', 'Verification Method'], popularity: 85 },
  { id: 't4', name: 'Government ID', description: 'Digital government identity credential with passport details.', category: 'Identity', icon: KeyRound, fields: ['Passport Number', 'Nationality', 'Date of Birth', 'Expiry'], popularity: 71 },
  { id: 't5', name: 'Access Credential', description: 'Enterprise access control credential with role and scope.', category: 'Access', icon: Building2, fields: ['Role', 'Access Level', 'Scope', 'MFA Required'], popularity: 64 },
  { id: 't6', name: 'KYC Verification', description: 'Know Your Customer compliance credential for financial services.', category: 'Compliance', icon: ShieldCheck, fields: ['Verification Status', 'Risk Score', 'Completed Date'], popularity: 69 },
];

export interface DemoIdentity {
  id: string;
  did: string;
  method: string;
  network: string;
  status: 'active' | 'inactive';
  created: string;
  icon: LucideIcon;
  name: string;
  updated: string;
  keyCount: number;
  serviceCount: number;
  verificationCount: number;
}

export const DEMO_IDENTITIES: DemoIdentity[] = [
  { id: 'i1', did: 'did:web:alex.chen', method: 'did:web', network: 'Web', status: 'active', created: '2024-01-15', icon: Globe2, name: 'Web Identity', updated: '2024-08-01', keyCount: 3, serviceCount: 2, verificationCount: 12 },
  { id: 'i2', did: 'did:ethr:0x4a2b...8f1c', method: 'did:ethr', network: 'Ethereum', status: 'active', created: '2024-02-20', icon: Fingerprint, name: 'Ethereum Identity', updated: '2024-07-28', keyCount: 2, serviceCount: 1, verificationCount: 8 },
  { id: 'i3', did: 'did:key:z6Mk...9pQ3', method: 'did:key', network: 'Local', status: 'active', created: '2024-03-10', icon: KeyRound, name: 'Key Identity', updated: '2024-07-15', keyCount: 1, serviceCount: 0, verificationCount: 4 },
  { id: 'i4', did: 'did:cosmos:cosmos1...k7m', method: 'did:cosmos', network: 'Cosmos', status: 'inactive', created: '2024-04-05', icon: Globe2, name: 'Cosmos Identity', updated: '2024-06-20', keyCount: 2, serviceCount: 1, verificationCount: 2 },
];

export interface DemoVerificationMethod {
  id: string;
  type: string;
  controller: string;
  publicKey: string;
}

export interface DemoServiceEndpoint {
  id: string;
  type: string;
  serviceEndpoint: string;
}

export interface DemoDIDDocument {
  '@context': string[];
  id: string;
  alsoKnownAs: string[];
  verificationMethod: DemoVerificationMethod[];
  authentication: string[];
  assertionMethod: string[];
  keyAgreement: string[];
  service: DemoServiceEndpoint[];
  created: string;
  updated: string;
}

export const DEMO_DID_DOCUMENTS: Record<string, DemoDIDDocument> = {
  i1: {
    '@context': ['https://www.w3.org/ns/did/v1', 'https://w3id.org/security/suites/ed25519-2020/v1'],
    id: 'did:web:alex.chen',
    alsoKnownAs: ['https://alex.chen/profile', 'https://github.com/alexchen'],
    verificationMethod: [
      { id: 'did:web:alex.chen#key-1', type: 'Ed25519VerificationKey2020', controller: 'did:web:alex.chen', publicKey: 'z6MkhaXjU2BKz7BT4L72...Jz9' },
      { id: 'did:web:alex.chen#key-2', type: 'JsonWebKey2020', controller: 'did:web:alex.chen', publicKey: 'eyJjcnYiOiJFZDI1...In0' },
      { id: 'did:web:alex.chen#key-3', type: 'X25519KeyAgreementKey2019', controller: 'did:web:alex.chen', publicKey: 'z6LSo...K9pQ3' },
    ],
    authentication: ['did:web:alex.chen#key-1', 'did:web:alex.chen#key-2'],
    assertionMethod: ['did:web:alex.chen#key-1'],
    keyAgreement: ['did:web:alex.chen#key-3'],
    service: [
      { id: 'did:web:alex.chen#did-comm', type: 'DIDCommMessaging', serviceEndpoint: 'https://alex.chen/did-comm' },
      { id: 'did:web:alex.chen#vc', type: 'LinkedDomains', serviceEndpoint: 'https://alex.chen/credentials' },
    ],
    created: '2024-01-15T10:30:00Z',
    updated: '2024-08-01T14:22:00Z',
  },
  i2: {
    '@context': ['https://www.w3.org/ns/did/v1', 'https://w3id.org/security/suites/secp256k1-2020/v1'],
    id: 'did:ethr:0x4a2b...8f1c',
    alsoKnownAs: ['https://eth.chen/profile'],
    verificationMethod: [
      { id: 'did:ethr:0x4a2b...8f1c#key-1', type: 'EcdsaSecp256k1RecoveryMethod2020', controller: 'did:ethr:0x4a2b...8f1c', publicKey: '0x4a2b8f1c...d3e5' },
      { id: 'did:ethr:0x4a2b...8f1c#key-2', type: 'JsonWebKey2020', controller: 'did:ethr:0x4a2b...8f1c', publicKey: 'eyJjcnYiOiJzZWNw...' },
    ],
    authentication: ['did:ethr:0x4a2b...8f1c#key-1'],
    assertionMethod: ['did:ethr:0x4a2b...8f1c#key-1', 'did:ethr:0x4a2b...8f1c#key-2'],
    keyAgreement: [],
    service: [
      { id: 'did:ethr:0x4a2b...8f1c#hub', type: 'IdentityHub', serviceEndpoint: 'https://hub.ethereum.org/0x4a2b' },
    ],
    created: '2024-02-20T08:15:00Z',
    updated: '2024-07-28T16:45:00Z',
  },
  i3: {
    '@context': ['https://www.w3.org/ns/did/v1', 'https://w3id.org/security/suites/ed25519-2020/v1'],
    id: 'did:key:z6Mk...9pQ3',
    alsoKnownAs: [],
    verificationMethod: [
      { id: 'did:key:z6Mk...9pQ3#z6Mk...9pQ3', type: 'Ed25519VerificationKey2020', controller: 'did:key:z6Mk...9pQ3', publicKey: 'z6MkhaXjU2BKz7BT4L72...9pQ3' },
    ],
    authentication: ['did:key:z6Mk...9pQ3#z6Mk...9pQ3'],
    assertionMethod: ['did:key:z6Mk...9pQ3#z6Mk...9pQ3'],
    keyAgreement: [],
    service: [],
    created: '2024-03-10T12:00:00Z',
    updated: '2024-07-15T09:30:00Z',
  },
  i4: {
    '@context': ['https://www.w3.org/ns/did/v1'],
    id: 'did:cosmos:cosmos1...k7m',
    alsoKnownAs: ['https://cosmos.chen/profile'],
    verificationMethod: [
      { id: 'did:cosmos:cosmos1...k7m#key-1', type: 'EcdsaSecp256k1VerificationKey2019', controller: 'did:cosmos:cosmos1...k7m', publicKey: 'A2gB7k...mK9p' },
      { id: 'did:cosmos:cosmos1...k7m#key-2', type: 'JsonWebKey2020', controller: 'did:cosmos:cosmos1...k7m', publicKey: 'eyJjcnYiOiJzZWNw...' },
    ],
    authentication: ['did:cosmos:cosmos1...k7m#key-1'],
    assertionMethod: ['did:cosmos:cosmos1...k7m#key-1'],
    keyAgreement: [],
    service: [
      { id: 'did:cosmos:cosmos1...k7m#rpc', type: 'CosmosRPC', serviceEndpoint: 'https://rpc.cosmos.chen' },
    ],
    created: '2024-04-05T15:20:00Z',
    updated: '2024-06-20T11:10:00Z',
  },
};

export interface DemoResolverResult {
  id: string;
  did: string;
  method: string;
  status: 'resolved' | 'failed' | 'pending';
  duration: string;
  timestamp: string;
  resolver: string;
}

export const DEMO_RESOLVER_HISTORY: DemoResolverResult[] = [
  { id: 'r1', did: 'did:web:alex.chen', method: 'did:web', status: 'resolved', duration: '142ms', timestamp: '2 min ago', resolver: 'Universal Resolver' },
  { id: 'r2', did: 'did:ethr:0x4a2b...8f1c', method: 'did:ethr', status: 'resolved', duration: '318ms', timestamp: '15 min ago', resolver: 'ethr-did Resolver' },
  { id: 'r3', did: 'did:key:z6Mk...9pQ3', method: 'did:key', status: 'resolved', duration: '8ms', timestamp: '1 hour ago', resolver: 'Local Resolver' },
  { id: 'r4', did: 'did:cosmos:cosmos1...k7m', method: 'did:cosmos', status: 'failed', duration: '5.2s', timestamp: '3 hours ago', resolver: 'Cosmos Resolver' },
  { id: 'r5', did: 'did:web:alex.chen', method: 'did:web', status: 'resolved', duration: '156ms', timestamp: '5 hours ago', resolver: 'Universal Resolver' },
  { id: 'r6', did: 'did:ethr:0x4a2b...8f1c', method: 'did:ethr', status: 'resolved', duration: '294ms', timestamp: '1 day ago', resolver: 'ethr-did Resolver' },
];

export interface DemoIdentityHistory {
  id: string;
  action: string;
  detail: string;
  time: string;
  icon: LucideIcon;
  tone: 'success' | 'info' | 'warning' | 'error';
}

export const DEMO_IDENTITY_HISTORY: DemoIdentityHistory[] = [
  { id: 'ih1', action: 'DID document updated', detail: 'Added new verification method #key-3', time: '2 hours ago', icon: RefreshCw, tone: 'info' },
  { id: 'ih2', action: 'Service endpoint added', detail: 'LinkedDomains service at alex.chen/credentials', time: '1 day ago', icon: Globe, tone: 'success' },
  { id: 'ih3', action: 'Key rotated', detail: 'Authentication key #key-2 rotated', time: '3 days ago', icon: KeyRound, tone: 'warning' },
  { id: 'ih4', action: 'DID resolved', detail: 'Successfully resolved by Universal Resolver', time: '5 days ago', icon: Zap, tone: 'success' },
  { id: 'ih5', action: 'Identity created', detail: 'did:web:alex.chen created on Web network', time: '7 months ago', icon: Fingerprint, tone: 'info' },
];

export const DEMO_DID_METHODS = [
  { id: 'did:web', label: 'did:web', description: 'Web-based DID using DNS and HTTPS', icon: Globe2 },
  { id: 'did:ethr', label: 'did:ethr', description: 'Ethereum-based DID using ERC-1056', icon: Fingerprint },
  { id: 'did:key', label: 'did:key', description: 'Pure cryptographic DID — no registry', icon: KeyRound },
  { id: 'did:ion', label: 'did:ion', description: 'Bitcoin-based DID using Sidetree', icon: Globe },
  { id: 'did:cosmos', label: 'did:cosmos', description: 'Cosmos blockchain-based DID', icon: Globe2 },
];

export interface DemoVerificationRequest {
  id: string;
  requester: string;
  credential: string;
  status: 'pending' | 'approved' | 'denied';
  date: string;
  icon: LucideIcon;
}

export const DEMO_VERIFICATION_REQUESTS: DemoVerificationRequest[] = [
  { id: 'v1', requester: 'FinTech Global', credential: 'Age Verification', status: 'pending', date: '2 min ago', icon: ShieldCheck },
  { id: 'v2', requester: 'Helix Bank', credential: 'Professional License', status: 'pending', date: '1 hour ago', icon: Building2 },
  { id: 'v3', requester: 'Civic Labs', credential: 'Government Passport', status: 'pending', date: '3 hours ago', icon: Fingerprint },
];

export interface DemoActivity {
  id: string;
  action: string;
  detail: string;
  time: string;
  icon: LucideIcon;
  tone: 'success' | 'info' | 'warning' | 'error';
}

export const DEMO_ACTIVITIES: DemoActivity[] = [
  { id: 'a1', action: 'Credential issued', detail: 'MIT University issued B.Sc. Computer Science', time: '2 min ago', icon: FileBadge, tone: 'success' },
  { id: 'a2', action: 'Verification request', detail: 'FinTech Global requested Age Verification', time: '15 min ago', icon: ShieldCheck, tone: 'info' },
  { id: 'a3', action: 'New identity created', detail: 'did:ethr:0x4a2b...8f1c on Ethereum', time: '1 hour ago', icon: Fingerprint, tone: 'info' },
  { id: 'a4', action: 'API key rotated', detail: 'Production API key rotated by system', time: '3 hours ago', icon: KeyRound, tone: 'warning' },
  { id: 'a5', action: 'Credential expired', detail: 'Cloud Architect Cert from AWS Academy', time: '5 hours ago', icon: AlertTriangle, tone: 'error' },
  { id: 'a6', action: 'Device authorized', detail: 'MacBook Pro authorized for DID Wallet', time: '1 day ago', icon: Laptop, tone: 'success' },
];

export interface DemoDevice {
  id: string;
  name: string;
  type: 'desktop' | 'laptop' | 'tablet' | 'mobile';
  location: string;
  lastActive: string;
  current: boolean;
  icon: LucideIcon;
}

export const DEMO_DEVICES: DemoDevice[] = [
  { id: 'd1', name: 'MacBook Pro 16"', type: 'laptop', location: 'San Francisco, CA', lastActive: 'Active now', current: true, icon: Laptop },
  { id: 'd2', name: 'iPhone 15 Pro', type: 'mobile', location: 'San Francisco, CA', lastActive: '2 hours ago', current: false, icon: Smartphone },
  { id: 'd3', name: 'iPad Air', type: 'tablet', location: 'New York, NY', lastActive: '1 day ago', current: false, icon: Tablet },
  { id: 'd4', name: 'Office Desktop', type: 'desktop', location: 'Austin, TX', lastActive: '3 days ago', current: false, icon: Cpu },
];

export interface DemoNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  icon: LucideIcon;
  tone: 'success' | 'info' | 'warning' | 'error';
}

export const DEMO_NOTIFICATIONS: DemoNotification[] = [
  { id: 'n1', title: 'New verification request', detail: 'FinTech Global wants to verify your Age Verification credential', time: '2 min ago', read: false, icon: ShieldCheck, tone: 'info' },
  { id: 'n2', title: 'Credential issued', detail: 'MIT University issued a new credential to your wallet', time: '1 hour ago', read: false, icon: FileBadge, tone: 'success' },
  { id: 'n3', title: 'API key expiring', detail: 'Your production API key expires in 7 days', time: '3 hours ago', read: false, icon: KeyRound, tone: 'warning' },
  { id: 'n4', title: 'Security alert', detail: 'Sign-in from a new device in New York, NY', time: '5 hours ago', read: false, icon: AlertTriangle, tone: 'error' },
  { id: 'n5', title: 'Backup codes reminder', detail: 'Consider regenerating your backup codes', time: '1 day ago', read: true, icon: KeyRound, tone: 'warning' },
];

export interface DemoTask {
  id: string;
  title: string;
  due: string;
  priority: 'high' | 'medium' | 'low';
  done: boolean;
}

export const DEMO_TASKS: DemoTask[] = [
  { id: 't1', title: 'Review verification request from FinTech Global', due: 'Today', priority: 'high', done: false },
  { id: 't2', title: 'Renew expired Cloud Architect certificate', due: 'Tomorrow', priority: 'medium', done: false },
  { id: 't3', title: 'Set up 2FA on new iPad', due: 'Aug 8', priority: 'low', done: false },
  { id: 't4', title: 'Rotate API keys for production', due: 'Aug 10', priority: 'high', done: false },
];

export interface DemoSystemHealth {
  id: string;
  name: string;
  status: 'operational' | 'degraded' | 'down';
  uptime: string;
  icon: LucideIcon;
}

export const DEMO_SYSTEM_HEALTH: DemoSystemHealth[] = [
  { id: 's1', name: 'Credential Service', status: 'operational', uptime: '99.99%', icon: FileBadge },
  { id: 's2', name: 'Verification API', status: 'operational', uptime: '99.98%', icon: ShieldCheck },
  { id: 's3', name: 'DID Resolver', status: 'operational', uptime: '100%', icon: Globe2 },
  { id: 's4', name: 'Key Vault', status: 'operational', uptime: '99.99%', icon: KeyRound },
  { id: 's5', name: 'IPFS Storage', status: 'degraded', uptime: '98.5%', icon: Database },
  { id: 's6', name: 'Edge Network', status: 'operational', uptime: '99.97%', icon: Server },
];

export interface DemoStat {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: LucideIcon;
}

export const DEMO_STATS: DemoStat[] = [
  { id: 'stat1', label: 'Total Credentials', value: '24', change: '+12%', trend: 'up', icon: FileBadge },
  { id: 'stat2', label: 'Active Identities', value: '4', change: '+1', trend: 'up', icon: Fingerprint },
  { id: 'stat3', label: 'Verification Requests', value: '3', change: '+2', trend: 'up', icon: ShieldCheck },
  { id: 'stat4', label: 'API Calls (30d)', value: '142K', change: '-8%', trend: 'down', icon: Activity },
];

export interface DemoQuickAction {
  id: string;
  label: string;
  icon: LucideIcon;
  tone: 'primary' | 'info' | 'success' | 'warning';
}

export const DEMO_QUICK_ACTIONS: DemoQuickAction[] = [
  { id: 'qa1', label: 'New Credential', icon: Plus, tone: 'primary' },
  { id: 'qa2', label: 'Create Identity', icon: Fingerprint, tone: 'info' },
  { id: 'qa3', label: 'Import Credential', icon: Download, tone: 'success' },
  { id: 'qa4', label: 'Share Credential', icon: Upload, tone: 'warning' },
  { id: 'qa5', label: 'Invite Member', icon: UserPlus, tone: 'info' },
  { id: 'qa6', label: 'Send Verification', icon: Send, tone: 'primary' },
];

export interface DemoWorkspace {
  id: string;
  name: string;
  plan: string;
}

export const DEMO_WORKSPACES: DemoWorkspace[] = [
  { id: 'w1', name: 'Personal', plan: 'Starter' },
  { id: 'w2', name: 'Acme Corp', plan: 'Enterprise' },
  { id: 'w3', name: 'Dev Team', plan: 'Professional' },
];

export interface DemoOrganization {
  id: string;
  name: string;
  role: string;
}

export const DEMO_ORGANIZATIONS: DemoOrganization[] = [
  { id: 'o1', name: 'Acme Corp', role: 'Owner' },
  { id: 'o2', name: 'FinTech Global', role: 'Admin' },
  { id: 'o3', name: 'DIF Network', role: 'Member' },
];

export interface DemoChartDataPoint {
  label: string;
  value: number;
}

export const DEMO_CHART_DATA: DemoChartDataPoint[] = [
  { label: 'Jan', value: 42 },
  { label: 'Feb', value: 58 },
  { label: 'Mar', value: 71 },
  { label: 'Apr', value: 65 },
  { label: 'May', value: 89 },
  { label: 'Jun', value: 94 },
  { label: 'Jul', value: 112 },
  { label: 'Aug', value: 128 },
];

export interface DemoUser {
  name: string;
  email: string;
  initials: string;
  role: string;
}

export const DEMO_USER: DemoUser = {
  name: 'Alex Chen',
  email: 'alex.chen@didwallet.io',
  initials: 'AC',
  role: 'Owner',
};

export interface DemoWallet {
  id: string;
  name: string;
  address: string;
  type: 'hd' | 'single' | 'hardware';
  network: string;
  balance: string;
  status: 'active' | 'backup' | 'archived';
  createdAt: string;
  securityScore: number;
  icon: LucideIcon;
}

export const DEMO_WALLETS: DemoWallet[] = [
  { id: 'w1', name: 'Main Identity', address: 'did:web:alex.chen', type: 'hd', network: 'Web', balance: '24 DID', status: 'active', createdAt: '2024-01-15', securityScore: 85, icon: Wallet },
  { id: 'w2', name: 'Ethereum Vault', address: 'did:ethr:0x4a2b...8f1c', type: 'single', network: 'Ethereum', balance: '12 DID', status: 'active', createdAt: '2024-02-20', securityScore: 92, icon: KeyRound },
  { id: 'w3', name: 'Hardware Key', address: 'did:key:z6Mk...9pQ3', type: 'hardware', network: 'Local', balance: '8 DID', status: 'backup', createdAt: '2024-03-10', securityScore: 100, icon: Shield },
  { id: 'w4', name: 'Cosmos Hub', address: 'did:cosmos:cosmos1...k7m', type: 'hd', network: 'Cosmos', balance: '5 DID', status: 'archived', createdAt: '2024-04-05', securityScore: 70, icon: Globe2 },
];

export interface DemoWalletActivity {
  id: string;
  action: string;
  detail: string;
  time: string;
  icon: LucideIcon;
  tone: 'success' | 'info' | 'warning' | 'error';
}

export const DEMO_WALLET_ACTIVITIES: DemoWalletActivity[] = [
  { id: 'wa1', action: 'Credential received', detail: 'MIT University issued B.Sc. Computer Science', time: '2 min ago', icon: ArrowDownLeft, tone: 'success' },
  { id: 'wa2', action: 'Verification sent', detail: 'Age Verification shared with FinTech Global', time: '15 min ago', icon: ArrowUpRight, tone: 'info' },
  { id: 'wa3', action: 'Key rotated', detail: 'Master key rotated for Main Identity wallet', time: '1 hour ago', icon: RefreshCw, tone: 'warning' },
  { id: 'wa4', action: 'Backup created', detail: 'Encrypted backup exported for Hardware Key wallet', time: '3 hours ago', icon: Download, tone: 'info' },
  { id: 'wa5', action: 'Credential revoked', detail: 'Cloud Architect Cert revoked from AWS Academy', time: '5 hours ago', icon: Trash2, tone: 'error' },
  { id: 'wa6', action: 'Wallet imported', detail: 'Cosmos Hub wallet imported from external source', time: '1 day ago', icon: ArrowDownLeft, tone: 'success' },
];

export interface DemoSecurityCheck {
  id: string;
  label: string;
  status: 'enabled' | 'disabled' | 'warning';
  icon: LucideIcon;
  description: string;
}

export const DEMO_SECURITY_CHECKS: DemoSecurityCheck[] = [
  { id: 'sc1', label: 'Recovery phrase backed up', status: 'enabled', icon: Check, description: 'Your 12-word recovery phrase is safely stored' },
  { id: 'sc2', label: 'Two-factor authentication', status: 'enabled', icon: Lock, description: '2FA is active for all wallet operations' },
  { id: 'sc3', label: 'Hardware key connected', status: 'enabled', icon: KeyRound, description: 'FIDO2 hardware key is paired with this wallet' },
  { id: 'sc4', label: 'Biometric unlock', status: 'disabled', icon: Fingerprint, description: 'Enable biometric authentication for faster access' },
  { id: 'sc5', label: 'Auto-lock timer', status: 'warning', icon: Settings, description: 'Set to 30 minutes — consider reducing for better security' },
  { id: 'sc6', label: 'Encrypted backup', status: 'enabled', icon: Shield, description: 'Latest encrypted backup was created 3 hours ago' },
];

export const DEMO_RECOVERY_PHRASE: string[] = [
  'horizon', 'stellar', 'quantum', 'cipher',
  'nebula', 'vertex', 'phoenix', 'cascade',
  'oracle', 'mirage', 'tundra', 'echo',
];

export interface DemoWalletSetting {
  id: string;
  label: string;
  description: string;
  type: 'toggle' | 'select' | 'action';
  value?: string;
  options?: string[];
  enabled?: boolean;
  icon: LucideIcon;
  danger?: boolean;
}

export const DEMO_WALLET_SETTINGS: DemoWalletSetting[] = [
  { id: 'ws1', label: 'Auto-lock', description: 'Automatically lock wallet after inactivity', type: 'select', value: '5 minutes', options: ['1 minute', '5 minutes', '15 minutes', '30 minutes', 'Never'], icon: Lock },
  { id: 'ws2', label: 'Transaction confirmation', description: 'Require confirmation before sending credentials', type: 'toggle', enabled: true, icon: ShieldCheck },
  { id: 'ws3', label: 'Biometric unlock', description: 'Use fingerprint or face to unlock wallet', type: 'toggle', enabled: false, icon: Fingerprint },
  { id: 'ws4', label: 'Show wallet address', description: 'Display full DID address in the interface', type: 'toggle', enabled: true, icon: Eye },
  { id: 'ws5', label: 'Export encrypted backup', description: 'Download an encrypted backup of your wallet', type: 'action', icon: Download },
  { id: 'ws6', label: 'Rotate keys', description: 'Generate new cryptographic keys for this wallet', type: 'action', icon: RefreshCw },
  { id: 'ws7', label: 'Delete wallet', description: 'Permanently remove this wallet and all associated data', type: 'action', icon: Trash2, danger: true },
];
