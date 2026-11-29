import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, SkipForward } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { STORY_PANELS } from '../data/curriculum';
import { Button3D } from '../components/Button3D';
import { CharacterImage } from '../components/CharacterImage';
import { WordHighlight } from '../components/WordHighlight';

interface StoryPageProps {
  onComplete: () => void;
}

export function StoryPage({ onComplete }: StoryPageProps) {
  const [panelIdx, setPanelIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const panel = STORY_PANELS[panelIdx];

  const handleNext = () => {
    if (panelIdx < STORY_PANELS.length - 1) {
      setPanelIdx((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
      {/* Comic Panel Progress */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-3xl px-6 py-4 shadow-md">
        <div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047]">
            Cerita Pembuka: Peti Kata Ajaib
          </h1>
          <p className="text-xl font-bold text-[#2D3047]/80">
            Panel {panelIdx + 1} dari {STORY_PANELS.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {STORY_PANELS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPanelIdx(idx)}
              aria-label={`Panel ${idx + 1}`}
              className={`min-w-[48px] h-12 rounded-xl font-display font-bold text-xl border-2 cursor-pointer transition-transform hover:scale-105 ${
                idx === panelIdx
                  ? 'bg-[#FF8A65] border-[#D84315] text-[#2D3047] shadow-[0_3px_0_#D84315]'
                  : idx < panelIdx
                    ? 'bg-[#81C784] border-[#2E7D32] text-[#2D3047]'
                    : 'bg-white border-[#D4C494] text-[#2D3047]'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Comic Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={panel.id}
          initial={prefersReduced ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, x: -40 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="relative rounded-[2rem] border-4 border-[#2D3047] shadow-2xl overflow-hidden bg-[#FFF8E1]"
        >
          {/* Scene Backdrop */}
          <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden">
            <img
              src={panel.bgImage}
              alt={panel.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D3047]/65 via-transparent to-[#2D3047]/20" />

            {/* Panel Title Tag */}
            <div className="absolute top-4 left-4 bg-[#FFD54F] border-2 border-[#2D3047] rounded-2xl px-5 py-2 shadow-md">
              <span className="font-display font-extrabold text-2xl text-[#2D3047]">
                Panel {panel.id}: {panel.title}
              </span>
            </div>

            {/* Characters & Props inside Comic Panel */}
            <div className="absolute inset-x-0 bottom-0 px-6 pb-3 flex items-end justify-around gap-4">
              <div className="w-36 h-44 sm:w-44 sm:h-52 rounded-3xl bg-[#FFF8E1]/90 border-4 border-white shadow-xl flex items-end justify-center overflow-hidden p-1">
                <CharacterImage
                  src={panel.poseImage}
                  alt={panel.speakerName}
                  className="w-full h-full"
                />
              </div>

              {panel.words && (
                <div className="hidden md:flex flex-col gap-3 bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-3xl p-4 shadow-xl">
                  <p className="font-display font-bold text-xl text-[#2D3047] text-center">
                    Kartu di Peti Kata:
                  </p>
                  <div className="flex items-center gap-3">
                    {panel.words.map((w) => (
                      <div
                        key={w}
                        className="bg-white border-2 border-[#4FC3F7] rounded-2xl px-4 py-2 text-2xl shadow"
                      >
                        <WordHighlight word={w} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {panel.secondaryImage && (
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-36 h-44 sm:w-44 sm:h-52 rounded-3xl bg-[#FFF8E1]/90 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden p-2"
                >
                  {panel.secondaryImage === ASSETS.props.petiKata ? (
                    <img
                      src={panel.secondaryImage}
                      alt="Peti Kata Ajaib"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <CharacterImage
                      src={panel.secondaryImage}
                      alt="Karakter sekolah"
                      className="w-full h-full"
                    />
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {/* Mobile word cards row if panel 2 */}
          {panel.words && (
            <div className="flex md:hidden flex-wrap items-center justify-center gap-2 bg-[#FFF3E0] px-4 py-3 border-b-2 border-[#FFD54F]">
              {panel.words.map((w) => (
                <span
                  key={w}
                  className="bg-white border-2 border-[#4FC3F7] rounded-xl px-3 py-1 text-xl"
                >
                  <WordHighlight word={w} />
                </span>
              ))}
            </div>
          )}

          {/* Comic Speech Caption */}
          <div className="bg-[#FFF8E1] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <span className="inline-block px-4 py-1 rounded-xl bg-[#4FC3F7] text-[#2D3047] font-display font-extrabold text-xl mb-2">
                {panel.speakerName} berkata:
              </span>
              <p className="font-body font-extrabold text-2xl sm:text-3xl text-[#2D3047] leading-snug">
                “{panel.caption}”
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Button3D variant="cream" onClick={onComplete}>
                <SkipForward className="w-6 h-6 stroke-[2.5]" />
                <span>LEWATI</span>
              </Button3D>
              <Button3D variant="yellow" onClick={handleNext}>
                <span>
                  {panelIdx < STORY_PANELS.length - 1 ? 'LANJUTKAN' : 'KE PETA SEKOLAH'}
                </span>
                <ArrowRight className="w-7 h-7 stroke-[2.5]" />
              </Button3D>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
