import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/home/Hero';
import { PathSelection } from '@/components/roadmap/PathSelection';
import { Timeline } from '@/components/roadmap/Timeline';
import { TimelineView } from '@/components/roadmap/TimelineView';
import { MentorChat } from '@/components/mentor/MentorChat';
import { generatePath } from '@/lib/api';
import { ProgressProvider, useProgress } from '@/context/ProgressContext';

function MainApp() {
  const { tasks, setTasks, completedTasks, brutalMode, resetProgress, activeView, setActiveView } = useProgress();
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (goal: string, duration: string) => {
    setIsLoading(true);
    try {
      const newTasks = await generatePath(goal, duration);
      setTasks(newTasks);
      setActiveView('Roadmap'); // Jump to roadmap on generate
    } catch (error) {
      console.error("Failed to generate path:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const progress = tasks.length > 0 ? (completedTasks.size / tasks.length) * 100 : 0;

  useEffect(() => {
    if (tasks.length > 0 && completedTasks.size === tasks.length) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);

        const particleCount = 50 * (timeLeft / duration);
        confetti({
          particleCount,
          startVelocity: 30,
          spread: 360,
          origin: { x: Math.random(), y: Math.random() - 0.2 },
          colors: ['#C5A059', '#d4b77b', '#0A0A0A']
        });
      }, 250);
    }
  }, [tasks.length, completedTasks.size]);

  const renderView = () => {
    if (activeView === 'Home') {
      return (
        <>
          <Hero />
          <PathSelection onGenerate={handleGenerate} isLoading={isLoading} />
        </>
      );
    }
    
    if (activeView === 'Roadmap') {
      return (
        <div className="pt-24 px-4">
          <div className="max-w-3xl mx-auto flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-light to-gold-dark">
              {brutalMode ? "Your Suffering Schedule" : "Your Neural Pathway"}
            </h2>
            <button 
              onClick={resetProgress}
              className="text-sm text-slate-400 hover:text-slate-200 underline decoration-slate-600 hover:decoration-slate-400 underline-offset-4 transition-colors z-20 relative"
            >
              {brutalMode ? "Surrender & Reset" : "Reset Path"}
            </button>
          </div>
          <Timeline />
        </div>
      );
    }

    if (activeView === 'Timeline') {
      return <TimelineView />;
    }

    return null;
  };

  return (
    <div className="min-h-screen relative bg-[#030303]">
      <Header progress={progress} />
      
      <main className="pb-32 z-10 relative">
        {renderView()}
      </main>

      {tasks.length > 0 && <MentorChat progress={progress} />}
    </div>
  );
}

function App() {
  return (
    <ProgressProvider>
      <MainApp />
    </ProgressProvider>
  );
}

export default App;

