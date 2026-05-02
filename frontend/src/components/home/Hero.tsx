import { HeroGeometric } from '@/components/ui/HeroGeometric';
import { useProgress } from '@/context/ProgressContext';

export function Hero() {
  const { brutalMode } = useProgress();

  return (
    <div className="relative">
      <HeroGeometric 
        badge={brutalMode ? "Warning: Ego Death Imminent" : "LUMINA Learning Engine"}
        title1={brutalMode ? "Prepare for" : "Forge Your"}
        title2={brutalMode ? "Total Humiliation" : "Technical Mastery"}
      />
    </div>
  );
}
