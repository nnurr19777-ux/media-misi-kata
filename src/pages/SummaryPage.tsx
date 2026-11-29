import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { Button3D } from '../components/Button3D';
import { GuideBubble } from '../components/GuideBubble';
import { WordHighlight } from '../components/WordHighlight';
import { playClickSound } from '../utils/sound';

interface SummaryPageProps {
  soundEnabled: boolean;
}

export function SummaryPage({ soundEnabled }: SummaryPageProps) {
  const prefersReduced = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  const handleReplay = () => {
    playClickSound(soundEnabled);
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="relative min-h-[calc(100vh-88px)] w-full">
      <div
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none z-0"
        style={{ backgroundImage: `url(${ASSETS.bg.perpus})` }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Header */}
        <div className="bg-[#FFF8E1]/95 border-4 border-[#B39DDB] rounded-3xl px-6 py-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047]">
              Perpustakaan: Rangkuman Awalan <span className="text-[#E65100]">ber-</span>
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-[#2D3047]/85">
              Infografik ringkas agar kamu selalu ingat rahasia awalan ber-!
            </p>
          </div>

          <Button3D variant="purple" onClick={handleReplay}>
            <RotateCcw className="w-6 h-6 stroke-[2.5]" />
            <span>Putar Ulang Animasi</span>
          </Button3D>
        </div>

        {/* Staggered Infographic Grid */}
        <div key={replayKey} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card A: Letak Awalan */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="bg-[#FFF8E1]/95 border-4 border-[#4FC3F7] rounded-[2rem] p-6 shadow-xl flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-block px-4 py-1 rounded-xl bg-[#4FC3F7] text-[#2D3047] font-display font-extrabold text-2xl mb-3">
                1. Letak Awalan ber-
              </span>
              <p className="text-2xl font-bold text-[#2D3047] leading-snug mb-4">
                Awalan <span className="text-[#E65100] font-extrabold">ber-</span> selalu
                diletakkan di awal kata dasar.
              </p>
            </div>

            <div className="bg-white border-2 border-[#4FC3F7] rounded-2xl p-4 flex flex-col items-center gap-3">
              <img
                src={ASSETS.kartu.bermain}
                alt="Bermain"
                referrerPolicy="no-referrer"
                className="w-36 h-36 rounded-2xl object-cover border-2 border-[#FFD54F]"
              />
              <div className="text-2xl font-bold text-center">
                <span className="text-[#E65100]">ber-</span> +{' '}
                <span className="text-[#2E7D32]">main</span> ={' '}
                <WordHighlight word="bermain" />
              </div>
            </div>
          </motion.div>

          {/* Card B: Makna Sesuai Konteks */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="bg-[#FFF8E1]/95 border-4 border-[#81C784] rounded-[2rem] p-6 shadow-xl flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-block px-4 py-1 rounded-xl bg-[#81C784] text-[#2D3047] font-display font-extrabold text-2xl mb-3">
                2. Makna Sesuai Konteks
              </span>
              <p className="text-2xl font-bold text-[#2D3047] leading-snug mb-3">
                Makna awalan ber- mengikuti kata dasar dan kalimatnya:
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="bg-white border-2 border-[#81C784] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 text-xl font-bold">
                <span>Kegiatan:</span>
                <WordHighlight word="berlari" />
              </div>
              <div className="bg-white border-2 border-[#B39DDB] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 text-xl font-bold">
                <span>Memiliki:</span>
                <WordHighlight word="berambut" />
              </div>
              <div className="bg-white border-2 border-[#FF8A65] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 text-xl font-bold">
                <span>Memakai:</span>
                <WordHighlight word="bersepeda" />
              </div>
              <div className="bg-white border-2 border-[#FFD54F] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 text-xl font-bold">
                <span>Menghasilkan:</span>
                <WordHighlight word="berbuah" />
              </div>
            </div>
          </motion.div>

          {/* Card C: Bentuk Khusus & Kata Jebakan */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.55 }}
            className="bg-[#FFF8E1]/95 border-4 border-[#FF8A65] rounded-[2rem] p-6 shadow-xl flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-block px-4 py-1 rounded-xl bg-[#FF8A65] text-[#2D3047] font-display font-extrabold text-2xl mb-3">
                3. Bentuk Khusus & Ingat!
              </span>
              <p className="text-2xl font-bold text-[#2D3047] leading-snug mb-3">
                Beberapa kata memiliki bentuk khusus:
              </p>
            </div>

            <div className="space-y-3">
              <div className="bg-white border-2 border-[#FF8A65] rounded-2xl p-3 flex items-center gap-3">
                <img
                  src={ASSETS.kartu.bekerja}
                  alt="Bekerja"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="text-xl font-bold">
                  <WordHighlight word="bekerja" />{' '}
                  <span className="text-lg text-[#2D3047]/80">(be- + kerja)</span>
                </div>
              </div>

              <div className="bg-white border-2 border-[#FF8A65] rounded-2xl p-3 flex items-center gap-3">
                <img
                  src={ASSETS.kartu.beternak}
                  alt="Beternak"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover object-bottom shrink-0"
                />
                <div className="text-xl font-bold">
                  <WordHighlight word="beternak" />{' '}
                  <span className="text-lg text-[#2D3047]/80">(be- + ternak)</span>
                </div>
              </div>

              <div className="bg-white border-2 border-[#FF8A65] rounded-2xl p-3 flex items-center gap-3">
                <img
                  src={ASSETS.kartu.belajar}
                  alt="Belajar"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover object-bottom shrink-0"
                />
                <div className="text-xl font-bold">
                  <WordHighlight word="belajar" />{' '}
                  <span className="text-lg text-[#2D3047]/80">(bel- + ajar)</span>
                </div>
              </div>

              <div className="bg-[#FFF3E0] border-2 border-[#FFD54F] rounded-2xl px-4 py-2.5 text-xl font-extrabold text-[#2D3047] text-center">
                Ingat: beras, berat, bersih = kata dasar!
              </div>
            </div>
          </motion.div>
        </div>

        {/* Guide Bubble */}
        <GuideBubble
          character="buRani"
          mood="happy"
          message="Rangkuman ini siap membantumu bermain di Lapangan dan menjawab Evaluasi di Aula!"
        />
      </div>
    </div>
  );
}
