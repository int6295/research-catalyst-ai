import { motion } from 'framer-motion';
import { BookOpen, Search, FileText, ShieldCheck, TrendingUp, RotateCw, X, Sparkles, Network, Database } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { agentsApi } from '@/lib/api';

interface AgentStatus {
  key: string;
  name: string;
  description: string;
  model: string;
  has_api_key: boolean;
  status: string;
}

interface ActivityLog {
  id: string;
  agent_name: string;
  action: string;
  status: string;
  duration_ms: number;
  created_at: string;
}

const agentColors: Record<string, string> = {
  'Literature Mining Agent': '#7C3AED',
  'Trend Analysis Agent': '#06B6D4',
  'Gap Identification Agent': '#10B981',
  'Grant Writing Agent': '#EC4899',
  'Novelty Scoring Agent': '#8B5CF6',
  'Research Director': '#38BDF8',
  'Methodology Design Agent': '#F97316',
};

const quickActions = [
  { icon: Network, title: 'Autonomous Crew', subtitle: 'Powerful Multi-Agent Orchestrator', to: '/crew' },
  { icon: Database, title: 'Document AI (RAG)', subtitle: 'Chat with your uploaded PDFs', to: '/documents' },
  { icon: TrendingUp, title: 'Analyze Trends', subtitle: 'Explore emerging topics', to: '/trends' },
  { icon: FileText, title: 'Draft Proposal', subtitle: 'Generate a grant proposal', to: '/grants' },
  { icon: ShieldCheck, title: 'Check Novelty', subtitle: 'Score your research', to: '/novelty' },
];

const Dashboard = () => {
  const [showBanner, setShowBanner] = useState(true);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [agents, setAgents] = useState<AgentStatus[]>([]);
  const [loadingAgents, setLoadingAgents] = useState(true);
  const [loadingLogs, setLoadingLogs] = useState(true);
  const navigate = useNavigate();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    const loadAgents = async () => {
      try {
        const data = await agentsApi.status();
        setAgents(data);
      } catch {
        // Backend not running
      } finally {
        setLoadingAgents(false);
      }
    };

    const loadLogs = async () => {
      try {
        const data = await agentsApi.logs(8);
        setActivityLogs(data);
      } catch {
        // No logs yet
      } finally {
        setLoadingLogs(false);
      }
    };

    loadAgents();
    loadLogs();
  }, []);

  const refreshAgents = async () => {
    setLoadingAgents(true);
    try {
      const data = await agentsApi.status();
      setAgents(data);
    } catch { /* ignore */ } finally {
      setLoadingAgents(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome Banner */}
      {showBanner && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative bg-gradient-primary rounded-xl p-6 overflow-hidden">
          <button onClick={() => setShowBanner(false)} className="absolute top-4 right-4 text-primary-foreground/60 hover:text-primary-foreground"><X className="w-4 h-4" /></button>
          <h2 className="font-display text-2xl font-bold text-primary-foreground">{greeting}, Researcher 👋</h2>
          <p className="text-primary-foreground/80 mt-1 text-sm">Your AI research team of {agents.length || 7} agents is ready to help. Start by searching literature or chatting with the Research Director.</p>
          <Button onClick={() => navigate('/chat')} size="sm" className="mt-4 bg-background/20 text-primary-foreground hover:bg-background/30 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 mr-2" /> Chat with Research Director →
          </Button>
        </motion.div>
      )}

      {/* Agent Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(agents.length > 0 ? agents.slice(0, 4) : Array.from({ length: 4 })).map((agent, i) => (
          <motion.div key={agent ? (agent as AgentStatus).key : i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="glass-dark rounded-xl p-5 hover:glow-primary transition-all duration-300">
            {agent ? (
              <>
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center`} style={{ background: `${agentColors[(agent as AgentStatus).name] || '#7C3AED'}20` }}>
                    <div className={`w-3 h-3 rounded-full ${(agent as AgentStatus).status === 'active' ? 'bg-success' : 'bg-warning animate-pulse'}`} />
                  </div>
                </div>
                <p className="font-semibold text-foreground text-sm">{(agent as AgentStatus).name}</p>
                <p className="text-xs text-muted-foreground mt-1">{(agent as AgentStatus).status === 'active' ? 'Online — AI Powered' : 'Mock Mode'}</p>
                <p className="text-xs text-muted-foreground/60 mt-0.5">{(agent as AgentStatus).model}</p>
              </>
            ) : (
              <div className="animate-pulse space-y-3">
                <div className="w-10 h-10 rounded-lg bg-muted" />
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Activity + All Agents */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Activity */}
        <div className="lg:col-span-3 glass-dark rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Recent Activity</h3>
          </div>
          <div className="space-y-4 max-h-80 overflow-auto">
            {loadingLogs ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="animate-pulse flex gap-3 p-2">
                    <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : activityLogs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">No activity yet. Start using the agents to see activity here!</p>
                <Button variant="outline" size="sm" className="mt-3" onClick={() => navigate('/chat')}>Start Chatting</Button>
              </div>
            ) : (
              activityLogs.slice(0, 6).map((log) => (
                <div key={log.id} className="flex items-start gap-3 hover:bg-muted/30 rounded-lg p-2 transition-colors">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${agentColors[log.agent_name] || '#7C3AED'}20` }}>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: agentColors[log.agent_name] || '#7C3AED' }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-foreground">{log.action}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{log.agent_name} • {log.duration_ms}ms</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Agents */}
        <div className="lg:col-span-2 glass-dark rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">AI Agents</h3>
            <button onClick={refreshAgents} className="text-muted-foreground hover:text-foreground transition-colors"><RotateCw className={`w-4 h-4 ${loadingAgents ? 'animate-spin' : ''}`} /></button>
          </div>
          <div className="space-y-2">
            {loadingAgents ? (
              Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="animate-pulse flex items-center gap-2 py-2 px-2">
                  <div className="w-2 h-2 rounded-full bg-muted" />
                  <div className="h-4 bg-muted rounded flex-1" />
                </div>
              ))
            ) : (
              agents.map((agent) => (
                <div key={agent.name} className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${agent.status === 'active' ? 'bg-success' : 'bg-warning animate-pulse'}`} />
                    <span className="text-sm text-foreground truncate">{agent.name}</span>
                  </div>
                  <span className={`text-xs flex-shrink-0 ${agent.status === 'active' ? 'text-success' : 'text-warning'}`}>{agent.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((a, i) => (
          <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
            onClick={() => navigate(a.to)}
            className="glass-dark rounded-xl p-5 cursor-pointer hover:glow-primary hover:scale-[1.03] hover:border-glow transition-all duration-300 group">
            <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-3 group-hover:shadow-lg transition-shadow">
              <a.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h4 className="font-semibold text-foreground text-sm">{a.title}</h4>
            <p className="text-xs text-muted-foreground mt-1">{a.subtitle}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
