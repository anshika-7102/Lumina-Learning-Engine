import { useState } from 'react';
import { motion } from 'framer-motion';

interface PathSelectionProps {
  onGenerate: (goal: string, duration: string) => void;
  isLoading: boolean;
}

export function PathSelection({ onGenerate, isLoading }: PathSelectionProps) {
  const [goal, setGoal] = useState('Python');
  const [duration, setDuration] = useState('14');

  const goals = ['AIML', 'Python', 'Web Dev', 'Full-Stack', 'Cloud Computing'];
  const durations = ['7', '14', '30', 'Self Paced'];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-xl mx-auto p-8 glass-panel rounded-2xl border-gold/30 relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Select Your Mastery Goal</label>
          <div className="flex flex-wrap gap-3">
            {goals.map((g) => (
              <button
                key={g}
                onClick={() => setGoal(g)}
                className={`py-2 px-4 rounded-xl border transition-all text-sm ${
                  goal === g 
                    ? 'border-gold bg-gold/10 text-gold-light shadow-[0_0_15px_rgba(197,160,89,0.2)]' 
                    : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-500'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Duration (Days)</label>
          <div className="grid grid-cols-4 gap-3">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`py-3 px-2 rounded-xl border transition-all text-sm ${
                  duration === d 
                    ? 'border-gold bg-gold/10 text-gold-light shadow-[0_0_15px_rgba(197,160,89,0.2)]' 
                    : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-500'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onGenerate(goal, duration)}
          disabled={isLoading}
          className="w-full py-4 rounded-xl font-bold text-obsidian bg-gradient-to-r from-gold to-gold-light hover:from-gold-light hover:to-gold transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-[0_0_20px_rgba(197,160,89,0.3)]"
        >
          {isLoading ? 'Forging Path...' : 'Generate Neural Pathway'}
        </button>
      </div>
    </motion.div>
  );
}

