import { useProgress } from '@/context/ProgressContext';
import { GitHubCalendar } from '@/components/ui/GitHubCalendar';

export function TimelineView() {
  const { completedTaskDates, brutalMode } = useProgress();

  return (
    <div className="pt-24 px-4 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-light to-gold-dark mb-4">
            {brutalMode ? "Your Execution Record" : "Learning Timeline"}
          </h2>
          <p className="text-slate-400">
            {brutalMode 
              ? "Every day you skip is a day you fall behind. Here is your record." 
              : "Visualize your consistency. Every completed task builds your streak."}
          </p>
        </div>

        <div className="bg-[#050505] border border-white/[0.05] p-8 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
          <GitHubCalendar data={completedTaskDates.map(d => ({ date: d.timestamp, count: 1 }))} />
        </div>
      </div>
    </div>
  );
}
