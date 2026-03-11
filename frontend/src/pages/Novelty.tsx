import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { noveltyApi } from '@/lib/api';

const Novelty = () => {
  const [processing, setProcessing] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleAnalyze = async () => {
    const description = textareaRef.current?.value || '';
    if (!description.trim()) return;
    
    setProcessing(true);
    setError(null);
    try {
      const result = await noveltyApi.score(description);
      setAiResponse(result.ai_response);
    } catch (err) {
      setError('Failed to score novelty. Make sure the backend is running.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Novelty & Originality Scorer</h2>
        <p className="text-muted-foreground mt-1">AI-powered novelty analysis using the Novelty Scoring Agent</p>
      </div>

      <Textarea 
        ref={textareaRef}
        placeholder="Paste your abstract or research description..." 
        className="min-h-[150px] bg-card border-border" 
      />
      <Button onClick={handleAnalyze} className="bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={processing}>
        <ShieldCheck className="w-4 h-4 mr-2" /> Analyze Novelty
      </Button>

      {processing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl p-6 text-center">
          <div className="w-10 h-10 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-3 animate-spin-slow">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="text-foreground font-medium">Novelty Scoring Agent is working...</p>
          <p className="text-xs text-muted-foreground mt-2">Analyzing originality across 5 dimensions...</p>
        </motion.div>
      )}

      {error && !processing && (
        <div className="glass-dark rounded-xl p-6 text-center">
          <p className="text-destructive text-sm">{error}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={handleAnalyze}>Retry</Button>
        </div>
      )}

      {aiResponse && !processing && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="glass-dark rounded-xl p-6 border-l-4 border-primary">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-xs text-muted-foreground font-medium">Novelty Scoring Agent (AI Response)</span>
            </div>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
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

export default Novelty;
