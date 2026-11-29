import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Play, RotateCw, Sparkles, CheckCircle2, AlertCircle, Lightbulb, X } from 'lucide-react';
import { ASSETS } from '../data/assets';
import {
  DOUBLE_R_FORMS,
  EXTRA_MEANINGS,
  INTRO_MORPH_EXAMPLES,
  MEANING_CATEGORIES,
  READING_PARAGRAPHS,
  READING_QUESTIONS,
  READING_WORD_MEANINGS,
  SPECIAL_FORMS,
  TEN_WORD_CARDS,
  TRAP_WORDS,
} from '../data/curriculum';
import { Button3D } from '../components/Button3D';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { GuideBubble, GuideMood } from '../components/GuideBubble';
import { WordHighlight } from '../components/WordHighlight';
import { playClickSound, playCorrectSound, playWrongSound } from '../utils/sound';

interface MaterialPageProps {
  soundEnabled: boolean;
}

type MaterialTab = 'pengertian' | 'khusus' | 'makna' | 'kartu' | 'membaca' | 'catatan';

const TABS: { id: MaterialTab; label: string }[] = [
  { id: 'pengertian', label: '1. Pengertian' },
  { id: 'khusus', label: '2. Bentuk Khusus' },
  { id: 'makna', label: '3. Makna Kata' },
  { id: 'kartu', label: '4. 10 Kartu Kata' },
  { id: 'membaca', label: '5. Ayo Membaca' },
  { id: 'catatan', label: '6. Catatan Bu Rani' },
];

export function MaterialPage({ soundEnabled }: MaterialPageProps) {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<MaterialTab>('pengertian');

  // Tab 1: Pengertian animation
  const [morphIdx, setMorphIdx] = useState(0);
  const [morphMerged, setMorphMerged] = useState(true);
  const [morphKey, setMorphKey] = useState(0);

  // Tab 2: Bentuk Khusus animation
  const [specialIdx, setSpecialIdx] = useState(0);
  const [specialTransformed, setSpecialTransformed] = useState(true);
  const [doubleRIdx, setDoubleRIdx] = useState(0);
  const [doubleRMerged, setDoubleRMerged] = useState(true);

  // Tab 4: Flip cards
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  // Tab 5: Reading + 3 questions
  const [selectedWordKey, setSelectedWordKey] = useState<string | null>('berjalan');
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [readingShake, setReadingShake] = useState<number | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Tab 6: Catatan Bu Rani animation
  const [trapTested, setTrapTested] = useState<Record<string, boolean>>({
    beras: true,
    berat: true,
    bersih: true,
  });

  // Guide & Tips Pintas state
  const [guideMood, setGuideMood] = useState<GuideMood>('explain');
  const [guideMsg, setGuideMsg] = useState(
    'Klik tombol tab di atas untuk menjelajahi materi awalan ber- langkah demi langkah!'
  );
  const [showQuickTip, setShowQuickTip] = useState(false);

  const handleSelectTab = (tab: MaterialTab) => {
    playClickSound(soundEnabled);
    setActiveTab(tab);
    setGuideMood('explain');
    if (tab === 'pengertian') {
      setGuideMsg('Awalan ber- diletakkan di depan kata dasar untuk membentuk kata baru.');
    } else if (tab === 'khusus') {
      setGuideMsg('Perhatikan bentuk khusus be- pada bekerja, beternak, dan bel- pada belajar.');
    } else if (tab === 'makna') {
      setGuideMsg('Makna awalan ber- berbeda-beda sesuai kata dasar dan kalimatnya.');
    } else if (tab === 'kartu') {
      setGuideMsg('Klik kartu mana saja untuk membaliknya dan melihat makna serta kalimatnya!');
    } else if (tab === 'membaca') {
      setGuideMsg('Klik kata yang berwarna oranye-hijau pada bacaan untuk melihat maknanya!');
    } else {
      setGuideMsg('Hati-hati ya! Tidak semua kata berhuruf depan b-e-r memakai awalan ber-.');
    }
  };

  const replayMorph = (idx: number) => {
    playClickSound(soundEnabled);
    setMorphIdx(idx);
    setMorphMerged(false);
    setMorphKey((k) => k + 1);
    window.setTimeout(() => {
      setMorphMerged(true);
      playCorrectSound(soundEnabled);
    }, 550);
  };

  const toggleSpecial = (idx: number) => {
    playClickSound(soundEnabled);
    setSpecialIdx(idx);
    setSpecialTransformed(false);
    window.setTimeout(() => {
      setSpecialTransformed(true);
      playCorrectSound(soundEnabled);
    }, 450);
  };

  const toggleDoubleR = (idx: number) => {
    playClickSound(soundEnabled);
    setDoubleRIdx(idx);
    setDoubleRMerged(false);
    window.setTimeout(() => {
      setDoubleRMerged(true);
      playCorrectSound(soundEnabled);
    }, 450);
  };

  const handleFlipCard = (word: string) => {
    playClickSound(soundEnabled);
    setFlippedCards((prev) => ({ ...prev, [word]: !prev[word] }));
  };

  const handleReadingChoice = (qId: number, optIdx: number, correctIdx: number, explanation: string) => {
    if (optIdx === correctIdx) {
      playCorrectSound(soundEnabled);
      setReadingAnswers((prev) => ({ ...prev, [qId]: optIdx }));
      setGuideMood('happy');
      setGuideMsg(`Hebat! ${explanation}`);
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 1400);
    } else {
      playWrongSound(soundEnabled);
      setReadingShake(qId);
      setGuideMood('encourage');
      setGuideMsg('Belum tepat, ayo baca lagi kalimatnya dengan teliti dan coba lagi!');
      window.setTimeout(() => setReadingShake(null), 500);
    }
  };

  const currentMorph = INTRO_MORPH_EXAMPLES[morphIdx];
  const currentSpecial = SPECIAL_FORMS[specialIdx];
  const currentDoubleR = DOUBLE_R_FORMS[doubleRIdx];

  return (
    <div className="relative min-h-[calc(100vh-88px)] w-full">
      {/* Classroom Background */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none z-0"
        style={{ backgroundImage: `url(${ASSETS.bg.kelas})` }}
      />

      <ConfettiBurst show={showConfetti} praise="Hebat!" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Title & Tab Switcher */}
        <div className="bg-[#FFF8E1]/95 border-4 border-[#4FC3F7] rounded-3xl p-5 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047]">
              Ruang Kelas: Mengenal Awalan{' '}
              <span className="text-[#E65100]">ber-</span>
            </h1>
            <div className="flex items-center gap-3 text-lg sm:text-xl font-bold">
              <span className="text-[#E65100] bg-[#FFF3E0] border border-[#FF8A65] px-3 py-1 rounded-xl">
                ber- = Awalan
              </span>
              <span className="text-[#2E7D32] bg-[#E8F5E9] border border-[#81C784] px-3 py-1 rounded-xl">
                Kata Dasar
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTab(t.id)}
                  className={`min-h-[54px] px-4 sm:px-5 py-2 rounded-2xl font-display font-bold text-xl border-2 cursor-pointer transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#FFD54F] border-[#D99B00] shadow-[0_4px_0_#D99B00] text-[#2D3047] scale-[1.03]'
                      : 'bg-white border-[#CFD8DC] text-[#2D3047] hover:bg-[#E1F5FE]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-[2rem] p-6 sm:p-8 shadow-xl"
          >
            {/* 1. PENGERTIAN */}
            {activeTab === 'pengertian' && (
              <div className="flex flex-col gap-6">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047] mb-2">
                    Apa Itu Awalan ber-?
                  </h2>
                  <p className="text-2xl font-bold text-[#2D3047]/90">
                    Awalan <span className="text-[#E65100] font-extrabold">ber-</span>{' '}
                    diletakkan di awal kata dasar untuk membentuk kata baru.
                  </p>
                </div>

                {/* Word Selector */}
                <div className="flex flex-wrap justify-center gap-3">
                  {INTRO_MORPH_EXAMPLES.map((ex, idx) => (
                    <Button3D
                      key={ex.result}
                      variant={morphIdx === idx ? 'sky' : 'cream'}
                      onClick={() => replayMorph(idx)}
                    >
                      <span>
                        {ex.root} → {ex.result}
                      </span>
                    </Button3D>
                  ))}
                </div>

                {/* Interactive Merge Stage */}
                <div
                  key={morphKey}
                  className="bg-white border-4 border-[#4FC3F7] rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 shadow-inner"
                >
                  <div className="lg:col-span-8 flex flex-col items-center gap-6">
                    <div className="flex flex-wrap items-center justify-center gap-4 min-h-[110px]">
                      {/* Prefix sliding in from left */}
                      <motion.div
                        initial={prefersReduced ? false : { x: -120, opacity: 0 }}
                        animate={{ x: morphMerged ? 6 : -16, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                        className="px-6 py-4 rounded-2xl bg-[#FFF3E0] border-4 border-[#FF8A65] font-display font-extrabold text-4xl sm:text-5xl text-[#E65100] shadow-md"
                      >
                        {currentMorph.prefix}
                      </motion.div>

                      <span className="font-display font-extrabold text-4xl text-[#2D3047]">
                        +
                      </span>

                      {/* Root sliding to right */}
                      <motion.div
                        initial={prefersReduced ? false : { x: -40, opacity: 0 }}
                        animate={{ x: morphMerged ? -6 : 16, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                        className="px-6 py-4 rounded-2xl bg-[#E8F5E9] border-4 border-[#81C784] font-display font-extrabold text-4xl sm:text-5xl text-[#2E7D32] shadow-md"
                      >
                        {currentMorph.root}
                      </motion.div>

                      <span className="font-display font-extrabold text-4xl text-[#2D3047]">
                        =
                      </span>

                      {/* Sparkling Result */}
                      <motion.div
                        initial={prefersReduced ? false : { scale: 0.7, opacity: 0 }}
                        animate={
                          morphMerged
                            ? { scale: [0.9, 1.08, 1], opacity: 1 }
                            : { scale: 0.85, opacity: 0.4 }
                        }
                        transition={{ duration: 0.45 }}
                        className="px-7 py-4 rounded-2xl bg-[#FFD54F] border-4 border-[#D99B00] shadow-lg text-4xl sm:text-5xl"
                      >
                        <WordHighlight word={currentMorph.result} />
                      </motion.div>
                    </div>

                    <p className="text-2xl font-bold text-[#2D3047] text-center">
                      {currentMorph.hint}
                    </p>

                    <Button3D
                      variant="yellow"
                      onClick={() => replayMorph(morphIdx)}
                    >
                      <Play className="w-6 h-6 fill-[#2D3047]" />
                      <span>Putar Animasi Gabung</span>
                    </Button3D>
                  </div>

                  <div className="lg:col-span-4 flex justify-center">
                    <div className="w-56 h-64 rounded-3xl overflow-hidden border-4 border-[#FFD54F] bg-[#FFF8E1] shadow-lg">
                      <img
                        src={currentMorph.image}
                        alt={currentMorph.result}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. BENTUK KHUSUS */}
            {activeTab === 'khusus' && (
              <div className="flex flex-col gap-6">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047] mb-2">
                    Bentuk Khusus: be- dan bel-
                  </h2>
                  <p className="text-2xl font-bold text-[#2D3047]/90">
                    Selain <span className="text-[#E65100] font-extrabold">ber-</span>, ada
                    bentuk khusus{' '}
                    <span className="text-[#E65100] font-extrabold">be-</span> dan{' '}
                    <span className="text-[#E65100] font-extrabold">bel-</span>.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {SPECIAL_FORMS.map((sf, idx) => (
                    <Button3D
                      key={sf.result}
                      variant={specialIdx === idx ? 'purple' : 'cream'}
                      onClick={() => toggleSpecial(idx)}
                    >
                      <span>{sf.result}</span>
                    </Button3D>
                  ))}
                </div>

                <div className="bg-white border-4 border-[#B39DDB] rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
                  <div className="lg:col-span-8 flex flex-col items-center gap-5">
                    <div className="flex flex-wrap items-center justify-center gap-4">
                      {/* Animated ber- -> be- / bel- */}
                      <div className="flex items-center px-6 py-4 rounded-2xl bg-[#FFF3E0] border-4 border-[#FF8A65] font-display font-extrabold text-4xl sm:text-5xl text-[#E65100]">
                        <span>be</span>
                        <AnimatePresence mode="wait">
                          {!specialTransformed ? (
                            <motion.span
                              key="r-original"
                              initial={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, y: -14, scale: 0.5 }}
                              className="text-[#D84315]"
                            >
                              r
                            </motion.span>
                          ) : currentSpecial.prefix === 'bel-' ? (
                            <motion.span
                              key="l-new"
                              initial={{ opacity: 0, y: 14, scale: 1.3 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              className="text-[#E65100] underline decoration-4"
                            >
                              l
                            </motion.span>
                          ) : (
                            <motion.span
                              key="r-gone"
                              initial={{ opacity: 0.8 }}
                              animate={{ opacity: 0.25, scale: 0.7 }}
                              className="line-through text-slate-400 mx-0.5"
                            >
                              r
                            </motion.span>
                          )}
                        </AnimatePresence>
                        <span>-</span>
                      </div>

                      <span className="font-display font-extrabold text-4xl text-[#2D3047]">
                        +
                      </span>

                      <div className="px-6 py-4 rounded-2xl bg-[#E8F5E9] border-4 border-[#81C784] font-display font-extrabold text-4xl sm:text-5xl text-[#2E7D32]">
                        {currentSpecial.root}
                      </div>

                      <span className="font-display font-extrabold text-4xl text-[#2D3047]">
                        =
                      </span>

                      <motion.div
                        key={`${currentSpecial.result}-${specialTransformed}`}
                        initial={prefersReduced ? false : { scale: 0.85 }}
                        animate={{ scale: 1 }}
                        className="px-6 py-4 rounded-2xl bg-[#FFD54F] border-4 border-[#D99B00] text-4xl sm:text-5xl shadow-md"
                      >
                        <WordHighlight word={currentSpecial.result} />
                      </motion.div>
                    </div>

                    <div className="bg-[#F3E5F5] border-2 border-[#B39DDB] rounded-2xl px-6 py-4 text-center max-w-2xl">
                      <p className="text-2xl font-bold text-[#2D3047]">
                        {currentSpecial.rule}
                      </p>
                    </div>

                    <Button3D
                      variant="yellow"
                      onClick={() => toggleSpecial(specialIdx)}
                    >
                      <Sparkles className="w-6 h-6" />
                      <span>Lihat Perubahan Huruf</span>
                    </Button3D>
                  </div>

                  <div className="lg:col-span-4 flex justify-center">
                    <div className="w-56 h-64 rounded-3xl overflow-hidden border-4 border-[#B39DDB] bg-[#FFF8E1] shadow-lg">
                      <img
                        src={currentSpecial.image}
                        alt={currentSpecial.result}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Bagian: r tidak ditulis dua kali */}
                <div className="bg-white border-4 border-[#FF8A65] rounded-3xl p-6 sm:p-8 flex flex-col gap-5">
                  <div className="text-center">
                    <h3 className="font-display font-extrabold text-3xl text-[#2D3047] mb-1">
                      Huruf r Tidak Ditulis Dua Kali
                    </h3>
                    <div className="flex flex-wrap justify-center gap-3 mt-3">
                      {DOUBLE_R_FORMS.map((dr, idx) => (
                        <Button3D
                          key={dr.result}
                          variant={doubleRIdx === idx ? 'orange' : 'cream'}
                          onClick={() => toggleDoubleR(idx)}
                        >
                          <span>
                            {dr.prefix} + {dr.root} = {dr.result}
                          </span>
                        </Button3D>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
                    <div className="lg:col-span-8 flex flex-col items-center gap-5">
                      <div className="flex flex-wrap items-center justify-center gap-4">
                        <div className="flex items-center px-6 py-4 rounded-2xl bg-[#FFF3E0] border-4 border-[#FF8A65] font-display font-extrabold text-4xl sm:text-5xl text-[#E65100]">
                          <span>be</span>
                          <AnimatePresence mode="wait">
                            {!doubleRMerged ? (
                              <motion.span
                                key="r-prefix-show"
                                initial={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, y: -12, scale: 0.6 }}
                                className="text-[#D84315]"
                              >
                                r
                              </motion.span>
                            ) : (
                              <motion.span
                                key="r-prefix-fade"
                                initial={{ opacity: 0.8 }}
                                animate={{ opacity: 0.25, scale: 0.7 }}
                                className="line-through text-slate-400 mx-0.5"
                              >
                                r
                              </motion.span>
                            )}
                          </AnimatePresence>
                          <span>-</span>
                        </div>

                        <span className="font-display font-extrabold text-4xl text-[#2D3047]">
                          +
                        </span>

                        <div className="px-6 py-4 rounded-2xl bg-[#E8F5E9] border-4 border-[#81C784] font-display font-extrabold text-4xl sm:text-5xl text-[#2E7D32]">
                          {currentDoubleR.root}
                        </div>

                        <span className="font-display font-extrabold text-4xl text-[#2D3047]">
                          =
                        </span>

                        <motion.div
                          key={`${currentDoubleR.result}-${doubleRMerged}`}
                          initial={prefersReduced ? false : { scale: 0.85 }}
                          animate={{ scale: 1 }}
                          className="px-6 py-4 rounded-2xl bg-[#FFD54F] border-4 border-[#D99B00] text-4xl sm:text-5xl shadow-md"
                        >
                          <WordHighlight word={currentDoubleR.result} />
                        </motion.div>
                      </div>

                      <div className="bg-[#FFF3E0] border-2 border-[#FF8A65] rounded-2xl px-6 py-4 text-center max-w-2xl">
                        <p className="text-2xl font-bold text-[#2D3047]">
                          Jika kata dasar berawalan r, huruf r tidak ditulis dua kali (bukan{' '}
                          <span className="line-through text-[#D84315]">berrambut</span>).
                        </p>
                      </div>

                      <Button3D
                        variant="yellow"
                        onClick={() => toggleDoubleR(doubleRIdx)}
                      >
                        <Sparkles className="w-6 h-6" />
                        <span>Putar Animasi Gabung r</span>
                      </Button3D>
                    </div>

                    <div className="lg:col-span-4 flex justify-center">
                      <div className="w-56 h-64 rounded-3xl overflow-hidden border-4 border-[#FF8A65] bg-[#FFF8E1] shadow-lg">
                        <img
                          src={currentDoubleR.image}
                          alt={currentDoubleR.result}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. MAKNA MENURUT KONTEKS */}
            {activeTab === 'makna' && (
              <div className="flex flex-col gap-6">
                <div className="text-center">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047] mb-1">
                    Makna Awalan ber- Menurut Konteks
                  </h2>
                  <p className="text-2xl font-bold text-[#2D3047]/85">
                    Ada 4 makna utama yang sering muncul dalam kalimat.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {MEANING_CATEGORIES.map((cat, idx) => (
                    <motion.div
                      key={cat.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`${cat.colorBg} border-4 ${cat.colorBorder} rounded-3xl p-6 shadow-md flex flex-col gap-3`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-10 h-10 rounded-xl ${cat.colorBadge} text-white font-display font-extrabold text-2xl flex items-center justify-center shrink-0`}
                        >
                          {idx + 1}
                        </span>
                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2D3047]">
                          {cat.title}
                        </h3>
                      </div>

                      <p className="text-xl font-bold text-[#2D3047]/85">
                        {cat.description}
                      </p>

                      <div className="flex flex-col gap-2 mt-1">
                        {cat.examples.map((ex) => (
                          <div
                            key={ex.word}
                            className="bg-white/90 rounded-2xl px-4 py-2.5 border border-black/10 flex flex-wrap items-center justify-between gap-2 text-xl"
                          >
                            <WordHighlight word={ex.word} className="text-2xl" />
                            <span className="font-bold text-[#2D3047]">
                              = {ex.explain}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Makna Tambahan */}
                <div className="bg-[#FFF3E0] border-4 border-[#FF8A65] rounded-3xl p-5">
                  <h3 className="font-display font-extrabold text-2xl text-[#2D3047] mb-3">
                    Contoh Makna Lainnya:
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {EXTRA_MEANINGS.map((em) => (
                      <div
                        key={em.word}
                        className="bg-white rounded-2xl p-4 border-2 border-[#FF8A65]/60"
                      >
                        <div className="flex items-center gap-3 mb-1">
                          <WordHighlight word={em.word} className="text-2xl" />
                          <span className="text-xl font-bold text-[#2D3047]">
                            ({em.meaning})
                          </span>
                        </div>
                        <p className="text-xl font-semibold text-[#2D3047]/85">
                          “{em.sentence}”
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. KOLEKSI 10 KARTU KATA (3D FLIP) */}
            {activeTab === 'kartu' && (
              <div className="flex flex-col gap-6">
                <div className="text-center">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047] mb-1">
                    Koleksi 10 Kartu Kata 3D
                  </h2>
                  <p className="text-2xl font-bold text-[#2D3047]/85">
                    Klik setiap kartu untuk membaliknya dan membaca maknanya!
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                  {TEN_WORD_CARDS.map((card, idx) => {
                    const isFlipped = !!flippedCards[card.word];
                    return (
                      <motion.div
                        key={card.word}
                        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(idx * 0.06, 0.5) }}
                        className="perspective-1200 h-[330px]"
                      >
                        <button
                          type="button"
                          onClick={() => handleFlipCard(card.word)}
                          aria-pressed={isFlipped}
                          className={`relative w-full h-full preserve-3d transition-transform duration-500 cursor-pointer text-left focus-visible:outline-4 focus-visible:outline-[#2D3047] rounded-3xl ${
                            isFlipped ? 'rotate-y-180' : ''
                          }`}
                        >
                          {/* Front */}
                          <div className="absolute inset-0 backface-hidden bg-white border-4 border-[#4FC3F7] rounded-3xl p-3 shadow-lg flex flex-col justify-between overflow-hidden">
                            <div className="w-full h-48 rounded-2xl overflow-hidden bg-[#FFF8E1]">
                              <img
                                src={card.image}
                                alt={card.word}
                                referrerPolicy="no-referrer"
                                className={`w-full h-full object-cover ${
                                  card.hasBakedHeader ? 'object-bottom' : 'object-center'
                                }`}
                              />
                            </div>
                            <div className="text-center pt-2">
                              <div className="text-2xl sm:text-3xl mb-1">
                                <WordHighlight word={card.word} />
                              </div>
                              <p className="text-base font-bold text-[#0277BD] inline-flex items-center gap-1">
                                <RotateCw className="w-4 h-4" />
                                <span>Klik untuk balik</span>
                              </p>
                            </div>
                          </div>

                          {/* Back */}
                          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#FFF3E0] border-4 border-[#FF8A65] rounded-3xl p-4 shadow-lg flex flex-col justify-between">
                            <div>
                              <div className="text-center pb-2 border-b-2 border-[#FF8A65]/40">
                                <WordHighlight word={card.word} className="text-2xl" />
                              </div>
                              <div className="mt-3 space-y-2">
                                <p className="text-lg font-bold text-[#2D3047]">
                                  <span className="text-[#E65100]">Awalan:</span>{' '}
                                  {card.prefix}
                                </p>
                                <p className="text-lg font-bold text-[#2D3047]">
                                  <span className="text-[#2E7D32]">Kata dasar:</span>{' '}
                                  {card.root}
                                </p>
                                <p className="text-lg font-bold text-[#2D3047]">
                                  <span className="text-[#0277BD]">Makna:</span>{' '}
                                  {card.meaning}
                                </p>
                                <p className="text-base font-bold bg-white rounded-xl p-2 border border-[#FF8A65]/40 text-[#2D3047]">
                                  “{card.sentence}”
                                </p>
                              </div>
                            </div>
                            <p className="text-center text-sm font-extrabold text-[#D84315]">
                              Klik lagi untuk kembali
                            </p>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. AYO MEMBACA */}
            {activeTab === 'membaca' && (
              <div className="flex flex-col gap-6">
                <div className="text-center">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047] mb-1">
                    Ayo Membaca: Kegiatan Pagi di Sekolah
                  </h2>
                  <p className="text-2xl font-bold text-[#2D3047]/85">
                    Klik kata berawalan <span className="text-[#E65100]">ber-</span> di
                    bacaan untuk memunculkan gelembung maknanya!
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Reading Box */}
                  <div className="lg:col-span-8 bg-white border-4 border-[#81C784] rounded-3xl p-6 shadow-md space-y-3 text-2xl leading-relaxed font-bold text-[#2D3047]">
                    {READING_PARAGRAPHS.map((sentence, sIdx) => (
                      <p key={sIdx} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        {sentence.split(' ').map((rawToken, tIdx) => {
                          const clean = rawToken.replace(/[.,!?]/g, '').toLowerCase();
                          const punct = rawToken.slice(clean.length);
                          const info = READING_WORD_MEANINGS[clean];
                          if (info) {
                            const isSelected = selectedWordKey === clean;
                            return (
                              <button
                                key={`${sIdx}-${tIdx}`}
                                type="button"
                                onClick={() => {
                                  playClickSound(soundEnabled);
                                  setSelectedWordKey(clean);
                                }}
                                className={`inline-flex items-baseline rounded-xl px-1.5 py-0.5 cursor-pointer transition-transform hover:scale-105 border-2 ${
                                  isSelected
                                    ? 'border-[#D84315] bg-[#FFD54F]/60 shadow'
                                    : 'border-transparent hover:border-[#FF8A65]'
                                }`}
                              >
                                <WordHighlight word={rawToken.slice(0, clean.length)} />
                                {punct && <span>{punct}</span>}
                              </button>
                            );
                          }
                          return <span key={`${sIdx}-${tIdx}`}>{rawToken}</span>;
                        })}
                      </p>
                    ))}
                  </div>

                  {/* Meaning Bubble Inspector */}
                  <div className="lg:col-span-4 bg-[#E1F5FE] border-4 border-[#4FC3F7] rounded-3xl p-6 shadow-md">
                    <h3 className="font-display font-extrabold text-2xl text-[#2D3047] mb-3">
                      Gelembung Makna Kata
                    </h3>
                    {selectedWordKey && READING_WORD_MEANINGS[selectedWordKey] ? (
                      <motion.div
                        key={selectedWordKey}
                        initial={prefersReduced ? false : { scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-2xl p-5 border-2 border-[#4FC3F7] space-y-3"
                      >
                        <div className="text-3xl">
                          <WordHighlight word={READING_WORD_MEANINGS[selectedWordKey].word} />
                        </div>
                        <p className="text-xl font-bold text-[#2D3047]">
                          <span className="text-[#E65100]">Awalan:</span>{' '}
                          {READING_WORD_MEANINGS[selectedWordKey].prefix}
                        </p>
                        <p className="text-xl font-bold text-[#2D3047]">
                          <span className="text-[#2E7D32]">Kata dasar:</span>{' '}
                          {READING_WORD_MEANINGS[selectedWordKey].root}
                        </p>
                        <p className="text-xl font-extrabold text-[#0277BD]">
                          Makna: {READING_WORD_MEANINGS[selectedWordKey].meaning}
                        </p>
                      </motion.div>
                    ) : (
                      <p className="text-xl font-bold text-[#2D3047]/80">
                        Ketuk salah satu kata yang disorot untuk melihat artinya.
                      </p>
                    )}
                  </div>
                </div>

                {/* 3 Comprehension Questions */}
                <div className="bg-[#FFF3E0] border-4 border-[#FF8A65] rounded-3xl p-6">
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2D3047] mb-4">
                    3 Pertanyaan Pemahaman Bacaan
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {READING_QUESTIONS.map((rq) => {
                      const answeredIdx = readingAnswers[rq.id];
                      const isDone = answeredIdx === rq.correctIndex;
                      const isShaking = readingShake === rq.id;

                      return (
                        <motion.div
                          key={rq.id}
                          animate={
                            isShaking && !prefersReduced
                              ? { x: [-8, 8, -6, 6, 0] }
                              : undefined
                          }
                          transition={{ duration: 0.4 }}
                          className="bg-white border-2 border-[#FFD54F] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow"
                        >
                          <p className="text-xl font-extrabold text-[#2D3047]">
                            {rq.id}. {rq.question}
                          </p>
                          <div className="flex flex-col gap-2">
                            {rq.options.map((opt, oIdx) => {
                              const pickedCorrect = isDone && oIdx === rq.correctIndex;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  disabled={isDone}
                                  onClick={() =>
                                    handleReadingChoice(
                                      rq.id,
                                      oIdx,
                                      rq.correctIndex,
                                      rq.explanation
                                    )
                                  }
                                  className={`min-h-[54px] px-4 py-2 rounded-xl border-2 font-bold text-xl text-left flex items-center justify-between cursor-pointer transition-transform hover:scale-[1.02] ${
                                    pickedCorrect
                                      ? 'bg-[#81C784] border-[#2E7D32] text-[#2D3047]'
                                      : 'bg-[#FFF8E1] border-[#D4C494] text-[#2D3047] hover:bg-[#E1F5FE]'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {pickedCorrect && (
                                    <CheckCircle2 className="w-6 h-6 text-[#1B5E20] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 6. CATATAN BU RANI */}
            {activeTab === 'catatan' && (
              <div className="flex flex-col gap-6">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047] mb-2">
                    Catatan Penting Bu Rani
                  </h2>
                  <p className="text-2xl font-bold text-[#2D3047]/90">
                    Tidak semua kata yang diawali huruf{' '}
                    <span className="text-[#E65100] font-extrabold">b-e-r</span> memakai
                    awalan ber-. Kata di bawah ini adalah{' '}
                    <span className="text-[#2E7D32] font-extrabold">kata dasar</span>!
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TRAP_WORDS.map((tw, idx) => {
                    const tested = trapTested[tw.word];
                    const rest = tw.word.slice(3);
                    return (
                      <motion.div
                        key={tw.word}
                        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.12 }}
                        className="bg-white border-4 border-[#FF8A65] rounded-3xl p-6 shadow-md flex flex-col items-center text-center gap-4"
                      >
                        <div className="text-4xl font-display font-extrabold text-[#2D3047]">
                          {tw.word}
                        </div>

                        <div className="flex items-center gap-2 text-2xl font-extrabold">
                          <span className="px-3 py-1 rounded-xl bg-[#FFF3E0] border-2 border-[#FF8A65] text-[#E65100]">
                            ber-
                          </span>
                          <span>+</span>
                          <motion.span
                            animate={
                              tested && !prefersReduced
                                ? { rotate: [-4, 4, -4, 0] }
                                : undefined
                            }
                            transition={{ duration: 0.5 }}
                            className="px-3 py-1 rounded-xl bg-slate-100 border-2 border-slate-300 text-slate-600 line-through"
                          >
                            {rest}?
                          </motion.span>
                        </div>

                        <div className="bg-[#FFF8E1] border-2 border-[#FFD54F] rounded-2xl p-4 flex items-start gap-2 text-left">
                          <AlertCircle className="w-6 h-6 text-[#D84315] shrink-0 mt-1" />
                          <p className="text-xl font-bold text-[#2D3047]">{tw.reason}</p>
                        </div>

                        <Button3D
                          variant="sky"
                          onClick={() => {
                            playClickSound(soundEnabled);
                            setTrapTested((prev) => ({ ...prev, [tw.word]: !prev[tw.word] }));
                          }}
                        >
                          <span>Uji Kata “{tw.word}”</span>
                        </Button3D>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Guide Bubble + Tips Pintas Bu Rani */}
        <div className="flex flex-col gap-3">
          <GuideBubble
            character="buRani"
            mood={guideMood}
            message={guideMsg}
            action={
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.06, rotate: -4 }}
                whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setShowQuickTip((prev) => !prev);
                }}
                aria-expanded={showQuickTip}
                aria-label="Buka Tips Pintas Bu Rani"
                className={`flex flex-col items-center justify-center gap-1 px-4 py-2.5 rounded-2xl border-3 font-display font-extrabold cursor-pointer transition-colors shadow-[0_4px_0_#D99B00] ${
                  showQuickTip
                    ? 'bg-[#FFE082] border-[#E65100] text-[#E65100]'
                    : 'bg-[#FFD54F] border-[#D99B00] text-[#2D3047] hover:bg-[#FFE082]'
                }`}
              >
                <Lightbulb
                  className={`w-8 h-8 ${
                    showQuickTip
                      ? 'text-[#E65100] fill-[#FFE082]'
                      : 'text-[#E65100] fill-[#FFF8E1]'
                  }`}
                />
                <span className="text-sm sm:text-base leading-none">Tips</span>
              </motion.button>
            }
          />

          <AnimatePresence initial={false}>
            {showQuickTip && (
              <motion.div
                key="tips-pintas-card"
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0, y: -8, scale: 0.98 }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, height: 'auto', y: 0, scale: 1 }
                }
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0, y: -8, scale: 0.98 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="bg-[#FFFDE7] border-4 border-[#FFD54F] rounded-3xl px-6 py-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFD54F] border-2 border-[#D99B00] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                      <Lightbulb className="w-7 h-7 text-[#E65100] fill-[#FFF8E1]" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="inline-block px-3 py-0.5 rounded-lg bg-[#FFE082] border border-[#D99B00] font-display font-extrabold text-lg text-[#E65100]">
                          Tips Pintas
                        </span>
                      </div>
                      <p className="text-xl sm:text-2xl font-bold text-[#2D3047] leading-snug">
                        Awalan <span className="text-[#E65100] font-extrabold">ber-</span> akan berubah menjadi{' '}
                        <span className="text-[#E65100] font-extrabold">be-</span> jika bertemu kata dasar yang berawalan huruf{' '}
                        <span className="text-[#2E7D32] font-extrabold">r</span>.
                      </p>
                      <div className="inline-flex flex-wrap items-center gap-2 bg-white border-2 border-[#FFD54F] rounded-2xl px-4 py-2 text-xl sm:text-2xl font-display font-extrabold text-[#2D3047] shadow-sm">
                        <span className="text-[#E65100]">ber-</span>
                        <span>+</span>
                        <span className="text-[#2E7D32]">renang</span>
                        <span>=</span>
                        <WordHighlight word="berenang" />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setShowQuickTip(false);
                    }}
                    aria-label="Tutup Tips Pintas"
                    className="self-end sm:self-start w-10 h-10 rounded-xl bg-white border-2 border-[#CFD8DC] hover:bg-[#FFF3E0] hover:border-[#FF8A65] flex items-center justify-center text-[#2D3047] cursor-pointer transition-colors shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
