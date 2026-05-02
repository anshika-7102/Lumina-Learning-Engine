import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Play, FileText, ChevronDown, BookOpen } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { MotionCheckbox } from '@/components/ui/MotionCheckbox';
import { QuizModal } from '@/components/ui/QuizModal';

export function Timeline() {
  const { tasks, completedTasks, toggleTask } = useProgress();
  const nextTaskRef = useRef<HTMLDivElement>(null);
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);
  const [quizTaskId, setQuizTaskId] = useState<string | null>(null);

  if (tasks.length === 0) return null;

  const scrollToNext = () => {
    nextTaskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const firstIncompleteIdx = tasks.findIndex(t => !completedTasks.has(t.id));

  const toggleExpand = (taskId: string) => {
    setExpandedTaskId(prev => prev === taskId ? null : taskId);
  };

  const quizTask = quizTaskId ? tasks.find(t => t.id === quizTaskId) : null;

  return (
    <div className="max-w-3xl mx-auto relative pb-20">

      {firstIncompleteIdx !== -1 && (
        <div className="flex justify-center mb-8">
          <button 
            onClick={scrollToNext}
            className="flex items-center space-x-2 px-6 py-3 bg-white/5 border border-white/10 text-slate-200 font-bold rounded-full hover:bg-white/10 transition-all shadow-[0_8px_32px_0_rgba(255,255,255,0.05)]"
          >
            <span>Next Step</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      )}

      <div className="absolute left-10 top-24 bottom-0 w-px bg-gradient-to-b from-white/20 via-slate-800 to-transparent" />

      <div className="space-y-6 relative">
        {tasks.map((task, index) => {
          const isCompleted = completedTasks.has(task.id);
          const isLocked = firstIncompleteIdx !== -1 && index > firstIncompleteIdx;
          const isNext = index === firstIncompleteIdx;
          const isExpanded = expandedTaskId === task.id;

          return (
            <motion.div
              key={task.id}
              ref={isNext ? nextTaskRef : null}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className={`relative pl-24 pr-4 transition-all duration-500 ${
                isLocked ? 'opacity-40 grayscale pointer-events-none' : 'opacity-100'
              }`}
            >
              <div className="absolute left-[24px] top-4 z-10 bg-[#030303] rounded-full p-1">
                <MotionCheckbox 
                  checked={isCompleted} 
                  onClick={() => {}} 
                  disabled={true}
                />
              </div>

              <div 
                className={`p-6 rounded-2xl transition-all duration-300 border backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] cursor-pointer ${
                  isCompleted ? 'border-gold/30 bg-gold/5' : 
                  isNext ? 'border-white/20 bg-white/5 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:bg-white/10' : 'border-white/[0.05] bg-black/40 hover:bg-black/60'
                }`}
                onClick={() => !isLocked && toggleExpand(task.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className={`text-xl font-semibold transition-colors ${
                    isCompleted ? 'text-gold' : 
                    isNext ? 'text-white' : 'text-slate-300'
                  }`}>
                    {task.title}
                  </h3>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                </div>
                
                <p className="text-slate-400 text-sm mb-2">{task.description}</p>
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-white/10 mt-4">
                        <div className="flex flex-wrap gap-3 mb-6">
                          {task.video_url && (
                            <a 
                              href={task.video_url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 transition-colors"
                            >
                              <Play className="w-3 h-3 mr-2 text-rose-400" />
                              Video Lecture
                            </a>
                          )}
                          {task.doc_url && (
                            <a 
                              href={task.doc_url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 transition-colors"
                            >
                              <FileText className="w-3 h-3 mr-2 text-indigo-400" />
                              Web Documentation
                            </a>
                          )}
                          {(!task.video_url && !task.doc_url) && (
                            <span className="text-xs text-red-400 italic">No resources found. Did you restart your backend server?</span>
                          )}
                        </div>

                        {/* Quiz Button - replaces old Quick Test section */}
                        {task.quick_tests && task.quick_tests.length > 0 && !isCompleted && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setQuizTaskId(task.id);
                            }}
                            className="w-full py-3 rounded-xl font-bold text-sm transition-all bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(109,40,217,0.3)]"
                          >
                            <BookOpen className="w-4 h-4" />
                            Take Quiz to Complete
                          </button>
                        )}

                        {isCompleted && (
                          <div className="w-full py-3 rounded-xl text-sm text-center text-gold/70 border border-gold/20 bg-gold/5 font-medium">
                            ✓ Quiz Passed — Task Complete
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quiz Modal */}
      <AnimatePresence>
        {quizTask && (
          <QuizModal
            taskTitle={quizTask.title}
            questions={quizTask.quick_tests}
            onPass={() => toggleTask(quizTask.id)}
            onClose={() => setQuizTaskId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
