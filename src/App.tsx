/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { ParallaxSky } from './components/ParallaxSky';
import { TopNavBar } from './components/TopNavBar';
import { AppRoute, HomePage } from './pages/HomePage';
import { CoverPage } from './pages/CoverPage';
import { ObjectivesPage } from './pages/ObjectivesPage';
import { StoryPage } from './pages/StoryPage';
import { MaterialPage } from './pages/MaterialPage';
import { SummaryPage } from './pages/SummaryPage';
import { GamesPage } from './pages/GamesPage';
import { EvaluationPage } from './pages/EvaluationPage';
import { playClickSound } from './utils/sound';

const ROUTE_TITLES: Record<AppRoute, string> = {
  cover: 'MISI KATA 3D',
  objectives: 'Tujuan Pembelajaran',
  story: 'Cerita Pembuka',
  home: 'Peta Petualangan Sekolah',
  material: 'Ruang Kelas · Materi Awalan ber-',
  games: 'Lapangan · Permainan Seru',
  summary: 'Perpustakaan · Rangkuman',
  evaluation: 'Aula · Evaluasi Akhir',
};

export default function App() {
  const [route, setRoute] = useState<AppRoute>('cover');
  const [soundEnabled, setSoundEnabled] = useState(false); // default OFF
  const prefersReduced = useReducedMotion();

  const navigate = (next: AppRoute) => {
    playClickSound(soundEnabled);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playClickSound(true);
      }
      return next;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FFF8E1] text-[#2D3047] flex flex-col relative">
        <ParallaxSky />

        {route !== 'cover' && (
          <TopNavBar
            title={ROUTE_TITLES[route]}
            onHome={() => navigate('home')}
            onBack={route === 'home' ? () => navigate('cover') : () => navigate('home')}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
            showHomeButton={route !== 'home'}
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={prefersReduced ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.42, ease: 'easeInOut' }}
            className="flex-1 flex flex-col"
          >
            {route === 'cover' && (
              <CoverPage
                onStart={() => navigate('objectives')}
                onGoHome={() => navigate('home')}
                soundEnabled={soundEnabled}
                onToggleSound={toggleSound}
              />
            )}

            {route === 'objectives' && (
              <ObjectivesPage
                onContinue={() => navigate('story')}
                onSkip={() => navigate('home')}
              />
            )}

            {route === 'story' && (
              <StoryPage onComplete={() => navigate('home')} />
            )}

            {route === 'home' && <HomePage onNavigate={navigate} />}

            {route === 'material' && <MaterialPage soundEnabled={soundEnabled} />}

            {route === 'summary' && <SummaryPage soundEnabled={soundEnabled} />}

            {route === 'games' && (
              <GamesPage
                soundEnabled={soundEnabled}
                onHome={() => navigate('home')}
              />
            )}

            {route === 'evaluation' && (
              <EvaluationPage
                soundEnabled={soundEnabled}
                onHome={() => navigate('home')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
