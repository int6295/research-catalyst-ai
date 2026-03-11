import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { proposalsApi } from '@/lib/api';

const agencies = ['NSF', 'NIH', 'DOD', 'EU Horizon Europe', 'DARPA', 'EPSRC', 'Industry Grant', 'Other'];
const durations = ['1 Year', '2 Years', '3 Years', '5 Years'];

const Grants = () => {
  const [step, setStep] = useState(1);
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [aiContent, setAiContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Form data — empty by default
  const [title, setTitle] = useState('');
  const [agency, setAgency] = useState('NSF');
  const [duration, setDuration] = useState('3 Years');
  const [budget, setBudget] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [methodology, setMethodology] = useState('');
  const [expectedImpact, setExpectedImpact] = useState('');
  const [writingStyle, setWritingStyle] = useState('Formal Academic');

  const handleGenerate = async () => {
    if (!title.trim()) return;
    setGenerating(true);
    setError(null);
    try {
      const result = await proposalsApi.generate({
        title,
        funding_agency: agency,
        problem_statement: problemStatement,
        methodology,
        expected_impact: expectedImpact,
        duration,
        budget,
        writing_style: writingStyle,
      });
      if (result && result.content && result.content.ai_generated) {
        setAiContent(result.content.ai_generated);
      }
      setGenerated(true);
    } catch (err) {
      setError('Failed to generate proposal. Make sure the backend is running.');
    } finally {
      setGenerating(false);
    }
  };

  if (generating) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-dark rounded-xl p-8 text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-4 animate-spin-slow">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2">Grant Writing Agent is working...</h3>
          <p className="text-sm text-muted-foreground">Generating your proposal with AI assistance. This may take 10-30 seconds.</p>
          <div className="w-48 mx-auto mt-4 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-primary animate-shimmer rounded-full" style={{ width: '60%' }} />
          </div>
        </motion.div>
      </div>
    );
  }

  if (generated) {
    return (
      <div className="space-y-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">{title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{agency} Proposal • Draft v1</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => { setGenerated(false); setStep(1); }}>New Proposal</Button>
          </div>
        </div>

        {aiContent && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-xl p-6 border-l-4 border-primary">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span className="text-xs text-muted-foreground font-medium">Grant Writing Agent (AI-Generated Proposal)</span>
            </div>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {aiContent.split(/(\*\*.*?\*\*)/).map((part, i) =>
                part.startsWith('**') && part.endsWith('**')
                  ? <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
                  : <span key={i}>{part}</span>
              )}
            </div>
          </motion.div>
        )}

        {!aiContent && (
          <div className="glass-dark rounded-xl p-6 text-center">
            <p className="text-muted-foreground">Proposal saved but AI content was not generated. Try again or check the Gemini API key.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold text-foreground">Grant Proposal Writer</h2>
        <p className="text-muted-foreground mt-1">AI-powered proposal generation using the Grant Writing Agent</p>
      </div>

      {error && (
        <div className="glass-dark rounded-xl p-4 text-center border border-destructive/30">
          <p className="text-destructive text-sm">{error}</p>
        </div>
      )}

      {/* Stepper */}
      <div className="flex items-center justify-center gap-2">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${step >= s ? 'bg-gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 3 && <div className={`w-16 h-0.5 ${step > s ? 'bg-gradient-primary' : 'bg-muted'}`} />}
          </div>
        ))}
      </div>

      <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-dark rounded-xl p-6 space-y-4">
        {step === 1 && (
          <>
            <h3 className="font-semibold text-foreground">Proposal Details</h3>
            <Input placeholder="Proposal Title" className="bg-card border-border" value={title} onChange={e => setTitle(e.target.value)} />
            <Select value={agency} onValueChange={setAgency}><SelectTrigger className="bg-card border-border"><SelectValue /></SelectTrigger><SelectContent>{agencies.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent></Select>
            <div className="flex gap-1 bg-card border border-border rounded-lg p-1">
              {durations.map(d => <button key={d} onClick={() => setDuration(d)} className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${duration === d ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'}`}>{d}</button>)}
            </div>
            <Input placeholder="Budget Range (e.g. $750,000)" className="bg-card border-border" value={budget} onChange={e => setBudget(e.target.value)} />
          </>
        )}
        {step === 2 && (
          <>
            <h3 className="font-semibold text-foreground">Research Content</h3>
            <Textarea placeholder="Problem Statement — What problem does your research solve?" className="min-h-[100px] bg-card border-border" value={problemStatement} onChange={e => setProblemStatement(e.target.value)} />
            <Textarea placeholder="Methodology Summary — How will you approach this?" className="min-h-[80px] bg-card border-border" value={methodology} onChange={e => setMethodology(e.target.value)} />
            <Textarea placeholder="Expected Impact — What outcomes do you expect?" className="min-h-[80px] bg-card border-border" value={expectedImpact} onChange={e => setExpectedImpact(e.target.value)} />
          </>
        )}
        {step === 3 && (
          <>
            <h3 className="font-semibold text-foreground">Preferences</h3>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Writing Style</p>
              <div className="flex gap-1 bg-card border border-border rounded-lg p-1">
                {['Formal Academic', 'Concise Technical', 'Persuasive'].map(s => <button key={s} onClick={() => setWritingStyle(s)} className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${writingStyle === s ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'}`}>{s}</button>)}
              </div>
            </div>
          </>
        )}

        <div className="flex justify-between pt-2">
          {step > 1 ? <Button variant="outline" onClick={() => setStep(s => s - 1)}>← Back</Button> : <div />}
          {step < 3 ? (
            <Button onClick={() => setStep(s => s + 1)} className="bg-gradient-primary text-primary-foreground">Next <ArrowRight className="w-4 h-4 ml-1" /></Button>
          ) : (
            <Button onClick={handleGenerate} className="bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={!title.trim()}>
              <Sparkles className="w-4 h-4 mr-2" /> Generate Proposal
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Grants;
