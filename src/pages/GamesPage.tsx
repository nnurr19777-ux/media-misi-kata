import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Magnet,
  Puzzle,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import {
  DETECTIVE_PARAGRAPHS,
  DetectiveToken,
  MATCH_PAIRS,
  SENTENCE_GAME_ITEMS,
} from '../data/curriculum';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Button3D } from '../components/Button3D';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { GuideBubble, GuideMood } from '../components/GuideBubble';
import { StarResultCard } from '../components/StarResultCard';
import { WordHighlight } from '../components/WordHighlight';
import {
  playCelebrateSound,
  playClickSound,
  playCorrectSound,
  playWrongSound,
} from '../utils/sound';

interface GamesPageProps {
  soundEnabled: boolean;
  onHome: () => void;
}

type ActiveGame = 'menu' | 'match' | 'detective' | 'sentence';

const PRAISES = ['Hebat!', 'Keren!', 'Mantap!'];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function GamesPage({ soundEnabled, onHome }: GamesPageProps) {
  const prefersReduced = useReducedMotion();
  const [activeGame, setActiveGame] = useState<ActiveGame>('menu');
  const [confettiPraise, setConfettiPraise] = useState<string | null>(null);

  const triggerPraise = () => {
    const pick = PRAISES[Math.floor(Math.random() * PRAISES.length)];
    setConfettiPraise(pick);
    window.setTimeout(() => setConfettiPraise(null), 1300);
  };

  return (
    <div className="relative min-h-[calc(100vh-88px)] w-full">
      <div
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none z-0"
        style={{ backgroundImage: `url(${ASSETS.bg.lapangan})` }}
      />

      <ConfettiBurst show={!!confettiPraise} praise={confettiPraise ?? 'Hebat!'} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {activeGame === 'menu' && (
          <GameMenu
            onSelect={(g) => {
              playClickSound(soundEnabled);
              setActiveGame(g);
            }}
          />
        )}

        {activeGame === 'match' && (
          <MatchGame
            soundEnabled={soundEnabled}
            prefersReduced={!!prefersReduced}
            onPraise={triggerPraise}
            onBack={() => setActiveGame('menu')}
            onHome={onHome}
          />
        )}

        {activeGame === 'detective' && (
          <DetectiveGame
            soundEnabled={soundEnabled}
            prefersReduced={!!prefersReduced}
            onPraise={triggerPraise}
            onBack={() => setActiveGame('menu')}
            onHome={onHome}
          />
        )}

        {activeGame === 'sentence' && (
          <SentenceGame
            soundEnabled={soundEnabled}
            prefersReduced={!!prefersReduced}
            onPraise={triggerPraise}
            onBack={() => setActiveGame('menu')}
            onHome={onHome}
          />
        )}
      </div>
    </div>
  );
}

/* =========================================================
   MENU PILIHAN PERMAINAN
========================================================= */
function GameMenu({ onSelect }: { onSelect: (game: ActiveGame) => void }) {
  const prefersReduced = useReducedMotion();

  const cards = [
    {
      id: 'match' as const,
      title: '1. Pasangkan Kata',
      desc: 'Seret atau klik dua kali kata dasar agar menempel dengan kata berawalan ber-!',
      bg: 'bg-[#E1F5FE]',
      border: 'border-[#4FC3F7]',
      btnVariant: 'sky' as const,
      icon: Magnet,
      previewImage: ASSETS.kartu.bermain,
    },
    {
      id: 'detective' as const,
      title: '2. Detektif Kata',
      desc: 'Gunakan kaca pembesar untuk menemukan kata berawalan ber- dan hindari kata jebakan!',
      bg: 'bg-[#F3E5F5]',
      border: 'border-[#B39DDB]',
      btnVariant: 'purple' as const,
      icon: Search,
      previewImage: ASSETS.kartu.berkebun,
    },
    {
      id: 'sentence' as const,
      title: '3. Susun & Lengkapi',
      desc: 'Lengkapi kalimat bergambar dan susun kartu kata menjadi kalimat yang benar!',
      bg: 'bg-[#FFF3E0]',
      border: 'border-[#FF8A65]',
      btnVariant: 'orange' as const,
      icon: Puzzle,
      previewImage: ASSETS.kartu.bernyanyi,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#FFF8E1]/95 border-4 border-[#81C784] rounded-3xl px-6 py-5 shadow-lg">
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2D3047]">
          Lapangan Sekolah: Zona Permainan
        </h1>
        <p className="text-xl sm:text-2xl font-bold text-[#2D3047]/85">
          Pilih salah satu dari 3 permainan seru untuk melatih kemampuanmu!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12 }}
              className={`${c.bg} border-4 ${c.border} rounded-[2rem] p-6 shadow-xl flex flex-col justify-between gap-5`}
            >
              <div>
                <div className="w-full h-44 rounded-2xl overflow-hidden border-2 border-white shadow mb-4 bg-white">
                  <img
                    src={c.previewImage}
                    alt={c.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-11 h-11 rounded-2xl bg-white border-2 border-[#2D3047]/20 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#2D3047]" />
                  </span>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2D3047]">
                    {c.title}
                  </h2>
                </div>
                <p className="text-xl font-bold text-[#2D3047]/85 leading-snug">
                  {c.desc}
                </p>
              </div>

              <Button3D
                variant={c.btnVariant}
                onClick={() => onSelect(c.id)}
                className="w-full"
              >
                <span>Mainkan</span>
              </Button3D>
            </motion.div>
          );
        })}
      </div>

      <GuideBubble
        character="bima"
        mood="explain"
        message="Ayo kumpulkan 3 bintang di setiap permainan di Lapangan!"
      />
    </div>
  );
}

/* =========================================================
   PERMAINAN 1: PASANGKAN KATA (Drag & Drop + Double/Click)
========================================================= */
function MatchGame({
  soundEnabled,
  prefersReduced,
  onPraise,
  onBack,
  onHome,
}: {
  soundEnabled: boolean;
  prefersReduced: boolean;
  onPraise: () => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const [gameKey, setGameKey] = useState(0);
  const shuffledPrefixed = useMemo(
    () => shuffleArray(MATCH_PAIRS),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [gameKey]
  );

  const [selectedRootId, setSelectedRootId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongTargetId, setWrongTargetId] = useState<string | null>(null);
  const [draggedRootId, setDraggedRootId] = useState<string | null>(null);
  const [guideMood, setGuideMood] = useState<GuideMood>('explain');
  const [guideMsg, setGuideMsg] = useState(
    'Seret kata dasar ke kata berawalan ber-, atau klik kata dasar lalu klik pasangannya!'
  );

  const isFinished = matchedIds.length === MATCH_PAIRS.length;

  const tryMatch = (rootId: string, targetId: string) => {
    if (matchedIds.includes(targetId) || matchedIds.includes(rootId)) return;

    if (rootId === targetId) {
      const nextMatched = [...matchedIds, rootId];
      setMatchedIds(nextMatched);
      setSelectedRootId(null);
      setScore((s) => s + 15);
      playCorrectSound(soundEnabled);
      onPraise();
      setGuideMood('happy');
      const matchedPair = MATCH_PAIRS.find((p) => p.id === rootId);
      setGuideMsg(
        `Cocok! "${matchedPair?.root}" + awalan "${matchedPair?.prefix}" menjadi "${matchedPair?.prefixed}"!`
      );

      if (nextMatched.length === MATCH_PAIRS.length) {
        playCelebrateSound(soundEnabled);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongTargetId(targetId);
      playWrongSound(soundEnabled);
      setGuideMood('encourage');
      setGuideMsg('Belum pas! Perhatikan kata dasarnya lalu coba pasangkan lagi ya.');
      window.setTimeout(() => setWrongTargetId(null), 500);
    }
  };

  const resetGame = () => {
    playClickSound(soundEnabled);
    setGameKey((k) => k + 1);
    setSelectedRootId(null);
    setMatchedIds([]);
    setMistakes(0);
    setScore(0);
    setGuideMood('explain');
    setGuideMsg('Ayo pasangkan lagi semua kata dasar dengan tepat!');
  };

  if (isFinished) {
    const stars: 1 | 2 | 3 = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
    return (
      <StarResultCard
        title="Selesai: Pasangkan Kata!"
        score={score}
        maxScore={MATCH_PAIRS.length * 15}
        stars={stars}
        message={
          stars === 3
            ? 'Luar biasa! Semua kata berhasil dipasangkan dengan magnet kata!'
            : 'Bagus sekali! Terus berlatih agar semakin teliti.'
        }
        onReplay={resetGame}
        onHome={onHome}
        extraAction={{ label: 'Pilih Permainan Lain', onClick: onBack }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-[#FFF8E1]/95 border-4 border-[#4FC3F7] rounded-3xl px-6 py-4 shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button3D variant="cream" onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
            <span>Menu Game</span>
          </Button3D>
          <div>
            <h1 className="font-display font-extrabold text-3xl text-[#2D3047]">
              Pasangkan Kata
            </h1>
            <p className="text-xl font-bold text-[#2D3047]/80">
              Terpasang: {matchedIds.length} / {MATCH_PAIRS.length}
            </p>
          </div>
        </div>

        <div className="bg-[#FFD54F] border-2 border-[#D99B00] rounded-2xl px-6 py-2 font-display font-extrabold text-3xl text-[#2D3047]">
          Skor: <AnimatedCounter value={score} />
        </div>
      </div>

      <div className="bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-[2rem] p-6 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Root words */}
        <div>
          <h2 className="font-display font-extrabold text-2xl text-[#2E7D32] mb-4 text-center">
            Kata Dasar (Seret atau Klik 2x)
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {MATCH_PAIRS.map((pair) => {
              const done = matchedIds.includes(pair.id);
              const selected = selectedRootId === pair.id;
              return (
                <motion.button
                  key={pair.id}
                  type="button"
                  disabled={done}
                  draggable={!done}
                  onDragStart={() => {
                    setDraggedRootId(pair.id);
                    setSelectedRootId(pair.id);
                  }}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setSelectedRootId(pair.id);
                  }}
                  onDoubleClick={() => {
                    playClickSound(soundEnabled);
                    setSelectedRootId(pair.id);
                  }}
                  whileHover={done || prefersReduced ? undefined : { scale: 1.04 }}
                  className={`min-h-[84px] px-4 py-3 rounded-2xl border-4 font-display font-extrabold text-2xl cursor-pointer transition-all flex items-center justify-center gap-2 ${
                    done
                      ? 'bg-[#E8F5E9] border-[#81C784] text-[#2E7D32]/60 opacity-60 cursor-default'
                      : selected
                        ? 'bg-[#FFD54F] border-[#D84315] text-[#2D3047] shadow-[0_5px_0_#D84315] scale-[1.03]'
                        : 'bg-white border-[#81C784] text-[#2E7D32] shadow-[0_4px_0_#81C784]'
                  }`}
                >
                  <span>{pair.root}</span>
                  {done && <CheckCircle2 className="w-6 h-6" />}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Prefixed words */}
        <div>
          <h2 className="font-display font-extrabold text-2xl text-[#E65100] mb-4 text-center">
            Kata Berawalan ber- (Tempel di Sini)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {shuffledPrefixed.map((pair) => {
              const done = matchedIds.includes(pair.id);
              const isWrong = wrongTargetId === pair.id;
              return (
                <motion.button
                  key={pair.id}
                  type="button"
                  disabled={done}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggedRootId) {
                      tryMatch(draggedRootId, pair.id);
                      setDraggedRootId(null);
                    }
                  }}
                  onClick={() => {
                    if (selectedRootId) {
                      tryMatch(selectedRootId, pair.id);
                    } else {
                      playClickSound(soundEnabled);
                      setGuideMood('explain');
                      setGuideMsg('Klik satu Kata Dasar di sebelah kiri terlebih dahulu ya!');
                    }
                  }}
                  animate={
                    done && !prefersReduced
                      ? { scale: [1, 1.08, 1] }
                      : isWrong && !prefersReduced
                        ? { x: [-8, 8, -6, 6, 0] }
                        : undefined
                  }
                  className={`min-h-[84px] px-3 py-2 rounded-2xl border-4 font-display font-extrabold text-2xl cursor-pointer transition-all flex items-center justify-start gap-3 ${
                    done
                      ? 'bg-[#FFF3E0] border-[#FF8A65] shadow-md'
                      : 'bg-white border-[#4FC3F7] hover:bg-[#E1F5FE] shadow-[0_4px_0_#4FC3F7]'
                  }`}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 border-[#FFD54F] bg-[#FFF8E1] shrink-0">
                    <img
                      src={pair.image}
                      alt={pair.prefixed}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        pair.hasBakedHeader ? 'object-bottom scale-[1.26] origin-bottom' : ''
                      }`}
                    />
                  </div>
                  {done ? (
                    <span className="inline-flex items-center gap-1.5 flex-wrap">
                      <Sparkles className="w-5 h-5 text-[#E65100] shrink-0" />
                      <WordHighlight word={pair.prefixed} />
                    </span>
                  ) : (
                    <span className="text-[#2D3047]">{pair.prefixed}</span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <GuideBubble character="buRani" mood={guideMood} message={guideMsg} />
    </div>
  );
}

/* =========================================================
   PERMAINAN 2: DETEKTIF KATA (Magnifying glass + Trap words)
========================================================= */
function DetectiveGame({
  soundEnabled,
  prefersReduced,
  onPraise,
  onBack,
  onHome,
}: {
  soundEnabled: boolean;
  prefersReduced: boolean;
  onPraise: () => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const [paraIdx, setParaIdx] = useState(0);
  const [foundWords, setFoundWords] = useState<Record<string, boolean>>({});
  const [activeToken, setActiveToken] = useState<DetectiveToken | null>(null);
  const [trapWiggle, setTrapWiggle] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const [lensPos, setLensPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const [guideMood, setGuideMood] = useState<GuideMood>('explain');
  const [guideMsg, setGuideMsg] = useState(
    'Arahkan kaca pembesar ke bacaan, ketuk kata berawalan ber-, lalu pilih maknanya!'
  );

  const paragraph = DETECTIVE_PARAGRAPHS[paraIdx];
  const validTokens = paragraph.tokens.filter((t) => t.type === 'valid');
  const solvedInParagraph = validTokens.every(
    (t) => foundWords[`${paraIdx}-${t.cleanWord}`]
  );

  const handleTokenClick = (token: DetectiveToken) => {
    if (token.type === 'normal') return;
    if (token.type === 'trap') {
      playWrongSound(soundEnabled);
      setMistakes((m) => m + 1);
      setTrapWiggle(token.cleanWord);
      setGuideMood('encourage');
      setGuideMsg(token.trapHint || 'Hati-hati, itu adalah kata dasar!');
      window.setTimeout(() => setTrapWiggle(null), 550);
      return;
    }

    const key = `${paraIdx}-${token.cleanWord}`;
    if (foundWords[key]) return;
    playClickSound(soundEnabled);
    setActiveToken(token);
    setGuideMood('explain');
    setGuideMsg(`Kamu menemukan "${token.cleanWord}"! Sekarang pilih maknanya sesuai kalimat.`);
  };

  const handleMeaningPick = (choice: string) => {
    if (!activeToken) return;
    if (choice === activeToken.correctMeaning) {
      const key = `${paraIdx}-${activeToken.cleanWord}`;
      setFoundWords((prev) => ({ ...prev, [key]: true }));
      setScore((s) => s + 20);
      setActiveToken(null);
      playCorrectSound(soundEnabled);
      onPraise();
      setGuideMood('happy');
      setGuideMsg(`Benar! "${activeToken.cleanWord}" berarti ${choice.toLowerCase()}.`);
    } else {
      setMistakes((m) => m + 1);
      playWrongSound(soundEnabled);
      setGuideMood('encourage');
      setGuideMsg('Makna itu belum sesuai konteks kalimatnya. Ayo coba pilihan lain!');
    }
  };

  const handleNextParagraph = () => {
    playClickSound(soundEnabled);
    if (paraIdx < DETECTIVE_PARAGRAPHS.length - 1) {
      setParaIdx((p) => p + 1);
      setActiveToken(null);
      setGuideMood('explain');
      setGuideMsg('Hebat! Lanjut ke kasus berikutnya dan tetap waspada kata jebakan!');
    } else {
      playCelebrateSound(soundEnabled);
      setFinished(true);
    }
  };

  const resetGame = () => {
    playClickSound(soundEnabled);
    setParaIdx(0);
    setFoundWords({});
    setActiveToken(null);
    setScore(0);
    setMistakes(0);
    setFinished(false);
    setGuideMood('explain');
    setGuideMsg('Ayo selidiki kembali semua kata berawalan ber-!');
  };

  const maxScore = DETECTIVE_PARAGRAPHS.reduce(
    (sum, p) => sum + p.tokens.filter((t) => t.type === 'valid').length * 20,
    0
  );

  if (finished) {
    const stars: 1 | 2 | 3 = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
    return (
      <StarResultCard
        title="Selesai: Detektif Kata!"
        score={score}
        maxScore={maxScore}
        stars={stars}
        message={
          stars === 3
            ? 'Hebat sekali, Detektif Cilik! Kamu tidak tertipu kata jebakan!'
            : 'Kerja bagus! Kamu semakin teliti membedakan awalan ber-.'
        }
        onReplay={resetGame}
        onHome={onHome}
        extraAction={{ label: 'Pilih Permainan Lain', onClick: onBack }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-[#FFF8E1]/95 border-4 border-[#B39DDB] rounded-3xl px-6 py-4 shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button3D variant="cream" onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
            <span>Menu Game</span>
          </Button3D>
          <div>
            <h1 className="font-display font-extrabold text-3xl text-[#2D3047]">
              Detektif Kata ({paragraph.title})
            </h1>
            <p className="text-xl font-bold text-[#2D3047]/80">
              Paragraf {paraIdx + 1} dari {DETECTIVE_PARAGRAPHS.length}
            </p>
          </div>
        </div>

        <div className="bg-[#FFD54F] border-2 border-[#D99B00] rounded-2xl px-6 py-2 font-display font-extrabold text-3xl text-[#2D3047]">
          Skor: <AnimatedCounter value={score} />
        </div>
      </div>

      {/* Detective Reading Stage with Magnifying Glass following cursor */}
      <div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setLensPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            visible: true,
          });
        }}
        onMouseLeave={() => setLensPos((p) => ({ ...p, visible: false }))}
        className="relative bg-white border-4 border-[#B39DDB] rounded-[2rem] p-6 sm:p-8 shadow-xl overflow-hidden"
      >
        {lensPos.visible && !prefersReduced && (
          <div
            aria-hidden="true"
            style={{
              transform: `translate(${lensPos.x - 28}px, ${lensPos.y - 28}px)`,
            }}
            className="hidden md:flex fixed pointer-events-none top-0 left-0 z-20"
          />
        )}
        {lensPos.visible && !prefersReduced && (
          <div
            aria-hidden="true"
            style={{ left: lensPos.x + 12, top: lensPos.y - 22 }}
            className="hidden md:flex absolute pointer-events-none z-20 w-12 h-12 rounded-full bg-[#FFD54F]/40 border-2 border-[#5E35B1] items-center justify-center shadow"
          >
            <Search className="w-6 h-6 text-[#5E35B1]" />
          </div>
        )}

        <p className="text-xl font-extrabold text-[#5E35B1] mb-4 flex items-center gap-2">
          <Search className="w-6 h-6" />
          <span>Ketuk kata berawalan ber- di bawah ini:</span>
        </p>

        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-3 text-2xl sm:text-3xl font-bold leading-relaxed text-[#2D3047]">
          {paragraph.tokens.map((token, idx) => {
            const key = `${paraIdx}-${token.cleanWord}`;
            const isFound = !!foundWords[key];
            const isSelected = activeToken?.cleanWord === token.cleanWord;
            const isWiggling = trapWiggle === token.cleanWord;

            if (token.type === 'normal') {
              return <span key={idx}>{token.text}</span>;
            }

            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => handleTokenClick(token)}
                animate={
                  isWiggling && !prefersReduced
                    ? { x: [-8, 8, -6, 6, 0] }
                    : undefined
                }
                whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                className={`px-3 py-1 rounded-2xl border-2 cursor-pointer transition-colors ${
                  isFound
                    ? 'bg-[#E8F5E9] border-[#2E7D32]'
                    : isSelected
                      ? 'bg-[#FFD54F] border-[#D84315]'
                      : isWiggling
                        ? 'bg-[#FFF3E0] border-[#FF8A65]'
                        : 'bg-[#F3E5F5]/60 border-[#B39DDB] hover:bg-[#FFD54F]/50'
                }`}
              >
                {isFound ? <WordHighlight word={token.text} /> : token.text}
              </motion.button>
            );
          })}
        </div>

        {/* Meaning Modal / Inline Panel */}
        <AnimatePresence>
          {activeToken && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 8 }}
              className="mt-6 bg-[#FFF8E1] border-4 border-[#FFD54F] rounded-3xl p-5"
            >
              <p className="font-display font-extrabold text-2xl text-[#2D3047] mb-3">
                Apa makna kata{' '}
                <span className="text-[#E65100]">“{activeToken.cleanWord}”</span> dalam
                kalimat di atas?
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeToken.meaningOptions?.map((opt) => (
                  <Button3D
                    key={opt}
                    variant="sky"
                    onClick={() => handleMeaningPick(opt)}
                    className="whitespace-normal text-xl py-3"
                  >
                    <span>{opt}</span>
                  </Button3D>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {solvedInParagraph && (
          <div className="mt-6 flex justify-end">
            <Button3D variant="green" onClick={handleNextParagraph}>
              <span>
                {paraIdx < DETECTIVE_PARAGRAPHS.length - 1
                  ? 'Lanjut Kasus Berikutnya'
                  : 'Lihat Skor Akhir'}
              </span>
            </Button3D>
          </div>
        )}
      </div>

      <GuideBubble character="buRani" mood={guideMood} message={guideMsg} />
    </div>
  );
}

/* =========================================================
   PERMAINAN 3: SUSUN DAN LENGKAPI KALIMAT
========================================================= */
function SentenceGame({
  soundEnabled,
  prefersReduced,
  onPraise,
  onBack,
  onHome,
}: {
  soundEnabled: boolean;
  prefersReduced: boolean;
  onPraise: () => void;
  onBack: () => void;
  onHome: () => void;
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [shake, setShake] = useState(false);
  const [arrangedIndices, setArrangedIndices] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [guideMood, setGuideMood] = useState<GuideMood>('explain');
  const [guideMsg, setGuideMsg] = useState(
    'Perhatikan gambar, lalu lengkapi atau susun kartu kata menjadi kalimat yang tepat!'
  );

  const item = SENTENCE_GAME_ITEMS[stepIdx];

  const handleFillOption = (opt: string) => {
    if (item.kind !== 'fill' || solvedCurrent) return;
    if (opt === item.answer) {
      setSolvedCurrent(true);
      setScore((s) => s + 20);
      playCorrectSound(soundEnabled);
      onPraise();
      setGuideMood('happy');
      setGuideMsg(`Benar! Kalimat lengkapnya: "${item.before} ${item.answer} ${item.after}"`);
    } else {
      setMistakes((m) => m + 1);
      setShake(true);
      playWrongSound(soundEnabled);
      setGuideMood('encourage');
      setGuideMsg(item.hint);
      window.setTimeout(() => setShake(false), 500);
    }
  };

  const handlePickArrangeWord = (wordIndex: number) => {
    if (item.kind !== 'arrange' || solvedCurrent) return;
    if (arrangedIndices.includes(wordIndex)) return;
    playClickSound(soundEnabled);
    const next = [...arrangedIndices, wordIndex];
    setArrangedIndices(next);

    if (next.length === item.words.length) {
      const normalize = (s: string) =>
        s.replace(/\./g, '').replace(/\s+/g, ' ').trim();
      const built = normalize(next.map((i) => item.words[i]).join(' '));
      const accepted = (item.acceptedSentences ?? [item.correctSentence]).map(
        normalize
      );
      if (accepted.includes(built)) {
        const isPrimary = built === normalize(item.correctSentence);
        setSolvedCurrent(true);
        setScore((s) => s + 20);
        playCorrectSound(soundEnabled);
        onPraise();
        setGuideMood('happy');
        setGuideMsg(
          isPrimary
            ? `Mantap! Kalimat tersusun rapi: "${item.correctSentence}".`
            : `Benar! Susunan itu juga berterima. Kalimat utama: "${item.correctSentence}".`
        );
      } else {
        setMistakes((m) => m + 1);
        setShake(true);
        playWrongSound(soundEnabled);
        setGuideMood('encourage');
        setGuideMsg(`${item.hint} Klik kartu di atas untuk menyusun ulang.`);
        window.setTimeout(() => {
          setShake(false);
          setArrangedIndices([]);
        }, 700);
      }
    }
  };

  const handleNext = () => {
    playClickSound(soundEnabled);
    if (stepIdx < SENTENCE_GAME_ITEMS.length - 1) {
      setStepIdx((i) => i + 1);
      setSolvedCurrent(false);
      setArrangedIndices([]);
      setGuideMood('explain');
      setGuideMsg('Ayo lanjut ke tantangan berikutnya!');
    } else {
      playCelebrateSound(soundEnabled);
      setFinished(true);
    }
  };

  const resetGame = () => {
    playClickSound(soundEnabled);
    setStepIdx(0);
    setScore(0);
    setMistakes(0);
    setSolvedCurrent(false);
    setArrangedIndices([]);
    setFinished(false);
    setGuideMood('explain');
    setGuideMsg('Ayo mainkan lagi permainan Susun dan Lengkapi Kalimat!');
  };

  if (finished) {
    const stars: 1 | 2 | 3 = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
    return (
      <StarResultCard
        title="Selesai: Susun & Lengkapi!"
        score={score}
        maxScore={SENTENCE_GAME_ITEMS.length * 20}
        stars={stars}
        message={
          stars === 3
            ? 'Keren sekali! Kamu ahli melengkapi dan menyusun kalimat berawalan ber-!'
            : 'Bagus! Ayo terus berlatih menyusun kalimat yang baik.'
        }
        onReplay={resetGame}
        onHome={onHome}
        extraAction={{ label: 'Pilih Permainan Lain', onClick: onBack }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-[#FFF8E1]/95 border-4 border-[#FF8A65] rounded-3xl px-6 py-4 shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button3D variant="cream" onClick={onBack}>
            <ArrowLeft className="w-6 h-6" />
            <span>Menu Game</span>
          </Button3D>
          <div>
            <h1 className="font-display font-extrabold text-3xl text-[#2D3047]">
              Susun dan Lengkapi Kalimat
            </h1>
            <p className="text-xl font-bold text-[#2D3047]/80">
              Tantangan {stepIdx + 1} dari {SENTENCE_GAME_ITEMS.length}
            </p>
          </div>
        </div>

        <div className="bg-[#FFD54F] border-2 border-[#D99B00] rounded-2xl px-6 py-2 font-display font-extrabold text-3xl text-[#2D3047]">
          Skor: <AnimatedCounter value={score} />
        </div>
      </div>

      <motion.div
        animate={shake && !prefersReduced ? { x: [-8, 8, -6, 6, 0] } : undefined}
        className="bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-[2rem] p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-60 h-72 rounded-3xl overflow-hidden border-4 border-[#4FC3F7] bg-white shadow-lg">
            <img
              src={item.image}
              alt="Ilustrasi kalimat"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          {item.kind === 'fill' ? (
            <>
              <div className="bg-white border-4 border-[#4FC3F7] rounded-3xl p-6 text-2xl sm:text-3xl font-extrabold text-[#2D3047] leading-relaxed">
                <span>{item.before} </span>
                {solvedCurrent ? (
                  <WordHighlight word={item.answer} />
                ) : (
                  <span className="inline-block min-w-[140px] border-b-4 border-dashed border-[#E65100] text-center text-[#E65100]">
                    .....
                  </span>
                )}
                <span> {item.after}</span>
              </div>

              <div className="flex flex-wrap gap-4">
                {item.options.map((opt) => (
                  <Button3D
                    key={opt}
                    variant={
                      solvedCurrent && opt === item.answer ? 'green' : 'yellow'
                    }
                    disabled={solvedCurrent}
                    onClick={() => handleFillOption(opt)}
                  >
                    <span>{opt}</span>
                  </Button3D>
                ))}
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="font-display font-extrabold text-2xl text-[#2D3047] mb-3">
                  Susun kartu kata di bawah menjadi kalimat yang benar:
                </p>

                {/* Target slots */}
                <div className="min-h-[84px] bg-white border-4 border-[#4FC3F7] rounded-3xl p-4 flex flex-wrap items-center gap-3">
                  {arrangedIndices.length === 0 ? (
                    <span className="text-xl font-bold text-[#2D3047]/50">
                      Klik kartu kata di bawah secara berurutan...
                    </span>
                  ) : (
                    arrangedIndices.map((wIdx) => (
                      <button
                        key={wIdx}
                        type="button"
                        disabled={solvedCurrent}
                        onClick={() =>
                          setArrangedIndices((prev) =>
                            prev.filter((idxVal) => idxVal !== wIdx)
                          )
                        }
                        className="px-5 py-2.5 rounded-2xl bg-[#E1F5FE] border-2 border-[#0288D1] font-display font-extrabold text-2xl text-[#2D3047] cursor-pointer"
                      >
                        <WordHighlight word={item.words[wIdx]} />
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Word bank */}
              <div className="flex flex-wrap items-center gap-3">
                {item.words.map((w, wIdx) => {
                  const used = arrangedIndices.includes(wIdx);
                  return (
                    <Button3D
                      key={`${w}-${wIdx}`}
                      variant={used ? 'cream' : 'yellow'}
                      disabled={used || solvedCurrent}
                      onClick={() => handlePickArrangeWord(wIdx)}
                    >
                      <span>{w}</span>
                    </Button3D>
                  );
                })}

                {!solvedCurrent && arrangedIndices.length > 0 && (
                  <Button3D
                    variant="purple"
                    onClick={() => setArrangedIndices([])}
                  >
                    <RotateCcw className="w-6 h-6" />
                    <span>Reset</span>
                  </Button3D>
                )}
              </div>
            </>
          )}

          {solvedCurrent && (
            <div className="flex justify-end">
              <Button3D variant="green" onClick={handleNext}>
                <span>
                  {stepIdx < SENTENCE_GAME_ITEMS.length - 1
                    ? 'Tantangan Berikutnya'
                    : 'Lihat Hasil Akhir'}
                </span>
              </Button3D>
            </div>
          )}
        </div>
      </motion.div>

      <GuideBubble character="nara" mood={guideMood} message={guideMsg} />
    </div>
  );
}
