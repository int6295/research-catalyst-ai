import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { methodologyApi } from '@/lib/api';

const methodTypes = ['Experimental', 'Survey', 'Case Study', 'Simulation', 'Meta-Analysis', 'Mixed Methods', 'Theoretical', 'Computational'];

const Methodology = () => {
  const [selected, setSelected] = useState<string[]>(['Experimental', 'Computational']);
  const [processing, setProcessing] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const toggle = (m: string) => setSelected(s => s.includes(m) ? s.filter(x => x !== m) : [...s, m]);

  const handleDesign = async () => {
    const question = textareaRef.current?.value || '';
    if (!question.trim()) return;
    
    setProcessing(true);
    setError(null);
    try {
      const result = await methodologyApi.design(question, selected);
      setAiResponse(result.ai_response);
    } catch (err) {
      setError('Failed to design methodology. Make sure the backend is running.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Methodology Designer</h2>
        <p className="text-muted-foreground mt-1">AI-powered experimental design using the Methodology Design Agent</p>
      </div>
      <Textarea 
        ref={textareaRef}
        placeholder="Enter your research question..." 
        className="min-h-[100px] bg-card border-border" 
      />
      <div>
        <p className="text-sm font-medium text-foreground mb-2">Methodology Type</p>
        <div className="flex flex-wrap gap-2">
          {methodTypes.map(m => (
            <button key={m} onClick={() => toggle(m)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${selected.includes(m) ? 'bg-gradient-primary text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:border-primary/30'}`}>{m}</button>
          ))}
        </div>
      </div>
      <Button onClick={handleDesign} className="bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={processing}>
        <FlaskConical className="w-4 h-4 mr-2" /> Design Methodology
      </Button>

      {processing && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl p-6 text-center">
          <div className="w-10 h-10 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-3 animate-spin-slow">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="text-foreground font-medium">Methodology Design Agent is working...</p>
          <p className="text-xs text-muted-foreground mt-2">Designing experimental setup...</p>
        </motion.div>
      )}

      {error && !processing && (
        <div className="glass-dark rounded-xl p-6 text-center">
          <p className="text-destructive text-sm">{error}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={handleDesign}>Retry</Button>
        </div>
      )}

      {aiResponse && !processing && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="glass-dark rounded-xl p-6 border-l-4 border-primary">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-xs text-muted-foreground font-medium">Methodology Design Agent (AI Response)</span>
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

export default Methodology;
