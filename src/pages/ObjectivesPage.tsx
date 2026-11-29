import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, SkipForward } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { Button3D } from '../components/Button3D';
import { GuideBubble } from '../components/GuideBubble';

interface ObjectivesPageProps {
  onContinue: () => void;
  onSkip: () => void;
}

const OBJECTIVES = [
  {
    number: 1,
    icon: ASSETS.props.petiKata,
    bg: 'bg-[#E1F5FE]',
    border: 'border-[#4FC3F7]',
    badgeBg: 'bg-[#4FC3F7]',
    imageClass: 'object-contain p-1',
    textBefore: 'Mengenal kata dasar dan kata berawalan ',
    highlight: 'ber-',
    textAfter: '.',
  },
  {
    number: 2,
    icon: ASSETS.kartu.belajar,
    bg: 'bg-[#FFF3E0]',
    border: 'border-[#FF8A65]',
    badgeBg: 'bg-[#FF8A65]',
    imageClass: 'object-cover object-bottom',
    textBefore: 'Membentuk kata berawalan ',
    highlight: 'ber-',
    textAfter: ' dan memahami maknanya.',
  },
  {
    number: 3,
    icon: ASSETS.props.lencana,
    bg: 'bg-[#E8F5E9]',
    border: 'border-[#81C784]',
    badgeBg: 'bg-[#81C784]',
    imageClass: 'object-contain p-1',
    textBefore: 'Menggunakan kata berawalan ',
    highlight: 'ber-',
    textAfter: ' dalam kalimat.',
  },
];

export function ObjectivesPage({ onContinue, onSkip }: ObjectivesPageProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative min-h-[calc(100vh-88px)] w-full">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none z-0"
        style={{ backgroundImage: `url(${ASSETS.bg.sekolah})` }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Title Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-3xl px-6 py-5 shadow-lg text-center"
        >
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl text-[#2D3047] leading-tight">
            Tujuan Pembelajaran
          </h1>
          <p className="text-2xl font-bold text-[#2D3047]/85 mt-1">
            Setelah belajar hari ini, kamu diharapkan mampu:
          </p>
        </motion.div>

        {/* 3 Staggered Objective Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OBJECTIVES.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.45,
                delay: prefersReduced ? 0 : 0.14 * (idx + 1),
                ease: 'easeOut',
              }}
              className={`${item.bg} border-4 ${item.border} rounded-[2rem] p-6 shadow-xl flex flex-col items-center text-center gap-5`}
            >
              <div className="relative">
                <div className="w-32 h-32 rounded-3xl bg-white border-4 border-white shadow-md overflow-hidden flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={`Ikon tujuan ${item.number}`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${item.imageClass}`}
                  />
                </div>
                <span
                  className={`absolute -top-3 -left-3 w-12 h-12 rounded-2xl ${item.badgeBg} border-2 border-white shadow-md font-display font-extrabold text-2xl text-[#2D3047] flex items-center justify-center`}
                >
                  {item.number}
                </span>
              </div>

              <p className="font-body font-extrabold text-2xl sm:text-[26px] text-[#2D3047] leading-snug">
                {item.textBefore}
                <span className="text-[#E65100] bg-white/90 px-2 py-0.5 rounded-xl border border-[#FF8A65]/60">
                  {item.highlight}
                </span>
                {item.textAfter}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons + Bu Rani Guide */}
        <div className="bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-3xl p-5 sm:p-6 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="w-full lg:flex-1">
            <GuideBubble
              character="buRani"
              mood="explain"
              message="Ini misi kita hari ini!"
              className="border-2"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <Button3D variant="cream" onClick={onSkip}>
              <SkipForward className="w-6 h-6 stroke-[2.5]" />
              <span>LEWATI</span>
            </Button3D>
            <Button3D variant="yellow" onClick={onContinue}>
              <span>LANJUTKAN</span>
              <ArrowRight className="w-7 h-7 stroke-[2.5]" />
            </Button3D>
          </div>
        </div>
      </div>
    </div>
  );
}
