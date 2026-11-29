import { motion, useReducedMotion } from 'motion/react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { Button3D } from '../components/Button3D';
import { CharacterImage } from '../components/CharacterImage';
import { GuideBubble } from '../components/GuideBubble';

interface CoverPageProps {
  onStart: () => void;
  onGoHome: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function CoverPage({
  onStart,
  onGoHome,
  soundEnabled,
  onToggleSound,
}: CoverPageProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${ASSETS.bg.sekolah})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#4FC3F7]/45 via-[#FFF8E1]/30 to-[#FFF8E1]/85" />

      {/* Top right sound button & quick home button */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 pt-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="min-h-[56px] px-5 py-2 rounded-2xl bg-[#FFF8E1]/95 border-2 border-[#FFD54F] shadow-[0_4px_0_#D99B00] font-display font-bold text-xl text-[#2D3047] hover:scale-105 transition-transform cursor-pointer"
        >
          Peta Beranda
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className={`min-h-[56px] px-5 py-2 rounded-2xl border-2 font-display font-bold text-xl inline-flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 ${
            soundEnabled
              ? 'bg-[#81C784] border-[#2E7D32] shadow-[0_4px_0_#2E7D32] text-[#2D3047]'
              : 'bg-[#FFF8E1]/95 border-[#B0BEC5] shadow-[0_4px_0_#90A4AE] text-[#2D3047]'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="w-6 h-6" />
          ) : (
            <VolumeX className="w-6 h-6" />
          )}
          <span>Suara: {soundEnabled ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Main Hero */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 py-6 flex flex-col items-center justify-center gap-6">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Nara Left */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:flex lg:col-span-3 flex-col items-center"
          >
            <div className="w-56 h-72 rounded-3xl bg-[#FFF8E1]/85 border-4 border-[#FF8A65] shadow-xl flex items-end justify-center p-2 overflow-hidden">
              <CharacterImage
                src={ASSETS.nara.melambai}
                alt="Nara melambai"
                className="w-full h-full"
              />
            </div>
            <span className="mt-2 px-4 py-1 rounded-xl bg-[#FF8A65] text-[#2D3047] font-display font-bold text-2xl shadow">
              Nara
            </span>
          </motion.div>

          {/* Center Title Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 text-center bg-[#FFF8E1]/92 backdrop-blur-md border-4 border-[#FFD54F] rounded-[2rem] px-6 sm:px-10 py-8 shadow-2xl"
          >
            <p className="text-xl sm:text-2xl font-extrabold text-[#0277BD] mb-2">
              Bahasa Indonesia · Kelas 4 SD · Kurikulum Merdeka
            </p>
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-[#FF8A65] text-3d-title tracking-wide leading-tight mb-3">
              MISI KATA 3D
            </h1>
            <p className="font-display font-bold text-2xl sm:text-3xl text-[#2D3047] mb-7">
              Petualangan Mengenal Awalan{' '}
              <span className="inline-block bg-[#FFF3E0] text-[#E65100] border-2 border-[#FF8A65] px-3 py-0.5 rounded-xl">
                ber-
              </span>
            </p>

            {/* Mobile/tablet characters row */}
            <div className="flex lg:hidden items-center justify-center gap-6 mb-6">
              <div className="w-28 h-36 rounded-2xl bg-white/90 border-2 border-[#FF8A65] overflow-hidden p-1">
                <CharacterImage
                  src={ASSETS.nara.melambai}
                  alt="Nara"
                  className="w-full h-full"
                />
              </div>
              <div className="w-28 h-36 rounded-2xl bg-white/90 border-2 border-[#4FC3F7] overflow-hidden p-1">
                <CharacterImage
                  src={ASSETS.bima.melambai}
                  alt="Bima"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <Button3D
                variant="yellow"
                pulse
                onClick={onStart}
                className="text-3xl px-12 py-4 min-h-[76px]"
              >
                <Play className="w-8 h-8 fill-[#2D3047]" />
                <span>MULAI</span>
              </Button3D>
            </div>
          </motion.div>

          {/* Bima Right */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:flex lg:col-span-3 flex-col items-center"
          >
            <div className="w-56 h-72 rounded-3xl bg-[#FFF8E1]/85 border-4 border-[#4FC3F7] shadow-xl flex items-end justify-center p-2 overflow-hidden">
              <CharacterImage
                src={ASSETS.bima.melambai}
                alt="Bima melambai"
                className="w-full h-full"
              />
            </div>
            <span className="mt-2 px-4 py-1 rounded-xl bg-[#4FC3F7] text-[#2D3047] font-display font-bold text-2xl shadow">
              Bima
            </span>
          </motion.div>
        </div>

        {/* Guide dialog bubble */}
        <div className="w-full max-w-3xl">
          <GuideBubble
            character="buRani"
            mood="explain"
            message="Selamat datang, anak-anak! Ayo ikut Nara dan Bima berpetualang menemukan rahasia awalan ber-!"
          />
        </div>
      </main>
    </div>
  );
}
