import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Crosshair, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { mockGaps } from '@/lib/mock-data';
import { gapsApi } from '@/lib/api';

const Gaps = () => {
  const [analyzed, setAnalyzed] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleAnalyze = async () => {
    setProcessing(true);
    const topic = textareaRef.current?.value || 'Federated learning applications in healthcare';
    try {
      const result = await gapsApi.identify(topic);
      if (result && result.ai_response) {
        setAiResponse(result.ai_response);
      }
    } catch {
      // fallback to mock
    }
    setProcessing(false);
    setAnalyzed(true);
  };

  const getScoreColor = (score: number) => score >= 80 ? 'text-success border-success' : score >= 50 ? 'text-warning border-warning' : 'text-destructive border-destructive';

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Research Gap Finder</h2>
        <p className="text-muted-foreground mt-1">Discover underexplored intersections and research opportunities</p>
      </div>

      <Textarea ref={textareaRef} placeholder="Describe your research area, paste your abstract, or enter a hypothesis..." className="min-h-[120px] bg-card border-border" defaultValue="Federated learning applications in healthcare, specifically for rare disease diagnosis with privacy constraints" />
      <Button onClick={handleAnalyze} className="bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={processing}>
        <Crosshair className="w-4 h-4 mr-2" /> Find Gaps
      </Button>

      {processing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl p-6 text-center">
          <div className="w-10 h-10 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-3 animate-spin-slow">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="text-foreground font-medium">Gap Identification Agent is working...</p>
          <p className="text-xs text-muted-foreground mt-2">Analyzing research intersections...</p>
        </motion.div>
      )}

      {analyzed && !processing && (
        <div className="space-y-4">
          {aiResponse && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-xl p-5 border-l-4 border-primary">
              <div className="flex items-center gap-1.5 mb-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span className="text-xs text-muted-foreground font-medium">Gap Identification Agent (AI Response)</span>
              </div>
              <div className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                {aiResponse.split(/(\*\*.*?\*\*)/).map((part, i) =>
                  part.startsWith('**') && part.endsWith('**')
                    ? <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
                    : <span key={i}>{part}</span>
                )}
              </div>
            </motion.div>
          )}

          <p className="text-sm text-muted-foreground">{mockGaps.length} gaps identified, sorted by opportunity score</p>
          {mockGaps.map((gap, i) => (
            <motion.div key={gap.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="glass-dark rounded-xl p-5 hover:glow-primary hover:border-glow transition-all duration-300">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{gap.domain}</span>
                  </div>
                  <h4 className="font-semibold text-lg text-foreground">{gap.title}</h4>
                  <p className="text-sm text-muted-foreground mt-2">{gap.description}</p>
                  <div className="mt-3">
                    <p className="text-xs font-medium text-foreground mb-1">Suggested Research Questions:</p>
                    <ul className="space-y-1">
                      {gap.research_questions.map((q, j) => (
                        <li key={j} className="text-xs text-muted-foreground pl-3 relative before:absolute before:left-0 before:top-1.5 before:w-1 before:h-1 before:rounded-full before:bg-primary">{q}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" className="text-xs">Design Methodology <ArrowRight className="w-3 h-3 ml-1" /></Button>
                    <Button variant="outline" size="sm" className="text-xs">Generate Proposal <ArrowRight className="w-3 h-3 ml-1" /></Button>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className={`w-16 h-16 rounded-full border-2 ${getScoreColor(gap.opportunity_score)} flex items-center justify-center`}>
                    <span className="font-mono text-lg font-bold">{gap.opportunity_score}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground text-center mt-1">Opportunity</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gaps;
