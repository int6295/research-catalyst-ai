import { motion } from 'framer-motion';
import { BookOpen, Search, FileText, ShieldCheck, TrendingUp, RotateCw, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line } from 'recharts';
import { mockAgents, mockAgentLogs, mockTopicDistribution, mockSparklineData } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { getStoredUser } from '@/lib/api';
import { agentsApi } from '@/lib/api';

const metrics = [
  { label: 'Papers Analyzed', value: 1247, icon: BookOpen, color: '#7C3AED', data: mockSparklineData.papers },
  { label: 'Gaps Discovered', value: 38, icon: Search, color: '#06B6D4', data: mockSparklineData.gaps },
  { label: 'Proposals Drafted', value: 12, icon: FileText, color: '#10B981', data: mockSparklineData.proposals },
  { label: 'Avg Novelty', value: 87, icon: ShieldCheck, color: '#8B5CF6', suffix: '%', isGauge: true },
];

const quickActions = [
  { icon: Search, title: 'New Literature Search', subtitle: 'Discover relevant papers', to: '/literature' },
  { icon: TrendingUp, title: 'Analyze Trends', subtitle: 'Explore emerging topics', to: '/trends' },
  { icon: FileText, title: 'Draft Proposal', subtitle: 'Generate a grant proposal', to: '/grants' },
  { icon: ShieldCheck, title: 'Check Novelty', subtitle: 'Score your research', to: '/novelty' },
];

const agentColors: Record<string, string> = {
  'Literature Mining Agent': '#7C3AED',
  'Trend Analysis Agent': '#06B6D4',
  'Gap Identification Agent': '#10B981',
  'Grant Writing Agent': '#EC4899',
  'Novelty Scoring Agent': '#8B5CF6',
  'Research Director': '#38BDF8',
  'Methodology Design Agent': '#F97316',
};

const AnimatedNumber = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  return <span className="font-mono text-3xl font-bold text-foreground">{value.toLocaleString()}{suffix}</span>;
};

const Dashboard = () => {
  const [showBanner, setShowBanner] = useState(true);
  const [activityLogs, setActivityLogs] = useState(mockAgentLogs);
  const [agents, setAgents] = useState(mockAgents);
  const navigate = useNavigate();
  const storedUser = getStoredUser();
  const userName = storedUser?.full_name || 'Researcher';
  const firstName = userName.split(' ').pop() || userName.split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    const loadData = async () => {
      try {
        const logs = await agentsApi.logs(8);
        if (logs && logs.length > 0) setActivityLogs(logs);
      } catch {
        // fallback to mock
      }
    };
    loadData();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome Banner */}
      {showBanner && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative bg-gradient-primary rounded-xl p-6 overflow-hidden">
          <button onClick={() => setShowBanner(false)} className="absolute top-4 right-4 text-primary-foreground/60 hover:text-primary-foreground"><X className="w-4 h-4" /></button>
          <h2 className="font-display text-2xl font-bold text-primary-foreground">{greeting}, {firstName} 👋</h2>
          <p className="text-primary-foreground/80 mt-1 text-sm">You have 3 proposals in progress and 12 new papers matching your interests.</p>
          <Button onClick={() => navigate('/literature')} size="sm" className="mt-4 bg-background/20 text-primary-foreground hover:bg-background/30 backdrop-blur-sm">
            Continue Research →
          </Button>
        </motion.div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="glass-dark rounded-xl p-5 hover:glow-primary transition-all duration-300">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${m.color}20` }}>
                <m.icon className="w-5 h-5" style={{ color: m.color }} />
              </div>
            </div>
            <AnimatedNumber value={m.value} suffix={m.suffix} />
            <p className="text-sm text-muted-foreground mt-1">{m.label}</p>
            {!m.isGauge && (
              <div className="h-8 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={m.data.map((v, j) => ({ v, i: j }))}>
                    <Line type="monotone" dataKey="v" stroke={m.color} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
            {m.isGauge && (
              <div className="h-8 mt-2 flex items-center">
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="h-2 rounded-full bg-gradient-primary" style={{ width: `${m.value}%` }} />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Activity + Agents */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Activity */}
        <div className="lg:col-span-3 glass-dark rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Recent Activity</h3>
            <span className="text-xs text-primary cursor-pointer hover:text-primary-hover">View All</span>
          </div>
          <div className="space-y-4 max-h-80 overflow-auto">
            {activityLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="flex items-start gap-3 hover:bg-muted/30 rounded-lg p-2 transition-colors">
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${agentColors[log.agent_name] || '#7C3AED'}20` }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: agentColors[log.agent_name] || '#7C3AED' }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-foreground">{log.action}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{log.agent_name} • {log.created_at.split('T')[1]?.slice(0,5)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agents */}
        <div className="lg:col-span-2 glass-dark rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">AI Agents</h3>
            <button className="text-muted-foreground hover:text-foreground transition-colors"><RotateCw className="w-4 h-4" /></button>
          </div>
          <div className="space-y-2">
            {agents.map((agent) => (
              <div key={agent.name} className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${agent.status === 'active' ? 'bg-success' : agent.status === 'processing' ? 'bg-warning animate-pulse' : 'bg-muted-foreground/30'}`} />
                  <span className="text-sm text-foreground truncate">{agent.name}</span>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0">{agent.lastActivity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-dark rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-4">Research Activity</h3>
          <div className="grid grid-cols-[repeat(52,1fr)] gap-[2px]">
            {Array.from({ length: 52 * 7 }, (_, i) => {
              const val = Math.random() > 0.6 ? Math.floor(Math.random() * 4) : 0;
              return (
                <div key={i} className="aspect-square rounded-sm" style={{
                  background: val === 0 ? 'hsl(var(--muted))' : `rgba(124, 58, 237, ${0.2 + val * 0.25})`,
                }} />
              );
            })}
          </div>
        </div>
        <div className="glass-dark rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-4">Topic Distribution</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={mockTopicDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {mockTopicDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(248, 50%, 8%)', border: '1px solid rgba(124,58,237,0.2)', borderRadius: 8, color: '#fff', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            {mockTopicDistribution.map((t) => (
              <div key={t.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: t.color }} />
                {t.name}
              </div>
            ))}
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
