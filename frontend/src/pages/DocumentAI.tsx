import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Send, Sparkles, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ragApi } from '@/lib/api';

const DocumentAI = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [chatLog, setChatLog] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [asking, setAsking] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setUploading(true);
      setUploadMessage(null);
      
      try {
        const res = await ragApi.upload(selectedFile);
        setUploadMessage(res.message || 'Stored successfully inside Vector DB.');
        setUploaded(true);
      } catch (err) {
        setUploadMessage('Failed to process document. Please ensure the backend is running and LangChain dependencies are installed.');
        setUploaded(false);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleAsk = async () => {
    if (!query.trim()) return;
    
    const userQuery = query;
    setQuery('');
    setChatLog(prev => [...prev, { role: 'user', content: userQuery }]);
    setAsking(true);

    try {
      const res = await ragApi.query(userQuery);
      setChatLog(prev => [...prev, { role: 'ai', content: res.ai_response || res.answer }]);
    } catch (err) {
      setChatLog(prev => [...prev, { role: 'ai', content: 'Error: Could not retrieve answer from Vector DB.' }]);
    } finally {
      setAsking(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-3xl font-bold text-foreground">Document AI (RAG)</h2>
        <p className="text-muted-foreground mt-1">Upload research PDFs and chat with them using Retrieval-Augmented Generation</p>
      </div>

      <div className="glass-dark rounded-xl p-6 border-dashed border-2 border-border text-center">
        <Database className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
        <h3 className="font-semibold text-foreground mb-1">Knowledge Base</h3>
        <p className="text-sm text-muted-foreground mb-4">Upload a PDF to store it in the local ChromaDB Vector Database</p>
        
        <input 
          type="file" 
          accept=".pdf" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleUpload} 
        />
        
        <Button 
          onClick={() => fileInputRef.current?.click()} 
          disabled={uploading}
          variant={uploaded ? "outline" : "default"}
          className={!uploaded ? "bg-gradient-primary text-primary-foreground" : ""}
        >
          {uploading ? <Sparkles className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
          {uploading ? 'Processing & Embedding...' : uploaded ? 'Upload Another PDF' : 'Select PDF'}
        </Button>
        
        {file && (
          <p className="mt-3 text-sm text-primary font-medium flex items-center justify-center gap-2">
            <FileText className="w-4 h-4" /> {file.name}
          </p>
        )}
        {uploadMessage && (
          <p className={`mt-2 text-sm ${uploaded ? 'text-success' : 'text-destructive'}`}>
            {uploadMessage}
          </p>
        )}
      </div>

      {uploaded && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-xl p-6 flex flex-col h-[500px]">
          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
            {chatLog.length === 0 ? (
              <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                Ask a question about your uploaded document...
              </div>
            ) : (
              chatLog.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary/20 text-foreground ml-auto' 
                      : 'bg-muted text-muted-foreground border border-border'
                  }`}>
                    {msg.content.split(/(\*\*.*?\*\*)/).map((part, i) =>
                      part.startsWith('**') && part.endsWith('**')
                        ? <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
                        : <span key={i}>{part}</span>
                    )}
                  </div>
                </div>
              ))
            )}
            {asking && (
              <div className="flex justify-start">
                <div className="bg-muted text-muted-foreground border border-border p-4 rounded-xl text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 animate-spin text-primary" /> Searching Vector DB & Generating...
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-3 pt-2 border-t border-border mt-auto">
            <Input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              placeholder="Ask anything about the document..." 
              className="bg-card border-border flex-1"
              disabled={asking}
            />
            <Button onClick={handleAsk} disabled={asking || !query.trim()} className="bg-gradient-primary text-primary-foreground">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DocumentAI;
