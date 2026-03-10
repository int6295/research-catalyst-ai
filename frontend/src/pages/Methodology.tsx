import { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const methodTypes = ['Experimental', 'Survey', 'Case Study', 'Simulation', 'Meta-Analysis', 'Mixed Methods', 'Theoretical', 'Computational'];

const Methodology = () => {
  const [selected, setSelected] = useState<string[]>(['Experimental', 'Computational']);
  const [generated, setGenerated] = useState(false);

  const toggle = (m: string) => setSelected(s => s.includes(m) ? s.filter(x => x !== m) : [...s, m]);

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Methodology Designer</h2>
        <p className="text-muted-foreground mt-1">Get AI-recommended experimental setups tailored to your research</p>
      </div>
      <Textarea placeholder="Enter your research question..." className="min-h-[100px] bg-card border-border" defaultValue="How can federated learning be applied to rare disease diagnosis while maintaining differential privacy?" />
      <div>
        <p className="text-sm font-medium text-foreground mb-2">Methodology Type</p>
        <div className="flex flex-wrap gap-2">
          {methodTypes.map(m => (
            <button key={m} onClick={() => toggle(m)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${selected.includes(m) ? 'bg-gradient-primary text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:border-primary/30'}`}>{m}</button>
          ))}
        </div>
      </div>
      <Button onClick={() => setGenerated(true)} className="bg-gradient-primary text-primary-foreground hover:glow-primary">
        <FlaskConical className="w-4 h-4 mr-2" /> Design Methodology
      </Button>

      {generated && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="glass-dark rounded-xl p-6 border-l-4 border-primary">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">🏆</span>
              <h3 className="font-semibold text-foreground">Recommended: Federated Experimental Study</h3>
              <span className="ml-auto px-2 py-0.5 rounded-full bg-success/20 text-success text-xs font-medium">92% confidence</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">A distributed experimental approach that trains models across multiple hospital sites without centralizing sensitive patient data, using differential privacy mechanisms at each node.</p>
            <div className="space-y-3">
              {[
                { step: '1. Data Collection', desc: 'Partner with 5+ medical institutions, obtain IRB approval, establish secure data enclaves at each site' },
                { step: '2. Pre-processing', desc: 'Standardize diagnostic codes (ICD-10), apply SMOTE for class imbalance, create privacy-preserving feature representations' },
                { step: '3. Model Architecture', desc: 'FedAvg with differential privacy (ε=1.0), local training for 5 epochs, gradient clipping at norm=1.0' },
                { step: '4. Evaluation', desc: 'Leave-one-site-out cross-validation, compare with centralized baseline, measure privacy budget consumption' },
                { step: '5. Analysis', desc: 'Statistical significance testing (McNemar), ablation studies on privacy parameters, fairness across demographics' },
              ].map(s => (
                <div key={s.step} className="flex gap-3 p-3 rounded-lg bg-muted/20">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.step}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-dark rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-3">Suggested Datasets</h3>
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">Dataset</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Size</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Relevance</th>
                </tr></thead>
                <tbody>
                  {[
                    { name: 'MIMIC-IV', size: '383K patients', rel: 'High' },
                    { name: 'eICU', size: '200K stays', rel: 'High' },
                    { name: 'Orphanet', size: '6K diseases', rel: 'Medium' },
                  ].map(d => (
                    <tr key={d.name} className="border-b border-border/50">
                      <td className="py-2.5 text-foreground">{d.name}</td>
                      <td className="py-2.5 text-muted-foreground">{d.size}</td>
                      <td className="py-2.5"><span className={`text-xs px-2 py-0.5 rounded-full ${d.rel === 'High' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>{d.rel}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-dark rounded-xl p-5">
            <h3 className="font-semibold text-foreground mb-3">Evaluation Metrics</h3>
            <div className="flex flex-wrap gap-2">
              {['Accuracy', 'AUROC', 'F1-Score', 'Sensitivity', 'Specificity', 'Privacy Budget (ε)', 'Communication Rounds'].map(m => (
                <span key={m} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">{m}</span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Methodology;
