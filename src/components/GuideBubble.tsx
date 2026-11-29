import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ASSETS, CharacterId } from '../data/assets';
import { CharacterImage } from './CharacterImage';

export type GuideMood = 'neutral' | 'happy' | 'encourage' | 'explain';

interface GuideBubbleProps {
  character?: CharacterId;
  mood?: GuideMood;
  message: string;
  action?: ReactNode;
  className?: string;
}

const CHARACTER_NAMES: Record<CharacterId, string> = {
  nara: 'Nara',
  bima: 'Bima',
  buRani: 'Bu Rani',
};

const CHARACTER_ACCENTS: Record<CharacterId, string> = {
  nara: 'bg-[#FF8A65] text-[#2D3047]',
  bima: 'bg-[#4FC3F7] text-[#2D3047]',
  buRani: 'bg-[#81C784] text-[#2D3047]',
};

function getPoseSrc(character: CharacterId, mood: GuideMood): string {
  if (character === 'nara') {
    if (mood === 'happy') return ASSETS.nara.melompat;
    if (mood === 'encourage') return ASSETS.nara.menyemangati;
    if (mood === 'explain') return ASSETS.nara.melambai;
    return ASSETS.nara.senang;
  }
  if (character === 'bima') {
    if (mood === 'happy') return ASSETS.bima.melompat;
    if (mood === 'encourage') return ASSETS.bima.menyemangati;
    if (mood === 'explain') return ASSETS.bima.semangat;
    return ASSETS.bima.senang;
  }
  if (mood === 'happy') return ASSETS.buRani.jempol;
  if (mood === 'encourage') return ASSETS.buRani.menyemangati;
  if (mood === 'explain') return ASSETS.buRani.menjelaskan;
  return ASSETS.buRani.tersenyum;
}

export function GuideBubble({
  character = 'buRani',
  mood = 'explain',
  message,
  action,
  className = '',
}: GuideBubbleProps) {
  const prefersReduced = useReducedMotion();
  const poseSrc = getPoseSrc(character, mood);

  return (
    <motion.div
      key={`${character}-${mood}-${message}`}
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`flex items-center gap-4 bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-3xl px-5 py-3 shadow-lg ${className}`}
    >
      <div className="shrink-0 w-20 h-24 sm:w-24 sm:h-28 rounded-2xl bg-white/80 border-2 border-[#FFD54F]/70 flex items-end justify-center overflow-hidden p-1">
        <CharacterImage
          src={poseSrc}
          alt={CHARACTER_NAMES[character]}
          className="w-full h-full"
          jump={mood === 'happy'}
        />
      </div>
      <div className="flex-1 min-w-0">
        <span
          className={`inline-block px-3 py-0.5 rounded-lg font-display font-bold text-lg mb-1 ${CHARACTER_ACCENTS[character]}`}
        >
          {CHARACTER_NAMES[character]}
        </span>
        <p className="text-xl sm:text-2xl font-bold leading-snug text-[#2D3047]">
          {message}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
