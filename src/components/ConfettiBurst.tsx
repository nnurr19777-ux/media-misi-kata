import { motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../data/assets';

interface ConfettiBurstProps {
  show: boolean;
  praise?: string;
}

const CONFETTI_COLORS = ['#4FC3F7', '#FFD54F', '#81C784', '#FF8A65', '#B39DDB'];

const PIECES = Array.from({ length: 18 }, (_, idx) => ({
  id: idx,
  x: (idx - 8.5) * 34,
  y: -90 - ((idx * 37) % 110),
  rotate: ((idx * 55) % 360) - 180,
  color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
}));

export function ConfettiBurst({ show, praise = 'Hebat!' }: ConfettiBurstProps) {
  const prefersReduced = useReducedMotion();

  if (!show) return null;

  return (
    <div
      aria-live="polite"
      className="fixed inset-x-0 top-24 z-40 pointer-events-none flex flex-col items-center justify-center"
    >
      <motion.div
        initial={prefersReduced ? false : { scale: 0.6, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="relative bg-[#FFF8E1] border-4 border-[#FFD54F] rounded-3xl px-8 py-4 shadow-2xl flex items-center gap-4"
      >
        <motion.img
          src={ASSETS.props.bintang}
          alt="Bintang"
          referrerPolicy="no-referrer"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="w-12 h-12 object-contain"
        />
        <span className="font-display font-extrabold text-4xl text-[#2E7D32]">
          {praise}
        </span>

        {!prefersReduced &&
          PIECES.map((piece) => (
            <motion.span
              key={piece.id}
              initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
              animate={{
                x: piece.x,
                y: piece.y,
                rotate: piece.rotate,
                scale: 1,
                opacity: 0,
              }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
              style={{ backgroundColor: piece.color }}
              className="absolute w-3.5 h-3.5 rounded-sm"
            />
          ))}
      </motion.div>
    </div>
  );
}
