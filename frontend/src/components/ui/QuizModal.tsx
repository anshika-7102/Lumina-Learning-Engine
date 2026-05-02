import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react';
import { MCQ } from '@/lib/api';

interface QuizModalProps {
  taskTitle: string;
  questions: MCQ[];
  onPass: () => void;
  onClose: () => void;
}

export function QuizModal({ taskTitle, questions, onPass, onClose }: QuizModalProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[currentQ];
  const isCorrect = selected === q?.answer;
  const passing = Math.ceil(questions.length * 0.66); // need 66% to pass

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
    if (isCorrect) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentQ(i => i + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  const passed = score >= passing;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.8)]"
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Knowledge Check</p>
            <h3 className="text-lg font-bold text-white">{taskTitle}</h3>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!finished ? (
          <div className="p-6">
            {/* Progress dots */}
            <div className="flex gap-2 mb-6">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i < currentQ ? 'bg-gold' : i === currentQ ? 'bg-white/40' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>

            {/* Question */}
            <p className="text-sm text-slate-400 mb-2">Question {currentQ + 1} of {questions.length}</p>
            <h4 className="text-white font-semibold text-lg mb-6 leading-relaxed">{q.question}</h4>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {q.options.map((opt, i) => {
                let borderColor = 'border-white/10';
                let bgColor = 'bg-white/[0.02] hover:bg-white/[0.06]';
                let textColor = 'text-slate-300';

                if (confirmed) {
                  if (i === q.answer) {
                    borderColor = 'border-emerald-500/50';
                    bgColor = 'bg-emerald-500/10';
                    textColor = 'text-emerald-300';
                  } else if (i === selected && !isCorrect) {
                    borderColor = 'border-red-500/50';
                    bgColor = 'bg-red-500/10';
                    textColor = 'text-red-300';
                  }
                } else if (i === selected) {
                  borderColor = 'border-gold/50';
                  bgColor = 'bg-gold/10';
                  textColor = 'text-gold';
                }

                return (
                  <button
                    key={i}
                    onClick={() => !confirmed && setSelected(i)}
                    disabled={confirmed}
                    className={`w-full text-left p-4 rounded-xl border ${borderColor} ${bgColor} ${textColor} text-sm font-medium transition-all flex items-center gap-3`}
                  >
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold border ${
                      i === selected && !confirmed ? 'border-gold bg-gold/20 text-gold' :
                      confirmed && i === q.answer ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300' :
                      confirmed && i === selected && !isCorrect ? 'border-red-500 bg-red-500/20 text-red-300' :
                      'border-white/10 bg-white/5 text-slate-500'
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Action button */}
            {!confirmed ? (
              <button
                onClick={handleConfirm}
                disabled={selected === null}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-gold text-[#030303] hover:bg-gold-light"
              >
                Confirm Answer
              </button>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <><CheckCircle2 className="w-5 h-5 text-emerald-400" /><span className="text-emerald-400 text-sm font-bold">Correct!</span></>
                  ) : (
                    <><XCircle className="w-5 h-5 text-red-400" /><span className="text-red-400 text-sm font-bold">Incorrect</span></>
                  )}
                </div>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  {currentQ + 1 >= questions.length ? 'See Results' : 'Next'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Results Screen */
          <div className="p-8 text-center">
            <div className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center ${
              passed ? 'bg-gold/20 border-2 border-gold/50' : 'bg-red-500/20 border-2 border-red-500/50'
            }`}>
              <Trophy className={`w-10 h-10 ${passed ? 'text-gold' : 'text-red-400'}`} />
            </div>
            <h3 className={`text-2xl font-bold mb-2 ${passed ? 'text-gold' : 'text-red-400'}`}>
              {passed ? 'Quiz Passed!' : 'Not Quite...'}
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              You scored <span className="text-white font-bold">{score}/{questions.length}</span> ({Math.round((score / questions.length) * 100)}%). 
              {passed ? ' This task is now complete.' : ` You need ${passing}/${questions.length} to pass.`}
            </p>
            <button
              onClick={() => {
                if (passed) {
                  onPass();
                }
                onClose();
              }}
              className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                passed 
                  ? 'bg-gold text-[#030303] hover:bg-gold-light'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {passed ? 'Complete Task' : 'Try Again Later'}
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
