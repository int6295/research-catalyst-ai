import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';

const radarData = [
  { dim: 'Problem', score: 88 },
  { dim: 'Method', score: 72 },
  { dim: 'Dataset', score: 95 },
  { dim: 'Application', score: 83 },
  { dim: 'Theory', score: 68 },
];

const similarPapers = [
  { title: 'Federated Learning for Healthcare: A Survey', similarity: 34, source: 'ArXiv' },
  { title: 'Privacy-Preserving ML in Clinical Settings', similarity: 28, source: 'Scholar' },
  { title: 'Differential Privacy in Distributed Systems', similarity: 22, source: 'IEEE' },
];

const Novelty = () => {
  const [analyzed, setAnalyzed] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleAnalyze = () => {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setAnalyzed(true); }, 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Novelty & Originality Scorer</h2>
        <p className="text-muted-foreground mt-1">Check how novel your research is across 5 dimensions</p>
      </div>

      <Textarea placeholder="Paste your abstract or research description..." className="min-h-[150px] bg-card border-border" defaultValue="We propose FedRare, a novel federated learning framework for rare disease diagnosis that combines differential privacy with few-shot learning across distributed hospital networks. Our approach introduces a privacy-preserving synthetic data augmentation technique using federated GANs to address the extreme class imbalance inherent in rare disease data." />
      <Button onClick={handleAnalyze} className="bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={processing}>
        <ShieldCheck className="w-4 h-4 mr-2" /> Analyze Novelty
      </Button>

      {processing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl p-6 text-center">
          <div className="w-10 h-10 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-3 animate-spin-slow">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="text-foreground font-medium">Novelty Scoring Agent is working...</p>
          <p className="text-xs text-muted-foreground mt-2">Comparing against 12,847 papers...</p>
        </motion.div>
      )}

      {analyzed && !processing && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {/* Hero Score */}
          <div className="glass-dark rounded-xl p-8 text-center">
            <div className="w-32 h-32 mx-auto relative">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="52" stroke="hsl(var(--muted))" strokeWidth="8" fill="none" />
                <circle cx="60" cy="60" r="52" stroke="url(#scoreGrad)" strokeWidth="8" fill="none" strokeLinecap="round"
                  strokeDasharray={`${87 * 3.27} ${(100 - 87) * 3.27}`} />
                <defs><linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#7C3AED" /><stop offset="100%" stopColor="#10B981" /></linearGradient></defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="font-mono text-3xl font-bold text-foreground">87%</span>
              </div>
            </div>
            <p className="text-success font-medium mt-3">Highly Novel</p>
            <p className="text-xs text-muted-foreground mt-1">Compared against 12,847 papers • Found 3 similar works</p>
          </div>

          {/* Radar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-dark rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-4">Novelty Dimensions</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(124,58,237,0.15)" />
                    <PolarAngleAxis dataKey="dim" tick={{ fill: '#7F7F9C', fontSize: 12 }} />
                    <Radar dataKey="score" stroke="#7C3AED" fill="rgba(124,58,237,0.2)" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {radarData.map(d => (
                  <div key={d.dim} className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground w-20">{d.dim}</span>
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div className="h-2 rounded-full bg-gradient-primary" style={{ width: `${d.score}%` }} />
                    </div>
                    <span className="text-sm font-mono text-foreground w-10 text-right">{d.score}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="glass-dark rounded-xl p-5">
                <h3 className="font-semibold text-foreground mb-3">Similar Papers</h3>
                {similarPapers.map(p => (
                  <div key={p.title} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <div>
                      <p className="text-sm text-foreground">{p.title}</p>
                      <span className="text-xs text-muted-foreground">{p.source}</span>
                    </div>
                    <span className="text-sm font-mono text-success">{p.similarity}%</span>
                  </div>
                ))}
              </div>
              <div className="glass-dark rounded-xl p-5">
                <h3 className="font-semibold text-foreground mb-3">Differentiation Tips</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Explore graph-based FL aggregation as alternative to FedAvg</li>
                  <li>• Consider zero-shot rare disease detection approaches</li>
                  <li>• Add cross-modal medical imaging integration</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Novelty;
