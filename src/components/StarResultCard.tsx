import { motion, useReducedMotion } from 'motion/react';
import { Home, RotateCcw } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { AnimatedCounter } from './AnimatedCounter';
import { Button3D } from './Button3D';

interface StarResultCardProps {
  title: string;
  score: number;
  maxScore: number;
  stars: 1 | 2 | 3;
  message: string;
  onReplay: () => void;
  onHome: () => void;
  extraAction?: {
    label: string;
    onClick: () => void;
  };
}

export function StarResultCard({
  title,
  score,
  maxScore,
  stars,
  message,
  onReplay,
  onHome,
  extraAction,
}: StarResultCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="max-w-3xl mx-auto bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-3xl p-6 sm:p-10 shadow-2xl text-center"
    >
      <div className="flex justify-center mb-4">
        <motion.img
          src={stars === 3 ? ASSETS.props.piala : ASSETS.props.lencana}
          alt="Penghargaan"
          referrerPolicy="no-referrer"
          animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-28 h-28 object-contain"
        />
      </div>

      <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-[#2D3047] mb-3">
        {title}
      </h2>

      {/* 3 Stars filling one by one */}
      <div className="flex items-center justify-center gap-4 my-5">
        {[1, 2, 3].map((idx) => {
          const earned = idx <= stars;
          return (
            <motion.div
              key={idx}
              initial={prefersReduced ? false : { scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: prefersReduced ? 0 : 0.2 * idx,
                type: 'spring',
                stiffness: 240,
                damping: 14,
              }}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center border-2 ${
                earned
                  ? 'bg-[#FFF3E0] border-[#FFD54F] shadow-md'
                  : 'bg-slate-200/70 border-slate-300 opacity-40 grayscale'
              }`}
            >
              <img
                src={ASSETS.props.bintang}
                alt={earned ? 'Bintang diraih' : 'Bintang kosong'}
                referrerPolicy="no-referrer"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
            </motion.div>
          );
        })}
      </div>

      <div className="inline-block bg-[#E1F5FE] border-2 border-[#4FC3F7] rounded-2xl px-8 py-4 mb-5">
        <p className="text-xl font-bold text-[#2D3047] mb-1">Skor Kamu</p>
        <p className="font-display font-extrabold text-5xl text-[#0277BD]">
          <AnimatedCounter value={score} />{' '}
          <span className="text-3xl text-[#2D3047]/70">/ {maxScore}</span>
        </p>
      </div>

      <p className="text-2xl font-bold text-[#2D3047] max-w-xl mx-auto mb-8 leading-relaxed">
        {message}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button3D variant="yellow" onClick={onReplay}>
          <RotateCcw className="w-7 h-7 stroke-[2.5]" />
          <span>ULANGI</span>
        </Button3D>
        {extraAction && (
          <Button3D variant="green" onClick={extraAction.onClick}>
            <span>{extraAction.label}</span>
          </Button3D>
        )}
        <Button3D variant="sky" onClick={onHome}>
          <Home className="w-7 h-7 stroke-[2.5]" />
          <span>KE BERANDA</span>
        </Button3D>
      </div>
    </motion.div>
  );
}
