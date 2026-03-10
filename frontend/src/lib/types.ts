export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  institution: string;
  department: string;
  role: string;
  bio: string;
  research_interests: string[];
  avatar_url: string;
  created_at: string;
  updated_at: string;
}

export interface Paper {
  id: string;
  user_id: string;
  title: string;
  authors: string[];
  abstract: string;
  source: string;
  venue: string;
  year: number;
  citations: number;
  doi: string;
  tags: string[];
  relevance_score: number;
  created_at: string;
}

export interface ResearchGap {
  id: string;
  user_id: string;
  title: string;
  description: string;
  opportunity_score: number;
  related_papers: string[];
  research_questions: string[];
  domain: string;
  created_at: string;
}

export interface Proposal {
  id: string;
  user_id: string;
  title: string;
  funding_agency: string;
  status: 'draft' | 'review' | 'final';
  content: Record<string, unknown>;
  novelty_score: number;
  version: number;
  duration: string;
  budget: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  role: 'user' | 'assistant';
  content: string;
  agent_name?: string;
  created_at: string;
}

export interface AgentLog {
  id: string;
  user_id: string;
  agent_name: string;
  action: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  details: string;
  duration_ms: number;
  created_at: string;
}

export interface Agent {
  name: string;
  icon: string;
  color: string;
  description: string;
  poweredBy: string;
  status: 'active' | 'processing' | 'idle';
  lastActivity: string;
}
