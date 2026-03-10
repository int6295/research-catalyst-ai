import { useState, useRef } from 'react';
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

  // Form data
  const [title, setTitle] = useState('Privacy-Preserving Federated Learning for Rare Disease Diagnosis');
  const [agency, setAgency] = useState('NSF');
  const [duration, setDuration] = useState('3 Years');
  const [budget, setBudget] = useState('$750,000');
  const [problemStatement, setProblemStatement] = useState('Rare diseases affect over 300M people globally, yet diagnosis remains challenging due to data scarcity and privacy constraints.');
  const [methodology, setMethodology] = useState('Federated learning with differential privacy, synthetic data augmentation, cross-institutional knowledge distillation.');
  const [expectedImpact, setExpectedImpact] = useState('Diagnostic accuracy within 5% of centralized baselines with formal privacy guarantees across 5 partner institutions.');
  const [writingStyle, setWritingStyle] = useState('Formal Academic');

  const handleGenerate = async () => {
    setGenerating(true);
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
    } catch {
      // Continue without AI content
    }
    setGenerating(false);
    setGenerated(true);
  };

  const defaultSections = [
    { title: 'Executive Summary', content: 'This proposal presents a novel federated learning framework designed specifically for rare disease diagnosis across distributed healthcare institutions. By combining differential privacy with advanced few-shot learning techniques, we address the fundamental challenge of training accurate diagnostic models on extremely limited, privacy-sensitive patient data distributed across multiple hospitals.', strength: 85 },
    { title: 'Problem Statement & Significance', content: problemStatement || 'Rare diseases affect over 300 million people globally, yet diagnosis remains a significant challenge due to the scarcity of labeled data at any single institution. Traditional machine learning approaches require centralized data collection, which conflicts with patient privacy regulations (HIPAA, GDPR) and institutional data governance policies.', strength: 90 },
    { title: 'Proposed Methodology', content: methodology || 'We propose FedRare, a three-component framework: (1) Privacy-preserving federated learning with calibrated differential privacy (ε ≤ 1.0), (2) Synthetic data augmentation using federated GANs to address class imbalance, and (3) Cross-institutional knowledge distillation for improved model generalization.', strength: 78 },
    { title: 'Expected Outcomes & Impact', content: expectedImpact || 'We expect FedRare to achieve diagnostic accuracy within 5% of centralized baselines while providing formal privacy guarantees. The framework will be validated across 5 partner institutions on 3 rare disease categories, establishing a new paradigm for privacy-preserving rare disease AI.', strength: 82 },
  ];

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
            <Button variant="outline" size="sm">Save Draft</Button>
            <Button variant="outline" size="sm">Export PDF</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {aiContent && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-xl p-5 border-l-4 border-primary">
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <span className="text-xs text-muted-foreground font-medium">Grant Writing Agent (AI-Generated)</span>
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

            {defaultSections.map(s => (
              <div key={s.title} className="glass-dark rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">{s.title}</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${s.strength >= 85 ? 'bg-success' : s.strength >= 70 ? 'bg-warning' : 'bg-destructive'}`} style={{ width: `${s.strength}%` }} />
                    </div>
                    <Button variant="outline" size="sm" className="text-xs h-7">AI Rewrite</Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.content}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="glass-dark rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-3">Compliance Check</h3>
              <div className="space-y-2">
                {[
                  { label: 'Word limit', status: 'pass' },
                  { label: 'Budget format', status: 'pass' },
                  { label: 'Required sections', status: 'warn' },
                  { label: 'References format', status: 'pass' },
                ].map(c => (
                  <div key={c.label} className="flex items-center gap-2 text-sm">
                    <span>{c.status === 'pass' ? '✅' : '⚠️'}</span>
                    <span className="text-muted-foreground">{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-dark rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-3">AI Suggestions</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="cursor-pointer hover:text-primary transition-colors">• Add preliminary results to strengthen feasibility</li>
                <li className="cursor-pointer hover:text-primary transition-colors">• Include a data management plan</li>
                <li className="cursor-pointer hover:text-primary transition-colors">• Expand broader impact section</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold text-foreground">Grant Proposal Writer</h2>
        <p className="text-muted-foreground mt-1">Generate funding-ready proposals in minutes</p>
      </div>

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
            <Input placeholder="Budget Range" className="bg-card border-border" value={budget} onChange={e => setBudget(e.target.value)} />
          </>
        )}
        {step === 2 && (
          <>
            <h3 className="font-semibold text-foreground">Research Content</h3>
            <Textarea placeholder="Problem Statement..." className="min-h-[100px] bg-card border-border" value={problemStatement} onChange={e => setProblemStatement(e.target.value)} />
            <Textarea placeholder="Methodology Summary..." className="min-h-[80px] bg-card border-border" value={methodology} onChange={e => setMethodology(e.target.value)} />
            <Textarea placeholder="Expected Impact..." className="min-h-[80px] bg-card border-border" value={expectedImpact} onChange={e => setExpectedImpact(e.target.value)} />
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
            <Button onClick={handleGenerate} className="bg-gradient-primary text-primary-foreground hover:glow-primary">
              <Sparkles className="w-4 h-4 mr-2" /> Generate Proposal
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Grants;
