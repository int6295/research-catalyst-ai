import { Paper, ResearchGap, Proposal, ChatMessage, AgentLog, Agent } from './types';

export const mockUser = {
  id: '1',
  full_name: 'Dr. Sarah Chen',
  email: 'sarah.chen@stanford.edu',
  institution: 'Stanford University',
  department: 'Computer Science',
  role: 'Associate Professor',
  bio: 'Researching federated learning and privacy-preserving AI.',
  research_interests: ['Federated Learning', 'NLP', 'LLM Safety', 'Healthcare AI'],
  avatar_url: '',
  created_at: '2024-01-15',
  updated_at: '2025-03-01',
};

export const mockAgents: Agent[] = [
  { name: 'Literature Mining Agent', icon: 'BookOpen', color: '#7C3AED', description: 'Searches and summarizes papers across ArXiv, Semantic Scholar, and PubMed', poweredBy: 'RAG + ChromaDB', status: 'active', lastActivity: '2 min ago' },
  { name: 'Trend Analysis Agent', icon: 'TrendingUp', color: '#06B6D4', description: 'Detects emerging research trends using topic modeling', poweredBy: 'BERTopic + LLM', status: 'processing', lastActivity: 'Now' },
  { name: 'Gap Identification Agent', icon: 'Search', color: '#10B981', description: 'Discovers underexplored research intersections', poweredBy: 'Semantic Clustering', status: 'active', lastActivity: '15 min ago' },
  { name: 'Methodology Design Agent', icon: 'FlaskConical', color: '#F97316', description: 'Recommends experimental setups and evaluation metrics', poweredBy: 'LLM + Knowledge Graph', status: 'idle', lastActivity: '1 hour ago' },
  { name: 'Grant Writing Agent', icon: 'FileText', color: '#EC4899', description: 'Generates funding-ready proposals with compliance checking', poweredBy: 'GPT-4 + Templates', status: 'active', lastActivity: '30 min ago' },
  { name: 'Novelty Scoring Agent', icon: 'ShieldCheck', color: '#8B5CF6', description: 'Checks originality across 5 novelty dimensions', poweredBy: 'Sentence Transformers', status: 'idle', lastActivity: '2 hours ago' },
  { name: 'Research Director', icon: 'MessageSquare', color: '#38BDF8', description: 'Orchestrates all agents and provides research guidance', poweredBy: 'Multi-Agent LLM', status: 'active', lastActivity: '5 min ago' },
];

export const mockPapers: Paper[] = [
  { id: '1', user_id: '1', title: 'Federated Learning with Differential Privacy for Clinical NLP', authors: ['Zhang, L.', 'Kumar, A.', 'Park, S.'], abstract: 'We propose a novel federated learning framework that combines differential privacy guarantees with clinical NLP tasks, achieving 94% accuracy while maintaining patient data privacy across distributed hospital networks.', source: 'ArXiv', venue: 'NeurIPS 2024', year: 2024, citations: 87, doi: '10.1234/fl-dp-2024', tags: ['Federated Learning', 'NLP', 'Privacy'], relevance_score: 95, created_at: '2024-11-15' },
  { id: '2', user_id: '1', title: 'Adversarial Robustness in Large Language Models: A Comprehensive Survey', authors: ['Wang, H.', 'Liu, Y.', 'Chen, S.', 'et al.'], abstract: 'This survey examines adversarial attack vectors and defense mechanisms in LLMs, covering prompt injection, jailbreaking, and data poisoning across 200+ recent papers.', source: 'Semantic Scholar', venue: 'ACL 2024', year: 2024, citations: 234, doi: '10.1234/adv-llm-2024', tags: ['LLM Safety', 'Adversarial ML', 'Survey'], relevance_score: 92, created_at: '2024-10-20' },
  { id: '3', user_id: '1', title: 'Graph Neural Networks for Drug-Drug Interaction Prediction', authors: ['Patel, R.', 'Moreno, C.'], abstract: 'We introduce a heterogeneous graph neural network architecture for predicting adverse drug-drug interactions, outperforming existing methods by 12% on the DrugBank benchmark.', source: 'PubMed', venue: 'Bioinformatics 2024', year: 2024, citations: 56, doi: '10.1234/gnn-ddi-2024', tags: ['GNN', 'Drug Discovery', 'Healthcare'], relevance_score: 78, created_at: '2024-09-05' },
  { id: '4', user_id: '1', title: 'Scaling Laws for Multimodal Foundation Models', authors: ['Thompson, K.', 'Li, J.', 'Anderson, M.'], abstract: 'We establish empirical scaling laws for multimodal models spanning vision, language, and audio, demonstrating predictable performance improvements across 3 orders of magnitude.', source: 'ArXiv', venue: 'ICML 2024', year: 2024, citations: 312, doi: '10.1234/scale-multi-2024', tags: ['Multimodal', 'Foundation Models', 'Scaling'], relevance_score: 88, created_at: '2024-08-12' },
  { id: '5', user_id: '1', title: 'Privacy-Preserving Federated Learning in Edge Computing', authors: ['Kim, S.', 'Chen, W.'], abstract: 'A novel edge computing framework for federated learning that reduces communication overhead by 60% while maintaining differential privacy guarantees for IoT health devices.', source: 'IEEE', venue: 'IEEE TDSC 2024', year: 2024, citations: 43, doi: '10.1234/ppfl-edge-2024', tags: ['Federated Learning', 'Edge Computing', 'Privacy'], relevance_score: 91, created_at: '2024-07-28' },
  { id: '6', user_id: '1', title: 'Quantum-Enhanced Natural Language Understanding', authors: ['Nakamura, T.', 'Singh, P.', 'Okafor, E.'], abstract: 'We demonstrate that quantum computing circuits can enhance attention mechanisms in transformer models, yielding 8% improvement in GLUE benchmark tasks.', source: 'ArXiv', venue: 'Quantum 2024', year: 2024, citations: 28, doi: '10.1234/qnlu-2024', tags: ['Quantum Computing', 'NLP', 'Transformers'], relevance_score: 72, created_at: '2024-06-15' },
];

export const mockGaps: ResearchGap[] = [
  { id: '1', user_id: '1', title: 'Federated Learning for Rare Disease Diagnosis', description: 'Despite advances in FL for healthcare, rare disease diagnosis remains unexplored due to extreme data scarcity and class imbalance across institutions.', opportunity_score: 92, related_papers: ['1', '5'], research_questions: ['How can FL handle extreme class imbalance in rare disease data?', 'Can synthetic data augmentation improve FL for rare diseases?'], domain: 'Healthcare AI', created_at: '2025-02-15' },
  { id: '2', user_id: '1', title: 'Adversarial Robustness in Multimodal LLMs', description: 'While adversarial robustness in text-only LLMs is well-studied, multimodal models present unique attack surfaces through cross-modal perturbations.', opportunity_score: 87, related_papers: ['2', '4'], research_questions: ['What new attack vectors emerge from vision-language integration?', 'Can modality-specific defenses generalize across modalities?'], domain: 'LLM Safety', created_at: '2025-02-10' },
  { id: '3', user_id: '1', title: 'GNN-based Drug Discovery with Privacy Constraints', description: 'Combining graph neural networks for drug discovery with privacy-preserving techniques remains largely unexplored despite clear pharmaceutical industry demand.', opportunity_score: 78, related_papers: ['3', '5'], research_questions: ['Can federated GNNs predict drug interactions across private datasets?'], domain: 'Bioinformatics', created_at: '2025-01-20' },
  { id: '4', user_id: '1', title: 'Quantum NLP for Low-Resource Languages', description: 'Quantum-enhanced NLP has only been explored for English. Low-resource languages could benefit disproportionately from quantum computing speedups.', opportunity_score: 65, related_papers: ['6'], research_questions: ['Can quantum circuits reduce data requirements for morphologically complex languages?'], domain: 'NLP', created_at: '2025-01-05' },
  { id: '5', user_id: '1', title: 'Explainable AI in Federated Clinical Settings', description: 'Current FL systems for healthcare lack interpretability, making clinical adoption challenging.', opportunity_score: 85, related_papers: ['1', '3'], research_questions: ['How to provide local explanations in a federated setting?', 'Can SHAP values be computed without data centralization?'], domain: 'Healthcare AI', created_at: '2024-12-20' },
  { id: '6', user_id: '1', title: 'Energy-Efficient Training of Foundation Models', description: 'The environmental cost of training large models is underexplored. Few works address carbon-aware scheduling and model compression jointly.', opportunity_score: 45, related_papers: ['4'], research_questions: ['Can dynamic precision training reduce energy by 50%+ without quality loss?'], domain: 'Green AI', created_at: '2024-12-01' },
];

export const mockProposals: Proposal[] = [
  { id: '1', user_id: '1', title: 'Privacy-Preserving Federated Learning for Rare Disease Diagnosis', funding_agency: 'NSF', status: 'final', content: {}, novelty_score: 91, version: 3, duration: '3 Years', budget: '$750,000', created_at: '2025-01-10', updated_at: '2025-02-28' },
  { id: '2', user_id: '1', title: 'Adversarial Robustness Framework for Multimodal LLMs', funding_agency: 'DARPA', status: 'review', content: {}, novelty_score: 87, version: 2, duration: '2 Years', budget: '$1,200,000', created_at: '2025-02-01', updated_at: '2025-03-05' },
  { id: '3', user_id: '1', title: 'Quantum-Enhanced NLP for Healthcare Applications', funding_agency: 'NIH', status: 'draft', content: {}, novelty_score: 74, version: 1, duration: '5 Years', budget: '$2,000,000', created_at: '2025-03-01', updated_at: '2025-03-08' },
];

export const mockChatMessages: ChatMessage[] = [
  { id: '1', user_id: '1', role: 'user', content: 'What are the latest trends in federated learning for healthcare?', created_at: '2025-03-08T10:00:00' },
  { id: '2', user_id: '1', role: 'assistant', content: 'Based on my analysis of 847 recent papers, here are the key trends in federated learning for healthcare:\n\n1. **Privacy-Preserving Clinical NLP** — Growing 340% YoY, combining differential privacy with transformer models for clinical text analysis.\n\n2. **Cross-Institutional Rare Disease Models** — Emerging frontier with only 12 papers but high citation velocity.\n\n3. **Edge Computing Integration** — 60% reduction in communication overhead through novel compression techniques.\n\n4. **Regulatory Compliance Frameworks** — New work on HIPAA-compliant FL architectures.', agent_name: 'Research Director', created_at: '2025-03-08T10:00:30' },
  { id: '3', user_id: '1', role: 'user', content: 'Can you find research gaps in the intersection of federated learning and rare diseases?', created_at: '2025-03-08T10:02:00' },
  { id: '4', user_id: '1', role: 'assistant', content: 'I\'ve identified **3 significant research gaps** at the intersection of Federated Learning and Rare Disease research:\n\n🔴 **Gap 1: Data Scarcity Amplification** (Score: 92/100)\nRare diseases inherently have limited data. FL exacerbates this by distributing already scarce samples across nodes.\n\n🟡 **Gap 2: Heterogeneous Diagnostic Protocols** (Score: 78/100)\nDifferent institutions use varying diagnostic criteria, creating label inconsistency in federated settings.\n\n🟢 **Gap 3: Synthetic Data Generation in FL** (Score: 85/100)\nFew works explore privacy-preserving synthetic data generation within federated frameworks for rare diseases.\n\nWould you like me to design a methodology for any of these gaps?', agent_name: 'Gap Identification Agent', created_at: '2025-03-08T10:02:45' },
  { id: '5', user_id: '1', role: 'user', content: 'Design a methodology for Gap 1.', created_at: '2025-03-08T10:05:00' },
];

export const mockAgentLogs: AgentLog[] = [
  { id: '1', user_id: '1', agent_name: 'Literature Mining Agent', action: 'Found 23 new papers on "Federated Learning in Healthcare"', status: 'completed', details: '', duration_ms: 4200, created_at: '2025-03-08T14:30:00' },
  { id: '2', user_id: '1', agent_name: 'Trend Analysis Agent', action: 'Completed topic evolution analysis for "LLM Safety"', status: 'completed', details: '', duration_ms: 8500, created_at: '2025-03-08T12:15:00' },
  { id: '3', user_id: '1', agent_name: 'Gap Identification Agent', action: 'Detected 3 underexplored research intersections', status: 'completed', details: '', duration_ms: 6700, created_at: '2025-03-08T10:45:00' },
  { id: '4', user_id: '1', agent_name: 'Grant Writing Agent', action: 'Generated NSF proposal draft for "Adversarial Robustness"', status: 'completed', details: '', duration_ms: 12000, created_at: '2025-03-07T16:20:00' },
  { id: '5', user_id: '1', agent_name: 'Novelty Scoring Agent', action: 'Scored proposal at 91% novelty', status: 'completed', details: '', duration_ms: 3400, created_at: '2025-03-07T14:00:00' },
  { id: '6', user_id: '1', agent_name: 'Literature Mining Agent', action: 'Indexed 156 papers from ArXiv preprints', status: 'completed', details: '', duration_ms: 7800, created_at: '2025-03-07T09:00:00' },
  { id: '7', user_id: '1', agent_name: 'Research Director', action: 'Coordinated multi-agent analysis on FL+Healthcare', status: 'completed', details: '', duration_ms: 15000, created_at: '2025-03-06T11:30:00' },
  { id: '8', user_id: '1', agent_name: 'Methodology Design Agent', action: 'Designed experimental setup for rare disease FL', status: 'completed', details: '', duration_ms: 9200, created_at: '2025-03-06T09:15:00' },
];

export const mockTopicDistribution = [
  { name: 'NLP', value: 320, color: '#7C3AED' },
  { name: 'Computer Vision', value: 280, color: '#06B6D4' },
  { name: 'Federated Learning', value: 195, color: '#10B981' },
  { name: 'LLM Safety', value: 168, color: '#F97316' },
  { name: 'Bioinformatics', value: 142, color: '#EC4899' },
  { name: 'Other', value: 142, color: '#64748B' },
];

export const mockActivityHeatmap = Array.from({ length: 52 * 7 }, (_, i) => ({
  day: i,
  value: Math.random() > 0.6 ? Math.floor(Math.random() * 8) : 0,
}));

export const mockSparklineData = {
  papers: [3, 5, 4, 7, 6, 8, 9],
  gaps: [1, 2, 1, 3, 2, 4, 3],
  proposals: [0, 1, 0, 1, 2, 1, 2],
};
