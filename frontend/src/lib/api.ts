const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Token management
let accessToken: string | null = localStorage.getItem('access_token');
let refreshToken: string | null = localStorage.getItem('refresh_token');

export function setTokens(access: string, refresh: string) {
  accessToken = access;
  refreshToken = refresh;
  localStorage.setItem('access_token', access);
  localStorage.setItem('refresh_token', refresh);
}

export function clearTokens() {
  accessToken = null;
  refreshToken = null;
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('user');
}

export function getStoredUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

export function setStoredUser(user: any) {
  localStorage.setItem('user', JSON.stringify(user));
}

// Generic fetch wrapper with auth
async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && refreshToken) {
    // Try to refresh token
    const refreshResponse = await fetch(
      `${API_BASE_URL}/api/auth/refresh?refresh_token=${refreshToken}`,
      { method: 'POST' }
    );

    if (refreshResponse.ok) {
      const data = await refreshResponse.json();
      setTokens(data.access_token, data.refresh_token);
      headers['Authorization'] = `Bearer ${data.access_token}`;
      return fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
    } else {
      clearTokens();
      window.location.href = '/login';
      throw new Error('Session expired');
    }
  }

  return response;
}

// Auth API
export const authApi = {
  signup: async (data: {
    email: string;
    password: string;
    full_name: string;
    institution?: string;
    department?: string;
  }) => {
    const res = await apiFetch('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Signup failed');
    const result = await res.json();
    setTokens(result.access_token, result.refresh_token);
    setStoredUser(result.user);
    return result;
  },

  login: async (data: { email: string; password: string }) => {
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Login failed');
    const result = await res.json();
    setTokens(result.access_token, result.refresh_token);
    setStoredUser(result.user);
    return result;
  },

  me: async () => {
    const res = await apiFetch('/api/auth/me');
    if (!res.ok) throw new Error('Not authenticated');
    return res.json();
  },

  logout: () => {
    clearTokens();
    window.location.href = '/login';
  },
};

// Papers API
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

// Gaps API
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

// Proposals API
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

// Chat API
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

// Agents API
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

// User API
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

// Health check
export const healthCheck = async () => {
  const res = await fetch(`${API_BASE_URL}/api/health`);
  return res.json();
};
