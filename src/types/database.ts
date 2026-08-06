export interface Database {
  profiles: {
    Row: {
      id: string;
      user_id: string;
      email: string;
      name: string;
      initials: string;
      role: string;
      created_at: string;
      updated_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      email: string;
      name?: string;
      initials?: string;
      role?: string;
      created_at?: string;
      updated_at?: string;
    };
    Update: {
      id?: string;
      user_id?: string;
      email?: string;
      name?: string;
      initials?: string;
      role?: string;
      updated_at?: string;
    };
  };
  wallets: {
    Row: {
      id: string;
      user_id: string;
      name: string;
      address: string;
      type: string;
      network: string;
      balance: string;
      status: string;
      security_score: number;
      icon_type: string;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      name?: string;
      address: string;
      type?: string;
      network?: string;
      balance?: string;
      status?: string;
      security_score?: number;
      icon_type?: string;
      created_at?: string;
    };
    Update: {
      name?: string;
      address?: string;
      type?: string;
      network?: string;
      balance?: string;
      status?: string;
      security_score?: number;
      icon_type?: string;
    };
  };
  identities: {
    Row: {
      id: string;
      user_id: string;
      did: string;
      method: string;
      label: string;
      document: Record<string, unknown>;
      verified: boolean;
      network: string;
      status: string;
      name: string;
      key_count: number;
      service_count: number;
      verification_count: number;
      created_at: string;
      updated_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      did: string;
      method?: string;
      label?: string;
      document?: Record<string, unknown>;
      verified?: boolean;
      network?: string;
      status?: string;
      name?: string;
      key_count?: number;
      service_count?: number;
      verification_count?: number;
      created_at?: string;
      updated_at?: string;
    };
    Update: {
      did?: string;
      method?: string;
      label?: string;
      document?: Record<string, unknown>;
      verified?: boolean;
      network?: string;
      status?: string;
      name?: string;
      key_count?: number;
      service_count?: number;
      verification_count?: number;
      updated_at?: string;
    };
  };
  credentials: {
    Row: {
      id: string;
      user_id: string;
      title: string;
      issuer: string;
      issuer_did: string;
      type: string;
      status: string;
      issued_date: string;
      expiry_date: string | null;
      description: string;
      subject: string;
      subject_did: string;
      claims: { label: string; value: string }[];
      proof_type: string;
      proof_value: string;
      revoked: boolean;
      revocation_date: string | null;
      revocation_reason: string | null;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      title: string;
      issuer: string;
      issuer_did?: string;
      type?: string;
      status?: string;
      issued_date?: string;
      expiry_date?: string | null;
      description?: string;
      subject?: string;
      subject_did?: string;
      claims?: { label: string; value: string }[];
      proof_type?: string;
      proof_value?: string;
      revoked?: boolean;
      revocation_date?: string | null;
      revocation_reason?: string | null;
      created_at?: string;
    };
    Update: {
      title?: string;
      issuer?: string;
      issuer_did?: string;
      type?: string;
      status?: string;
      issued_date?: string;
      expiry_date?: string | null;
      description?: string;
      subject?: string;
      subject_did?: string;
      claims?: { label: string; value: string }[];
      proof_type?: string;
      proof_value?: string;
      revoked?: boolean;
      revocation_date?: string | null;
      revocation_reason?: string | null;
    };
  };
  verification_requests: {
    Row: {
      id: string;
      user_id: string;
      requester: string;
      credential: string;
      status: string;
      direction: string;
      created_at: string;
      updated_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      requester: string;
      credential: string;
      status?: string;
      direction?: string;
      created_at?: string;
      updated_at?: string;
    };
    Update: {
      requester?: string;
      credential?: string;
      status?: string;
      direction?: string;
      updated_at?: string;
    };
  };
  organizations: {
    Row: {
      id: string;
      name: string;
      plan: string;
      created_by: string | null;
      created_at: string;
    };
    Insert: {
      id?: string;
      name: string;
      plan?: string;
      created_by?: string | null;
      created_at?: string;
    };
    Update: {
      name?: string;
      plan?: string;
    };
  };
  org_members: {
    Row: {
      id: string;
      org_id: string;
      user_id: string | null;
      email: string;
      name: string;
      role: string;
      status: string;
      last_active: string;
      created_at: string;
    };
    Insert: {
      id?: string;
      org_id: string;
      user_id?: string | null;
      email?: string;
      name?: string;
      role?: string;
      status?: string;
      last_active?: string;
      created_at?: string;
    };
    Update: {
      email?: string;
      name?: string;
      role?: string;
      status?: string;
      last_active?: string;
    };
  };
  api_keys: {
    Row: {
      id: string;
      user_id: string;
      name: string;
      environment: string;
      key_prefix: string;
      scopes: string;
      status: string;
      calls_this_month: number;
      rate_limit: string;
      last_used: string;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      name: string;
      environment?: string;
      key_prefix?: string;
      scopes?: string;
      status?: string;
      calls_this_month?: number;
      rate_limit?: string;
      last_used?: string;
      created_at?: string;
    };
    Update: {
      name?: string;
      environment?: string;
      scopes?: string;
      status?: string;
      calls_this_month?: number;
      rate_limit?: string;
      last_used?: string;
    };
  };
  audit_logs: {
    Row: {
      id: string;
      user_id: string;
      actor: string;
      action: string;
      resource: string;
      ip_address: string;
      status: string;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      actor?: string;
      action: string;
      resource?: string;
      ip_address?: string;
      status?: string;
      created_at?: string;
    };
    Update: Record<string, never>;
  };
  notifications: {
    Row: {
      id: string;
      user_id: string;
      title: string;
      detail: string;
      category: string;
      tone: string;
      read: boolean;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      title: string;
      detail?: string;
      category?: string;
      tone?: string;
      read?: boolean;
      created_at?: string;
    };
    Update: {
      title?: string;
      detail?: string;
      category?: string;
      tone?: string;
      read?: boolean;
    };
  };
  activities: {
    Row: {
      id: string;
      user_id: string;
      action: string;
      detail: string;
      tone: string;
      created_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      action: string;
      detail?: string;
      tone?: string;
      created_at?: string;
    };
    Update: Record<string, never>;
  };
  security_settings: {
    Row: {
      id: string;
      user_id: string;
      recovery_phrase_backed_up: boolean;
      two_factor_enabled: boolean;
      hardware_key_connected: boolean;
      biometric_unlock: boolean;
      auto_lock_timer: string;
      encrypted_backup: boolean;
      security_score: number;
      updated_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      recovery_phrase_backed_up?: boolean;
      two_factor_enabled?: boolean;
      hardware_key_connected?: boolean;
      biometric_unlock?: boolean;
      auto_lock_timer?: string;
      encrypted_backup?: boolean;
      security_score?: number;
      updated_at?: string;
    };
    Update: {
      recovery_phrase_backed_up?: boolean;
      two_factor_enabled?: boolean;
      hardware_key_connected?: boolean;
      biometric_unlock?: boolean;
      auto_lock_timer?: string;
      encrypted_backup?: boolean;
      security_score?: number;
      updated_at?: string;
    };
  };
  app_settings: {
    Row: {
      id: string;
      user_id: string;
      theme: string;
      language: string;
      email_notifications: boolean;
      push_notifications: boolean;
      in_app_notifications: boolean;
      notif_credentials: boolean;
      notif_security: boolean;
      notif_system: boolean;
      updated_at: string;
    };
    Insert: {
      id?: string;
      user_id?: string;
      theme?: string;
      language?: string;
      email_notifications?: boolean;
      push_notifications?: boolean;
      in_app_notifications?: boolean;
      notif_credentials?: boolean;
      notif_security?: boolean;
      notif_system?: boolean;
      updated_at?: string;
    };
    Update: {
      theme?: string;
      language?: string;
      email_notifications?: boolean;
      push_notifications?: boolean;
      in_app_notifications?: boolean;
      notif_credentials?: boolean;
      notif_security?: boolean;
      notif_system?: boolean;
      updated_at?: string;
    };
  };
}
