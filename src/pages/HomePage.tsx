import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, ClipboardCheck, Gamepad2, GraduationCap, Sparkles, Target } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { GuideBubble } from '../components/GuideBubble';

export type AppRoute = 'cover' | 'objectives' | 'story' | 'home' | 'material' | 'games' | 'summary' | 'evaluation';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

interface MapStation {
  route: AppRoute;
  place: string;
  subtitle: string;
  image: string;
  accentBg: string;
  accentBorder: string;
  shadowColor: string;
  icon: typeof GraduationCap;
}

const STATIONS: MapStation[] = [
  {
    route: 'material',
    place: 'Ruang Kelas',
    subtitle: 'Materi Awalan ber-',
    image: ASSETS.bg.kelas,
    accentBg: 'bg-[#4FC3F7]',
    accentBorder: 'border-[#0288D1]',
    shadowColor: 'shadow-[0_8px_0_#0288D1]',
    icon: GraduationCap,
  },
  {
    route: 'games',
    place: 'Lapangan',
    subtitle: 'Permainan Seru',
    image: ASSETS.bg.lapangan,
    accentBg: 'bg-[#81C784]',
    accentBorder: 'border-[#2E7D32]',
    shadowColor: 'shadow-[0_8px_0_#2E7D32]',
    icon: Gamepad2,
  },
  {
    route: 'summary',
    place: 'Perpustakaan',
    subtitle: 'Rangkuman',
    image: ASSETS.bg.perpus,
    accentBg: 'bg-[#B39DDB]',
    accentBorder: 'border-[#5E35B1]',
    shadowColor: 'shadow-[0_8px_0_#5E35B1]',
    icon: BookOpen,
  },
  {
    route: 'evaluation',
    place: 'Aula',
    subtitle: 'Evaluasi Akhir',
    image: ASSETS.bg.aula,
    accentBg: 'bg-[#FF8A65]',
    accentBorder: 'border-[#D84315]',
    shadowColor: 'shadow-[0_8px_0_#D84315]',
    icon: ClipboardCheck,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-3xl px-6 py-5 shadow-lg">
        <div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#2D3047]">
            Peta Petualangan Sekolah
          </h1>
          <p className="text-xl sm:text-2xl font-bold text-[#2D3047]/80">
            Semua tempat sudah terbuka! Pilih tempat yang ingin kamu kunjungi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('objectives')}
            className="min-h-[64px] px-6 py-3 rounded-2xl bg-[#81C784] border-2 border-[#2E7D32] shadow-[0_5px_0_#2E7D32] font-display font-bold text-xl text-[#2D3047] inline-flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer shrink-0"
          >
            <Target className="w-6 h-6" />
            <span>Tujuan</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('story')}
            className="min-h-[64px] px-6 py-3 rounded-2xl bg-[#FFD54F] border-2 border-[#E6A800] shadow-[0_5px_0_#D99B00] font-display font-bold text-xl text-[#2D3047] inline-flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer shrink-0"
          >
            <Sparkles className="w-6 h-6" />
            <span>Lihat Cerita Pembuka</span>
          </button>
        </div>
      </div>

      {/* Interactive School Adventure Map */}
      <div className="relative rounded-[2.25rem] border-4 border-[#FFD54F] shadow-2xl overflow-hidden p-6 sm:p-8">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${ASSETS.bg.sekolah})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#4FC3F7]/30 via-[#FFF8E1]/70 to-[#81C784]/35" />

        {/* Decorative connecting dashed path SVG behind cards */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 200"
          className="hidden lg:block absolute inset-x-10 top-1/2 -translate-y-1/2 w-[calc(100%-5rem)] h-36 pointer-events-none opacity-65"
        >
          <path
            d="M 60 110 Q 250 10 490 110 T 940 90"
            fill="none"
            stroke="#FF8A65"
            strokeWidth="10"
            strokeDasharray="18 14"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATIONS.map((station, idx) => {
            const Icon = station.icon;
            return (
              <motion.button
                key={station.route}
                type="button"
                onClick={() => onNavigate(station.route)}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={
                  prefersReduced
                    ? { opacity: 1, y: 0 }
                    : {
                        opacity: 1,
                        y: [0, -7, 0],
                      }
                }
                transition={
                  prefersReduced
                    ? { duration: 0.3 }
                    : {
                        opacity: { duration: 0.4, delay: idx * 0.1 },
                        y: {
                          duration: 3.2 + idx * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.25,
                        },
                      }
                }
                whileHover={prefersReduced ? undefined : { scale: 1.05 }}
                whileTap={prefersReduced ? undefined : { y: 4, scale: 0.98 }}
                className={`group text-left bg-[#FFF8E1] rounded-3xl border-4 ${station.accentBorder} ${station.shadowColor} overflow-hidden cursor-pointer flex flex-col focus-visible:outline-4 focus-visible:outline-[#2D3047]`}
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={station.image}
                    alt={station.place}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div
                    className={`absolute top-3 left-3 w-12 h-12 rounded-2xl ${station.accentBg} border-2 border-white shadow flex items-center justify-center`}
                  >
                    <Icon className="w-7 h-7 text-[#2D3047] stroke-[2.5]" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-2 bg-[#FFF8E1]">
                  <div>
                    <h2 className="font-display font-extrabold text-3xl text-[#2D3047]">
                      {station.place}
                    </h2>
                    <p className="text-xl font-extrabold text-[#2D3047]/80">
                      {station.subtitle}
                    </p>
                  </div>
                  <div
                    className={`mt-2 inline-flex items-center justify-center rounded-xl ${station.accentBg} px-4 py-2 font-display font-bold text-xl text-[#2D3047]`}
                  >
                    Masuk ke {station.place}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Guide Bubble */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GuideBubble
          character="nara"
          mood="explain"
          message="Yuk mulai dari Ruang Kelas supaya kita paham aturan awalan ber-!"
        />
        <GuideBubble
          character="bima"
          mood="explain"
          message="Setelah belajar, ayo main di Lapangan dan uji kemampuan di Aula!"
        />
      </div>
    </div>
  );
}
