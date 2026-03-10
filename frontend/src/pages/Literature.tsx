import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, BookOpen, Quote, Bookmark, ExternalLink, Grid, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { mockPapers } from '@/lib/mock-data';
import { papersApi } from '@/lib/api';
import type { Paper } from '@/lib/types';

const sources = ['All', 'ArXiv', 'Semantic Scholar', 'PubMed', 'IEEE'];

const Literature = () => {
  const [query, setQuery] = useState('');
  const [activeSource, setActiveSource] = useState('All');
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [searched, setSearched] = useState(false);
  const [papers, setPapers] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setSearched(true);
    setLoading(true);
    try {
      const results = await papersApi.search(query, activeSource);
      if (results && results.length > 0) {
        setPapers(results);
      } else {
        // Fall back to mock data filtered by query
        setPapers(mockPapers.filter(p =>
          !query || p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.abstract.toLowerCase().includes(query.toLowerCase())
        ));
      }
    } catch {
      // Fallback to mock data
      setPapers(mockPapers);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Literature Search</h2>
        <p className="text-muted-foreground mt-1">Search millions of papers across ArXiv, Semantic Scholar, and PubMed</p>
      </div>

      {/* Search */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, keywords, author, or DOI..."
            className="h-14 pl-12 text-base bg-card border-border focus:border-primary transition-all"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch} className="h-14 px-8 bg-gradient-primary text-primary-foreground hover:glow-primary" disabled={loading}>
          {loading ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : 'Search'}
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {sources.map((s) => (
          <button key={s} onClick={() => setActiveSource(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeSource === s ? 'bg-gradient-primary text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30'}`}>
            {s}
          </button>
        ))}
        <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-card border border-border text-muted-foreground hover:text-foreground flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> More Filters
        </button>
        <div className="ml-auto flex gap-1">
          <button onClick={() => setView('list')} className={`p-2 rounded-md transition-colors ${view === 'list' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}><List className="w-4 h-4" /></button>
          <button onClick={() => setView('grid')} className={`p-2 rounded-md transition-colors ${view === 'grid' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}><Grid className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Results */}
      {!searched ? (
        <div className="text-center py-20">
          <BookOpen className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">Search for papers</h3>
          <p className="text-muted-foreground text-sm">Enter a topic or keywords to discover relevant research papers</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">{papers.length} results found</p>
          <div className="space-y-3">
            {papers.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="glass-dark rounded-xl p-5 hover:border-glow transition-all duration-300 group">
                <div className="flex gap-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors cursor-pointer">{p.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{p.authors.join(', ')}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{p.source}</span>
                      <span className="text-xs text-muted-foreground">{p.venue} • {p.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{p.abstract}</p>
                    <div className="flex gap-1.5 mt-3">
                      {p.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t}</span>)}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3 flex-shrink-0">
                    <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center">
                      <span className="text-sm font-mono font-bold text-primary">{p.relevance_score}%</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Quote className="w-3 h-3" /> {p.citations}
                    </div>
                    <div className="flex gap-1 mt-auto">
                      <button className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><Bookmark className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><ExternalLink className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Literature;
