import { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, Sparkles, Play, Search, FlaskConical, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { crewApi } from '@/lib/api';

const CrewAI = () => {
  const [topic, setTopic] = useState('');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSynthesize = async () => {
    if (!topic.trim()) return;
    setRunning(true);
    setResult(null);

    try {
      const res = await crewApi.synthesize(topic);
      setResult(res.result);
    } catch (err) {
      setResult('Failed to synthesize research. Please ensure CrewAI is installed and the backend is running.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground flex items-center gap-3">
          <Network className="w-8 h-8 text-primary" /> Autonomous Crew
        </h2>
        <p className="text-muted-foreground mt-2">
          A more <strong>powerful</strong>, multi-agent tool orchestrating three independent experts (Trend Analyst, Gap Finder, Grant Writer) to talk to each other and collaboratively synthesize total research.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="glass-dark rounded-xl p-4 flex flex-col items-center text-center border border-border">
          <Search className="w-6 h-6 text-blue-500 mb-2" />
          <h3 className="font-semibold text-sm">1. Trend Analyst</h3>
          <p className="text-xs text-muted-foreground mt-1">Identifies emerging trajectories</p>
        </div>
        <div className="glass-dark rounded-xl p-4 flex flex-col items-center text-center border border-border">
          <FlaskConical className="w-6 h-6 text-purple-500 mb-2" />
          <h3 className="font-semibold text-sm">2. Gap Finder</h3>
          <p className="text-xs text-muted-foreground mt-1">Extracts missing literature from trends</p>
        </div>
        <div className="glass-dark rounded-xl p-4 flex flex-col items-center text-center border border-border">
          <FileText className="w-6 h-6 text-green-500 mb-2" />
          <h3 className="font-semibold text-sm">3. Grant Writer</h3>
          <p className="text-xs text-muted-foreground mt-1">Drafts proposal based purely on gaps</p>
        </div>
      </div>

      <div className="glass-dark rounded-xl p-6 border border-border">
        <label className="block text-sm font-medium text-foreground mb-2">Research Topic</label>
        <div className="flex gap-3">
          <Input 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSynthesize()}
            placeholder="e.g. Brain-Computer Interfaces in Neurorehabilitation" 
            className="bg-card border-border flex-1"
            disabled={running}
          />
          <Button 
            onClick={handleSynthesize} 
            disabled={running || !topic.trim()} 
            className="bg-gradient-primary text-primary-foreground min-w-[150px]"
          >
            {running ? <Sparkles className="w-4 h-4 mr-2 animate-spin" /> : <Play className="w-4 h-4 mr-2" />}
            {running ? 'Crew Working...' : 'Start Crew'}
          </Button>
        </div>
        {running && (
          <p className="text-sm text-primary mt-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 animate-spin" /> The 3 Agents are talking to each other. This may take 30-60 seconds...
          </p>
        )}
      </div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Network className="w-5 h-5 text-primary" /> Crew Final Output
          </h3>
          <div className="prose prose-invert max-w-none text-sm text-muted-foreground">
             <div dangerouslySetInnerHTML={{ __html: result.replace(/\ng/gi, '<br />').replace(/\n/g, '<br />') }} />
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CrewAI;
