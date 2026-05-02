import { Sparkles, Skull } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import type { ViewType } from '@/context/ProgressContext';

interface HeaderProps {
  progress: number;
}

export function Header({ progress }: HeaderProps) {
  const { brutalMode, setBrutalMode, tasks, activeView, setActiveView } = useProgress();
  const isLanding = tasks.length === 0;

  const navLinks: ViewType[] = ['Home', 'Roadmap', 'Timeline'];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#030303]/40 backdrop-blur-md border-b border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setActiveView('Home')}
          >
            {brutalMode ? (
              <Skull className="h-6 w-6 text-red-500 animate-pulse" />
            ) : (
              <Sparkles className="h-6 w-6 text-gold" />
            )}
            <span className={`font-bold text-xl tracking-wider ${brutalMode ? 'text-red-500' : 'text-slate-100'}`}>
              LUMINA
            </span>
          </div>

          {!isLanding && (
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => setActiveView(link)}
                  className={`text-sm font-medium transition-colors hover:text-gold ${
                    activeView === link ? "text-gold border-b-2 border-gold pb-1" : "text-slate-400"
                  }`}
                >
                  {link}
                </button>
              ))}
            </nav>
          )}
          
          <div className="flex items-center space-x-6 justify-end w-1/4">
            <button
              onClick={() => setBrutalMode(!brutalMode)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition-all border ${
                brutalMode 
                  ? 'bg-red-900/20 text-red-400 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)]' 
                  : 'bg-white/5 text-slate-300 border-white/10 hover:border-gold/50 hover:text-gold'
              }`}
            >
              <span className="hidden sm:inline">Brutal Mode</span>
              <div className={`w-3 h-3 rounded-full ${brutalMode ? 'bg-red-500' : 'bg-slate-600'}`} />
            </button>

            {!isLanding && (
              <div className="hidden lg:flex items-center space-x-4">
                <span className="text-sm text-slate-400 font-medium">Mastery</span>
                <div className="h-2 w-24 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ease-out ${brutalMode ? 'bg-gradient-to-r from-red-900 to-red-500' : 'bg-gradient-to-r from-gold-dark to-gold'}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className={`text-sm font-bold ${brutalMode ? 'text-red-500' : 'text-gold'}`}>{Math.round(progress)}%</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
