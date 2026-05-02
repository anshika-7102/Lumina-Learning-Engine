import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { getMentorResponse } from '@/constants/mentor';

interface MentorChatProps {
  progress: number;
}

export function MentorChat({ progress }: MentorChatProps) {
  const { brutalMode } = useProgress();
  const [isOpen, setIsOpen] = useState(false);
  
  const [messages, setMessages] = useState<{ role: 'user' | 'mentor'; text: string }[]>([
    { role: 'mentor', text: brutalMode ? "I am the Shadow Mentor. Tell me what you've accomplished." : "Hello! I am your LUMINA guide. How is your learning going?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    setTimeout(() => {
      const mode = brutalMode ? 'Brutal' : 'Normal';
      const feedback = getMentorResponse(progress, mode, userMessage);
      setMessages(prev => [...prev, { role: 'mentor', text: feedback }]);
      setIsLoading(false);
    }, 600);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 p-4 rounded-full border shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:scale-110 transition-all z-50 group ${
          brutalMode 
            ? 'bg-red-950/80 border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]' 
            : 'bg-gradient-to-r from-slate-800 to-obsidian border-slate-700 hover:border-gold hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]'
        }`}
      >
        <MessageSquare className={`w-6 h-6 ${brutalMode ? 'text-red-500' : 'text-gold'}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-24 right-8 w-80 sm:w-96 rounded-2xl flex flex-col z-50 overflow-hidden backdrop-blur-xl border ${
              brutalMode ? 'bg-black/80 border-red-900/50' : 'bg-obsidian/80 border-white/[0.08]'
            }`}
            style={{ height: '500px' }}
          >
            <div className={`p-4 border-b flex justify-between items-center ${brutalMode ? 'border-red-900/50 bg-red-950/30' : 'border-white/[0.08] bg-white/[0.02]'}`}>
              <div className="flex items-center space-x-2">
                <span className={`font-bold ${brutalMode ? 'text-red-500' : 'text-gold'}`}>
                  {brutalMode ? 'Shadow Mentor' : 'LUMINA Guide'}
                </span>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      m.role === 'user'
                        ? brutalMode ? 'bg-red-900 text-white rounded-tr-sm' : 'bg-slate-800 text-slate-200 rounded-tr-sm'
                        : brutalMode ? 'bg-black border border-red-900/50 text-red-200 rounded-tl-sm' : 'bg-obsidian border border-slate-800 text-slate-300 rounded-tl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className={`border p-3 rounded-2xl rounded-tl-sm ${brutalMode ? 'bg-black border-red-900/50' : 'bg-obsidian border-slate-800'}`}>
                    <div className="flex space-x-1">
                      <div className={`w-2 h-2 rounded-full animate-bounce ${brutalMode ? 'bg-red-500' : 'bg-slate-600'}`} />
                      <div className={`w-2 h-2 rounded-full animate-bounce ${brutalMode ? 'bg-red-500' : 'bg-slate-600'}`} style={{ animationDelay: '0.2s' }} />
                      <div className={`w-2 h-2 rounded-full animate-bounce ${brutalMode ? 'bg-red-500' : 'bg-slate-600'}`} style={{ animationDelay: '0.4s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className={`p-4 border-t flex space-x-2 ${brutalMode ? 'bg-red-950/10 border-red-900/50' : 'bg-obsidian/50 border-white/[0.08]'}`}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Message Mentor..."
                className={`flex-1 rounded-xl px-4 py-2 text-sm focus:outline-none transition-colors ${
                  brutalMode ? 'bg-black border border-red-900/50 text-red-100 focus:border-red-500/50' : 'bg-slate-900 border border-slate-800 text-slate-200 focus:border-gold/50'
                }`}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className={`p-2 rounded-xl disabled:opacity-50 transition-colors ${
                  brutalMode ? 'bg-red-900 text-white hover:bg-red-800' : 'bg-gold text-obsidian hover:bg-gold-light'
                }`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
