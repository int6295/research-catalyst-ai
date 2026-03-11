import { createClient } from '@supabase/supabase-js';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Initialize Supabase client (may be empty in dev mode)
export const supabase = createClient(SUPABASE_URL || 'https://placeholder.supabase.co', SUPABASE_ANON_KEY || 'placeholder');

// --- Token & User helpers ---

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

// --- Generic fetch wrapper ---

async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  // Try to get Supabase session token (optional in dev mode)
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`;
    }
  } catch {
    // No auth — backend will use dev user
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Request failed');
    throw new Error(errorText);
  }

  return response;
}

// --- Auth API (Supabase) ---

export const authApi = {
  signup: async (data: {
    email: string;
    password: string;
    full_name: string;
    institution?: string;
    department?: string;
  }) => {
    const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      let err;
      try {
        err = await res.json();
      } catch (e) { }
      throw new Error(err?.detail || "Signup failed");
    }

    return authApi.login({ email: data.email, password: data.password });
  },

  login: async (data: { email: string; password: string }) => {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });
    if (error) throw new Error(error.message);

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
    return res.json();
  },

  logout: async () => {
    await supabase.auth.signOut();
    clearTokens();
    window.location.href = '/login';
  },
};

// --- Papers API ---

export const papersApi = {
  list: async () => {
    const res = await apiFetch('/api/papers');
    return res.json();
  },

  search: async (query: string, source: string = 'All') => {
    const res = await apiFetch('/api/papers/search', {
      method: 'POST',
      body: JSON.stringify({ query, source }),
    });
    return res.json();
  },

  save: async (paper: any) => {
    const res = await apiFetch('/api/papers', {
      method: 'POST',
      body: JSON.stringify(paper),
    });
    return res.json();
  },

  delete: async (id: string) => {
    await apiFetch(`/api/papers/${id}`, { method: 'DELETE' });
  },
};

// --- Gaps API ---

export const gapsApi = {
  list: async () => {
    const res = await apiFetch('/api/gaps');
    return res.json();
  },

  identify: async (topic: string, context?: string) => {
    const res = await apiFetch('/api/gaps/identify', {
      method: 'POST',
      body: JSON.stringify({ topic, context }),
    });
    return res.json();
  },
};

// --- Proposals API ---

export const proposalsApi = {
  list: async () => {
    const res = await apiFetch('/api/proposals');
    return res.json();
  },

  generate: async (data: any) => {
    const res = await apiFetch('/api/proposals/generate', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return res.json();
  },

  update: async (id: string, data: any) => {
    const res = await apiFetch(`/api/proposals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return res.json();
  },

  delete: async (id: string) => {
    await apiFetch(`/api/proposals/${id}`, { method: 'DELETE' });
  },
};

// --- Chat API ---

export const chatApi = {
  history: async (sessionId: string = 'default') => {
    const res = await apiFetch(`/api/chat/history?session_id=${sessionId}`);
    return res.json();
  },

  send: async (content: string, sessionId: string = 'default') => {
    const res = await apiFetch('/api/chat/message', {
      method: 'POST',
      body: JSON.stringify({ content, session_id: sessionId }),
    });
    return res.json();
  },
};

// --- Agents API ---

export const agentsApi = {
  status: async () => {
    const res = await fetch(`${API_BASE_URL}/api/agents/status`);
    if (!res.ok) throw new Error('Failed to load agent status');
    return res.json();
  },

  logs: async (limit: number = 20) => {
    const res = await apiFetch(`/api/agents/logs?limit=${limit}`);
    return res.json();
  },
};

// --- Trends API ---

export const trendsApi = {
  analyze: async (topic: string, timeRange: string = '1Y') => {
    const res = await apiFetch('/api/trends/analyze', {
      method: 'POST',
      body: JSON.stringify({ topic, time_range: timeRange }),
    });
    return res.json();
  },
};

// --- Methodology API ---

export const methodologyApi = {
  design: async (researchQuestion: string, methodologyTypes: string[] = []) => {
    const res = await apiFetch('/api/methodology/design', {
      method: 'POST',
      body: JSON.stringify({ research_question: researchQuestion, methodology_types: methodologyTypes }),
    });
    return res.json();
  },
};

// --- Novelty API ---

export const noveltyApi = {
  score: async (researchDescription: string) => {
    const res = await apiFetch('/api/novelty/score', {
      method: 'POST',
      body: JSON.stringify({ research_description: researchDescription }),
    });
    return res.json();
  },
};

// --- User API ---

export const userApi = {
  updateProfile: async (data: any) => {
    const res = await apiFetch('/api/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    const result = await res.json();
    setStoredUser(result);
    return result;
  },
};

// --- Health check ---

export const healthCheck = async () => {
  const res = await fetch(`${API_BASE_URL}/api/health`);
  return res.json();
};

// --- RAG API (Document AI) ---

export const ragApi = {
  upload: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    // We use a custom fetch here because apiFetch sets Content-Type to application/json
    const headers: Record<string, string> = {};
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }
    } catch {}

    const res = await fetch(`${API_BASE_URL}/api/rag/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });
    if (!res.ok) throw new Error('Failed to upload document');
    return res.json();
  },

  query: async (query: string) => {
    const res = await apiFetch('/api/rag/query', {
      method: 'POST',
      body: JSON.stringify({ query }),
    });
    return res.json();
  },
};

// --- Crew AI (Autonomous Multi-Agent) ---

export const crewApi = {
  synthesize: async (topic: string) => {
    const res = await apiFetch('/api/crew/synthesize', {
      method: 'POST',
      body: JSON.stringify({ topic }),
    });
    return res.json();
  },
};
