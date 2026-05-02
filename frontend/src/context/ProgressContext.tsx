import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task } from '@/lib/api';

interface CompletedTaskData {
  id: string;
  timestamp: string;
}

export type ViewType = 'Home' | 'Roadmap' | 'Timeline';

interface ProgressContextType {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  completedTasks: Set<string>;
  completedTaskDates: CompletedTaskData[];
  toggleTask: (taskId: string) => void;
  brutalMode: boolean;
  setBrutalMode: (mode: boolean) => void;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('lumina_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [completedTasks, setCompletedTasks] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('lumina_completed');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  const [completedTaskDates, setCompletedTaskDates] = useState<CompletedTaskData[]>(() => {
    const saved = localStorage.getItem('lumina_completed_dates');
    return saved ? JSON.parse(saved) : [];
  });

  const [brutalMode, setBrutalMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('lumina_brutal');
    return saved ? JSON.parse(saved) : false;
  });

  const [activeView, setActiveView] = useState<ViewType>('Home');

  // Cache invalidation logic: if tasks exist but lack the new 'video_url' schema, clear them.
  useEffect(() => {
    if (tasks.length > 0 && !('video_url' in tasks[0])) {
      console.warn("LUMINA: Legacy task schema detected. Invalidating cache.");
      resetProgress();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('lumina_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('lumina_completed', JSON.stringify(Array.from(completedTasks)));
  }, [completedTasks]);

  useEffect(() => {
    localStorage.setItem('lumina_completed_dates', JSON.stringify(completedTaskDates));
  }, [completedTaskDates]);

  useEffect(() => {
    localStorage.setItem('lumina_brutal', JSON.stringify(brutalMode));
  }, [brutalMode]);

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev);
      const isCompletedNow = !newSet.has(taskId);
      
      if (isCompletedNow) {
        newSet.add(taskId);
        setCompletedTaskDates(dates => [...dates, { id: taskId, timestamp: new Date().toISOString() }]);
      } else {
        newSet.delete(taskId);
        setCompletedTaskDates(dates => dates.filter(d => d.id !== taskId));
      }
      return newSet;
    });
  };

  const resetProgress = () => {
    setTasks([]);
    setCompletedTasks(new Set());
    setCompletedTaskDates([]);
    setActiveView('Home');
  };

  return (
    <ProgressContext.Provider value={{
      tasks, setTasks, completedTasks, completedTaskDates, toggleTask, brutalMode, setBrutalMode, activeView, setActiveView, resetProgress
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}

