import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Sparkles, ArrowUpRight, ArrowRight as ArrowRightIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockTrendData = [
  { month: 'Jan', llm: 120, fl: 80, cv: 95, safety: 40 },
  { month: 'Mar', llm: 180, fl: 95, cv: 100, safety: 65 },
  { month: 'May', llm: 250, fl: 110, cv: 105, safety: 90 },
  { month: 'Jul', llm: 320, fl: 130, cv: 112, safety: 140 },
  { month: 'Sep', llm: 400, fl: 145, cv: 120, safety: 180 },
  { month: 'Nov', llm: 480, fl: 160, cv: 125, safety: 220 },
];

const topics = [
  { name: 'LLM Safety & Alignment', growth: 340, papers: 1240, trend: 'up' },
  { name: 'Multimodal Foundation Models', growth: 280, papers: 890, trend: 'up' },
  { name: 'Federated Learning for Healthcare', growth: 120, papers: 456, trend: 'up' },
  { name: 'Neural Architecture Search', growth: 15, papers: 678, trend: 'stable' },
  { name: 'Quantum Machine Learning', growth: 95, papers: 234, trend: 'up' },
];

const Trends = () => {
  const [analyzed, setAnalyzed] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleAnalyze = () => {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setAnalyzed(true); }, 2000);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Trend Analysis</h2>
        <p className="text-muted-foreground mt-1">Detect emerging research trends and topic evolution</p>
      </div>

      <div className="flex gap-3">
        <Input placeholder="Enter a research domain or topic" className="h-12 bg-card border-border flex-1" defaultValue="Large Language Models" />
        <div className="flex gap-1 bg-card border border-border rounded-lg p-1">
          {['1Y', '3Y', '5Y', '10Y'].map(r => (
            <button key={r} className="px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors first:bg-primary/10 first:text-primary">{r}</button>
          ))}
        </div>
        <Button onClick={handleAnalyze} className="h-12 px-6 bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={processing}>
          <Sparkles className="w-4 h-4 mr-2" /> Analyze Trends
        </Button>
      </div>

      {processing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl p-6 text-center">
          <div className="w-10 h-10 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-3 animate-spin-slow">
            <TrendingUp className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="text-foreground font-medium">Trend Analysis Agent is working...</p>
          <div className="w-48 mx-auto mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-primary animate-shimmer rounded-full" style={{ width: '60%' }} />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Running topic modeling...</p>
        </motion.div>
      )}

      {analyzed && !processing && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-dark rounded-xl p-5">
              <p className="text-xs text-muted-foreground mb-1">Hottest Topic</p>
              <p className="font-semibold text-foreground">LLM Safety & Alignment</p>
              <p className="text-sm text-success mt-1">↑ 340% growth</p>
            </div>
            <div className="glass-dark rounded-xl p-5">
              <p className="text-xs text-muted-foreground mb-1">Emerging Frontier</p>
              <p className="font-semibold text-foreground">Quantum ML</p>
              <p className="text-sm text-info mt-1">Newest high-growth area</p>
            </div>
            <div className="glass-dark rounded-xl p-5">
              <p className="text-xs text-muted-foreground mb-1">Papers Analyzed</p>
              <p className="font-mono text-2xl font-bold text-foreground">3,498</p>
            </div>
          </div>

          <div className="glass-dark rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-4">Topic Evolution Timeline</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.1)" />
                  <XAxis dataKey="month" stroke="#7F7F9C" fontSize={12} />
                  <YAxis stroke="#7F7F9C" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'hsl(248, 50%, 8%)', border: '1px solid rgba(124,58,237,0.2)', borderRadius: 8, color: '#fff', fontSize: 12 }} />
                  <Area type="monotone" dataKey="llm" stroke="#7C3AED" fill="rgba(124,58,237,0.1)" name="LLMs" />
                  <Area type="monotone" dataKey="safety" stroke="#F43F5E" fill="rgba(244,63,94,0.1)" name="Safety" />
                  <Area type="monotone" dataKey="fl" stroke="#10B981" fill="rgba(16,185,129,0.1)" name="Federated" />
                  <Area type="monotone" dataKey="cv" stroke="#06B6D4" fill="rgba(6,182,212,0.1)" name="CV" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-dark rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-4">Emerging Topics</h3>
            <div className="space-y-3">
              {topics.map((t, i) => (
                <motion.div key={t.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                  <div>
                    <p className="font-medium text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.papers} papers</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-medium ${t.growth > 100 ? 'text-success' : 'text-warning'}`}>
                      <ArrowUpRight className="w-3 h-3 inline" /> {t.growth}%
                    </span>
                    <Button variant="outline" size="sm" className="text-xs">Explore <ArrowRightIcon className="w-3 h-3 ml-1" /></Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trends;
