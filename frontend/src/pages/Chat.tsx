import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, Search, FileText, ShieldCheck, FlaskConical, BookOpen } from 'lucide-react';
import { chatApi } from '@/lib/api';
import type { ChatMessage } from '@/lib/types';

const suggestions = [
  { icon: Sparkles, text: 'What are the top trending topics in NLP this year?' },
  { icon: Search, text: 'Find research gaps in Federated Learning + Healthcare' },
  { icon: FileText, text: 'Draft a grant proposal for adversarial robustness in LLMs' },
  { icon: ShieldCheck, text: "Score my paper's novelty against recent submissions" },
  { icon: FlaskConical, text: 'Design an experiment for evaluating diffusion models' },
  { icon: BookOpen, text: 'Summarize the latest ArXiv papers on multimodal reasoning' },
];

const Chat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  // Load chat history on mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await chatApi.history();
        if (history && history.length > 0) {
          setMessages(history);
        }
      } catch {
        // No history or not authenticated — start fresh
      }
    };
    loadHistory();
  }, []);

  const send = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      user_id: '1',
      role: 'user',
      content: text,
      created_at: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTyping(true);

    try {
      const aiResponse = await chatApi.send(text);
      setMessages((m) => [
        ...m,
        {
          id: aiResponse.id,
          user_id: aiResponse.user_id,
          role: 'assistant' as const,
          content: aiResponse.content,
          agent_name: aiResponse.agent_name,
          created_at: aiResponse.created_at,
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: (Date.now() + 1).toString(),
          user_id: '1',
          role: 'assistant' as const,
          content:
            'Sorry, I encountered an error. Please make sure the backend is running at http://localhost:8000.',
          agent_name: 'System',
          created_at: new Date().toISOString(),
        },
      ]);
    }
    setTyping(false);
  };

  const hasMessages = messages.length > 0;

  return (
    <div className="flex flex-col h-[calc(100vh-130px)] max-w-4xl mx-auto">
      {!hasMessages ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center animate-pulse-glow">
              <Sparkles className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">How can I help your research today?</h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">I can search literature, find gaps, design methodologies, write proposals, and more.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
              {suggestions.map((s) => (
                <button key={s.text} onClick={() => send(s.text)}
                  className="glass-dark rounded-xl p-3 text-left text-sm text-muted-foreground hover:text-foreground hover:glow-primary hover:border-glow transition-all duration-300 flex items-start gap-2">
                  <s.icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{s.text}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto py-4 space-y-4">
          {messages.map((msg) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-gradient-primary text-primary-foreground rounded-br-md'
                  : 'glass-dark rounded-bl-md'
              }`}>
                {msg.role === 'assistant' && msg.agent_name && (
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="w-2 h-2 rounded-full bg-success" />
                    <span className="text-xs text-muted-foreground">{msg.agent_name}</span>
                  </div>
                )}
                <div className="text-sm whitespace-pre-wrap leading-relaxed">
                  {msg.content.split(/(\*\*.*?\*\*)/).map((part, i) =>
                    part.startsWith('**') && part.endsWith('**')
                      ? <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
                      : <span key={i}>{part}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="glass-dark rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-primary" style={{ animation: `bounce-dot 1.4s infinite ${i * 0.16}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}

      {/* Input */}
      <div className="pt-4 border-t border-border">
        <div className="flex gap-2 glass-dark rounded-xl p-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), send(input))}
            placeholder="Ask anything about your research..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none px-2"
          />
          <button onClick={() => send(input)} disabled={!input.trim() || typing}
            className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground disabled:opacity-50 hover:glow-primary transition-all">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
