import { motion } from 'framer-motion';
import { BookOpen, TrendingUp, Search, FlaskConical, FileText, ShieldCheck, MessageSquare, Sparkles, ArrowRight, Play, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import FloatingOrbs from '@/components/FloatingOrbs';
import { Button } from '@/components/ui/button';

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } } };

const features = [
  { title: 'AI Literature Mining', desc: 'Search millions of papers across ArXiv, Semantic Scholar, and PubMed. Get AI-powered summaries and relevance scoring instantly.', icon: BookOpen, span: 'md:col-span-2' },
  { title: 'Trend Analysis', desc: 'Detect emerging research trends with BERTopic-powered topic modeling and evolution timelines.', icon: TrendingUp, span: '' },
  { title: 'Research Gap Detection', desc: 'Discover underexplored intersections using semantic clustering and citation network analysis.', icon: Search, span: '' },
  { title: 'Methodology Designer', desc: 'Get AI-recommended experimental setups, datasets, evaluation metrics, and baselines.', icon: FlaskConical, span: '' },
  { title: 'Grant Proposal Writer', desc: 'Generate funding-ready proposals with structure, compliance checking, and section-by-section AI refinement.', icon: FileText, span: 'md:col-span-2' },
  { title: 'Novelty Scoring', desc: "Check your paper's originality across 5 dimensions.", icon: ShieldCheck, span: '' },
  { title: 'AI Research Chat', desc: 'Talk to your Research Director agent for anything.', icon: MessageSquare, span: '' },
];

const steps = [
  { label: 'Define Your Research Area', icon: Compass },
  { label: 'AI Mines Literature', icon: BookOpen },
  { label: 'Discover Gaps & Trends', icon: TrendingUp },
  { label: 'Design Methodology', icon: FlaskConical },
  { label: 'Generate Proposal', icon: FileText },
  { label: 'Verify Novelty', icon: ShieldCheck },
];

const agents = [
  { name: 'Literature Mining', icon: BookOpen, color: '#7C3AED', desc: 'Searches millions of papers with AI-powered summaries', tech: 'RAG + ChromaDB' },
  { name: 'Trend Analysis', icon: TrendingUp, color: '#06B6D4', desc: 'Detects emerging topics with BERTopic modeling', tech: 'BERTopic + LLM' },
  { name: 'Gap Identification', icon: Search, color: '#10B981', desc: 'Finds underexplored research intersections', tech: 'Semantic Clustering' },
  { name: 'Methodology Design', icon: FlaskConical, color: '#F97316', desc: 'Recommends experimental setups and baselines', tech: 'LLM + Knowledge Graph' },
  { name: 'Grant Writing', icon: FileText, color: '#EC4899', desc: 'Generates compliant, funding-ready proposals', tech: 'GPT-4 + Templates' },
  { name: 'Novelty Scoring', icon: ShieldCheck, color: '#8B5CF6', desc: 'Checks originality across 5 dimensions', tech: 'Sentence Transformers' },
  { name: 'Research Director', icon: MessageSquare, color: '#38BDF8', desc: 'Orchestrates all agents and provides guidance', tech: 'Multi-Agent LLM' },
];

const stats = [
  { value: '1M+', label: 'Papers Searchable', icon: BookOpen },
  { value: '7', label: 'AI Agents', icon: Sparkles },
  { value: '5min', label: 'Avg. Proposal Draft', icon: FileText },
  { value: '98%', label: 'User Satisfaction', icon: ShieldCheck },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 glass-dark border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-gradient">ResearchForge AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
            <a href="#agents" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Agents</a>
            <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Enter App</Link>
            <Link to="/dashboard">
              <Button className="bg-gradient-primary hover:glow-primary text-primary-foreground text-sm px-5">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
        <FloatingOrbs />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
          <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-sm text-primary-light animate-pulse-glow">
                <Sparkles className="w-4 h-4" /> Powered by 7 Autonomous AI Agents
              </span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl font-bold leading-tight">
              <span className="text-foreground">Your AI-Powered</span><br />
              <span className="text-gradient">Research Command Center</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From literature discovery to grant-ready proposals — let intelligent agents accelerate your entire research lifecycle.
            </motion.p>
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 pt-4">
              <Link to="/dashboard">
                <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:glow-primary-strong transition-all hover:scale-105 px-8 text-base">
                  Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-border hover:border-primary/50 transition-all px-8 text-base">
                <Play className="mr-2 w-4 h-4" /> Watch Demo
              </Button>
            </motion.div>
            <motion.p variants={fadeUp} className="text-sm text-muted-foreground pt-4">
              Integrates with ArXiv • Semantic Scholar • PubMed • IEEE
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-gradient mb-4">Everything You Need to 10x Your Research</h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {features.map((f) => (
              <motion.div key={f.title} variants={fadeUp} className={`${f.span} glass-dark rounded-xl p-6 hover:glow-primary hover:border-glow transition-all duration-300 hover:scale-[1.02] group`}>
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-4xl font-bold text-gradient text-center mb-16">
            From Question to Grant Proposal in Minutes
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-xs font-medium text-muted-foreground">Step {i + 1}</div>
                <p className="text-sm font-medium text-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-display text-4xl font-bold text-gradient text-center mb-16">
            Meet Your AI Research Team
          </motion.h2>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin">
            {agents.map((a, i) => (
              <motion.div key={a.name} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="min-w-[280px] snap-center glass-dark rounded-xl p-6 hover:glow-primary hover:scale-[1.03] transition-all duration-300 flex-shrink-0">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: `${a.color}20` }}>
                  <a.icon className="w-6 h-6" style={{ color: a.color }} />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{a.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{a.desc}</p>
                <span className="text-xs text-muted-foreground/70">Powered by: {a.tech}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center space-y-2">
              <s.icon className="w-6 h-6 mx-auto text-primary" />
              <div className="font-display text-3xl font-bold text-gradient">{s.value}</div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-primary rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">Ready to Supercharge Your Research?</h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">Join researchers who are already using ResearchForge AI to discover gaps, write proposals, and publish faster.</p>
            <Link to="/dashboard">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 px-8">
                Enter Dashboard <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Demo'] },
            { title: 'Resources', links: ['Documentation', 'API', 'Blog'] },
            { title: 'Company', links: ['About', 'Contact', 'Careers'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Security'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm text-foreground mb-3">{col.title}</h4>
              {col.links.map((l) => (
                <p key={l} className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors mb-2">{l}</p>
              ))}
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © 2025 ResearchForge AI. Built with ❤️
        </div>
      </footer>
    </div>
  );
};

export default Landing;
