import { ArrowLeft, Home, Volume2, VolumeX } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface TopNavBarProps {
  title: string;
  onHome: () => void;
  onBack?: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  showHomeButton?: boolean;
}

export function TopNavBar({
  title,
  onHome,
  onBack,
  soundEnabled,
  onToggleSound,
  showHomeButton = true,
}: TopNavBarProps) {
  const prefersReduced = useReducedMotion();

  return (
    <header className="relative z-30 w-full bg-[#FFF8E1]/95 backdrop-blur-md border-b-4 border-[#FFD54F] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          {showHomeButton && (
            <motion.button
              type="button"
              onClick={onHome}
              whileHover={prefersReduced ? undefined : { scale: 1.05 }}
              whileTap={prefersReduced ? undefined : { y: 3 }}
              className="min-h-[56px] sm:min-h-[64px] px-5 py-2 rounded-2xl bg-[#4FC3F7] border-2 border-[#0288D1] shadow-[0_5px_0_#0288D1] text-[#2D3047] font-display font-bold text-xl sm:text-2xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-[#2D3047]"
            >
              <Home className="w-6 h-6 stroke-[2.5]" />
              <span>Beranda</span>
            </motion.button>
          )}
          {onBack && (
            <motion.button
              type="button"
              onClick={onBack}
              whileHover={prefersReduced ? undefined : { scale: 1.05 }}
              whileTap={prefersReduced ? undefined : { y: 3 }}
              className="min-h-[56px] sm:min-h-[64px] px-5 py-2 rounded-2xl bg-[#FFF8E1] border-2 border-[#C2B078] shadow-[0_5px_0_#C2B078] text-[#2D3047] font-display font-bold text-xl sm:text-2xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-[#2D3047]"
            >
              <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
              <span>Kembali</span>
            </motion.button>
          )}
        </div>

        <h2 className="hidden md:block font-display font-extrabold text-2xl lg:text-3xl text-[#2D3047] text-center truncate">
          {title}
        </h2>

        <motion.button
          type="button"
          onClick={onToggleSound}
          whileHover={prefersReduced ? undefined : { scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { y: 3 }}
          aria-pressed={soundEnabled}
          className={`min-h-[56px] sm:min-h-[64px] px-5 py-2 rounded-2xl border-2 font-display font-bold text-xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-[#2D3047] ${
            soundEnabled
              ? 'bg-[#81C784] border-[#2E7D32] shadow-[0_5px_0_#2E7D32] text-[#2D3047]'
              : 'bg-[#FFF8E1] border-[#B0BEC5] shadow-[0_5px_0_#90A4AE] text-[#2D3047]'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="w-6 h-6 stroke-[2.5]" />
          ) : (
            <VolumeX className="w-6 h-6 stroke-[2.5]" />
          )}
          <span>Suara: {soundEnabled ? 'ON' : 'OFF'}</span>
        </motion.button>
      </div>
    </header>
  );
}
