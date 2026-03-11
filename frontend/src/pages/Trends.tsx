import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { trendsApi } from '@/lib/api';

const Trends = () => {
  const [topic, setTopic] = useState('Large Language Models');
  const [timeRange, setTimeRange] = useState('1Y');
  const [analyzed, setAnalyzed] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!topic.trim()) return;
    setProcessing(true);
    setError(null);
    try {
      const result = await trendsApi.analyze(topic, timeRange);
      setAiResponse(result.ai_response);
      setAnalyzed(true);
    } catch (err) {
      setError('Failed to analyze trends. Make sure the backend is running.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Trend Analysis</h2>
        <p className="text-muted-foreground mt-1">AI-powered trend detection using the Trend Analysis Agent</p>
      </div>

      <div className="flex gap-3">
        <Input 
          placeholder="Enter a research domain or topic" 
          className="h-12 bg-card border-border flex-1" 
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
        />
        <div className="flex gap-1 bg-card border border-border rounded-lg p-1">
          {['1Y', '3Y', '5Y', '10Y'].map(r => (
            <button 
              key={r} 
              onClick={() => setTimeRange(r)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${timeRange === r ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
            >
              {r}
            </button>
          ))}
        </div>
        <Button onClick={handleAnalyze} className="h-12 px-6 bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={processing || !topic.trim()}>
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
          <p className="text-xs text-muted-foreground mt-2">Analyzing research trends for "{topic}"...</p>
        </motion.div>
      )}

      {error && !processing && (
        <div className="glass-dark rounded-xl p-6 text-center">
          <p className="text-destructive text-sm">{error}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={handleAnalyze}>Retry</Button>
        </div>
      )}

      {analyzed && !processing && aiResponse && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="glass-dark rounded-xl p-6 border-l-4 border-primary">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-xs text-muted-foreground font-medium">Trend Analysis Agent (AI Response)</span>
            </div>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed prose prose-invert max-w-none">
              {aiResponse.split(/(\*\*.*?\*\*)/).map((part, i) =>
                part.startsWith('**') && part.endsWith('**')
                  ? <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
                  : <span key={i}>{part}</span>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Trends;
