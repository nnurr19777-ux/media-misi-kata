import { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { ASSETS } from '../data/assets';
import { EVALUATION_QUESTIONS } from '../data/curriculum';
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

interface EvaluationPageProps {
  soundEnabled: boolean;
  onHome: () => void;
}

export function EvaluationPage({ soundEnabled, onHome }: EvaluationPageProps) {
  const prefersReduced = useReducedMotion();
  const [evalRunKey, setEvalRunKey] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [isCorrectCurrent, setIsCorrectCurrent] = useState(false);
  const [selectedMC, setSelectedMC] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [finished, setFinished] = useState(false);

  // Q2 Matching state
  const [matchSelectedRoot, setMatchSelectedRoot] = useState<string | null>(null);
  const [matchedRoots, setMatchedRoots] = useState<string[]>([]);
  const [matchWrongCount, setMatchWrongCount] = useState(0);

  // Q5 Find words state
  const [foundTargetWords, setFoundTargetWords] = useState<string[]>([]);

  // Q6 Arrange words state
  const [arrangedOrder, setArrangedOrder] = useState<number[]>([]);

  const [guideMood, setGuideMood] = useState<GuideMood>('explain');
  const [guideMsg, setGuideMsg] = useState(
    'Bacalah setiap soal dengan tenang dan pilih jawaban terbaikmu!'
  );

  const question = EVALUATION_QUESTIONS[qIdx];

  const shuffledQ2Targets = useMemo(() => {
    const q2 = EVALUATION_QUESTIONS[1];
    if (q2.type !== 'match') return [];
    const arr = [...q2.pairs];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [evalRunKey]);

  const pointsPerQuestion = [15, 20, 15, 15, 20, 15]; // total = 100

  const markQuestionComplete = (correct: boolean, explanation: string) => {
    setAnswered(true);
    setIsCorrectCurrent(correct);
    if (correct) {
      setScore((s) => s + pointsPerQuestion[qIdx]);
      playCorrectSound(soundEnabled);
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 1300);
      setGuideMood('happy');
      setGuideMsg(`Hebat! ${explanation}`);
    } else {
      setShake(true);
      playWrongSound(soundEnabled);
      window.setTimeout(() => setShake(false), 500);
      setGuideMood('encourage');
      setGuideMsg(`Penjelasan Bu Rani: ${explanation}`);
    }
  };

  const handleMCClick = (opt: string) => {
    if (answered || question.type !== 'mc') return;
    setSelectedMC(opt);
    markQuestionComplete(opt === question.correctAnswer, question.explanation);
  };

  const handleQ2TargetClick = (targetPrefixed: string) => {
    if (answered || question.type !== 'match' || !matchSelectedRoot) return;
    const expected = question.pairs.find((p) => p.root === matchSelectedRoot);
    if (expected && expected.prefixed === targetPrefixed) {
      const nextMatched = [...matchedRoots, matchSelectedRoot];
      setMatchedRoots(nextMatched);
      setMatchSelectedRoot(null);
      playCorrectSound(soundEnabled);
      if (nextMatched.length === question.pairs.length) {
        const earned = matchWrongCount <= 1;
        markQuestionComplete(earned, question.explanation);
      }
    } else {
      setMatchWrongCount((w) => w + 1);
      setShake(true);
      playWrongSound(soundEnabled);
      setGuideMood('encourage');
      setGuideMsg('Pasangan belum tepat, coba cek lagi kata dasarnya!');
      window.setTimeout(() => setShake(false), 500);
    }
  };

  const handleQ5WordClick = (rawToken: string) => {
    if (answered || question.type !== 'find') return;
    const clean = rawToken.replace(/[.,!?]/g, '').toLowerCase();
    if (question.trapWords.includes(clean)) {
      setShake(true);
      playWrongSound(soundEnabled);
      setGuideMood('encourage');
      setGuideMsg(
        `Hati-hati! "${clean}" adalah kata dasar, bukan kata berawalan ber-.`
      );
      window.setTimeout(() => setShake(false), 500);
      return;
    }

    if (question.targetWords.includes(clean) && !foundTargetWords.includes(clean)) {
      const next = [...foundTargetWords, clean];
      setFoundTargetWords(next);
      playCorrectSound(soundEnabled);
      if (next.length === question.targetWords.length) {
        markQuestionComplete(true, question.explanation);
      }
    } else {
      playClickSound(soundEnabled);
    }
  };

  const handleQ6WordPick = (idx: number) => {
    if (answered || question.type !== 'arrange') return;
    if (arrangedOrder.includes(idx)) return;
    playClickSound(soundEnabled);
    const next = [...arrangedOrder, idx];
    setArrangedOrder(next);

    if (next.length === question.words.length) {
      const normalize = (s: string) =>
        s.replace(/\./g, '').replace(/\s+/g, ' ').trim();
      const built = normalize(next.map((i) => question.words[i]).join(' '));
      const accepted = (
        question.acceptedSentences ?? [question.correctSentence]
      ).map(normalize);
      if (accepted.includes(built)) {
        const isPrimary = built === normalize(question.correctSentence);
        markQuestionComplete(
          true,
          isPrimary
            ? question.explanation
            : `Susunan itu juga berterima! Kalimat utamanya: "${question.correctSentence}"`
        );
      } else {
        setShake(true);
        playWrongSound(soundEnabled);
        setGuideMood('encourage');
        setGuideMsg('Susunan kalimatnya belum tepat. Coba atur ulang kartunya!');
        window.setTimeout(() => {
          setShake(false);
          setArrangedOrder([]);
        }, 700);
      }
    }
  };

  const handleNextQuestion = () => {
    playClickSound(soundEnabled);
    if (qIdx < EVALUATION_QUESTIONS.length - 1) {
      setQIdx((i) => i + 1);
      setAnswered(false);
      setIsCorrectCurrent(false);
      setSelectedMC(null);
      setMatchSelectedRoot(null);
      setMatchedRoots([]);
      setMatchWrongCount(0);
      setFoundTargetWords([]);
      setArrangedOrder([]);
      setGuideMood('explain');
      setGuideMsg('Lanjutkan ke soal berikutnya dengan penuh semangat!');
    } else {
      playCelebrateSound(soundEnabled);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    playClickSound(soundEnabled);
    setEvalRunKey((k) => k + 1);
    setQIdx(0);
    setScore(0);
    setAnswered(false);
    setIsCorrectCurrent(false);
    setSelectedMC(null);
    setMatchSelectedRoot(null);
    setMatchedRoots([]);
    setMatchWrongCount(0);
    setFoundTargetWords([]);
    setArrangedOrder([]);
    setFinished(false);
    setGuideMood('explain');
    setGuideMsg('Ayo kerjakan kembali Evaluasi Akhir dengan teliti!');
  };

  if (finished) {
    const stars: 1 | 2 | 3 = score >= 85 ? 3 : score >= 60 ? 2 : 1;
    const message =
      score >= 85
        ? 'Luar biasa! Kamu sudah menguasai rahasia awalan ber- dengan sangat baik!'
        : score >= 60
          ? 'Bagus sekali! Sedikit latihan lagi, kamu pasti mendapat nilai sempurna!'
          : 'Tetap semangat! Ayo baca lagi materi di Ruang Kelas lalu ulangi evaluasi ini.';

    return (
      <div className="relative min-h-[calc(100vh-88px)] w-full py-8 px-4">
        <div
          className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none z-0"
          style={{ backgroundImage: `url(${ASSETS.bg.aula})` }}
        />
        <div className="relative z-10">
          <StarResultCard
            title="Hasil Evaluasi Akhir"
            score={score}
            maxScore={100}
            stars={stars}
            message={message}
            onReplay={handleRestart}
            onHome={onHome}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-88px)] w-full">
      <div
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none z-0"
        style={{ backgroundImage: `url(${ASSETS.bg.aula})` }}
      />

      <ConfettiBurst show={showConfetti} praise="Mantap!" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
        {/* Header + Stepping Stone Trail Progress Bar */}
        <div className="bg-[#FFF8E1]/95 border-4 border-[#FF8A65] rounded-3xl p-5 shadow-lg flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D3047]">
                Aula Sekolah: Evaluasi Akhir
              </h1>
              <p className="text-xl font-bold text-[#2D3047]/80">
                Soal {qIdx + 1} dari {EVALUATION_QUESTIONS.length}
              </p>
            </div>
            <div className="bg-[#FFD54F] border-2 border-[#D99B00] rounded-2xl px-6 py-2 font-display font-extrabold text-3xl text-[#2D3047]">
              Skor: <AnimatedCounter value={score} />
            </div>
          </div>

          {/* Jalan Setapak Progress Bar */}
          <div
            aria-label="Kemajuan evaluasi"
            className="relative flex items-center justify-between px-3 py-2 bg-[#E8F5E9] border-2 border-[#81C784] rounded-2xl"
          >
            <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-2 border-b-4 border-dashed border-[#81C784]" />
            {EVALUATION_QUESTIONS.map((q, idx) => {
              const isCurrent = idx === qIdx;
              const isPast = idx < qIdx;
              return (
                <div
                  key={q.id}
                  className={`relative z-10 w-12 h-12 rounded-full border-4 flex items-center justify-center font-display font-extrabold text-xl transition-transform ${
                    isCurrent
                      ? 'bg-[#FFD54F] border-[#D84315] text-[#2D3047] scale-110 shadow-md'
                      : isPast
                        ? 'bg-[#81C784] border-[#2E7D32] text-[#2D3047]'
                        : 'bg-white border-[#CFD8DC] text-[#2D3047]/60'
                  }`}
                >
                  {isPast ? <CheckCircle2 className="w-6 h-6" /> : idx + 1}
                </div>
              );
            })}
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={prefersReduced ? false : { opacity: 0, x: 30 }}
            animate={
              shake && !prefersReduced
                ? { opacity: 1, x: [-8, 8, -6, 6, 0] }
                : { opacity: 1, x: 0 }
            }
            exit={prefersReduced ? undefined : { opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="bg-[#FFF8E1]/95 border-4 border-[#FFD54F] rounded-[2rem] p-6 sm:p-8 shadow-xl flex flex-col gap-6"
          >
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2D3047]">
              {question.id}. {question.prompt}
            </h2>

            {/* TYPE 1: Multiple Choice */}
            {question.type === 'mc' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {question.image && (
                  <div className="lg:col-span-4 flex justify-center">
                    <div className="w-56 h-64 rounded-3xl overflow-hidden border-4 border-[#4FC3F7] bg-white shadow-md">
                      <img
                        src={question.image}
                        alt="Ilustrasi soal"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-bottom"
                      />
                    </div>
                  </div>
                )}

                <div
                  className={`${
                    question.image ? 'lg:col-span-8' : 'lg:col-span-12'
                  } grid grid-cols-1 sm:grid-cols-2 gap-4`}
                >
                  {question.options.map((opt, oIdx) => {
                    const isPicked = selectedMC === opt;
                    const isRightOpt = opt === question.correctAnswer;
                    let variant: 'cream' | 'green' | 'orange' | 'yellow' = 'cream';
                    if (answered) {
                      if (isRightOpt) variant = 'green';
                      else if (isPicked) variant = 'orange';
                    }
                    return (
                      <Button3D
                        key={opt}
                        variant={variant}
                        disabled={answered}
                        onClick={() => handleMCClick(opt)}
                        className="justify-start whitespace-normal text-left px-6"
                      >
                        <span className="w-9 h-9 rounded-xl bg-[#FFD54F] border border-[#D99B00] flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>{opt}</span>
                      </Button3D>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TYPE 2: Match */}
            {question.type === 'match' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <p className="font-display font-bold text-xl text-[#2E7D32] text-center">
                    1. Klik Kata Dasar
                  </p>
                  {question.pairs.map((p) => {
                    const done = matchedRoots.includes(p.root);
                    const selected = matchSelectedRoot === p.root;
                    return (
                      <button
                        key={p.root}
                        type="button"
                        disabled={done || answered}
                        onClick={() => {
                          playClickSound(soundEnabled);
                          setMatchSelectedRoot(p.root);
                        }}
                        className={`w-full min-h-[64px] rounded-2xl border-4 font-display font-extrabold text-2xl cursor-pointer transition-all ${
                          done
                            ? 'bg-[#E8F5E9] border-[#81C784] text-[#2E7D32]/60'
                            : selected
                              ? 'bg-[#FFD54F] border-[#D84315] text-[#2D3047]'
                              : 'bg-white border-[#81C784] text-[#2E7D32] hover:bg-[#E8F5E9]'
                        }`}
                      >
                        {p.root}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3">
                  <p className="font-display font-bold text-xl text-[#E65100] text-center">
                    2. Klik Kata Berawalan ber-
                  </p>
                  {shuffledQ2Targets.map((p) => {
                    const done = matchedRoots.includes(p.root);
                    return (
                      <button
                        key={p.prefixed}
                        type="button"
                        disabled={done || answered}
                        onClick={() => handleQ2TargetClick(p.prefixed)}
                        className={`w-full min-h-[64px] rounded-2xl border-4 font-display font-extrabold text-2xl cursor-pointer transition-all ${
                          done
                            ? 'bg-[#FFF3E0] border-[#FF8A65]'
                            : 'bg-white border-[#4FC3F7] hover:bg-[#E1F5FE] text-[#2D3047]'
                        }`}
                      >
                        {done ? <WordHighlight word={p.prefixed} /> : p.prefixed}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TYPE 5: Find words */}
            {question.type === 'find' && (
              <div className="space-y-4">
                <p className="text-xl font-extrabold text-[#0277BD]">
                  Ditemukan: {foundTargetWords.length} / {question.targetWords.length}
                </p>
                <div className="bg-white border-4 border-[#4FC3F7] rounded-3xl p-6 flex flex-wrap gap-x-3 gap-y-3 text-2xl sm:text-3xl font-bold">
                  {question.sentence.split(' ').map((tok, tIdx) => {
                    const clean = tok.replace(/[.,!?]/g, '').toLowerCase();
                    const isFound = foundTargetWords.includes(clean);
                    return (
                      <button
                        key={tIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleQ5WordClick(tok)}
                        className={`px-3 py-1 rounded-xl border-2 cursor-pointer transition-transform hover:scale-105 ${
                          isFound
                            ? 'bg-[#E8F5E9] border-[#2E7D32]'
                            : 'bg-[#FFF8E1] border-[#D4C494] hover:bg-[#FFD54F]/50'
                        }`}
                      >
                        {isFound ? <WordHighlight word={tok} /> : tok}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TYPE 6: Arrange sentence */}
            {question.type === 'arrange' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-56 h-64 rounded-3xl overflow-hidden border-4 border-[#4FC3F7] bg-white shadow-md">
                    <img
                      src={question.image}
                      alt="Ayah bekerja di kantor"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-5">
                  <div className="min-h-[84px] bg-white border-4 border-[#4FC3F7] rounded-3xl p-4 flex flex-wrap items-center gap-3">
                    {arrangedOrder.length === 0 ? (
                      <span className="text-xl font-bold text-[#2D3047]/50">
                        Klik kartu kata di bawah secara berurutan...
                      </span>
                    ) : (
                      arrangedOrder.map((wIdx) => (
                        <button
                          key={wIdx}
                          type="button"
                          disabled={answered}
                          onClick={() =>
                            setArrangedOrder((prev) =>
                              prev.filter((val) => val !== wIdx)
                            )
                          }
                          className="px-5 py-2 rounded-2xl bg-[#E1F5FE] border-2 border-[#0288D1] font-display font-extrabold text-2xl text-[#2D3047] cursor-pointer"
                        >
                          <WordHighlight word={question.words[wIdx]} />
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {question.words.map((w, wIdx) => {
                      const used = arrangedOrder.includes(wIdx);
                      return (
                        <Button3D
                          key={`${w}-${wIdx}`}
                          variant={used ? 'cream' : 'yellow'}
                          disabled={used || answered}
                          onClick={() => handleQ6WordPick(wIdx)}
                        >
                          <span>{w}</span>
                        </Button3D>
                      );
                    })}
                    {!answered && arrangedOrder.length > 0 && (
                      <Button3D
                        variant="purple"
                        onClick={() => setArrangedOrder([])}
                      >
                        <RotateCcw className="w-6 h-6" />
                        <span>Reset</span>
                      </Button3D>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Explanation & Next Button after answering */}
            {answered && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-3xl p-5 border-4 flex flex-col sm:flex-row items-center justify-between gap-4 ${
                  isCorrectCurrent
                    ? 'bg-[#E8F5E9] border-[#81C784]'
                    : 'bg-[#FFF3E0] border-[#FF8A65]'
                }`}
              >
                <div className="text-xl sm:text-2xl font-bold text-[#2D3047]">
                  <p className="font-display font-extrabold text-2xl mb-1">
                    {isCorrectCurrent ? 'Jawaban Benar!' : 'Penjelasan:'}
                  </p>
                  <p>{question.explanation}</p>
                </div>

                <Button3D variant="green" onClick={handleNextQuestion}>
                  <span>
                    {qIdx < EVALUATION_QUESTIONS.length - 1
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil Akhir'}
                  </span>
                  <ArrowRight className="w-7 h-7" />
                </Button3D>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Guide Bubble */}
        <GuideBubble character="buRani" mood={guideMood} message={guideMsg} />
      </div>
    </div>
  );
}
