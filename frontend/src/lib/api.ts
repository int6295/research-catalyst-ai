import { createClient } from '@supabase/supabase-js';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Initialize Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── Token & User helpers ───────────────────────────────────────────

export function getStoredUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

export function setStoredUser(user: any) {
  localStorage.setItem('user', JSON.stringify(user));
}

export function clearTokens() {
  localStorage.removeItem('user');
}

// ─── Generic fetch wrapper with Supabase JWT ────────────────────────

async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  // Get current Supabase session token
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.access_token) {
    headers['Authorization'] = `Bearer ${session.access_token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    // Try to refresh via Supabase
    const { data: { session: refreshedSession } } = await supabase.auth.refreshSession();
    if (refreshedSession?.access_token) {
      headers['Authorization'] = `Bearer ${refreshedSession.access_token}`;
      return fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
    } else {
      clearTokens();
      window.location.href = '/login';
      throw new Error('Session expired');
    }
  }

  return response;
}

// ─── Auth API (Supabase) ────────────────────────────────────────────

export const authApi = {
  signup: async (data: {
    email: string;
    password: string;
    full_name: string;
    institution?: string;
    department?: string;
  }) => {
    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.full_name,
          institution: data.institution || '',
          department: data.department || '',
        },
      },
    });
    if (error) throw new Error(error.message);

    // Fetch profile from backend (auto-creates on first call)
    if (authData.session) {
      try {
        const profile = await authApi.me();
        setStoredUser(profile);
      } catch {
        // Profile will be created on next /me call
        setStoredUser({
          email: data.email,
          full_name: data.full_name,
        });
      }
    }
    return authData;
  },

  login: async (data: { email: string; password: string }) => {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });
    if (error) throw new Error(error.message);

    // Fetch profile from backend
    if (authData.session) {
      try {
        const profile = await authApi.me();
        setStoredUser(profile);
      } catch {
        setStoredUser({ email: data.email });
      }
    }
    return authData;
  },

  me: async () => {
    const res = await apiFetch('/api/auth/me');
    if (!res.ok) throw new Error('Not authenticated');
    return res.json();
  },

  logout: async () => {
    await supabase.auth.signOut();
    clearTokens();
    window.location.href = '/login';
  },
};

// ─── Papers API ─────────────────────────────────────────────────────

export const papersApi = {
  list: async () => {
    const res = await apiFetch('/api/papers');
    if (!res.ok) throw new Error('Failed to load papers');
    return res.json();
  },

  search: async (query: string, source: string = 'All') => {
    const res = await apiFetch('/api/papers/search', {
      method: 'POST',
      body: JSON.stringify({ query, source }),
    });
    if (!res.ok) throw new Error('Search failed');
    return res.json();
  },

  save: async (paper: any) => {
    const res = await apiFetch('/api/papers', {
      method: 'POST',
      body: JSON.stringify(paper),
    });
    if (!res.ok) throw new Error('Failed to save paper');
    return res.json();
  },

  delete: async (id: string) => {
    const res = await apiFetch(`/api/papers/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete paper');
  },
};

// ─── Gaps API ───────────────────────────────────────────────────────

export const gapsApi = {
  list: async () => {
    const res = await apiFetch('/api/gaps');
    if (!res.ok) throw new Error('Failed to load gaps');
    return res.json();
  },

  identify: async (topic: string, context?: string) => {
    const res = await apiFetch('/api/gaps/identify', {
      method: 'POST',
      body: JSON.stringify({ topic, context }),
    });
    if (!res.ok) throw new Error('Failed to identify gaps');
    return res.json();
  },
};

// ─── Proposals API ──────────────────────────────────────────────────

export const proposalsApi = {
  list: async () => {
    const res = await apiFetch('/api/proposals');
    if (!res.ok) throw new Error('Failed to load proposals');
    return res.json();
  },

  generate: async (data: any) => {
    const res = await apiFetch('/api/proposals/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to generate proposal');
    return res.json();
  },

  update: async (id: string, data: any) => {
    const res = await apiFetch(`/api/proposals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update proposal');
    return res.json();
  },

  delete: async (id: string) => {
    const res = await apiFetch(`/api/proposals/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete proposal');
  },
};

// ─── Chat API ───────────────────────────────────────────────────────

export const chatApi = {
  history: async (sessionId: string = 'default') => {
    const res = await apiFetch(`/api/chat/history?session_id=${sessionId}`);
    if (!res.ok) throw new Error('Failed to load chat history');
    return res.json();
  },

  send: async (content: string, sessionId: string = 'default') => {
    const res = await apiFetch('/api/chat/message', {
      method: 'POST',
      body: JSON.stringify({ content, session_id: sessionId }),
    });
    if (!res.ok) throw new Error('Failed to send message');
    return res.json();
  },
};

// ─── Agents API ─────────────────────────────────────────────────────

export const agentsApi = {
  status: async () => {
    const res = await apiFetch('/api/agents/status');
    if (!res.ok) throw new Error('Failed to load agent status');
    return res.json();
  },

  logs: async (limit: number = 20) => {
    const res = await apiFetch(`/api/agents/logs?limit=${limit}`);
    if (!res.ok) throw new Error('Failed to load agent logs');
    return res.json();
  },
};

// ─── User API ───────────────────────────────────────────────────────

export const userApi = {
  updateProfile: async (data: any) => {
    const res = await apiFetch('/api/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update profile');
    const result = await res.json();
    setStoredUser(result);
    return result;
  },
};

// ─── Health check ───────────────────────────────────────────────────

export const healthCheck = async () => {
  const res = await fetch(`${API_BASE_URL}/api/health`);
  return res.json();
};
